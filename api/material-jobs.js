import { BlobPreconditionFailedError, get, list, put } from "@vercel/blob";
import { send } from "@vercel/queue";
import { getVercelOidcToken } from "@vercel/oidc";

const TOPIC = "aureus-material-lessons";
const BLOB_STORE_ID = "store_akRMWjICRTeZqBbl";

async function blobOptions(access) {
  const storeId = process.env.BLOB_STORE_ID;
  if (storeId !== BLOB_STORE_ID) {
    const error = new Error("The configured private Blob store does not match Aureus.");
    error.code = "blob_store_misconfigured";
    throw error;
  }
  const vercelEnv = process.env.VERCEL_ENV;
  const isLocalDevelopment = vercelEnv === "development" ||
    (!vercelEnv && process.env.NODE_ENV !== "production");
  let options;
  if (isLocalDevelopment) {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      const error = new Error("BLOB_READ_WRITE_TOKEN is required for local development.");
      error.code = "blob_local_token_unavailable";
      throw error;
    }
    const embeddedStoreId = token.split("_")[3] || "";
    if (embeddedStoreId !== BLOB_STORE_ID.slice("store_".length)) {
      const error = new Error("The local Blob read-write token belongs to a different store.");
      error.code = "blob_token_store_mismatch";
      throw error;
    }
    options = { token: token };
  } else if (vercelEnv === "production" || vercelEnv === "preview") {
    const oidcToken = await getVercelOidcToken();
    if (typeof oidcToken !== "string" || !oidcToken.trim()) {
      const error = new Error("Vercel OIDC is unavailable for this deployment.");
      error.code = "blob_oidc_unavailable";
      throw error;
    }
    options = { storeId: storeId, oidcToken: oidcToken.trim() };
  } else {
    const error = new Error("The Vercel Blob environment could not be determined.");
    error.code = "blob_environment_unknown";
    throw error;
  }
  if (access) options.access = access;
  return options;
}

export { blobOptions };

function logBlobFailure(operation, error) {
  let message = error && typeof error.message === "string" ? error.message : undefined;
  [process.env.BLOB_READ_WRITE_TOKEN, process.env.VERCEL_OIDC_TOKEN].forEach(function (secret) {
    if (secret) message = message && message.split(secret).join("[redacted]");
  });
  if (message) {
    message = message
      .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
      .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[redacted]")
      .replace(/\bvercel_blob_rw_[A-Za-z0-9_-]+\b/g, "[redacted]")
      .slice(0, 240);
  }
  console.error("Aureus material job Blob operation failed", {
    operation: operation,
    errorName: error && error.name,
    errorCode: error && error.code,
    statusCode: error && (error.statusCode || error.status),
    errorMessage: message
  });
}

function sendJson(res, status, value) {
  res.status(status);
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(value));
}

async function readJob(jobId) {
  const listOptions = await blobOptions();
  const matches = await list({
    prefix: "aureus/material-jobs/" + jobId + ".json",
    limit: 1,
    ...listOptions
  });
  const blob = matches.blobs && matches.blobs[0];
  if (!blob) return null;
  const privateOptions = await blobOptions("private");
  const result = await get(blob.pathname, { access: "private", useCache: false, ...privateOptions });
  if (!result || result.statusCode !== 200 || !result.stream) {
    throw new Error("Aureus couldn't read lesson preparation status.");
  }
  return new Response(result.stream).json();
}

export default async function handler(req, res) {
  if (req.method === "POST") {
    let body = {};
    try {
      body = req.body && typeof req.body === "object" ? req.body : {};
    } catch (error) {
      return sendJson(res, 400, { error: { code: "bad_request", message: "The lesson request was not valid JSON." } });
    }
    const materialsText = typeof body.materialsText === "string" ? body.materialsText.trim() : "";
    if (!materialsText) return sendJson(res, 400, { error: { code: "bad_request", message: "Paste notes or upload a supported text file." } });
    if (materialsText.length > 20000) return sendJson(res, 413, { error: { code: "material_too_large", message: "Keep learning material under 20,000 characters." } });
    const submissionId = typeof body.submissionId === "string" ? body.submissionId : "";
    if (submissionId && !/^[a-zA-Z0-9-]{20,80}$/.test(submissionId)) {
      return sendJson(res, 400, { error: { code: "bad_request", message: "Invalid material submission identifier." } });
    }

    const jobId = submissionId || ((globalThis.crypto && typeof globalThis.crypto.randomUUID === "function")
      ? globalThis.crypto.randomUUID()
      : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2));

    try {
      await put("aureus/material-jobs/" + jobId + ".json", JSON.stringify({
        id: jobId,
        status: "queued",
        updatedAt: new Date().toISOString()
      }), {
        ...(await blobOptions("private")),
        addRandomSuffix: false,
        allowOverwrite: false
      });
    } catch (error) {
      if (submissionId && error instanceof BlobPreconditionFailedError) {
        try {
          const existingJob = await readJob(jobId);
          if (existingJob) {
            return sendJson(res, 202, { jobId: jobId, status: existingJob.status || "queued" });
          }
        } catch (readError) {
          logBlobFailure("read_duplicate_job", readError);
          return sendJson(res, 503, { error: { code: "job_status_unavailable", message: "Aureus couldn't confirm this lesson job. Try checking its status again." } });
        }
      }
      logBlobFailure("create_job", error);
      return sendJson(res, 503, { error: { code: "job_storage_unavailable", message: "Aureus couldn't save this lesson job. Check the private Blob connection and try again." } });
    }

    try {
      await send(TOPIC, { jobId: jobId, materialsText: materialsText }, {
        idempotencyKey: "aureus-material-" + jobId,
        retentionSeconds: 604800
      });
    } catch (error) {
      console.error("Aureus material job queue publish failed", {
        operation: "publish_job",
        errorName: error && error.name,
        errorCode: error && error.code,
        statusCode: error && (error.statusCode || error.status)
      });
      try {
        await put("aureus/material-jobs/" + jobId + ".json", JSON.stringify({
          id: jobId,
          status: "failed",
          updatedAt: new Date().toISOString(),
          errorCode: "queue_unavailable",
          message: "Aureus couldn't queue this lesson for preparation."
        }), {
          ...(await blobOptions("private")),
          addRandomSuffix: false,
          allowOverwrite: true
        });
      } catch (blobError) {
        logBlobFailure("mark_queue_failure", blobError);
      }
      return sendJson(res, 503, { error: { code: "queue_unavailable", message: "Aureus couldn't start material analysis. Please try again." } });
    }

    return sendJson(res, 202, { jobId: jobId, status: "queued" });
  }

  if (req.method === "GET") {
    const jobId = typeof req.query?.jobId === "string" ? req.query.jobId : "";
    if (!/^[a-zA-Z0-9-]{20,80}$/.test(jobId)) {
      return sendJson(res, 400, { error: { code: "bad_request", message: "Invalid lesson job." } });
    }
    try {
      const job = await readJob(jobId);
      if (!job) return sendJson(res, 404, { error: { code: "job_not_found", message: "That lesson preparation job could not be found." } });
      return sendJson(res, 200, job);
    } catch (error) {
      logBlobFailure("read_job_status", error);
      return sendJson(res, 503, { error: { code: "job_status_unavailable", message: "Aureus couldn't check lesson preparation." } });
    }
  }

  res.setHeader("Allow", "GET, POST");
  return sendJson(res, 405, { error: { code: "method_not_allowed", message: "Use GET or POST." } });
}

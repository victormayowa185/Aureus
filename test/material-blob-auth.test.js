import assert from "node:assert/strict";
import { test } from "node:test";
import { blobOptions } from "../api/material-jobs.js";
import processMaterialJob, { privateBlobOptions } from "../api/material-job-consumer.js";

const BLOB_STORE_ID = "store_akRMWjICRTeZqBbl";
const ENV_KEYS = [
  "BLOB_STORE_ID",
  "BLOB_READ_WRITE_TOKEN",
  "VERCEL_ENV",
  "VERCEL_OIDC_TOKEN",
  "NODE_ENV"
];

async function withEnvironment(values, callback) {
  const previous = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
  for (const key of ENV_KEYS) {
    if (Object.prototype.hasOwnProperty.call(values, key) && values[key] === undefined) {
      delete process.env[key];
    } else if (Object.prototype.hasOwnProperty.call(values, key)) {
      process.env[key] = values[key];
    }
  }
  try {
    await callback();
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

function makeTestOidcToken() {
  const header = Buffer.from(JSON.stringify({ alg: "none" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })).toString("base64url");
  return `${header}.${payload}.test-signature`;
}

async function withRequestOidcToken(token, callback) {
  const contextKey = Symbol.for("@vercel/request-context");
  const previousContext = globalThis[contextKey];
  globalThis[contextKey] = {
    get: () => ({ headers: { "x-vercel-oidc-token": token } })
  };
  try {
    await callback();
  } finally {
    if (previousContext === undefined) delete globalThis[contextKey];
    else globalThis[contextKey] = previousContext;
  }
}

test("Preview Blob options pass request-scoped OIDC explicitly without read-write fallback", async () => {
  assert.equal(typeof processMaterialJob, "function");
  const oidcToken = makeTestOidcToken();
  await withEnvironment({
    BLOB_STORE_ID,
    BLOB_READ_WRITE_TOKEN: "unused-preview-token",
    VERCEL_ENV: "preview",
    VERCEL_OIDC_TOKEN: undefined,
    NODE_ENV: "production"
  }, async () => {
    await withRequestOidcToken(oidcToken, async () => {
      assert.deepEqual(await blobOptions("private"), {
        storeId: BLOB_STORE_ID,
        oidcToken,
        access: "private"
      });
      assert.deepEqual(await privateBlobOptions(), {
        access: "private",
        storeId: BLOB_STORE_ID,
        oidcToken
      });
    });
  });
});

test("Blob options reject a mismatched store in Preview", async () => {
  await withEnvironment({
    BLOB_STORE_ID: "store_wrong",
    VERCEL_ENV: "preview",
    VERCEL_OIDC_TOKEN: undefined,
    NODE_ENV: "production"
  }, async () => {
    await assert.rejects(blobOptions("private"), { code: "blob_store_misconfigured" });
    await assert.rejects(privateBlobOptions(), { code: "blob_store_misconfigured" });
  });
});

test("local Development continues using the validated read-write token", async () => {
  const token = "vercel_blob_rw_akRMWjICRTeZqBbl_localtest";
  await withEnvironment({
    BLOB_STORE_ID,
    BLOB_READ_WRITE_TOKEN: token,
    VERCEL_ENV: "development",
    VERCEL_OIDC_TOKEN: undefined,
    NODE_ENV: "development"
  }, async () => {
    assert.deepEqual(await blobOptions("private"), {
      token,
      access: "private"
    });
    assert.deepEqual(await privateBlobOptions(), {
      access: "private",
      token
    });
  });
});

// ===== CONFIG =====
const USE_MOCK_AI = false; 
const AUTO_ADVANCE_DELAY_MS = 2500;
const THINKING_DELAY_MS = 800;
const LEGACY_SESSION_STORAGE_KEY = "aureus-classroom-session-v1";
const STUDENT_PROFILE_STORAGE_PREFIX = "aureus-student-profile-v1:";
const MAX_SAVED_CONVERSATION_MESSAGES = 8;
const SPEECH_SAVE_DELAY_MS = 250;
const MAX_STORED_ASSESSMENTS = 50;
const DEFAULT_VOICE_RATE = 0.95;
const DEFAULT_VOICE_PITCH = 1;

// ===== MOCK LESSON DATA =====
const PYTHON_FOR_LOOPS_LESSON = {
    lesson_id: "python_for_loops_01",
    title: "Python for Loops",
    objective: "Understand how a for loop repeats instructions",
    beats: [
        {
            beat_id: "intro",
            phase: "introduction",
            speech_text: "Welcome, {studentName}! Today we will learn how Python for loops repeat work. You will see how a loop visits each item, how range() counts, and how to write a loop yourself. We will trace examples, predict their output, and try a short exercise. Pause me whenever you need to ask a question. The goal is to understand why the code behaves as it does, not just copy a pattern.",
            visual_actions: [
                { type: "show_title", text: "Python for Loops" },
                { type: "show_explanation", text: "Today: understand repetition, read a loop, and write one yourself." }
            ]
        },
        {
            beat_id: "mental_model",
            phase: "explanation",
            speech_text: "Imagine greeting three people. You could write three separate print statements, but that repeats code. A for loop takes a sequence, picks one item, runs the same block, then moves to the next. Think of dealing cards one at a time: the action stays the same while the item changes. One pass through the block is an iteration. Three items give three iterations; an empty sequence gives none. The loop variable is reassigned at the start of each pass; it does not hold every item at once. Python keeps moving through the sequence until it runs out of items.",
            visual_actions: [
                { type: "show_title", text: "The idea: one action, many items" },
                { type: "show_explanation", text: "A for loop takes one item at a time and runs the same indented block for each item." }
            ]
        },
        {
            beat_id: "syntax",
            phase: "explanation",
            speech_text: "Here is the pattern: for item in sequence:, followed by an indented action. The variable after for represents the current item, and in connects it to the sequence. The colon begins the loop body; indentation tells Python what to repeat. On each pass, Python updates the variable. Choose a descriptive name—item, number, or name—and use that same name inside the block. For a list of people, you might write for name in names, then greet name inside the body. The structure stays the same even when the sequence changes.",
            visual_actions: [
                { type: "show_title", text: "The shape of a for loop" },
                { type: "show_code", language: "python", code: "for item in sequence:\n    do_something(item)" },
                { type: "show_explanation", text: "The colon starts the loop body. Indentation shows which instructions repeat." }
            ]
        },
        {
            beat_id: "range",
            phase: "demonstration",
            speech_text: "range() creates a sequence of numbers. In this example, for number in range(5) runs print(number) five times. Python assigns zero, then one, two, three, and four to number. The output is five lines, from zero through four, because range(5) stops before five. You can trace a loop the same way: note the current value, follow the indented instruction, then move to the next value until the sequence ends. For example, range(0, 6, 2) uses a step of two, producing zero, two, and four. The step changes how far Python moves each time.",
            visual_actions: [
                { type: "show_title", text: "Counting with range()" },
                { type: "show_code", language: "python", code: "for number in range(5):\n    print(number)" },
                { type: "highlight_line", line: 1 },
                { type: "show_output", text: "0\n1\n2\n3\n4" }
            ]
        },
        {
            beat_id: "range_details",
            phase: "explanation",
            speech_text: "The stop value in range() is excluded. range(5) gives five values, zero through four. You can also set a start and stop: range(2, 5) gives two, three, and four. The start is included; the stop is not. Ask where the sequence starts and stops, then count the included values. Here, five minus two gives three values.",
            visual_actions: [
                { type: "show_title", text: "Start, stop, and step" },
                { type: "show_code", language: "python", code: "range(5)       # 0, 1, 2, 3, 4\nrange(2, 5)    # 2, 3, 4\nrange(0, 6, 2) # 0, 2, 4" },
                { type: "show_explanation", text: "The stop value is not included. A step controls how far the number moves each time." }
            ]
        },
        {
            beat_id: "lists",
            phase: "demonstration",
            speech_text: "A for loop can visit list items directly, not just count numbers. If names contains Ada, Bola, and Chi, for name in names assigns each name in order and print(name) displays it. The loop ends when there are no more items. You do not need range() because the list already supplies the sequence. Choose a variable that describes one item and use it in the repeated action.",
            visual_actions: [
                { type: "show_title", text: "Looping through a list" },
                { type: "show_code", language: "python", code: "names = [\"Ada\", \"Bola\", \"Chi\"]\nfor name in names:\n    print(name)" },
                { type: "show_output", text: "Ada\nBola\nChi" }
            ]
        },
        {
            beat_id: "common_mistakes",
            phase: "explanation",
            speech_text: "Before writing a loop, check three things: the for line ends with a colon, the loop body is indented, and range() stops before its final value. Also make sure the variable in print matches the name after for. To debug, trace the values by hand and inspect the colon, spaces, and variable name before changing the whole program. Fix one issue at a time, then check the output again. Statements indented under the loop repeat; a statement aligned with for runs once after the loop finishes. That difference matters when you want a final message or total.",
            visual_actions: [
                { type: "show_title", text: "Three checks before you run it" },
                { type: "show_explanation", text: "1. Add the colon.  2. Indent the repeated block.  3. Check range()'s excluded stop value." }
            ]
        },
        {
            beat_id: "understanding_check",
            activity_id: "python_for_loops_01_check_1",
            phase: "understanding_check",
            expects_spoken_answer: true,
            question_text: "How many times does the loop run, and what is the last value it prints?",
            expected_answer: "The loop runs five times and the last value printed is 4.",
            assessment_criteria: ["Identifies five iterations", "Identifies 4 as the last printed value"],
            speech_text: "Let us pause for a quick check. In the example for number in range(5), how many times does the indented print statement run, and what is the last number it prints? Say your answer when you are ready.",
            visual_actions: [
                { type: "show_title", text: "Quick Check" },
                { type: "show_explanation", text: "How many repetitions? What is the last value printed?" }
            ]
        },
        {
            beat_id: "exercise_1",
            phase: "exercise",
            expected_mode: "code",
            code_task: {
                language: "python",
                exercise_id: "python_for_loops_01_exercise_1",
                exercise: "Write a for loop that prints the numbers 0, 1, and 2 using range().",
                starter_code: "",
                solution_code: "for number in range(3):\n    print(number)",
                rubric: ["Uses a for loop", "Uses range(3) or range(0, 3)", "Prints the loop variable inside the loop (indented or same-line)", "Extra harmless output is allowed if core output is present"]
            },
            speech_text: "Now write a for loop that prints zero, one, and two using range(). Remember the colon and indent print inside the loop. Before submitting, predict the output and compare it with those three numbers. The loop should run three times, starting at zero. Submit your code when ready. If you get stuck, ask Aureus for a hint or the solution, and I will explain it.",
            visual_actions: [
                { type: "show_exercise", text: "Write a for loop that prints the numbers 0, 1, and 2 using range()." }
            ]
        },
        {
            beat_id: "summary",
            phase: "review",
            speech_text: "Let us review the key ideas. A for loop takes items from a sequence one at a time and repeats its indented block. The colon begins that block. range(5) gives five values, zero through four, because its stop value is excluded. A loop can also visit every item in a list. Use a list when you already have items, and range() when you need a count. Tracing one iteration at a time helps you spot mistakes. If your code did not work on the first try, check the colon, indentation, and sequence values, then try again.",
            visual_actions: [
                { type: "show_summary", text: "A for loop repeats an indented block for each item.\nrange(5) produces 0, 1, 2, 3, 4.\nA colon and correct indentation define the loop body." }
            ]
        },
    ],
    misconceptions: [
        {
            misconception_id: "range_off_by_one",
            trigger_phrases: ["range(5) goes from 1 to 5", "i thought range(5)", "from 1 to 5"],
            correction_speech: "Not quite! Python starts counting from zero, and range stops before reaching its ending number. Let me show you.",
            correction_actions: [
                { type: "show_code", language: "python", code: "for number in range(5):\n    print(number)" },
                { type: "highlight_line", line: 1 },
                { type: "show_output", text: "0\n1\n2\n3\n4" }
            ],
            follow_up_speech: "Now, what do you think range(3) will produce?",
            follow_up_actions: [{ type: "show_explanation", text: "Try it in your head: range(3) starts at 0 and stops before 3." }]
        }
    ]
};

const ADDITIONAL_LESSONS = window.PYTHON_TOPIC_LESSONS;
if (!Array.isArray(ADDITIONAL_LESSONS)) {
    throw new Error("Python topic lessons did not load before app.js.");
}
const LESSON_CATALOG = ADDITIONAL_LESSONS.slice(0, 3)
    .concat([PYTHON_FOR_LOOPS_LESSON], ADDITIONAL_LESSONS.slice(3));
const CURRICULUM_PATHS = [
    { level: "Foundations", topics: [
        { title: "Python Variables", objective: "Store, read, and update values using variable names", lessonId: "python_variables_01" },
        { title: "Python Data Types", objective: "Recognize strings, integers, floats, and booleans", lessonId: "python_data_types_01" },
        { title: "Python Conditionals", objective: "Use if and else to choose code based on a condition", lessonId: "python_conditionals_01" },
        { title: "Python For Loops", objective: "Understand how a for loop repeats instructions", lessonId: "python_for_loops_01" },
        { title: "Python Lists", objective: "Create lists, access items, and add new items", lessonId: "python_lists_01" },
        { title: "Python Functions", objective: "Define and call functions with arguments", lessonId: "python_functions_01" }
    ] },
    { level: "Intermediate", topics: [
        { title: "Dictionaries and Data Modeling", objective: "Store and retrieve related values using Python dictionaries" },
        { title: "Sets and Collection Operations", objective: "Use sets to work with unique values and membership" },
        { title: "Exceptions and Error Handling", objective: "Handle expected failures with try, except, and finally" },
        { title: "Files and Data Persistence", objective: "Read and write text files safely using context managers" },
        { title: "Object-Oriented Programming", objective: "Model related data and behavior with classes and objects" },
        { title: "Modules and Reusable Code", objective: "Organize Python programs into reusable modules" }
    ] },
    { level: "Advanced", topics: [
        { title: "Recursion", objective: "Design recursive solutions with base cases and smaller subproblems" },
        { title: "Algorithms and Data Structures", objective: "Choose data structures and algorithms for common problems" },
        { title: "Time and Space Complexity", objective: "Reason about algorithm growth using Big O notation" },
        { title: "Advanced Object-Oriented Design", objective: "Use composition and clear interfaces to structure larger programs" },
        { title: "Asynchronous Python", objective: "Understand async and await for concurrent I/O work" }
    ] },
    { level: "Practical programming", topics: [
        { title: "Building a Python Application", objective: "Turn a practical requirement into a small maintainable application" },
        { title: "Working with APIs", objective: "Request, validate, and use data from a web API" },
        { title: "Python Automation", objective: "Automate repetitive tasks with safe, reusable scripts" },
        { title: "Backend Programming", objective: "Build a small backend flow with validated inputs and clear errors" }
    ] }
];
const GUIDED_PRACTICE_TASKS = [
    { id: "practice-loop-count", title: "Count from 1 to 10", difficulty: "beginner", objective: "Practise range() and loop bounds", exercise: "Write a for loop that prints the numbers 1 through 10, inclusive.", rubric: ["Uses a for loop", "Uses a range that includes 1 through 10", "Prints each value"], solution_code: "for number in range(1, 11):\n    print(number)" },
    { id: "practice-even-odd", title: "Check even or odd", difficulty: "beginner", objective: "Practise conditionals and the remainder operator", exercise: "Write a function that returns whether an integer is even or odd.", rubric: ["Defines a function", "Uses the remainder operator", "Returns a clear even/odd result"], solution_code: "def even_or_odd(number):\n    if number % 2 == 0:\n        return \"even\"\n    return \"odd\"\n\nprint(even_or_odd(7))" },
    { id: "practice-average", title: "Calculate an average", difficulty: "beginner", objective: "Practise lists, totals, and division", exercise: "Write a function that returns the average of a non-empty list of numbers.", rubric: ["Accepts a list", "Calculates the sum", "Divides by the number of items"], solution_code: "def average(numbers):\n    return sum(numbers) / len(numbers)\n\nprint(average([4, 6, 8]))" },
    { id: "practice-largest", title: "Find the largest list value", difficulty: "intermediate", objective: "Practise list traversal and comparisons", exercise: "Write a function that returns the largest value in a non-empty list without calling max().", rubric: ["Starts with a candidate value", "Checks each list item", "Returns the largest value"], solution_code: "def largest(numbers):\n    biggest = numbers[0]\n    for number in numbers[1:]:\n        if number > biggest:\n            biggest = number\n    return biggest\n\nprint(largest([3, 8, 2]))" },
    { id: "practice-word-count", title: "Count words", difficulty: "intermediate", objective: "Practise strings and dictionaries", exercise: "Write a function that returns a dictionary counting how many times each word appears in a sentence.", rubric: ["Splits the sentence into words", "Counts repeated words", "Returns a dictionary"], solution_code: "def count_words(sentence):\n    counts = {}\n    for word in sentence.split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\nprint(count_words(\"red blue red\"))" },
    { id: "practice-safe-division", title: "Handle safe division", difficulty: "intermediate", objective: "Practise functions and exception handling", exercise: "Write a function that divides two numbers and returns None when the divisor is zero.", rubric: ["Defines a function", "Checks for a zero divisor", "Returns a quotient for valid input"], solution_code: "def safe_divide(numerator, denominator):\n    if denominator == 0:\n        return None\n    return numerator / denominator\n\nprint(safe_divide(10, 2))" },
    { id: "practice-factorial", title: "Calculate factorial recursively", difficulty: "advanced", objective: "Practise recursion and base cases", exercise: "Write a recursive function that returns n factorial for a non-negative integer.", rubric: ["Defines the base case", "Reduces the problem recursively", "Returns the correct product"], solution_code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))" },
    { id: "practice-binary-search", title: "Search a sorted list", difficulty: "advanced", objective: "Practise binary search and index boundaries", exercise: "Write a function that returns the index of a target in a sorted list, or -1 if it is absent.", rubric: ["Uses low and high bounds", "Halves the search interval", "Returns the matching index or -1"], solution_code: "def binary_search(values, target):\n    low, high = 0, len(values) - 1\n    while low <= high:\n        middle = (low + high) // 2\n        if values[middle] == target:\n            return middle\n        if values[middle] < target:\n            low = middle + 1\n        else:\n            high = middle - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7], 5))" },
    { id: "practice-unique", title: "Keep unique items in order", difficulty: "advanced", objective: "Practise sets, iteration, and output order", exercise: "Write a function that removes duplicates from a list while preserving the original order.", rubric: ["Tracks seen values", "Preserves first-seen order", "Returns a new list"], solution_code: "def unique_in_order(values):\n    seen = set()\n    result = []\n    for value in values:\n        if value not in seen:\n            seen.add(value)\n            result.append(value)\n    return result\n\nprint(unique_in_order([2, 1, 2, 3]))" }
];
let activeLesson = PYTHON_FOR_LOOPS_LESSON;
let activeLessonKind = "curriculum";
let generatedSectionData = null;
let lessonGenerationSequence = 0;
let practiceGenerationSequence = 0;
let materialsGenerationSequence = 0;
let liveCoachTimer = null;
let liveCoachSequence = 0;
let liveCoachLastRequestAt = 0;
let liveCoachLastCode = "";

function findLessonById(lessonId) {
    const catalogLesson = LESSON_CATALOG.find(function (lesson) { return lesson.lesson_id === lessonId; });
    if (catalogLesson) return catalogLesson;
    if (!activeProfile || !Array.isArray(activeProfile.generatedLessons)) return null;
    const saved = activeProfile.generatedLessons.find(function (entry) {
        return entry && entry.lesson && entry.lesson.lesson_id === lessonId;
    });
    return saved ? normalizeDynamicLesson(saved.lesson) : null;
}

function boundedStrings(items, count, length) {
    return Array.isArray(items)
        ? items.filter(function (item) { return typeof item === "string" && item.trim(); })
            .slice(0, count).map(function (item) { return item.trim().slice(0, length); })
        : [];
}

function normalizeDynamicLesson(lesson) {
    if (!lesson || typeof lesson !== "object" || typeof lesson.lesson_id !== "string" ||
        typeof lesson.title !== "string" || typeof lesson.objective !== "string" ||
        !Array.isArray(lesson.beats) || lesson.beats.length < 2 || lesson.beats.length > 24) return null;
    const renderableTypes = ["show_title", "show_explanation", "show_code", "show_output", "show_exercise", "show_summary"];
    const beats = lesson.beats.map(function (beat) {
        if (!beat || typeof beat.beat_id !== "string" || typeof beat.speech_text !== "string") return null;
        const codeTask = beat.code_task && typeof beat.code_task === "object" ? {
            language: "python",
            exercise_id: typeof beat.code_task.exercise_id === "string" ? beat.code_task.exercise_id.slice(0, 120) : "",
            exercise: typeof beat.code_task.exercise === "string" ? beat.code_task.exercise.slice(0, 700) : "",
            starter_code: typeof beat.code_task.starter_code === "string" ? beat.code_task.starter_code.slice(0, 2000) : "",
            solution_code: typeof beat.code_task.solution_code === "string" ? beat.code_task.solution_code.slice(0, 4000) : "",
            rubric: boundedStrings(beat.code_task.rubric, 8, 200)
        } : null;
        const visualActions = Array.isArray(beat.visual_actions)
            ? beat.visual_actions.slice(0, 12).filter(function (action) {
                return action && renderableTypes.indexOf(action.type) !== -1;
            }).map(function (action) {
                if (action.type === "show_code") {
                    return { type: "show_code", language: "python", code: String(action.code || action.text || "").slice(0, 3000) };
                }
                return { type: action.type, text: String(action.text || "").slice(0, 1800) };
            })
            : [];
        return {
            beat_id: beat.beat_id.slice(0, 120),
            activity_id: typeof beat.activity_id === "string" ? beat.activity_id.slice(0, 120) : "",
            phase: typeof beat.phase === "string" ? beat.phase.slice(0, 60) : "lesson",
            speech_text: beat.speech_text.slice(0, 2500),
            visual_actions: visualActions,
            expected_mode: beat.expected_mode === "code" ? "code" : "text",
            expects_spoken_answer: beat.expects_spoken_answer === true,
            question_text: typeof beat.question_text === "string" ? beat.question_text.slice(0, 500) : "",
            expected_answer: typeof beat.expected_answer === "string" ? beat.expected_answer.slice(0, 700) : "",
            assessment_criteria: boundedStrings(beat.assessment_criteria, 6, 200),
            code_task: codeTask
        };
    });
    if (beats.some(function (beat) { return !beat; })) return null;
    return {
        lesson_id: lesson.lesson_id.slice(0, 120),
        title: lesson.title.slice(0, 120),
        objective: lesson.objective.slice(0, 500),
        beats: beats,
        misconceptions: []
    };
}

function buildGeneratedSectionLesson(generated, section, sourceId) {
    const sectionId = sourceId + "-" + createSessionId();
    return normalizeDynamicLesson({
        lesson_id: sectionId,
        title: generated.title + ": " + section.title,
        objective: generated.objective,
        beats: [
            {
                beat_id: "intro",
                phase: "introduction",
                speech_text: "Welcome, {studentName}. In this section, we will " + generated.objective + ".",
                visual_actions: [
                    { type: "show_title", text: section.title },
                    { type: "show_explanation", text: "This short lesson is based on the selected topic and its learning objectives." }
                ]
            },
            {
                beat_id: "concept",
                phase: "explanation",
                speech_text: section.explanation,
                visual_actions: [
                    { type: "show_title", text: section.title },
                    { type: "show_explanation", text: section.explanation }
                ]
            },
            {
                beat_id: "example",
                phase: "demonstration",
                speech_text: "Let's trace this example. " + section.example_output,
                visual_actions: [
                    { type: "show_title", text: "Worked example" },
                    { type: "show_code", language: "python", code: section.example_code },
                    { type: "show_output", text: section.example_output }
                ]
            },
            {
                beat_id: "understanding_check",
                activity_id: sectionId + "-check",
                phase: "understanding_check",
                expects_spoken_answer: true,
                question_text: section.question,
                expected_answer: section.expected_answer,
                assessment_criteria: section.criteria,
                speech_text: "Quick check: " + section.question + " Say your answer when you are ready.",
                visual_actions: [
                    { type: "show_title", text: "Quick check" },
                    { type: "show_explanation", text: section.question }
                ]
            },
            {
                beat_id: "exercise",
                phase: "exercise",
                expected_mode: "code",
                code_task: {
                    language: "python",
                    exercise_id: sectionId + "-exercise",
                    exercise: section.exercise,
                    starter_code: "",
                    solution_code: section.solution_code,
                    rubric: section.rubric
                },
                speech_text: "Now try this coding exercise: " + section.exercise + " Ask for a hint if you need one; the solution stays hidden until you request it after four attempts.",
                visual_actions: [{ type: "show_exercise", text: section.exercise }]
            },
            {
                beat_id: "summary",
                phase: "review",
                speech_text: "You have reached the end of this section. Review the key idea and use the recommendations from your assessment to decide what to practise next.",
                visual_actions: [{ type: "show_summary", text: "Section complete. Your score reflects only the work you submitted." }]
            }
        ]
    });
}

function updateLessonDetails() {
    const selectedLesson = lessonSelect && lessonSelect.value ? findLessonById(lessonSelect.value) : null;
    if (lessonTitleEl) lessonTitleEl.textContent = activeLesson.title;
    if (lessonObjectiveEl) {
        lessonObjectiveEl.textContent = selectedLesson
            ? selectedLesson.objective
            : "Choose a lesson to see what you will learn.";
    }
    if (resultsLessonSummaryEl) {
        resultsLessonSummaryEl.textContent = "You completed " + activeLesson.title + ".";
    }
}

function getParticipationPoints(participation) {
    if (!participation.messageCount) return 0;
    if (participation.messageCount >= 2 &&
        (participation.understandingAttempted || participation.codeAttempted)) return 10;
    return 5;
}

function weightedPoints(score, weight) {
    return Math.round(score * weight) / 100;
}

function statusLabel(status) {
    const labels = {
        correct: "Correct",
        partially_correct: "Partially correct",
        incorrect: "Incorrect",
        pending: "Assessment pending",
        not_attempted: "Not attempted"
    };
    return labels[status] || "Incomplete";
}

function buildAssessmentRecord() {
    const participation = state.assessment.participation;
    const understanding = state.assessment.understanding;
    const coding = state.assessment.coding;
    const hasUnderstandingCheck = activeLesson.beats.some(function (beat) { return beat.expects_spoken_answer === true; });
    const hasCodingExercise = activeLesson.beats.some(function (beat) { return !!beat.code_task; });
    const practiceOnly = activeLessonKind === "practice";
    const participationPoints = practiceOnly ? 0 : getParticipationPoints(participation);
    const understandingPoints = practiceOnly ? 0 : understanding.attempted ? weightedPoints(understanding.score, 30) : 0;
    const codingPoints = practiceOnly
        ? coding.attempted ? Math.round(coding.score) : 0
        : coding.attempted ? weightedPoints(coding.score, 60) : 0;
    const total = Math.round(participationPoints + understandingPoints + codingPoints);
    const assessmentComplete = practiceOnly
        ? state.lessonCompleted && coding.verdict === "correct"
        : state.lessonCompleted &&
            (!hasUnderstandingCheck || understanding.status === "correct") &&
            (!hasCodingExercise || coding.verdict === "correct");

    return {
        sessionId: state.sessionId,
        lessonId: activeLesson.lesson_id,
        lessonTitle: activeLesson.title,
        lessonKind: activeLessonKind,
        completed: assessmentComplete,
        lessonEnded: state.lessonCompleted,
        updatedAt: new Date().toISOString(),
        overallScore: total,
        categories: {
            participation: {
                earned: participationPoints,
                possible: 10,
                attempted: participation.messageCount > 0,
                evidence: participation.messageCount + " student interaction(s); " +
                    (participation.understandingAttempted ? "quick check attempted" : "quick check not attempted") + "; " +
                    (participation.codeAttempted ? "code submitted" : "no code submitted")
            },
            understanding: Object.assign({}, understanding, {
                earned: understandingPoints,
                possible: 30
            }),
            coding: Object.assign({}, coding, {
                earned: codingPoints,
                possible: 60
            })
        }
    };
}

function appendFeedbackSection(container, title, items, fallback) {
    const heading = document.createElement("h4");
    heading.textContent = title;
    container.appendChild(heading);
    const list = document.createElement("ul");
    const content = items.length ? items : [fallback];
    content.forEach(function (item) {
        const row = document.createElement("li");
        row.textContent = item;
        list.appendChild(row);
    });
    container.appendChild(list);
}

function renderAssessmentRecord(record) {
    const isCurrentSession = record.sessionId === state.sessionId;
    if (isCurrentSession && lessonTitleEl) lessonTitleEl.textContent = record.lessonTitle;
    const resultStatus = record.completed
        ? "completed"
        : record.lessonEnded ? "ended with incomplete activities" : "in progress";
    resultsLessonSummaryEl.textContent = record.lessonTitle + " — " + resultStatus;
    resultsScoreEl.textContent = record.overallScore + " / 100" +
        (record.completed ? "" : record.lessonEnded ? " — incomplete activities" : " — provisional");
    document.getElementById("results-heading").textContent = record.lessonKind === "practice"
        ? record.completed ? "Practice Results" : record.lessonEnded ? "Incomplete Practice Results" : "Practice Progress"
        : record.completed ? "Lesson Results" : record.lessonEnded ? "Incomplete Lesson Results" : "Progress So Far";
    resultsCategoriesEl.replaceChildren();
    resultsFeedbackEl.replaceChildren();

    const categories = record.lessonKind === "practice" ? [
        { key: "coding", title: "Practice exercise", fallback: "No code submitted." }
    ] : [
        { key: "participation", title: "Participation and engagement", fallback: "No student interaction recorded." },
        { key: "understanding", title: "Understanding question", fallback: "No conceptual answer submitted." },
        { key: "coding", title: "Coding exercise", fallback: "No code submitted." }
    ];
    categories.forEach(function (category) {
        const result = record.categories[category.key];
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = category.title + ": " + result.earned + " / " + result.possible;
        item.appendChild(title);
        const detail = document.createElement("p");
        if (category.key === "participation") {
            detail.textContent = result.attempted ? result.evidence : category.fallback;
        } else {
            if (result.attempted) {
                const attemptCount = Array.isArray(result.attempts) ? result.attempts.length : 0;
                detail.textContent = statusLabel(result.status || result.verdict) + " — " + result.score + "%." +
                    (attemptCount ? " " + attemptCount + " attempt(s)." : "") + " " + (result.feedback || "");
            } else {
                detail.textContent = category.fallback;
            }
        }
        item.appendChild(detail);
        resultsCategoriesEl.appendChild(item);
    });

    const strengths = []
        .concat(record.categories.understanding.strengths || [])
        .concat(record.categories.coding.strengths || []);
    const weaknesses = []
        .concat(record.categories.understanding.weaknesses || [])
        .concat(record.categories.coding.weaknesses || []);
    const recommendations = []
        .concat(record.categories.understanding.recommendations || [])
        .concat(record.categories.coding.recommendations || []);
    appendFeedbackSection(resultsFeedbackEl, "What went well", strengths, "No strengths were recorded from the submitted work.");
    appendFeedbackSection(resultsFeedbackEl, "Needs more practice", weaknesses, "No specific weakness was identified from submitted work.");
    appendFeedbackSection(resultsFeedbackEl, "Recommended next steps", recommendations, "Review the lesson objective and try the unattempted activity.");

    if (isCurrentSession) {
        renderAssessmentHistory();
    }
}

function saveAssessmentRecord() {
    if (!activeProfile || !state.sessionId) return null;
    const record = buildAssessmentRecord();
    const existingIndex = activeProfile.assessments.findIndex(function (item) {
        return item.sessionId === record.sessionId;
    });
    if (existingIndex === -1) activeProfile.assessments.unshift(record);
    else activeProfile.assessments[existingIndex] = record;
    activeProfile.assessments = activeProfile.assessments.slice(0, MAX_STORED_ASSESSMENTS);
    activeProfile.currentSession = sessionSnapshot();
    try {
        persistActiveProfile();
    } catch (error) {
        resultsScoreEl.textContent = "The assessment could not be saved in this browser. Check available browser storage.";
        return null;
    }
    renderAssessmentRecord(record);
    return record;
}

function renderAssessmentHistory() {
    if (!activeProfile || !resultsHistoryEl || !resultsHistoryListEl) return;
    const history = activeProfile.assessments.filter(function (record) {
        return record.sessionId !== state.sessionId;
    }).slice(0, 10);
    resultsHistoryEl.hidden = history.length === 0;
    resultsHistoryListEl.replaceChildren();
    history.forEach(function (record) {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "results-history-button";
        button.textContent = record.lessonTitle + " — " + record.overallScore + "/100" +
            (record.completed ? "" : " (incomplete)");
        button.addEventListener("click", function () { renderAssessmentRecord(record); });
        item.appendChild(button);
        resultsHistoryListEl.appendChild(item);
    });
}

function showProfileAssessmentHistory(record) {
    const lesson = findLessonById(record.lessonId);
    if (!lesson) return false;
    activeLesson = lesson;
    activeLessonKind = record.lessonKind === "practice" ? "practice" :
        record.lessonKind === "generated" ? "generated" : "curriculum";
    state.sessionId = record.sessionId;
    state.studentName = activeProfile.name;
    state.lessonStarted = false;
    state.currentView = "results-view";
    switchView("results-view");
    renderAssessmentRecord(record);
    return true;
}

function populateLessonSelector() {
    if (!lessonSelect) throw new Error("The lesson selector is missing from the welcome form.");
    lessonSelect.textContent = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.selected = true;
    placeholder.defaultSelected = true;
    placeholder.textContent = "Choose a Python lesson...";
    lessonSelect.appendChild(placeholder);

    LESSON_CATALOG.forEach(function (lesson) {
        const option = document.createElement("option");
        option.value = lesson.lesson_id;
        option.textContent = lesson.title;
        lessonSelect.appendChild(option);
    });
}

function populateGuidedPracticeTasks() {
    if (!guidedTaskSelect || !guidedDifficultySelect) return;
    const difficulty = guidedDifficultySelect.value || "beginner";
    guidedTaskSelect.replaceChildren();
    GUIDED_PRACTICE_TASKS.filter(function (task) { return task.difficulty === difficulty; })
        .forEach(function (task) {
            const option = document.createElement("option");
            option.value = task.id;
            option.textContent = task.title;
            guidedTaskSelect.appendChild(option);
        });
}

function renderCurriculumPaths() {
    const container = document.getElementById("curriculum-paths");
    if (!container) return;
    container.replaceChildren();
    CURRICULUM_PATHS.forEach(function (path) {
        const group = document.createElement("section");
        group.className = "curriculum-path";
        const heading = document.createElement("h3");
        heading.textContent = path.level;
        const list = document.createElement("ul");
        path.topics.forEach(function (topic) {
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.className = "curriculum-topic-btn";
            button.dataset.topicId = topic.lessonId || "";
            button.dataset.topicTitle = topic.title;
            button.dataset.topicObjective = topic.objective;
            button.dataset.topicLevel = path.level;
            button.textContent = topic.title;
            item.appendChild(button);
            list.appendChild(item);
        });
        group.appendChild(heading);
        group.appendChild(list);
        container.appendChild(group);
    });
}

function renderDashboard() {
    if (!activeProfile) return;
    if (dashboardWelcomeEl) dashboardWelcomeEl.textContent = "Welcome back, " + activeProfile.name + ".";
    const savedSession = activeProfile.currentSession;
    const canResume = !!(savedSession && savedSession.completed !== true);
    if (resumeSessionCard) resumeSessionCard.hidden = !canResume;
    if (resumeSessionDescription && canResume) {
        const savedLesson = findLessonById(savedSession.lessonId);
        resumeSessionDescription.textContent = savedLesson
            ? savedLesson.title + " — step " + (savedSession.currentBeatIndex + 1) + " of " + savedLesson.beats.length
            : "Your saved lesson is ready.";
    }

    if (dashboardHistoryList) {
        dashboardHistoryList.replaceChildren();
        const records = activeProfile.assessments.slice(0, 5);
        if (dashboardHistoryEmpty) dashboardHistoryEmpty.hidden = records.length > 0;
        if (dashboardHistoryEmpty && records.length === 0) {
            dashboardHistoryEmpty.textContent = "Your saved results and practice attempts will appear here.";
        }
        records.forEach(function (record) {
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.className = "dashboard-history-btn";
            button.textContent = record.lessonTitle + " — " + record.overallScore + "/100" +
                (record.completed ? "" : " (incomplete)");
            button.addEventListener("click", function () { showProfileAssessmentHistory(record); });
            item.appendChild(button);
            dashboardHistoryList.appendChild(item);
        });
    }
    renderCurriculumPaths();
    populateGuidedPracticeTasks();
}

async function requestLearning(kind, payload) {
    let response;
    try {
        response = await fetch("/api/teach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.assign({ kind: kind }, payload))
        });
    } catch (error) {
        error.code = "ai_connection_error";
        throw error;
    }
    let data;
    try {
        data = await response.json();
    } catch (error) {
        error.code = "ai_invalid_response";
        throw error;
    }
    if (!response.ok) {
        const requestError = new Error(data && data.error && data.error.message || "Aureus could not complete this request.");
        requestError.code = data && data.error && data.error.code || "ai_upstream_error";
        throw requestError;
    }
    return data;
}

function setFieldError(input, errorElement, message) {
    input.setCustomValidity(message);
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = "Error: " + message;
    errorElement.hidden = false;
    const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (descriptions.indexOf(errorElement.id) === -1) descriptions.push(errorElement.id);
    input.setAttribute("aria-describedby", descriptions.join(" "));
    input.reportValidity();
}

function clearFieldError(input, errorElement) {
    input.setCustomValidity("");
    input.setAttribute("aria-invalid", "false");
    errorElement.hidden = true;
    errorElement.textContent = "";
    const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/)
        .filter(function (id) { return id && id !== errorElement.id; });
    if (descriptions.length) input.setAttribute("aria-describedby", descriptions.join(" "));
    else input.removeAttribute("aria-describedby");
}

function learningRequestErrorMessage(error, recoveryText) {
    const code = error && error.code || "ai_upstream_error";
    const recovery = recoveryText || "Your information is still on this page.";
    const messages = {
        ai_timeout: "Aureus took longer than expected.",
        ai_connection_error: "Aureus couldn't connect. Check your internet connection.",
        ai_invalid_response: "Aureus couldn't finish its reply.",
        ai_empty_response: "Aureus couldn't finish its reply.",
        ai_rate_limited: "Aureus is busy right now. Wait a moment.",
        ai_configuration_error: "Aureus's learning service is temporarily unavailable.",
        ai_upstream_error: "Aureus's learning service is temporarily unavailable.",
        server_misconfigured: "Aureus's learning service is temporarily unavailable.",
        bad_request: "Please check what you entered.",
        ai_request_error: "Please check what you entered.",
        input_too_long: "That message is too long. Keep it under 1,200 characters.",
        code_too_long: "That code is too long. Keep it under 8,000 characters.",
        material_too_large: "That material is too long. Keep it under 20,000 characters."
    };
    const message = messages[code] || "Aureus couldn't finish this request.";
    return message + " " + recovery + " Please try again.";
}

function isGeneratedLessonResponse(data) {
    return !!(data && typeof data.title === "string" && typeof data.objective === "string" &&
        Array.isArray(data.sections) && data.sections.length >= 2 && data.sections.length <= 3 &&
        data.sections.every(function (section) {
            return section && typeof section.title === "string" &&
                typeof section.explanation === "string" &&
                typeof section.example_code === "string" &&
                typeof section.example_output === "string" &&
                typeof section.question === "string" &&
                typeof section.expected_answer === "string" &&
                typeof section.exercise === "string" &&
                typeof section.solution_code === "string" &&
                Array.isArray(section.criteria) && section.criteria.length > 0 &&
                Array.isArray(section.rubric) && section.rubric.length > 0;
        }));
}

function getMaterialsJobStorageKey() {
    const profileKey = activeProfile && activeProfile.normalizedName
        ? encodeURIComponent(activeProfile.normalizedName)
        : "anonymous";
    return "aureus-material-job-v1:" + profileKey;
}

function loadMaterialsJob() {
    try {
        const saved = JSON.parse(sessionStorage.getItem(getMaterialsJobStorageKey()) || "null");
        if (!saved || typeof saved.submissionId !== "string" ||
            !/^[a-zA-Z0-9-]{20,80}$/.test(saved.submissionId)) return null;
        if (saved.jobId !== undefined &&
            (typeof saved.jobId !== "string" || !/^[a-zA-Z0-9-]{20,80}$/.test(saved.jobId))) return null;
        return {
            submissionId: saved.submissionId,
            jobId: saved.jobId || "",
            startedAt: Number.isFinite(saved.startedAt) ? saved.startedAt : Date.now()
        };
    } catch (error) {
        console.error("Aureus could not restore material job status", { errorName: error && error.name });
        return null;
    }
}

function saveMaterialsJob(job) {
    materialsActiveJob = job;
    try {
        sessionStorage.setItem(getMaterialsJobStorageKey(), JSON.stringify(job));
        return true;
    } catch (error) {
        console.error("Aureus could not save material job status", { errorName: error && error.name });
        return false;
    }
}

function clearMaterialsJob() {
    materialsActiveJob = null;
    try {
        sessionStorage.removeItem(getMaterialsJobStorageKey());
    } catch (error) {
        console.error("Aureus could not clear material job status", { errorName: error && error.name });
    }
}

function openMaterialsView() {
    generatedSectionData = null;
    lessonGenerationSequence += 1;
    materialsGenerationSequence += 1;
    materialsJobPollSequence += 1;
    if (materialsJobPollTimer) {
        clearTimeout(materialsJobPollTimer);
        materialsJobPollTimer = null;
    }
    const form = document.getElementById("materials-form-card");
    const title = document.querySelector("#materials-view .feature-header h1");
    const button = document.getElementById("generate-material-lesson-btn");
    const savedJob = materialsActiveJob || loadMaterialsJob();
    materialsActiveJob = savedJob;
    if (form) form.hidden = false;
    if (generatedSectionsEl) generatedSectionsEl.hidden = true;
    if (title) title.textContent = "Study my materials";
    if (!savedJob) {
        if (materialsStatusEl) materialsStatusEl.textContent = "";
        if (materialsTextInput) materialsTextInput.value = "";
        if (button) {
            button.disabled = false;
            button.textContent = "Analyze and create lesson sections";
        }
    } else if (savedJob.jobId) {
        if (materialsStatusEl) materialsStatusEl.textContent = "Resuming status checks for your saved lesson job...";
        if (button) {
            button.disabled = true;
            button.textContent = "Preparing lesson...";
        }
    } else {
        if (materialsStatusEl) materialsStatusEl.textContent = "A submission was started but not confirmed. Add your notes if needed, then retry safely; Aureus will reuse the same job ID.";
        if (button) {
            button.disabled = false;
            button.textContent = "Retry submission safely";
        }
    }
    if (materialsTextInput && materialsTextErrorEl) clearFieldError(materialsTextInput, materialsTextErrorEl);
    if (!savedJob && materialsFileInput) materialsFileInput.value = "";
    switchView("materials-view");
    if (savedJob && savedJob.jobId) {
        pollMaterialJob(savedJob.jobId, materialsGenerationSequence, savedJob.startedAt);
    }
}

function startSelectedLesson() {
    const lesson = findLessonById(lessonSelect.value);
    if (!lesson) {
        lessonSelect.setAttribute("aria-invalid", "true");
        lessonObjectiveEl.textContent = "Choose a lesson from the list before starting.";
        lessonSelect.setCustomValidity("Choose a lesson before starting.");
        lessonSelect.reportValidity();
        return;
    }
    lessonSelect.setCustomValidity("");
    lessonSelect.setAttribute("aria-invalid", "false");
    startFreshClassroom(lesson, "curriculum");
}

function resumeSavedSession() {
    const saved = activeProfile && activeProfile.currentSession;
    if (saved && restoreSession(saved)) return;
    if (dashboardHistoryEmpty) dashboardHistoryEmpty.textContent = "That saved lesson could not be restored. Choose an available lesson or practice challenge instead.";
}

function returnToDashboard() {
    if (state.isThinking) {
        setStatusText("Wait for Aureus to finish the current request before leaving the classroom.");
        return;
    }
    if (state.lessonStarted && !state.lessonCompleted && !state.isPaused) pauseClassroom();
    else if (state.isSpeaking) stopSpeech();
    if (state.lessonStarted) saveSessionNow();
    lessonGenerationSequence += 1;
    practiceGenerationSequence += 1;
    materialsGenerationSequence += 1;
    liveCoachSequence += 1;
    if (liveCoachTimer) {
        clearTimeout(liveCoachTimer);
        liveCoachTimer = null;
    }
    switchView("dashboard-view");
}

function changeStudent() {
    if (state.isThinking) {
        setStatusText("Wait for Aureus to finish the current request before changing students.");
        return;
    }
    stopSpeech();
    cancelAutoAdvance();
    liveCoachSequence += 1;
    if (liveCoachTimer) {
        clearTimeout(liveCoachTimer);
        liveCoachTimer = null;
    }
    if (liveCoachTimer) clearTimeout(liveCoachTimer);
    liveCoachSequence += 1;
    activeProfile = null;
    activeLessonKind = "curriculum";
    if (liveCoachToggle) liveCoachToggle.checked = false;
    lessonGenerationSequence += 1;
    practiceGenerationSequence += 1;
    materialsGenerationSequence += 1;
    state.lessonStarted = false;
    state.sessionId = null;
    state.currentBeatIndex = -1;
    state.lastRequest = null;
    state.isThinking = false;
    document.getElementById("welcome-form").reset();
    lessonSelect.value = "";
    updateLessonDetails();
    switchView("welcome-view");
}

function startGuidedPractice() {
    const task = GUIDED_PRACTICE_TASKS.find(function (item) { return item.id === guidedTaskSelect.value; });
    if (!task) {
        if (practiceStatusEl) practiceStatusEl.textContent = "Choose a practice challenge first.";
        return;
    }
    if (practiceStatusEl) practiceStatusEl.textContent = "";
    const lesson = makePracticeLesson(task, "guided");
    startFreshClassroom(storeGeneratedLesson(lesson, "practice"), "practice");
}

async function createCustomPractice() {
    const problem = customProblemInput.value.trim();
    if (!problem) {
        setFieldError(customProblemInput, customProblemErrorEl, "Describe the Python problem you want to solve.");
        return;
    }
    if (problem.length > 1200) {
        setFieldError(customProblemInput, customProblemErrorEl, "Keep your description under 1,200 characters.");
        return;
    }
    clearFieldError(customProblemInput, customProblemErrorEl);
    const button = document.getElementById("create-custom-practice-btn");
    const requestId = ++practiceGenerationSequence;
    button.disabled = true;
    if (practiceStatusEl) practiceStatusEl.textContent = "Aureus is turning your description into a clear coding task...";
    try {
        const difficulty = guidedDifficultySelect.value || "beginner";
        const task = await requestLearning("create_practice_task", { problem: problem, difficulty: difficulty });
        if (requestId !== practiceGenerationSequence || state.currentView !== "practice-view") return;
        if (!task || !task.exercise || !task.solution_code || !Array.isArray(task.rubric) || !task.rubric.length) {
            const responseError = new Error("Aureus received an incomplete task.");
            responseError.code = "ai_invalid_response";
            throw responseError;
        }
        const lesson = makePracticeLesson(Object.assign({}, task, { difficulty: difficulty }), "custom");
        startFreshClassroom(storeGeneratedLesson(lesson, "practice"), "practice");
    } catch (error) {
        if (requestId !== practiceGenerationSequence || state.currentView !== "practice-view") return;
        if (practiceStatusEl) {
            practiceStatusEl.textContent = learningRequestErrorMessage(error, "Your problem description is still in the box.");
        }
        console.error("Aureus could not create a custom practice task", { code: error.code });
    } finally {
        if (requestId === practiceGenerationSequence) button.disabled = false;
    }
}

async function readLearningMaterialFile() {
    const file = materialsFileInput.files && materialsFileInput.files[0];
    if (!file) return;
    const extension = file.name.toLowerCase().split(".").pop();
    if (["txt", "md", "csv"].indexOf(extension) === -1) {
        materialsFileInput.value = "";
        materialsStatusEl.textContent = "This lightweight version accepts .txt, .md, and .csv files. For PDF or Word documents, paste the relevant text instead.";
        return;
    }
    if (file.size > 200 * 1024) {
        materialsFileInput.value = "";
        materialsStatusEl.textContent = "That file is over 200 KB. Choose a smaller file or paste a shorter excerpt.";
        return;
    }
    try {
        const text = await file.text();
        if (text.length > 20000) {
            materialsFileInput.value = "";
            materialsStatusEl.textContent = "This file contains more than 20,000 characters. Choose a shorter excerpt.";
            return;
        }
        materialsTextInput.value = text;
        clearFieldError(materialsTextInput, materialsTextErrorEl);
        materialsStatusEl.textContent = "Loaded " + file.name + ". Review the text, then create lesson sections.";
    } catch (error) {
        materialsFileInput.value = "";
        materialsStatusEl.textContent = "Aureus couldn't read that text file. Try another UTF-8 text file or paste the notes.";
        console.error("Aureus could not read learning material", { errorName: error && error.name });
    }
}

async function generateMaterialSections() {
    if (materialsJobSubmitting) return;
    if (materialsActiveJob && materialsActiveJob.jobId) {
        const requestId = ++materialsGenerationSequence;
        const button = document.getElementById("generate-material-lesson-btn");
        button.disabled = true;
        button.textContent = "Checking lesson status...";
        pollMaterialJob(materialsActiveJob.jobId, requestId, materialsActiveJob.startedAt);
        return;
    }

    const materialsText = materialsTextInput.value.trim();
    if (!materialsText) {
        setFieldError(materialsTextInput, materialsTextErrorEl, "Paste notes or choose a supported text file.");
        return;
    }
    clearFieldError(materialsTextInput, materialsTextErrorEl);
    if (materialsText.length > 20000) {
        setFieldError(materialsTextInput, materialsTextErrorEl, "Keep your learning material under 20,000 characters.");
        return;
    }
    const button = document.getElementById("generate-material-lesson-btn");
    const requestId = ++materialsGenerationSequence;
    if (materialsJobPollTimer) {
        clearTimeout(materialsJobPollTimer);
        materialsJobPollTimer = null;
    }
    const submissionId = materialsActiveJob && materialsActiveJob.submissionId
        ? materialsActiveJob.submissionId
        : createSessionId();
    const startedAt = materialsActiveJob && Number.isFinite(materialsActiveJob.startedAt)
        ? materialsActiveJob.startedAt
        : Date.now();
    const stored = saveMaterialsJob({ submissionId: submissionId, jobId: "", startedAt: startedAt });
    materialsJobSubmitting = true;
    button.disabled = true;
    button.textContent = "Starting lesson preparation...";
    const form = document.getElementById("materials-form-card");
    if (form) form.setAttribute("aria-busy", "true");
    materialsStatusEl.textContent = "Aureus is starting lesson preparation. This may take a moment...";
    if (!stored) {
        materialsStatusEl.textContent += " Keep this tab open; this browser could not save the job ID for refresh recovery.";
    }
    try {
        const response = await fetch("/api/material-jobs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ materialsText: materialsText, submissionId: submissionId })
        });
        let data;
        try {
            data = await response.json();
        } catch (error) {
            throw Object.assign(new Error("Aureus couldn't start lesson preparation."), { code: "ai_invalid_response" });
        }
        if (!response.ok || !data.jobId) {
            throw Object.assign(new Error(data && data.error && data.error.message || "Aureus couldn't start lesson preparation."),
                { code: data && data.error && data.error.code || "queue_unavailable" });
        }
        const activeJob = {
            submissionId: submissionId,
            jobId: data.jobId,
            startedAt: startedAt
        };
        saveMaterialsJob(activeJob);
        if (state.currentView !== "materials-view") return;
        button.textContent = "Preparing lesson...";
        materialsStatusEl.textContent = "Your material is queued. Aureus is preparing the complete lesson...";
        pollMaterialJob(data.jobId, materialsGenerationSequence, startedAt);
    } catch (error) {
        if (error && (error.code === "bad_request" || error.code === "material_too_large")) {
            clearMaterialsJob();
        }
        console.error("Aureus could not submit material for lesson generation", { code: error && error.code });
        if (requestId === materialsGenerationSequence && state.currentView === "materials-view") {
            materialsStatusEl.textContent = learningRequestErrorMessage(error, "Your notes are still in the box. Retrying reuses the same submission ID.");
            button.disabled = false;
            button.textContent = "Retry submission safely";
            if (form) form.setAttribute("aria-busy", "false");
        }
    } finally {
        materialsJobSubmitting = false;
    }
}

async function pollMaterialJob(jobId, requestId, startedAt) {
    const pollSequence = ++materialsJobPollSequence;
    materialsJobStartedAt = Number.isFinite(startedAt) ? startedAt : Date.now();
    const button = document.getElementById("generate-material-lesson-btn");
    const form = document.getElementById("materials-form-card");
    const maxPollingDurationMs = 10 * 60 * 1000;
    const pollIntervalMs = 3000;

    async function check() {
        if (requestId !== materialsGenerationSequence || pollSequence !== materialsJobPollSequence ||
            state.currentView !== "materials-view") return;
        if (Date.now() - materialsJobStartedAt >= maxPollingDurationMs) {
            materialsStatusEl.textContent = "Lesson preparation is taking longer than expected. Your job is still saved; choose Check status again to continue without submitting another job.";
            if (button) {
                button.disabled = false;
                button.textContent = "Check status again";
            }
            if (form) form.setAttribute("aria-busy", "false");
            materialsJobPollTimer = null;
            return;
        }
        let timeout;
        try {
            const controller = new AbortController();
            timeout = setTimeout(function () { controller.abort(); }, 10000);
            const response = await fetch("/api/material-jobs?jobId=" + encodeURIComponent(jobId), {
                cache: "no-store",
                signal: controller.signal
            });
            let job;
            try {
                job = await response.json();
            } catch (error) {
                throw new Error("Aureus couldn't read the lesson preparation status.");
            }
            if (!response.ok) throw new Error(job && job.error && job.error.message || "Aureus couldn't check lesson preparation.");

            if (job.status === "completed") {
                if (!isGeneratedLessonResponse(job.lesson)) {
                    materialsStatusEl.textContent = "Aureus finished processing but the lesson content was incomplete. Your notes are still in the box; choose Try again to prepare another lesson.";
                    clearMaterialsJob();
                    if (button) {
                        button.disabled = false;
                        button.textContent = "Try again";
                    }
                    if (form) form.setAttribute("aria-busy", "false");
                    materialsJobPollTimer = null;
                    return;
                }
                if (form) form.hidden = true;
                showGeneratedSectionOptions(job.lesson, "materials-" + jobId, "generated");
                materialsStatusEl.textContent = "Your lesson is ready. Choose a section to begin.";
                clearMaterialsJob();
                if (button) {
                    button.disabled = false;
                    button.textContent = "Analyze and create lesson sections";
                }
                if (form) form.setAttribute("aria-busy", "false");
                materialsJobPollTimer = null;
                return;
            }
            if (job.status === "failed") {
                materialsStatusEl.textContent = (typeof job.message === "string" && job.message.trim()
                    ? job.message
                    : "Aureus couldn't prepare this lesson.") +
                    " Your notes are still in the box. Review them, then choose Try again.";
                clearMaterialsJob();
                if (button) {
                    button.disabled = false;
                    button.textContent = "Try again";
                }
                if (form) form.setAttribute("aria-busy", "false");
                materialsJobPollTimer = null;
                return;
            }
            if (job.status === "processing") {
                materialsStatusEl.textContent = "Processing your material and writing the lesson sections...";
            } else if (job.status === "queued") {
                materialsStatusEl.textContent = "Your lesson is queued. Aureus will begin processing it shortly...";
            } else {
                throw new Error("Aureus returned an unknown lesson preparation status.");
            }
        } catch (error) {
            if (requestId !== materialsGenerationSequence || pollSequence !== materialsJobPollSequence) return;
            console.error("Aureus material job status check failed", { errorName: error && error.name });
            materialsStatusEl.textContent = "Aureus couldn't check the saved job because of a connection problem. It will retry the status check; no new job will be submitted.";
        } finally {
            if (timeout) clearTimeout(timeout);
        }
        if (requestId === materialsGenerationSequence && pollSequence === materialsJobPollSequence &&
            state.currentView === "materials-view") {
            materialsJobPollTimer = setTimeout(check, pollIntervalMs);
        }
    }
    if (button) {
        button.disabled = true;
        button.textContent = "Preparing lesson...";
    }
    if (form) form.setAttribute("aria-busy", "true");
    check();
}

function makePracticeLesson(task, mode) {
    const id = "practice-" + mode + "-" + createSessionId();
    const concepts = boundedStrings(task.concepts, 6, 160);
    const objective = task.objective || "Practice the concepts needed to solve this Python problem.";
    const exercise = task.exercise || "";
    return normalizeDynamicLesson({
        lesson_id: id,
        title: task.title || "Python practice",
        objective: objective,
        beats: [
            {
                beat_id: "intro",
                phase: "introduction",
                speech_text: "Let's work on a " + (task.difficulty || "guided") + " coding challenge. " + objective +
                    (concepts.length ? " You may use: " + concepts.join(", ") + "." : ""),
                visual_actions: [
                    { type: "show_title", text: task.title || "Python practice" },
                    { type: "show_explanation", text: objective + (concepts.length ? "\nConcepts: " + concepts.join(", ") : "") }
                ]
            },
            {
                beat_id: "exercise",
                phase: "exercise",
                expected_mode: "code",
                code_task: {
                    language: "python",
                    exercise_id: id + "-exercise",
                    exercise: exercise,
                    starter_code: typeof task.starter_code === "string" ? task.starter_code : "",
                    solution_code: typeof task.solution_code === "string" ? task.solution_code : "",
                    rubric: boundedStrings(task.rubric, 8, 200)
                },
                speech_text: "Read the requirements, then solve the problem in the editor. Ask for a hint when you need one. Your code is reviewed by AI and is not executed.",
                visual_actions: [{ type: "show_exercise", text: exercise }]
            },
            {
                beat_id: "summary",
                phase: "review",
                speech_text: "This practice challenge is complete. Review the feedback, then return to the dashboard for another problem.",
                visual_actions: [{ type: "show_summary", text: "Practice complete. Aureus reviewed your submission without running it." }]
            }
        ]
    });
}

function storeGeneratedLesson(lesson, kind) {
    const normalized = normalizeDynamicLesson(lesson);
    if (!normalized || !activeProfile) throw new Error("Aureus couldn't save this generated lesson.");
    activeProfile.generatedLessons = activeProfile.generatedLessons.filter(function (entry) {
        return entry && entry.lesson && entry.lesson.lesson_id !== normalized.lesson_id;
    });
    activeProfile.generatedLessons.unshift({ kind: kind, lesson: normalized });
    activeProfile.generatedLessons = activeProfile.generatedLessons.slice(0, MAX_STORED_ASSESSMENTS);
    persistActiveProfile();
    return normalized;
}

function archiveInterruptedSession(saved) {
    const lesson = saved && findLessonById(saved.lessonId);
    if (!lesson || !saved.sessionId || !activeProfile) return;
    const assessment = normalizeAssessmentState(saved.assessment);
    const participation = assessment.participation;
    const understanding = assessment.understanding;
    const coding = assessment.coding;
    const practiceOnly = saved.lessonKind === "practice";
    const participationPoints = practiceOnly ? 0 : getParticipationPoints(participation);
    const understandingPoints = practiceOnly || !understanding.attempted ? 0 : weightedPoints(understanding.score, 30);
    const codingPoints = !coding.attempted ? 0 : practiceOnly ? Math.round(coding.score) : weightedPoints(coding.score, 60);
    const record = {
        sessionId: saved.sessionId,
        lessonId: lesson.lesson_id,
        lessonTitle: lesson.title,
        lessonKind: practiceOnly ? "practice" : saved.lessonKind === "generated" ? "generated" : "curriculum",
        completed: false,
        lessonEnded: false,
        updatedAt: new Date().toISOString(),
        overallScore: Math.round(participationPoints + understandingPoints + codingPoints),
        categories: {
            participation: {
                earned: participationPoints,
                possible: practiceOnly ? 0 : 10,
                attempted: participation.messageCount > 0,
                evidence: participation.messageCount + " student interaction(s); " +
                    (participation.understandingAttempted ? "quick check attempted" : "quick check not attempted") + "; " +
                    (participation.codeAttempted ? "code submitted" : "no code submitted")
            },
            understanding: Object.assign({}, understanding, { earned: understandingPoints, possible: practiceOnly ? 0 : 30 }),
            coding: Object.assign({}, coding, { earned: codingPoints, possible: practiceOnly ? 100 : 60 })
        }
    };
    const index = activeProfile.assessments.findIndex(function (item) { return item.sessionId === record.sessionId; });
    if (index === -1) activeProfile.assessments.unshift(record);
    else activeProfile.assessments[index] = record;
    activeProfile.assessments = activeProfile.assessments.slice(0, MAX_STORED_ASSESSMENTS);
    persistActiveProfile();
}

function startFreshClassroom(lesson, kind) {
    if (!lesson || !activeProfile) return;
    if (state.lessonStarted && state.sessionId) saveAssessmentRecord();
    else if (activeProfile.currentSession && activeProfile.currentSession.completed !== true &&
        activeProfile.currentSession.sessionId !== state.sessionId) {
        archiveInterruptedSession(activeProfile.currentSession);
    }
    stopSpeech();
    cancelAutoAdvance();
    activeLesson = lesson;
    activeLessonKind = kind || "curriculum";
    updateLessonDetails();
    state.lessonStarted = false;
    state.lessonCompleted = false;
    state.currentBeatIndex = -1;
    state.currentView = "dashboard-view";
    state.isThinking = false;
    state.isPaused = false;
    state.awaitingLessonAnswer = false;
    state.responseAnswerPending = false;
    state.pendingAssessmentAdvance = false;
    state.pendingActivityChangeConfirmation = false;
    state.pendingActivitySkipAdvance = false;
    state.activeActivity = null;
    state.sessionId = null;
    state.lastRequest = null;
    state.lastActions = null;
    state.conversation = [];
    state.lastStudentAnswer = "";
    state.assessment = createAssessmentState();
    questionInput.value = "";
    codeQuestionInput.value = "";
    codeEditor.value = "";
    if (liveCoachFeedbackEl) liveCoachFeedbackEl.hidden = true;
    setProgress();
    switchView("classroom-view");
}

function showGeneratedSectionOptions(generated, sourceId, sourceLabel) {
    generatedSectionData = { title: generated.title, objective: generated.objective, sections: generated.sections, sourceId: sourceId };
    const heading = document.getElementById("generated-sections-title");
    if (heading) heading.textContent = generated.title + " — choose a section";
    generatedSectionListEl.replaceChildren();
    generated.sections.forEach(function (section, index) {
        const card = document.createElement("article");
        card.className = "generated-section-card";
        const title = document.createElement("h3");
        title.textContent = "Section " + (index + 1) + ": " + section.title;
        const summary = document.createElement("p");
        summary.textContent = section.explanation.slice(0, 360);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "hero-btn";
        button.textContent = "Start this section";
        button.addEventListener("click", function () {
            const lesson = buildGeneratedSectionLesson(generatedSectionData, section, sourceId);
            startFreshClassroom(storeGeneratedLesson(lesson, sourceLabel), sourceLabel);
        });
        card.appendChild(title);
        card.appendChild(summary);
        card.appendChild(button);
        generatedSectionListEl.appendChild(card);
    });
    generatedSectionsEl.hidden = false;
}

async function generateTopicSections(topic, level) {
    const requestId = ++lessonGenerationSequence;
    const status = document.getElementById("materials-status");
    const form = document.getElementById("materials-form-card");
    const title = document.querySelector("#materials-view .feature-header h1");
    if (status) status.textContent = "Aureus is preparing short lesson sections...";
    if (form) form.hidden = false;
    generatedSectionData = null;
    if (generatedSectionsEl) generatedSectionsEl.hidden = true;
    if (title) title.textContent = topic.title;
    switchView("materials-view");
    try {
        const generated = await requestLearning("generate_lesson", {
            topic: topic.title,
            objective: topic.objective,
            level: level
        });
        if (requestId !== lessonGenerationSequence) return;
        if (!isGeneratedLessonResponse(generated)) {
            const responseError = new Error("Aureus received incomplete lesson sections.");
            responseError.code = "ai_invalid_response";
            throw responseError;
        }
        if (form) form.hidden = true;
        showGeneratedSectionOptions(generated, "curriculum-" + topic.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), "generated");
        if (status) status.textContent = "Choose one of the generated sections to begin.";
    } catch (error) {
        if (requestId !== lessonGenerationSequence) return;
        if (status) {
            status.textContent = learningRequestErrorMessage(error, "Your chosen topic is still available from the dashboard.");
        }
        console.error("Aureus could not generate a curriculum lesson", { code: error.code });
    }
}

function normalizeStudentName(name) {
    return name.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}

function normalizeVoicePreferences(preferences) {
    const source = preferences && typeof preferences === "object" ? preferences : {};
    const rate = source.rate;
    const pitch = source.pitch;
    return {
        voiceURI: typeof source.voiceURI === "string" ? source.voiceURI.slice(0, 500) : "",
        name: typeof source.name === "string" ? source.name.slice(0, 200) : "",
        lang: typeof source.lang === "string" ? source.lang.slice(0, 40) : "",
        rate: Number.isFinite(rate) ? Math.min(1.3, Math.max(0.7, rate)) : DEFAULT_VOICE_RATE,
        pitch: Number.isFinite(pitch) ? Math.min(2, Math.max(0.5, pitch)) : DEFAULT_VOICE_PITCH
    };
}

function studentProfileStorageKey(normalizedName) {
    return STUDENT_PROFILE_STORAGE_PREFIX + encodeURIComponent(normalizedName);
}

function createStudentProfile(name, normalizedName) {
    return {
        version: 1,
        name: name,
        normalizedName: normalizedName,
        currentSession: null,
        assessments: [],
        generatedLessons: [],
        liveCoachEnabled: false,
        voicePreferences: normalizeVoicePreferences()
    };
}

function loadOrCreateStudentProfile(name) {
    const normalizedName = normalizeStudentName(name);
    const key = studentProfileStorageKey(normalizedName);
    let raw;
    try {
        raw = localStorage.getItem(key);
        if (raw) {
            const profile = JSON.parse(raw);
            if (!profile || profile.version !== 1 || profile.normalizedName !== normalizedName ||
                !Array.isArray(profile.assessments)) {
                throw new Error("Saved student progress has an unsupported format.");
            }
            if (!Array.isArray(profile.generatedLessons)) profile.generatedLessons = [];
            if (typeof profile.liveCoachEnabled !== "boolean") profile.liveCoachEnabled = false;
            profile.voicePreferences = normalizeVoicePreferences(profile.voicePreferences);
            return profile;
        }

        const profile = createStudentProfile(name.trim(), normalizedName);
        const legacyRaw = localStorage.getItem(LEGACY_SESSION_STORAGE_KEY);
        if (legacyRaw) {
            const legacySession = JSON.parse(legacyRaw);
            if (legacySession && normalizeStudentName(legacySession.studentName || "") === normalizedName) {
                profile.currentSession = legacySession;
            }
        }
        return profile;
    } catch (error) {
        console.error("Aureus could not load student progress", { errorName: error && error.name });
        throw new Error("Saved progress could not be read in this browser. You can try another name or clear this browser's Aureus data.");
    }
}

function persistActiveProfile() {
    if (!activeProfile) throw new Error("No local student profile is active.");
    try {
        localStorage.setItem(studentProfileStorageKey(activeProfile.normalizedName), JSON.stringify(activeProfile));
    } catch (error) {
        console.error("Aureus could not save student progress", { errorName: error && error.name });
        setStatusText("Aureus couldn't save progress in this browser. Check available browser storage.");
        throw error;
    }
}

function createAssessmentState() {
    return {
        participation: { messageCount: 0, understandingAttempted: false, codeAttempted: false },
        understanding: { attempted: false, status: "not_attempted", score: 0, answer: "", feedback: "", strengths: [], weaknesses: [], recommendations: [], attempts: [] },
        coding: { attempted: false, score: 0, verdict: "not_attempted", code: "", feedback: "", strengths: [], weaknesses: [], recommendations: [], attempts: [] }
    };
}

function createSessionId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function normalizeAssessmentState(saved) {
    const assessment = createAssessmentState();
    if (!saved || typeof saved !== "object") return assessment;

    if (saved.participation && typeof saved.participation === "object") {
        assessment.participation.messageCount = Number.isInteger(saved.participation.messageCount)
            ? Math.max(0, saved.participation.messageCount)
            : 0;
        assessment.participation.understandingAttempted = saved.participation.understandingAttempted === true;
        assessment.participation.codeAttempted = saved.participation.codeAttempted === true;
    }

    ["understanding", "coding"].forEach(function (category) {
        const source = saved[category];
        if (!source || typeof source !== "object") return;
        assessment[category].attempted = source.attempted === true;
        assessment[category].score = Number.isFinite(source.score) ? Math.max(0, Math.min(100, source.score)) : 0;
        ["status", "verdict", "answer", "code", "feedback"].forEach(function (key) {
            if (typeof source[key] === "string" && Object.prototype.hasOwnProperty.call(assessment[category], key)) {
                assessment[category][key] = source[key];
            }
        });
        ["strengths", "weaknesses", "recommendations", "attempts"].forEach(function (key) {
            if (Array.isArray(source[key]) && Object.prototype.hasOwnProperty.call(assessment[category], key)) {
                assessment[category][key] = source[key].slice(-10);
            }
        });
    });
    return assessment;
}

function getCurrentActivity() {
    const beat = activeLesson.beats[state.currentBeatIndex] || {};
    const codeTask = beat.code_task || null;
    return {
        id: beat.activity_id || (codeTask && codeTask.exercise_id) || beat.beat_id || "lesson",
        type: codeTask ? "coding_exercise" : (beat.expects_spoken_answer ? "understanding_question" : "lesson_step"),
        prompt: codeTask ? codeTask.exercise : (beat.question_text || beat.speech_text || ""),
        expected_answer: beat.expected_answer || "",
        assessment_criteria: codeTask ? codeTask.rubric || [] : beat.assessment_criteria || [],
        exercise_id: codeTask && codeTask.exercise_id || "",
        code_task: codeTask
    };
}

function getActiveAttemptCount() {
    const activity = state.activeActivity || getCurrentActivity();
    if (activity.type === "understanding_question") return state.assessment.understanding.attempts.length;
    if (activity.type === "coding_exercise") return state.assessment.coding.attempts.length;
    return 0;
}

function syncActivityControls() {
    const controls = document.getElementById("activity-controls");
    const skipButton = document.getElementById("skip-activity-btn");
    const correctionButton = document.getElementById("show-correction-btn");
    if (!controls || !skipButton || !correctionButton) return;
    const activity = state.activeActivity || getCurrentActivity();
    const isAssessmentActivity = activity.type === "understanding_question" || activity.type === "coding_exercise";
    const canAct = isAssessmentActivity && !state.isThinking && !state.lastRequest &&
        !state.pendingActivityChangeConfirmation && !state.pendingActivitySkipAdvance &&
        !state.pendingAssessmentAdvance;
    skipButton.hidden = !canAct;
    correctionButton.hidden = !canAct || getActiveAttemptCount() < 4;
    controls.hidden = !canAct;
}

// ===== STATE =====
const state = {
    currentBeatIndex: -1,
    isSpeaking: false,
    isThinking: false,
    lessonStarted: false,
    autoAdvanceTimer: null,
    lastSpeechText: "",
    lastActions: null,
    speechToken: 0,
    beatFinished: false,
    studentName: "",
    awaitingLessonAnswer: false,
    isPaused: false,
    currentView: "welcome-view",
    lessonCompleted: false,
    activeSpeech: null,
    pausedSpeech: null,
    pendingResponseSpeech: null,
    pendingBeatIndex: null,
    conversation: [],
    lastRequest: null,
    responseAnswerPending: false,
    sessionId: null,
    assessment: createAssessmentState(),
    lastStudentAnswer: "",
    pendingAssessmentAdvance: false,
    activeActivity: null,
    pendingActivityChangeConfirmation: false,
    pendingActivitySkipAdvance: false
};

// ===== DOM REFERENCES =====
const canvasEl = document.getElementById("teaching-canvas");
const statusEl = document.getElementById("status-text");
const questionInput = document.getElementById("question-input");
const sendBtn = document.getElementById("send-btn");
const micBtn = document.getElementById("mic-btn");
const pauseBtn = document.getElementById("pause-btn");
const resumeBtn = document.getElementById("resume-btn");
const teacherStatusEl = document.getElementById("teacher-status");
const progressLabelEl = document.getElementById("progress-label");
const textModeContainer = document.getElementById("text-mode-container");
const codeModeContainer = document.getElementById("code-mode-container");
const codeEditor = document.getElementById("code-editor");
const submitCodeBtn = document.getElementById("submit-code-btn");
const codeQuestionInput = document.getElementById("code-question-input");
const sendCodeQuestionBtn = document.getElementById("send-code-question-btn");
const connectionErrorEl = document.getElementById("connection-error");
const connectionErrorMessageEl = document.getElementById("connection-error-message");
const retryRequestBtn = document.getElementById("retry-request-btn");
const lessonSelect = document.getElementById("lesson-topic");
const lessonTitleEl = document.getElementById("lesson-title");
const lessonObjectiveEl = document.getElementById("lesson-objective");
const resultsLessonSummaryEl = document.getElementById("results-lesson-summary");
const resultsScoreEl = document.getElementById("results-score");
const resultsCategoriesEl = document.getElementById("results-categories");
const resultsFeedbackEl = document.getElementById("results-feedback");
const resultsHistoryEl = document.getElementById("results-history");
const resultsHistoryListEl = document.getElementById("results-history-list");
const skipActivityBtn = document.getElementById("skip-activity-btn");
const showCorrectionBtn = document.getElementById("show-correction-btn");
const dashboardWelcomeEl = document.getElementById("dashboard-welcome");
const resumeSessionCard = document.getElementById("resume-session-card");
const resumeSessionDescription = document.getElementById("resume-session-description");
const dashboardHistoryList = document.getElementById("dashboard-history-list");
const dashboardHistoryEmpty = document.getElementById("dashboard-history-empty");
const guidedDifficultySelect = document.getElementById("guided-difficulty");
const guidedTaskSelect = document.getElementById("guided-task");
const customProblemInput = document.getElementById("custom-problem");
const customProblemErrorEl = document.getElementById("custom-problem-error");
const practiceStatusEl = document.getElementById("practice-status");
const materialsFileInput = document.getElementById("materials-file");
const materialsTextInput = document.getElementById("materials-text");
const materialsTextErrorEl = document.getElementById("materials-text-error");
const materialsStatusEl = document.getElementById("materials-status");
const generatedSectionsEl = document.getElementById("generated-sections");
const generatedSectionListEl = document.getElementById("generated-section-list");
const MATERIAL_JOB_STORAGE_PREFIX = "aureus-material-job-v1:";
let materialsJobPollTimer = null;
let materialsJobPollSequence = 0;
let materialsJobStartedAt = 0;
let materialsActiveJob = null;
let materialsJobSubmitting = false;
const liveCoachToggle = document.getElementById("live-coach-toggle");
const liveCoachFeedbackEl = document.getElementById("live-coach-feedback");
const voiceSelectEl = document.getElementById("teacher-voice-select");
const voiceRateInput = document.getElementById("teacher-voice-rate");
const voiceRateValueEl = document.getElementById("teacher-voice-rate-value");
const voicePitchInput = document.getElementById("teacher-voice-pitch");
const voicePitchValueEl = document.getElementById("teacher-voice-pitch-value");
const voiceSettingsStatusEl = document.getElementById("voice-settings-status");
let activeProfile = null;

let sessionSaveTimer = null;

// ===== UTILITY & INDICATOR =====
function setTeacherStatus(text, mode) {
    if (!teacherStatusEl) return;
    teacherStatusEl.textContent = text;
    teacherStatusEl.className = "teacher-status" + (mode ? " " + mode : "");

    const indicator = document.getElementById('voice-indicator');
    if (indicator) {
        indicator.className = mode ? mode : 'idle';
    }
}

function setStatusText(text) {
    if (statusEl) statusEl.textContent = text;
}

function setProgress() {
    if (!progressLabelEl) return;
    const total = activeLesson.beats.length;
    if (state.currentBeatIndex < 0) {
        progressLabelEl.textContent = "Not started";
        return;
    }
    const current = Math.min(state.currentBeatIndex + 1, total);
    progressLabelEl.textContent = "Step " + current + " of " + total;
    syncActivityControls();
}

function syncPauseControls() {
    const showResume = state.isPaused;
    const responseSpeaking = !!(state.activeSpeech && state.activeSpeech.kind === "response");
    pauseBtn.hidden = showResume && !responseSpeaking;
    resumeBtn.hidden = !showResume || responseSpeaking;
    resumeBtn.disabled = state.isThinking || !!state.lastRequest ||
        responseSpeaking;
    resumeBtn.setAttribute("aria-label", resumeBtn.disabled ? "Wait for Aureus to finish answering" : "Resume lesson");
    pauseBtn.setAttribute("aria-label", responseSpeaking ? "Pause Aureus's answer" : "Pause lesson");
}

function sessionSnapshot() {
    return {
        version: 2,
        sessionId: state.sessionId,
        lessonId: activeLesson.lesson_id,
        lessonKind: activeLessonKind,
        studentName: state.studentName,
        currentBeatIndex: state.currentBeatIndex,
        lessonStarted: state.lessonStarted,
        completed: state.lessonCompleted,
        currentView: state.currentView,
        isPaused: state.isPaused,
        activeSpeech: state.activeSpeech,
        pausedSpeech: state.pausedSpeech,
        pendingResponseSpeech: state.pendingResponseSpeech,
        pendingBeatIndex: state.pendingBeatIndex,
        beatFinished: state.beatFinished,
        awaitingLessonAnswer: state.awaitingLessonAnswer,
        responseAnswerPending: state.responseAnswerPending,
        pendingAssessmentAdvance: state.pendingAssessmentAdvance,
        pendingActivityChangeConfirmation: state.pendingActivityChangeConfirmation,
        pendingActivitySkipAdvance: state.pendingActivitySkipAdvance,
        currentActivity: state.activeActivity || getCurrentActivity(),
        conversation: state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES),
        assessment: state.assessment,
        lastStudentAnswer: state.lastStudentAnswer,
        lastActions: state.lastActions,
        lastRequest: state.lastRequest,
        codeDraft: codeEditor ? codeEditor.value : "",
        questionDraft: questionInput ? questionInput.value : "",
        codeQuestionDraft: codeQuestionInput ? codeQuestionInput.value : ""
    };
}

function saveSessionNow() {
    if (!state.lessonStarted || !activeProfile) return false;
    try {
        activeProfile.currentSession = sessionSnapshot();
        persistActiveProfile();
        return true;
    } catch (error) {
        if (error && error.message !== "No local student profile is active.") {
            console.error("Aureus could not save classroom progress", { errorName: error && error.name });
        }
        return false;
    }
}

function queueSessionSave() {
    if (sessionSaveTimer) clearTimeout(sessionSaveTimer);
    sessionSaveTimer = setTimeout(function () {
        sessionSaveTimer = null;
        saveSessionNow();
    }, SPEECH_SAVE_DELAY_MS);
}

function clearSavedSession() {
    if (sessionSaveTimer) {
        clearTimeout(sessionSaveTimer);
        sessionSaveTimer = null;
    }
    if (!activeProfile) return;
    activeProfile.currentSession = null;
    try {
        persistActiveProfile();
    } catch (error) {
        setStatusText("Aureus couldn't clear this lesson from browser storage.");
    }
}

function validSpeechSnapshot(speech) {
    return speech &&
        typeof speech.text === "string" &&
        Number.isFinite(speech.offset) &&
        speech.offset >= 0 &&
        speech.offset <= speech.text.length &&
        (speech.kind === "lesson" || speech.kind === "response");
}

function restoreSession(saved) {
    const savedLesson = saved && findLessonById(saved.lessonId);
    if (!saved || (saved.version !== 1 && saved.version !== 2) || !savedLesson ||
        !saved.lessonStarted || !Number.isInteger(saved.currentBeatIndex) ||
        saved.currentBeatIndex < 0 || saved.currentBeatIndex >= savedLesson.beats.length ||
        saved.completed === true) {
        return false;
    }

    activeLesson = savedLesson;
    activeLessonKind = saved.lessonKind === "practice" ? "practice" :
        saved.lessonKind === "generated" ? "generated" : "curriculum";
    lessonSelect.value = activeLesson.lesson_id;
    updateLessonDetails();
    state.studentName = typeof saved.studentName === "string" ? saved.studentName : "";
    state.sessionId = typeof saved.sessionId === "string" ? saved.sessionId : createSessionId();
    state.currentBeatIndex = saved.currentBeatIndex;
    state.activeActivity = getCurrentActivity();
    if (saved.currentActivity && saved.currentActivity.id === state.activeActivity.id &&
        saved.currentActivity.type === state.activeActivity.type &&
        typeof saved.currentActivity.prompt === "string") {
        state.activeActivity = Object.assign({}, state.activeActivity, {
            prompt: saved.currentActivity.prompt,
            expected_answer: typeof saved.currentActivity.expected_answer === "string"
                ? saved.currentActivity.expected_answer
                : state.activeActivity.expected_answer
        });
    }
    state.lessonStarted = true;
    state.currentView = saved.currentView === "results-view" ? "results-view" : "classroom-view";
    state.lessonCompleted = saved.completed === true;
    state.isPaused = true;
    state.beatFinished = saved.beatFinished === true;
    state.pendingBeatIndex = Number.isInteger(saved.pendingBeatIndex) ? saved.pendingBeatIndex : null;
    state.awaitingLessonAnswer = saved.awaitingLessonAnswer === true;
    state.responseAnswerPending = saved.responseAnswerPending === true;
    state.pendingAssessmentAdvance = saved.pendingAssessmentAdvance === true;
    state.pendingActivityChangeConfirmation = saved.pendingActivityChangeConfirmation === true;
    state.pendingActivitySkipAdvance = saved.pendingActivitySkipAdvance === true;
    state.lastStudentAnswer = typeof saved.lastStudentAnswer === "string" ? saved.lastStudentAnswer : "";
    state.assessment = normalizeAssessmentState(saved.assessment);
    state.conversation = Array.isArray(saved.conversation)
        ? saved.conversation.filter(function (message) {
            return message && (message.role === "user" || message.role === "assistant") && typeof message.content === "string";
        }).slice(-MAX_SAVED_CONVERSATION_MESSAGES)
        : [];
    state.lastActions = Array.isArray(saved.lastActions) ? saved.lastActions : null;
    state.lastRequest = saved.lastRequest &&
        (saved.lastRequest.kind === "question" || saved.lastRequest.kind === "code_question") &&
        typeof saved.lastRequest.question === "string"
        ? Object.assign({}, saved.lastRequest, {
            activityId: saved.lastRequest.activityId || state.activeActivity.id,
            activityType: saved.lastRequest.activityType || state.activeActivity.type,
            sessionId: state.sessionId
        })
        : saved.lastRequest && saved.lastRequest.kind === "code_submission" && typeof saved.lastRequest.code === "string"
            ? Object.assign({}, saved.lastRequest, {
                activityId: saved.lastRequest.activityId || state.activeActivity.id,
                activityType: saved.lastRequest.activityType || state.activeActivity.type,
                sessionId: state.sessionId
            })
            : null;

    state.pausedSpeech = validSpeechSnapshot(saved.pausedSpeech) ? saved.pausedSpeech : null;
    state.pendingResponseSpeech = validSpeechSnapshot(saved.pendingResponseSpeech) ? saved.pendingResponseSpeech : null;
    if (validSpeechSnapshot(saved.activeSpeech)) {
        if (saved.activeSpeech.kind === "lesson") state.pausedSpeech = saved.activeSpeech;
        else state.pendingResponseSpeech = saved.activeSpeech;
    }

    if (codeEditor && typeof saved.codeDraft === "string") {
        codeEditor.value = saved.codeDraft;
        codeEditor.dispatchEvent(new Event("input"));
    }
    if (questionInput && typeof saved.questionDraft === "string") questionInput.value = saved.questionDraft;
    if (codeQuestionInput && typeof saved.codeQuestionDraft === "string") codeQuestionInput.value = saved.codeQuestionDraft;

    setProgress();
    switchView(state.currentView);
    if (state.currentView === "results-view") {
        const savedResult = activeProfile.assessments.find(function (record) {
            return record.sessionId === state.sessionId;
        });
        if (savedResult) renderAssessmentRecord(savedResult);
    }
    const beat = activeLesson.beats[state.currentBeatIndex];
    switchInteractionMode(beat.expected_mode === "code" ? "code" : "text", beat.code_task, true);
    clearCanvas();
    renderActions(state.lastActions || beat.visual_actions);
    syncPauseControls();

    if (state.lastRequest) {
        showConnectionError({ code: "ai_connection_error" });
    } else {
        setStatusText("Aureus restored your lesson. Press Resume when you're ready.");
    }
    setStatusText("Welcome back, " + state.studentName + ". Your lesson progress has been restored.");
    saveSessionNow();
    return true;
}

// ===== VIEW & MODE SWITCHING =====
function switchView(viewId) {
    state.currentView = viewId;
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    if (viewId === "dashboard-view") renderDashboard();
    if (viewId === "practice-view") populateGuidedPracticeTasks();
    if (viewId === 'classroom-view' && !state.lessonStarted) {
        startLesson();
    }
    queueSessionSave();
}

function switchInteractionMode(mode, codeTask = null, preserveCode = false) {
    if (mode === 'code') {
        textModeContainer.style.display = 'none';
        codeModeContainer.style.display = 'flex';
        if (codeEditor) {
            const hasDraft = codeEditor.value.trim() !== "";
            if (!(preserveCode && hasDraft)) {
                codeEditor.value = codeTask && codeTask.starter_code ? codeTask.starter_code : "";
            }
        }
    } else {
        textModeContainer.style.display = 'flex';
        codeModeContainer.style.display = 'none';
    }
}

// ===== RENDERER =====
function clearCanvas() { if (canvasEl) canvasEl.innerHTML = ""; }

function renderAction(action) {
    if (!action || !action.type || !canvasEl) return;
    switch (action.type) {
        case "show_title": {
            const h2 = document.createElement("h2");
            h2.textContent = action.text || "";
            canvasEl.appendChild(h2);
            break;
        }
        case "show_explanation": {
            const p = document.createElement("p");
            p.textContent = action.text || "";
            canvasEl.appendChild(p);
            break;
        }
        case "show_code": {
            const code = typeof action.code === "string" ? action.code : action.text;
            if (typeof code !== "string" || !code.trim()) break;
            const block = document.createElement("div");
            block.className = "code-block";
            block.setAttribute("role", "group");
            block.setAttribute("aria-label", "Python example");
            const lines = code.split("\n");
            lines.forEach(function (line, i) {
                const lineEl = document.createElement("div");
                lineEl.className = "code-line";
                lineEl.dataset.line = String(i + 1);
                lineEl.textContent = line || " ";
                block.appendChild(lineEl);
            });
            canvasEl.appendChild(block);
            break;
        }
        case "highlight_line": {
            const blocks = canvasEl.querySelectorAll(".code-block");
            if (blocks.length === 0) break;
            const lastBlock = blocks[blocks.length - 1];
            const lineEl = lastBlock.querySelector('[data-line="' + action.line + '"]');
            if (lineEl) lineEl.classList.add("highlighted");
            break;
        }
        case "show_output": {
            const out = document.createElement("div");
            out.className = "output-block";
            out.textContent = action.text || "";
            canvasEl.appendChild(out);
            break;
        }
        case "show_exercise": {
            const ex = document.createElement("div");
            ex.className = "exercise-block";
            const label = document.createElement("strong");
            label.textContent = "Exercise";
            const p = document.createElement("p");
            p.textContent = action.text || "";
            ex.appendChild(label);
            ex.appendChild(p);
            canvasEl.appendChild(ex);
            break;
        }
        case "show_summary": {
            const sum = document.createElement("div");
            sum.className = "summary-block";
            sum.textContent = action.text || "";
            canvasEl.appendChild(sum);
            break;
        }
        case "clear_canvas": {
            clearCanvas();
            break;
        }
    }
}

function renderActions(actions) {
    if (!Array.isArray(actions)) return;
    actions.forEach(renderAction);
}

// ===== SPEECH PLAYBACK =====
function getVoice() {
    if (!("speechSynthesis" in window)) return undefined;
    const voices = window.speechSynthesis.getVoices();
    const preferences = activeProfile && normalizeVoicePreferences(activeProfile.voicePreferences);
    const savedVoice = preferences && findPreferredVoice(preferences, voices);
    return savedVoice || voices.find(function (voice) { return voice.lang === "en-NG"; }) ||
        voices.find(function (voice) { return voice.lang === "en-GB"; }) || voices[0];
}

function findPreferredVoice(preferences, voices) {
    if (!preferences || !voices.length || (!preferences.voiceURI && !preferences.name)) return null;
    return voices.find(function (voice) {
        return preferences.voiceURI && voice.voiceURI === preferences.voiceURI;
    }) || voices.find(function (voice) {
        return preferences.name === voice.name && preferences.lang === voice.lang;
    }) || null;
}

function refreshVoiceOptions() {
    if (!voiceSelectEl) return;
    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
    const preferences = activeProfile ? normalizeVoicePreferences(activeProfile.voicePreferences) : normalizeVoicePreferences();
    const preferredVoice = findPreferredVoice(preferences, voices);
    voiceSelectEl.replaceChildren();

    const automaticOption = document.createElement("option");
    automaticOption.value = "";
    automaticOption.textContent = "Automatic voice selection";
    voiceSelectEl.appendChild(automaticOption);

    voices.forEach(function (voice, index) {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = (voice.name || "Unnamed voice") + " (" + (voice.lang || "language unknown") + ")";
        voiceSelectEl.appendChild(option);
    });

    voiceSelectEl.value = preferredVoice ? String(voices.indexOf(preferredVoice)) : "";
    if (!("speechSynthesis" in window)) {
        voiceSettingsStatusEl.textContent = "Speech synthesis is not available in this browser.";
    } else if (!voices.length) {
        voiceSettingsStatusEl.textContent = "Speech voices are still loading. Aureus will use the browser default in the meantime.";
    } else if ((preferences.voiceURI || preferences.name) && !preferredVoice) {
        voiceSettingsStatusEl.textContent = "Your saved voice is unavailable on this device. Aureus will use automatic voice selection and keep trying your saved choice.";
    } else if (voiceSettingsStatusEl.textContent.indexOf("Speech voices are still loading") === 0) {
        voiceSettingsStatusEl.textContent = "Voice preferences save automatically.";
    } else if (preferredVoice &&
        voiceSettingsStatusEl.textContent.indexOf("Your saved voice is unavailable") === 0) {
        voiceSettingsStatusEl.textContent = "Voice preferences save automatically.";
    }
}

function renderVoicePreferences() {
    if (!activeProfile) return;
    const preferences = normalizeVoicePreferences(activeProfile.voicePreferences);
    activeProfile.voicePreferences = preferences;
    voiceRateInput.value = String(preferences.rate);
    voicePitchInput.value = String(preferences.pitch);
    voiceRateValueEl.textContent = preferences.rate.toFixed(2).replace(/0$/, "") + "×";
    voicePitchValueEl.textContent = preferences.pitch.toFixed(1);
    refreshVoiceOptions();
}

function readVoicePreferencesFromControls() {
    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
    const selectedIndex = voiceSelectEl.value === "" ? -1 : Number(voiceSelectEl.value);
    const selectedVoice = Number.isInteger(selectedIndex) ? voices[selectedIndex] : null;
    return normalizeVoicePreferences({
        voiceURI: selectedVoice ? selectedVoice.voiceURI : "",
        name: selectedVoice ? selectedVoice.name : "",
        lang: selectedVoice ? selectedVoice.lang : "",
        rate: Number(voiceRateInput.value),
        pitch: Number(voicePitchInput.value)
    });
}

function saveVoicePreferences() {
    if (!activeProfile) return;
    const previousPreferences = activeProfile.voicePreferences;
    activeProfile.voicePreferences = readVoicePreferencesFromControls();
    try {
        persistActiveProfile();
        voiceSettingsStatusEl.textContent = "Voice preferences saved for " + activeProfile.name + ".";
    } catch (error) {
        activeProfile.voicePreferences = previousPreferences;
        renderVoicePreferences();
        voiceSettingsStatusEl.textContent = "Aureus couldn't save your voice preferences in this browser.";
    }
}

function previewVoice() {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        voiceSettingsStatusEl.textContent = "Speech preview is not supported in this browser.";
        return;
    }
    const preferences = readVoicePreferencesFromControls();
    const voices = window.speechSynthesis.getVoices();
    const selectedIndex = voiceSelectEl.value === "" ? -1 : Number(voiceSelectEl.value);
    const selectedVoice = Number.isInteger(selectedIndex) ? voices[selectedIndex] : null;
    const utterance = new SpeechSynthesisUtterance(
        "Hello! I am Aureus, your Python teacher. Let's learn something new together."
    );
    utterance.voice = selectedVoice || getVoice();
    utterance.rate = preferences.rate;
    utterance.pitch = preferences.pitch;
    utterance.onend = function () {
        voiceSettingsStatusEl.textContent = "Voice preview finished.";
    };
    utterance.onerror = function () {
        voiceSettingsStatusEl.textContent = "Aureus couldn't play this voice preview. Try another available voice.";
    };
    voiceSettingsStatusEl.textContent = window.speechSynthesis.speaking
        ? "Voice preview queued. It will play after current speech."
        : "Playing voice preview.";
    window.speechSynthesis.speak(utterance);
}

function sentenceEnd(text, start) {
    const punctuation = /[.!?](?:["'’”)\]]*)?(?:\s+|$)/g;
    punctuation.lastIndex = start;
    const match = punctuation.exec(text);
    return match ? match.index + match[0].length : text.length;
}

function speak(text, kind, metadata = {}) {
    if (!text) {
        completeSpeech({ kind: kind, beatIndex: metadata.beatIndex, response: metadata.response });
        return;
    }
    state.activeSpeech = {
        text: text,
        offset: 0,
        kind: kind,
        beatIndex: metadata.beatIndex,
        response: metadata.response || null
    };
    startSpeechSegment();
}

function startSpeechSegment() {
    const speech = state.activeSpeech;
    if (!speech) return;
    syncPauseControls();
    if (speech.offset >= speech.text.length) {
        state.activeSpeech = null;
        syncPauseControls();
        completeSpeech(speech);
        return;
    }
    if (!("speechSynthesis" in window)) {
        state.activeSpeech = null;
        syncPauseControls();
        completeSpeech(speech);
        return;
    }

    const start = speech.offset;
    const end = sentenceEnd(speech.text, start);
    const utterance = new SpeechSynthesisUtterance(speech.text.slice(start, end));
    const token = ++state.speechToken;
    speech.segmentStart = start;
    speech.segmentEnd = end;
    const voicePreferences = activeProfile
        ? normalizeVoicePreferences(activeProfile.voicePreferences)
        : normalizeVoicePreferences();
    utterance.voice = getVoice();
    utterance.rate = voicePreferences.rate;
    utterance.pitch = voicePreferences.pitch;

    utterance.onstart = function () {
        if (token !== state.speechToken) return;
        state.isSpeaking = true;
        state.lastSpeechText = speech.text;
        setTeacherStatus("Speaking", "speaking");
    };

    utterance.onboundary = function (event) {
        if (token !== state.speechToken || !Number.isFinite(event.charIndex)) return;
        speech.offset = Math.max(start, Math.min(end, start + event.charIndex));
        queueSessionSave();
    };

    utterance.onend = function () {
        if (token !== state.speechToken) return;
        state.isSpeaking = false;
        speech.offset = end;
        if (end < speech.text.length) {
            queueSessionSave();
            startSpeechSegment();
            return;
        }
        state.activeSpeech = null;
        syncPauseControls();
        if (!state.isThinking) setTeacherStatus("Ready");
        queueSessionSave();
        completeSpeech(speech);
    };

    utterance.onerror = function (event) {
        if (token !== state.speechToken) return;
        state.isSpeaking = false;
        state.pausedSpeech = Object.assign({}, speech);
        state.activeSpeech = null;
        state.isPaused = true;
        syncPauseControls();
        setTeacherStatus("Ready");
        setStatusText("Aureus couldn't finish the audio. Your lesson position is saved; press Resume to try again.");
        console.error("Aureus speech playback failed", { error: event && event.error });
        saveSessionNow();
    };

    state.lastSpeechText = speech.text;
    window.speechSynthesis.speak(utterance);
}

function completeSpeech(speech) {
    if (speech.kind === "lesson") {
        finishLessonBeat(speech.beatIndex);
    } else {
        finishTeacherResponse(speech.response || {});
    }
}

function cancelCurrentSpeech() {
    state.speechToken += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.isSpeaking = false;
    state.activeSpeech = null;
}

function stopSpeech() {
    cancelCurrentSpeech();
    cancelAutoAdvance();
    setTeacherStatus("Ready");
}

// ===== BEAT PLAYBACK =====
function cancelAutoAdvance() {
    if (state.autoAdvanceTimer) { clearTimeout(state.autoAdvanceTimer); state.autoAdvanceTimer = null; }
}

function scheduleBeat(index, delay) {
    state.pendingBeatIndex = index;
    if (state.isPaused) {
        queueSessionSave();
        return;
    }
    state.autoAdvanceTimer = setTimeout(function () {
        state.autoAdvanceTimer = null;
        if (state.isPaused) return;
        state.pendingBeatIndex = null;
        playBeat(index);
    }, delay);
    queueSessionSave();
}

function finishLessonBeat(index) {
    const beat = activeLesson.beats[index];
    if (!beat) return;
    state.beatFinished = true;

    if (beat.expects_spoken_answer) {
        state.awaitingLessonAnswer = true;
        state.responseAnswerPending = false;
        setTeacherStatus("Your turn");
        setStatusText("Aureus asked a question. Speak your answer, or type it below.");
        if (!state.isPaused) handleMicClick(true);
        queueSessionSave();
        return;
    }
    if (beat.phase === "exercise") {
        setTeacherStatus("Ready");
        setStatusText("Write your solution, submit it, or ask Aureus for help with this exercise.");
        queueSessionSave();
        return;
    }
    if (index < activeLesson.beats.length - 1) {
        scheduleBeat(index + 1, AUTO_ADVANCE_DELAY_MS);
    } else {
        state.lessonCompleted = true;
        setTeacherStatus("Lesson complete");
        const allActivitiesAssessed = buildAssessmentRecord().completed;
        setStatusText(allActivitiesAssessed
            ? "Lesson complete. You can ask Aureus a question or view your results."
            : "Lesson ended. Some activities were incomplete; view your results to see what remains.");
        saveAssessmentRecord();
        queueSessionSave();
    }
}

function playBeat(index) {
    if (index < 0 || index >= activeLesson.beats.length) {
        setTeacherStatus("Lesson complete");
        setStatusText("Lesson complete. You can ask Aureus a question or view your results.");
        return;
    }
    if (state.isPaused) {
        state.pendingBeatIndex = index;
        queueSessionSave();
        return;
    }
    if (liveCoachTimer) {
        clearTimeout(liveCoachTimer);
        liveCoachTimer = null;
    }
    liveCoachSequence += 1;
    if (liveCoachFeedbackEl) liveCoachFeedbackEl.hidden = true;
    state.currentBeatIndex = index;
    state.activeActivity = getCurrentActivity();
    state.beatFinished = false;
    state.pendingBeatIndex = null;
    setProgress();

    const beat = activeLesson.beats[index];

    if (beat.expected_mode === "code") {
        switchInteractionMode("code", beat.code_task);
    } else {
        switchInteractionMode("text");
    }

    state.lastActions = beat.visual_actions;
    clearCanvas();
    renderActions(beat.visual_actions);

    const speechText = beat.speech_text.replace("{studentName}", state.studentName || "there");
    state.lastActions = beat.visual_actions;
    speak(speechText, "lesson", { beatIndex: index });
    queueSessionSave();
}

function startLesson() {
    state.sessionId = createSessionId();
    state.lessonStarted = true;
    state.awaitingLessonAnswer = false;
    state.isPaused = false;
    state.pausedSpeech = null;
    state.pendingResponseSpeech = null;
    state.pendingBeatIndex = null;
    state.conversation = [];
    state.responseAnswerPending = false;
    state.pendingAssessmentAdvance = false;
    state.lastStudentAnswer = "";
    state.assessment = createAssessmentState();
    syncActivityControls();
    syncPauseControls();
    playBeat(0);
    saveSessionNow();
}

function pauseClassroom() {
    if (!state.isPaused) {
        state.isPaused = true;
        cancelAutoAdvance();
        if (state.activeSpeech) {
            if (state.activeSpeech.kind === "lesson") {
                state.pausedSpeech = Object.assign({}, state.activeSpeech);
            } else {
                state.pendingResponseSpeech = Object.assign({}, state.activeSpeech);
            }
            cancelCurrentSpeech();
        }
        if (recognitionActive) {
            recognitionTarget = null;
            recognitionTranscript = "";
            recognition.stop();
        }
    } else if (state.activeSpeech && state.activeSpeech.kind === "response") {
        state.pendingResponseSpeech = Object.assign({}, state.activeSpeech);
        cancelCurrentSpeech();
    }
    syncPauseControls();
    setStatusText("Aureus is paused. Ask a question below, or press Resume to continue.");
    saveSessionNow();
}

function resumeClassroom() {
    if (!state.isPaused || state.isThinking || state.lastRequest) return;

    if (state.pendingResponseSpeech) {
        state.activeSpeech = state.pendingResponseSpeech;
        state.pendingResponseSpeech = null;
        syncPauseControls();
        startSpeechSegment();
        saveSessionNow();
        return;
    }

    state.isPaused = false;
    syncPauseControls();
    if (state.pausedSpeech) {
        state.activeSpeech = state.pausedSpeech;
        state.pausedSpeech = null;
        setStatusText("Aureus is continuing from where you paused.");
        startSpeechSegment();
    } else if (state.pendingBeatIndex !== null) {
        const nextBeat = state.pendingBeatIndex;
        state.pendingBeatIndex = null;
        playBeat(nextBeat);
    } else if (state.awaitingLessonAnswer) {
        setStatusText("Aureus is listening for your answer.");
        handleMicClick(true);
    } else {
        setStatusText("Aureus is ready. Continue with the current exercise or ask a question.");
    }
    saveSessionNow();
}

// ===== MOCK ADAPTER =====
function findMisconception(question) {
    const q = question.toLowerCase();
    for (let m of activeLesson.misconceptions || []) {
        for (let phrase of m.trigger_phrases) {
            if (q.includes(phrase.toLowerCase())) return m;
        }
    }
    return null;
}

function mockAdapter(question) {
    const misconception = findMisconception(question);
    if (misconception) {
        return {
            speech_text: misconception.correction_speech,
            visual_actions: misconception.correction_actions,
            interaction_mode: "text",
            intent: "clarification",
            lesson_action: "explain_and_return",
            preserve_current_exercise: true,
            follow_up_speech: misconception.follow_up_speech,
            follow_up_actions: misconception.follow_up_actions
        };
    }
    return {
        speech_text: "That is a good question. The main goal in " + activeLesson.title + " is to " + activeLesson.objective.toLowerCase() + ".",
        visual_actions: [{ type: "show_explanation", text: activeLesson.objective + "." }],
        interaction_mode: "text",
        intent: "continuation",
        lesson_action: "continue_current_exercise",
        preserve_current_exercise: true
    };
}

function boundedFeedbackItems(items) {
    return Array.isArray(items)
        ? items.filter(function (item) { return typeof item === "string" && item.trim(); })
            .slice(0, 5).map(function (item) { return item.trim().slice(0, 240); })
        : [];
}

function mergeFeedbackItems(previous, current) {
    return boundedFeedbackItems((previous || []).concat(current || []))
        .filter(function (item, index, items) { return items.indexOf(item) === index; });
}

function isExplicitActivityChangeRequest(text) {
    return /\b(?:another|different|new)\s+(?:question|exercise|activity|lesson)\b|\b(?:change|switch|skip|leave)\s+(?:this|the|current)\s+(?:question|exercise|activity|lesson)\b|\bmove on from this\b/i.test(text);
}

function parseActivityChangeConfirmation(text) {
    const answer = text.trim().toLowerCase().replace(/[.!?]+$/, "");
    if (/^(yes|yeah|yep|yes please|please do|skip it|move on)$/.test(answer)) return true;
    if (/^(no|no thanks|not now|keep this one|stay here)$/.test(answer)) return false;
    return null;
}

function recordStudentInteraction() {
    state.assessment.participation.messageCount = Math.min(
        1000,
        state.assessment.participation.messageCount + 1
    );
}

function isRequestCurrent(request) {
    if (request.sessionId === state.sessionId &&
        request.activityId === (state.activeActivity && state.activeActivity.id)) return true;
    state.isThinking = false;
    if (state.lastRequest === request) state.lastRequest = null;
    setStatusText("That response belonged to an earlier activity and was not applied. Your current lesson is unchanged.");
    syncPauseControls();
    saveSessionNow();
    return false;
}

function handleActivityChangeRequest(text) {
    const activity = state.activeActivity || getCurrentActivity();
    if (!activeProfile || !isExplicitActivityChangeRequest(text)) return false;

    recordStudentInteraction();
    state.conversation.push({ role: "user", content: text });
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    state.pendingActivityChangeConfirmation = true;
    pauseClassroom();
    const response = {
        speech_text: "I can do that. Do you want to leave the current activity? Its existing score, if any, will be kept; otherwise it will be recorded as not attempted.",
        visual_actions: [{ type: "show_explanation", text: "Current activity: " + activity.prompt }],
        interaction_mode: activity.type === "coding_exercise" ? "code" : "text"
    };
    processTeacherResponse(response, activity.type === "coding_exercise");
    state.conversation.push({ role: "assistant", content: response.speech_text });
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    saveSessionNow();
    return true;
}

function handleActivityChangeConfirmation(text) {
    const confirmation = parseActivityChangeConfirmation(text);
    if (confirmation === null) {
        setStatusText("Please answer yes to leave this activity, or no to keep working on it.");
        return true;
    }

    recordStudentInteraction();
    state.conversation.push({ role: "user", content: text });
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    state.pendingActivityChangeConfirmation = false;
    pauseClassroom();

    if (confirmation) {
        state.pendingActivitySkipAdvance = true;
        state.awaitingLessonAnswer = false;
        const activity = state.activeActivity || getCurrentActivity();
        processTeacherResponse({
            speech_text: "Okay. We'll leave that activity unattempted and move on.",
            visual_actions: [{ type: "show_explanation", text: "This activity will be recorded as not attempted." }],
            interaction_mode: activity.type === "coding_exercise" ? "code" : "text"
        }, activity.type === "coding_exercise");
        state.conversation.push({ role: "assistant", content: "Okay. We'll leave that activity unattempted and move on." });
    } else {
        const activity = state.activeActivity || getCurrentActivity();
        processTeacherResponse({
            speech_text: "No problem. We'll stay with the same activity. Continue whenever you're ready.",
            visual_actions: [{ type: "show_explanation", text: activity.prompt }],
            interaction_mode: activity.type === "coding_exercise" ? "code" : "text"
        }, activity.type === "coding_exercise");
        state.conversation.push({ role: "assistant", content: "No problem. We'll stay with the same activity. Continue whenever you're ready." });
    }
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    saveSessionNow();
    return true;
}

async function fetchTeacherResponse(question, isCodeSubmission = false, code = "", options = {}) {
    const currentBeat = activeLesson.beats[state.currentBeatIndex] || {};
    const activity = state.activeActivity || getCurrentActivity();

    const requestBody = {
        kind: isCodeSubmission ? "code_submission" : "question",
        question: question || "",
        lessonContext: {
            lesson_id: activeLesson.lesson_id,
            title: activeLesson.title,
            objective: activeLesson.objective,
            phase: currentBeat.phase || "unknown",
            beat_prompt: currentBeat.speech_text || "",
            current_activity: activity,
            last_student_answer: state.lastStudentAnswer,
            exercise_attempted: state.assessment.coding.attempted,
            awaiting_answer: options.isAnswer === true
        },
        studentName: state.studentName,
        conversation: state.conversation.slice(0, -1).slice(-MAX_SAVED_CONVERSATION_MESSAGES),
        memory: {
            known_difficulty: state.knownDifficulty || "none recorded"
        }
    };

    if (isCodeSubmission) {
        requestBody.code = code;
        requestBody.codeTask = currentBeat.code_task || {};
    } else if (options.includeCodeContext || currentBeat.code_task) {
        requestBody.codeTask = currentBeat.code_task || {};
        requestBody.studentCode = codeEditor ? codeEditor.value : "";
    }

    let res;
    try {
        res = await fetch("/api/teach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });
    } catch (error) {
        error.code = "ai_connection_error";
        throw error;
    }

    let data;
    try {
        data = await res.json();
    } catch (error) {
        error.code = "ai_invalid_response";
        throw error;
    }
    if (!res.ok) {
        const requestError = new Error(data && data.error && data.error.message || "Aureus could not complete the request.");
        requestError.code = data && data.error && data.error.code || (res.status >= 500 ? "ai_upstream_error" : "ai_request_error");
        requestError.status = res.status;
        throw requestError;
    }
    if (!data || data.error || !data.speech_text) {
        const responseError = new Error("Aureus received an incomplete response.");
        responseError.code = "ai_invalid_response";
        throw responseError;
    }
    if (isCodeSubmission) {
        const evaluation = data.evaluation;
        if (!evaluation || !["correct", "partially_correct", "incorrect"].includes(evaluation.verdict) ||
            !Number.isFinite(evaluation.score) || evaluation.score < 0 || evaluation.score > 100 ||
            typeof evaluation.feedback !== "string") {
            const responseError = new Error("Aureus received an invalid code assessment.");
            responseError.code = "ai_invalid_response";
            throw responseError;
        }
    } else {
        const intents = [
            "answer_submission", "clarification", "greeting", "unrelated_question",
            "confusion", "hint_request", "solution_request", "activity_change", "continuation"
        ];
        if (!intents.includes(data.intent) || typeof data.preserve_current_exercise !== "boolean" ||
            typeof data.lesson_action !== "string") {
            const responseError = new Error("Aureus received an invalid lesson intent.");
            responseError.code = "ai_invalid_response";
            throw responseError;
        }
        if (options.isAnswer && data.intent === "answer_submission" &&
            (!data.evaluation || !["correct", "partially_correct", "incorrect"].includes(data.evaluation.status) ||
                !Number.isFinite(data.evaluation.score) || data.evaluation.score < 0 || data.evaluation.score > 100)) {
            const responseError = new Error("Aureus received an invalid understanding assessment.");
            responseError.code = "ai_invalid_response";
            throw responseError;
        }
    }

    return data;
}

function applyUnderstandingAssessment(response, request) {
    if (!request.isAnswer || response.intent !== "answer_submission" || !response.evaluation) return;
    if (request.activityId !== (state.activeActivity && state.activeActivity.id)) return;

    const evaluation = response.evaluation;
    const previous = state.assessment.understanding;
    const attempts = (previous.attempts || []).concat([{
        answer: request.question,
        status: evaluation.status,
        score: evaluation.score,
        feedback: evaluation.feedback || "",
        submittedAt: new Date().toISOString()
    }]).slice(-10);
    state.assessment.participation.understandingAttempted = true;
    state.lastStudentAnswer = request.question;
    state.assessment.understanding = {
        attempted: true,
        status: evaluation.status,
        score: evaluation.score,
        answer: request.question,
        feedback: evaluation.feedback || "",
        strengths: mergeFeedbackItems(previous.strengths, evaluation.strengths),
        weaknesses: mergeFeedbackItems(previous.weaknesses, evaluation.weaknesses),
        recommendations: mergeFeedbackItems(previous.recommendations, evaluation.recommendations),
        attempts: attempts
    };
    response.evaluation.next_action = evaluation.status === "correct" ? "continue" : "retry_answer";
    if (evaluation.status === "correct") {
        state.awaitingLessonAnswer = false;
        state.pendingAssessmentAdvance = true;
    }
    syncActivityControls();
}

function applyCodeAssessment(response, request) {
    const evaluation = response.evaluation;
    if (!evaluation || request.activityId !== (state.activeActivity && state.activeActivity.id)) return;

    state.assessment.participation.codeAttempted = true;
    const previousAttempts = state.assessment.coding.attempts;
    const attempts = previousAttempts.concat([{
        code: request.code,
        score: evaluation.score,
        verdict: evaluation.verdict,
        submittedAt: new Date().toISOString()
    }]).slice(-10);
    state.assessment.coding = {
        attempted: true,
        score: evaluation.score,
        verdict: evaluation.verdict,
        code: request.code,
        feedback: evaluation.feedback || "",
        strengths: mergeFeedbackItems(state.assessment.coding.strengths, evaluation.strengths),
        weaknesses: mergeFeedbackItems(state.assessment.coding.weaknesses, evaluation.weaknesses),
        recommendations: mergeFeedbackItems(state.assessment.coding.recommendations, evaluation.recommendations),
        attempts: attempts
    };
    if (evaluation.verdict === "correct") state.pendingAssessmentAdvance = true;
    syncActivityControls();
}

function skipCurrentActivity() {
    const activity = state.activeActivity || getCurrentActivity();
    if ((activity.type !== "understanding_question" && activity.type !== "coding_exercise") ||
        state.isThinking || state.lastRequest || state.pendingActivitySkipAdvance) return;

    recordStudentInteraction();
    stopSpeech();
    state.isPaused = false;
    state.pendingActivityChangeConfirmation = false;
    state.pendingAssessmentAdvance = false;
    state.pendingActivitySkipAdvance = true;
    state.awaitingLessonAnswer = false;
    state.responseAnswerPending = false;
    state.conversation.push({ role: "user", content: "Skipped the current activity." });
    state.conversation.push({ role: "assistant", content: "Okay, we will move to the next section. This activity remains incomplete." });
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    processTeacherResponse({
        speech_text: "Okay, we will move to the next section. This activity remains incomplete.",
        visual_actions: [{ type: "show_explanation", text: "Skipped — this activity is recorded as not attempted unless you already earned a score." }],
        interaction_mode: "text"
    });
    syncActivityControls();
    saveSessionNow();
}

function revealCorrectionAnswer() {
    const activity = state.activeActivity || getCurrentActivity();
    if (getActiveAttemptCount() < 4 || state.isThinking || state.lastRequest) return;

    let speechText;
    let actions;
    if (activity.type === "understanding_question" && activity.expected_answer) {
        speechText = "Here is the correction. " + activity.expected_answer + " We will move on to the next section now.";
        actions = [
            { type: "show_title", text: "Correction answer" },
            { type: "show_explanation", text: activity.expected_answer }
        ];
    } else if (activity.type === "coding_exercise" && activity.code_task &&
        typeof activity.code_task.solution_code === "string" && activity.code_task.solution_code.trim()) {
        speechText = "Here is one correct solution. Review how it meets the exercise requirements. We will move on to the next section now.";
        actions = [
            { type: "show_title", text: "One correct solution" },
            { type: "show_code", language: "python", code: activity.code_task.solution_code },
            { type: "show_explanation", text: "Compare this solution with the task requirements. Your submitted work and score are unchanged." }
        ];
    } else {
        setStatusText("A correction answer is not available for this activity yet.");
        return;
    }

    stopSpeech();
    state.isPaused = true;
    state.pendingActivityChangeConfirmation = false;
    state.pendingAssessmentAdvance = false;
    state.pendingActivitySkipAdvance = true;
    state.awaitingLessonAnswer = false;
    state.responseAnswerPending = false;
    state.conversation.push({ role: "user", content: "Show correction answer after four attempts." });
    state.conversation.push({ role: "assistant", content: speechText });
    state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    processTeacherResponse({
        speech_text: speechText,
        visual_actions: actions,
        interaction_mode: "text"
    });
    syncActivityControls();
    saveSessionNow();
}

function retainCurrentActivity(response, request) {
    const activity = state.activeActivity || getCurrentActivity();
    const currentBeat = activeLesson.beats[state.currentBeatIndex] || {};
    if (response.intent === "activity_change" && request.explicitActivityChange === true) return;

    if (activity.type === "understanding_question" && state.awaitingLessonAnswer &&
        !(response.evaluation && response.evaluation.status === "correct")) {
        const prompt = activity.prompt;
        if (prompt && !response.speech_text.includes(prompt)) {
            response.speech_text += " Let's return to the same question: " + prompt;
        }
        response.visual_actions = Array.isArray(response.visual_actions) ? response.visual_actions : [];
        if (prompt && !response.visual_actions.some(function (action) {
            return action && action.text === "Current question: " + prompt;
        })) {
            response.visual_actions.push({ type: "show_explanation", text: "Current question: " + prompt });
        }
        response.expects_spoken_answer = false;
    }

    if (currentBeat.code_task && !(response.evaluation && response.evaluation.next_action === "continue")) {
        response.interaction_mode = "code";
        response.preserve_current_exercise = true;
        response.visual_actions = Array.isArray(response.visual_actions) ? response.visual_actions : [];
        if (activity.prompt && !response.visual_actions.some(function (action) {
            return action && action.type === "show_exercise" && action.text === activity.prompt;
        })) {
            response.visual_actions.push({ type: "show_exercise", text: activity.prompt });
        }
        if (activity.prompt && !response.speech_text.includes(activity.prompt) &&
            ["greeting", "unrelated_question", "clarification", "confusion", "hint_request"].includes(response.intent)) {
            response.speech_text += " Your current exercise is still: " + activity.prompt;
        }
    }
}

// ===== RESPONSE PROCESSING =====
function processTeacherResponse(response, preserveCodeMode = false) {
    clearConnectionError();
    setTeacherStatus("Speaking", "speaking");
    setStatusText("Aureus is responding...");

    const currentBeat = activeLesson.beats[state.currentBeatIndex] || {};
    const codeExerciseStillActive = currentBeat.expected_mode === "code" &&
        !(response.evaluation && response.evaluation.next_action === "continue") &&
        !state.pendingActivitySkipAdvance;
    const needsCode = response.interaction_mode === "code" ||
        preserveCodeMode ||
        codeExerciseStillActive ||
        (response.evaluation && (response.evaluation.next_action === "retry" || response.evaluation.next_action === "show_hint"));

    if (needsCode) {
        switchInteractionMode("code", response.code_task || currentBeat.code_task, true);
    } else {
        switchInteractionMode("text");
    }
    state.lastActions = Array.isArray(response.visual_actions) ? response.visual_actions : [];
    clearCanvas();
    renderActions(state.lastActions);
    state.pendingResponseSpeech = null;
    speak(response.speech_text, "response", { response: response });
    queueSessionSave();
}

function finishTeacherResponse(response) {
    if (response.follow_up_speech) {
        if (Array.isArray(response.follow_up_actions)) {
            state.lastActions = state.lastActions.concat(response.follow_up_actions);
            renderActions(response.follow_up_actions);
        }
        const followUpResponse = Object.assign({}, response, { follow_up_speech: "", follow_up_actions: [] });
        speak(response.follow_up_speech, "response", { response: followUpResponse });
        return;
    }

    if (state.pendingActivityChangeConfirmation) {
        setTeacherStatus("Your turn");
        setStatusText("Reply yes to leave this activity, or no to keep working on it.");
    } else if (state.pendingAssessmentAdvance || state.pendingActivitySkipAdvance ||
        (response.evaluation && response.evaluation.next_action === "continue")) {
        state.pendingAssessmentAdvance = false;
        state.pendingActivitySkipAdvance = false;
        state.awaitingLessonAnswer = false;
        state.responseAnswerPending = false;
        const nextBeatIndex = state.currentBeatIndex + 1;
        if (nextBeatIndex < activeLesson.beats.length) {
            scheduleBeat(nextBeatIndex, AUTO_ADVANCE_DELAY_MS);
        } else {
            finishLessonBeat(state.currentBeatIndex);
        }
        setStatusText(state.isPaused
            ? "Aureus reviewed your work. Press Resume when you're ready to continue."
            : "Moving on to the next part of the lesson...");
    } else if (state.awaitingLessonAnswer) {
        setTeacherStatus("Your turn");
        setStatusText("The same question is still open. Speak or type your answer when you're ready.");
    } else if ((activeLesson.beats[state.currentBeatIndex] || {}).expected_mode === "code") {
        setTeacherStatus("Your turn");
        setStatusText("Your current coding exercise is still active. Continue editing or ask Aureus for help.");
    } else {
        setTeacherStatus("Ready");
        setStatusText(state.isPaused
            ? "Aureus answered. Press Resume to continue from where you paused."
            : "Ask Aureus another question, or continue with the exercise.");
    }
    syncPauseControls();
    syncActivityControls();
    queueSessionSave();
}

function scheduleLiveCoach() {
    if (liveCoachTimer) {
        clearTimeout(liveCoachTimer);
        liveCoachTimer = null;
    }
    liveCoachSequence += 1;
    const requestId = liveCoachSequence;
    const code = codeEditor ? codeEditor.value : "";
    const activity = state.activeActivity || getCurrentActivity();
    if (liveCoachFeedbackEl) liveCoachFeedbackEl.hidden = true;
    if (!liveCoachToggle || !liveCoachToggle.checked || !code.trim() || code.trim().length < 8 ||
        code.length > 8000 || code === liveCoachLastCode || activity.type !== "coding_exercise") return;

    const debounceDelay = Math.max(1800, 10000 - (Date.now() - liveCoachLastRequestAt));
    liveCoachTimer = setTimeout(async function () {
        liveCoachTimer = null;
        if (requestId !== liveCoachSequence || !liveCoachToggle.checked || codeEditor.value !== code) return;
        liveCoachLastRequestAt = Date.now();
        liveCoachLastCode = code;
        try {
            const response = await requestLearning("live_code_coach", {
                task: activity.prompt,
                code: code
            });
            if (requestId !== liveCoachSequence || !liveCoachToggle.checked ||
                codeEditor.value !== code || (state.activeActivity && state.activeActivity.id) !== activity.id) return;
            if (!response || typeof response.speech_text !== "string" ||
                typeof response.focus !== "string" || typeof response.hint !== "string") {
                throw new Error("Aureus received incomplete coaching feedback.");
            }
            liveCoachFeedbackEl.textContent = response.focus + ": " + response.hint;
            liveCoachFeedbackEl.hidden = false;
        } catch (error) {
            if (requestId !== liveCoachSequence || !liveCoachToggle.checked) return;
            liveCoachFeedbackEl.textContent = "The coach couldn't review this code right now. Your code remains in the editor.";
            liveCoachFeedbackEl.hidden = false;
            console.error("Aureus live coding coach request failed", { code: error.code });
        }
    }, debounceDelay);
}

// ===== ERROR HANDLING =====
function clearConnectionError() {
    if (connectionErrorEl) connectionErrorEl.hidden = true;
}

function showConnectionError(error) {
    const messages = {
        ai_timeout: "Aureus took longer than expected.",
        ai_configuration_error: "Aureus's learning service is temporarily unavailable.",
        server_misconfigured: "Aureus's learning service is temporarily unavailable.",
        ai_rate_limited: "Aureus is busy right now. Wait a moment.",
        ai_invalid_response: "Aureus couldn't finish its reply.",
        ai_request_error: "Aureus couldn't process that request. Check what you entered.",
        bad_request: "Aureus couldn't process that request. Check what you entered.",
        input_too_long: "That message is too long. Keep it under 1,200 characters.",
        code_too_long: "That code is too long. Keep it under 8,000 characters.",
        ai_empty_response: "Aureus couldn't finish its reply.",
        ai_connection_error: "Aureus couldn't connect. Check your internet connection.",
        ai_upstream_error: "Aureus's learning service is temporarily unavailable."
    };
    const code = error && error.code || "ai_connection_error";
    const saved = saveSessionNow();
    const recoveryMessage = saved
        ? "Your lesson and code were saved on this device. You can retry now, or refresh and resume."
        : "Keep this page open; Aureus couldn't confirm your progress was saved. You can retry without refreshing.";
    const message = (messages[code] || messages.ai_upstream_error) + " " + recoveryMessage;
    setTeacherStatus("Error");
    setStatusText(message);
    if (connectionErrorMessageEl) connectionErrorMessageEl.textContent = message;
    if (connectionErrorEl) connectionErrorEl.hidden = false;
    if (retryRequestBtn) retryRequestBtn.disabled = !state.lastRequest;
    syncPauseControls();
}

// ===== HANDLERS =====
async function handleQuestion(isRetry = false) {
    const request = isRetry ? state.lastRequest : null;
    const question = request ? request.question : questionInput.value.trim();
    if (!question) {
        setStatusText("Type your answer or question before sending it.");
        questionInput.focus();
        return;
    }
    if (state.isThinking) return;

    if (!request) {
        const wasAnswering = state.awaitingLessonAnswer;
        if (state.pendingActivityChangeConfirmation) {
            questionInput.value = "";
            handleActivityChangeConfirmation(question);
            return;
        }
        if (handleActivityChangeRequest(question)) {
            questionInput.value = "";
            return;
        }
        pauseClassroom();
        state.lastRequest = {
            kind: "question",
            question: question,
            isAnswer: wasAnswering,
            activityId: state.activeActivity && state.activeActivity.id,
            activityType: state.activeActivity && state.activeActivity.type,
            sessionId: state.sessionId
        };
        recordStudentInteraction();
        state.conversation.push({ role: "user", content: question });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    }
    const activeRequest = request || state.lastRequest;
    clearConnectionError();
    saveSessionNow();
    state.isThinking = true;
    syncPauseControls();
    setTeacherStatus("Thinking", "thinking");
    setStatusText("Aureus is thinking...");

    try {
        let response = USE_MOCK_AI
            ? await new Promise(r => setTimeout(() => r(mockAdapter(question)), THINKING_DELAY_MS))
            : await fetchTeacherResponse(question, false, "", { isAnswer: activeRequest.isAnswer });
        if (!isRequestCurrent(activeRequest)) return;
        applyUnderstandingAssessment(response, activeRequest);
        retainCurrentActivity(response, activeRequest);
        state.isThinking = false;
        state.lastRequest = null;
        questionInput.value = "";
        state.conversation.push({ role: "assistant", content: response.speech_text });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
        processTeacherResponse(response, activeRequest.activityType === "coding_exercise");
        saveSessionNow();
    } catch (error) {
        state.isThinking = false;
        showConnectionError(error);
    }
}

async function handleCodeSubmission(isRetry = false) {
    const request = isRetry ? state.lastRequest : null;
    const code = request ? request.code : codeEditor.value.trim();
    if (!code || state.isThinking) {
        if (!code) {
            setStatusText("Write some code in the editor before asking Aureus to review it.");
            codeEditor.focus();
        }
        return;
    }

    if (!request) {
        pauseClassroom();
        state.lastRequest = {
            kind: "code_submission",
            code: code,
            activityId: state.activeActivity && state.activeActivity.id,
            activityType: "coding_exercise",
            sessionId: state.sessionId
        };
        recordStudentInteraction();
        state.assessment.participation.codeAttempted = true;
        state.assessment.coding.attempted = true;
        state.assessment.coding.verdict = "pending";
        state.assessment.coding.code = code;
        state.conversation.push({ role: "user", content: "Submitted Python code:\n" + code });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    }
    const activeRequest = request || state.lastRequest;
    clearConnectionError();
    saveSessionNow();
    state.isThinking = true;
    syncPauseControls();
    setTeacherStatus("Thinking", "thinking");
    setStatusText("Aureus is reviewing your code...");

    try {
        let response;
        if (USE_MOCK_AI) {
            await new Promise(r => setTimeout(r, 1200));
            if (code.includes("for") && code.includes("range") && code.includes("print")) {
                response = {
                    speech_text: "Nice work! Your loop is structured correctly. That will print 0, 1, and 2.",
                    visual_actions: [{ type: "show_summary", text: "Great job! You wrote a correct for loop." }],
                    interaction_mode: "text",
                    evaluation: {
                        verdict: "correct",
                        score: 100,
                        next_action: "continue",
                        feedback: "Your code meets the exercise requirements.",
                        strengths: ["Uses a loop and prints the loop variable."],
                        weaknesses: [],
                        recommendations: []
                    }
                };
            } else {
                response = {
                    speech_text: "Almost! You are missing a key part of the loop. Check the syntax and try again.",
                    visual_actions: [{ type: "show_explanation", text: "Check your syntax. Remember the colon and indentation." }],
                    interaction_mode: "code",
                    evaluation: {
                        verdict: "incorrect",
                        score: 0,
                        next_action: "retry",
                        feedback: "This submission does not yet meet the exercise requirements.",
                        strengths: [],
                        weaknesses: ["The required loop structure is missing."],
                        recommendations: ["Review the exercise instructions and try again."]
                    }
                };
            }
        } else {
            response = await fetchTeacherResponse("", true, code);
        }

        if (!isRequestCurrent(activeRequest)) return;
        applyCodeAssessment(response, activeRequest);
        state.isThinking = false;
        state.lastRequest = null;
        state.conversation.push({ role: "assistant", content: response.speech_text });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
        processTeacherResponse(response);
        saveSessionNow();
    } catch (error) {
        state.isThinking = false;
        showConnectionError(error);
    }
}

async function handleCodeQuestion(isRetry = false) {
    const request = isRetry ? state.lastRequest : null;
    const question = request ? request.question : codeQuestionInput.value.trim();
    if (!question) {
        setStatusText("Type a question about your code before sending it.");
        codeQuestionInput.focus();
        return;
    }
    if (state.isThinking) return;

    if (!request) {
        if (state.pendingActivityChangeConfirmation) {
            codeQuestionInput.value = "";
            handleActivityChangeConfirmation(question);
            return;
        }
        if (handleActivityChangeRequest(question)) {
            codeQuestionInput.value = "";
            return;
        }
        pauseClassroom();
        state.lastRequest = {
            kind: "code_question",
            question: question,
            activityId: state.activeActivity && state.activeActivity.id,
            activityType: state.activeActivity && state.activeActivity.type,
            sessionId: state.sessionId
        };
        recordStudentInteraction();
        state.conversation.push({ role: "user", content: question });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
    }
    clearConnectionError();
    saveSessionNow();
    state.isThinking = true;
    syncPauseControls();
    setTeacherStatus("Thinking", "thinking");
    setStatusText("Aureus is thinking...");

    try {
        const activeRequest = request || state.lastRequest;
        let response = USE_MOCK_AI
            ? await new Promise(r => setTimeout(() => r(mockAdapter(question)), THINKING_DELAY_MS))
            : await fetchTeacherResponse(question, false, "", { includeCodeContext: true });
        if (!isRequestCurrent(activeRequest)) return;
        retainCurrentActivity(response, activeRequest);
        state.isThinking = false;
        state.lastRequest = null;
        codeQuestionInput.value = "";
        state.conversation.push({ role: "assistant", content: response.speech_text });
        state.conversation = state.conversation.slice(-MAX_SAVED_CONVERSATION_MESSAGES);
        processTeacherResponse(response, true);
        saveSessionNow();
    } catch (error) {
        state.isThinking = false;
        showConnectionError(error);
    }
}

function retryLastRequest() {
    if (!state.lastRequest || state.isThinking) return;
    if (state.lastRequest.kind === "code_submission") handleCodeSubmission(true);
    else if (state.lastRequest.kind === "code_question") handleCodeQuestion(true);
    else handleQuestion(true);
}

// ===== SPEECH RECOGNITION =====
let recognition = null;
let recognitionActive = false;
let recognitionTarget = null;
let recognitionTranscript = "";

function initSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.continuous = false;

    rec.onstart = function () {
        recognitionActive = true;
        setTeacherStatus("Listening", "listening");
        setStatusText("Listening... speak now.");
        micBtn.classList.add("active");
        micBtn.textContent = "🎤 Listening...";
        micBtn.setAttribute("aria-label", "Stop speaking");
    };
    rec.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        recognitionTranscript = transcript;
        if (recognitionTarget) recognitionTarget.value = transcript;
        setStatusText('Heard: "' + transcript + '"');
    };
    rec.onerror = function (event) {
        setStatusText("Aureus couldn't use the microphone (" + event.error + "). You can type your answer or question instead.");
        micBtn.classList.remove("active");
        micBtn.textContent = "🎤 Speak";
        micBtn.setAttribute("aria-label", "Speak your answer or question");
        recognitionActive = false;
        recognitionTarget = null;
        recognitionTranscript = "";
        setTeacherStatus("Ready");
    };
    rec.onend = function () {
        recognitionActive = false;
        micBtn.classList.remove("active");
        micBtn.textContent = "🎤 Speak";
        micBtn.setAttribute("aria-label", "Speak your answer or question");
        setTeacherStatus("Ready");
        const target = recognitionTarget;
        recognitionTarget = null;
        if (!recognitionTranscript || !target) return;
        if (target === codeQuestionInput) {
            handleCodeQuestion();
        } else {
            handleQuestion();
        }
        recognitionTranscript = "";
    };
    return rec;
}

function handleMicClick(automatic = false) {
    if (recognitionActive) {
        recognition.stop();
        return;
    }

    if (!recognition) recognition = initSpeechRecognition();
    if (!recognition) {
        setStatusText("Aureus can't use speech recognition in this browser. Please type your answer or question.");
        return;
    }

    if (!automatic && state.lessonStarted && !state.isPaused) {
        pauseClassroom();
    }

    recognitionTarget = codeModeContainer.style.display === "flex" ? codeQuestionInput : questionInput;
    recognitionTranscript = "";
    try {
        recognition.start();
    } catch (error) {
        recognitionTarget = null;
        setTeacherStatus("Ready");
        setStatusText("Aureus couldn't start the microphone. Check browser permission, or type your answer.");
    }
}

// ===== INIT =====
function init() {
    const welcomeForm = document.getElementById("welcome-form");
    const studentNameInput = document.getElementById("student-name");
    const studentNameError = document.getElementById("student-name-error");

    if (canvasEl) {
        canvasEl.innerHTML = `
            <div class="canvas-placeholder">
                <h1 class="canvas-title">Welcome to your Python lesson</h1>
                <p class="canvas-explanation">Your AI teacher will explain concepts, show you code, and answer your questions.</p>
            </div>`;
    }

    populateLessonSelector();
    renderCurriculumPaths();
    populateGuidedPracticeTasks();
    updateLessonDetails();
    setProgress();
    setTeacherStatus("Ready");
    syncPauseControls();

    studentNameInput?.addEventListener("invalid", function () {
        studentNameError.textContent = studentNameInput.value.trim()
            ? "Use 80 characters or fewer for your name."
            : "Please enter your name before starting.";
        studentNameError.hidden = false;
        studentNameInput.setAttribute("aria-invalid", "true");
        studentNameInput.setAttribute("aria-describedby", "student-name-error");
    });

    studentNameInput?.addEventListener("input", function () {
        studentNameInput.setCustomValidity("");
        if (studentNameInput.value.trim() && studentNameInput.value.length <= 80) {
            studentNameError.hidden = true;
            studentNameInput.setAttribute("aria-invalid", "false");
            studentNameInput.removeAttribute("aria-describedby");
        }
    });

    welcomeForm?.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = studentNameInput.value.trim();
        if (!name) {
            studentNameInput.setCustomValidity("Please enter your name before starting.");
            studentNameInput.reportValidity();
            return;
        }
        if (name.length > 80) {
            studentNameInput.setCustomValidity("Use 80 characters or fewer for your name.");
            studentNameInput.reportValidity();
            return;
        }
        studentNameInput.setCustomValidity("");
        studentNameError.hidden = true;
        studentNameInput.setAttribute("aria-invalid", "false");
        studentNameInput.removeAttribute("aria-describedby");
        try {
            activeProfile = loadOrCreateStudentProfile(name);
            activeProfile.name = name;
            persistActiveProfile();
        } catch (error) {
            studentNameError.textContent = "Aureus couldn't save your progress in this browser. Check available storage and try again.";
            studentNameError.hidden = false;
            studentNameInput.setAttribute("aria-invalid", "true");
            studentNameInput.setAttribute("aria-describedby", "student-name-error");
            console.error("Aureus could not save the student profile", { errorName: error && error.name });
            return;
        }
        state.studentName = name;
        if (liveCoachToggle) liveCoachToggle.checked = activeProfile.liveCoachEnabled === true;
        renderVoicePreferences();
        switchView("dashboard-view");
    });

    lessonSelect?.addEventListener("change", function () {
        lessonSelect.setCustomValidity("");
        lessonSelect.setAttribute("aria-invalid", "false");
        updateLessonDetails();
    });

    document.getElementById("start-lesson-btn")?.addEventListener("click", startSelectedLesson);
    document.getElementById("continue-session-btn")?.addEventListener("click", resumeSavedSession);
    document.getElementById("change-student-btn")?.addEventListener("click", changeStudent);
    document.getElementById("open-practice-btn")?.addEventListener("click", function () {
        if (practiceStatusEl) practiceStatusEl.textContent = "";
        switchView("practice-view");
    });
    document.getElementById("open-materials-btn")?.addEventListener("click", openMaterialsView);
    document.getElementById("open-progress-btn")?.addEventListener("click", function () {
        if (activeProfile && activeProfile.assessments.length) {
            showProfileAssessmentHistory(activeProfile.assessments[0]);
        } else if (dashboardHistoryEmpty) {
            dashboardHistoryEmpty.textContent = "No results yet. Complete a lesson or practice challenge to see feedback here.";
        }
    });
    document.getElementById("start-guided-practice-btn")?.addEventListener("click", startGuidedPractice);
    guidedDifficultySelect?.addEventListener("change", populateGuidedPracticeTasks);
    document.getElementById("create-custom-practice-btn")?.addEventListener("click", createCustomPractice);
    customProblemInput?.addEventListener("input", function () {
        if (customProblemInput.value.trim()) clearFieldError(customProblemInput, customProblemErrorEl);
    });
    materialsFileInput?.addEventListener("change", readLearningMaterialFile);
    materialsTextInput?.addEventListener("input", function () {
        if (materialsTextInput.value.trim()) clearFieldError(materialsTextInput, materialsTextErrorEl);
    });
    document.getElementById("generate-material-lesson-btn")?.addEventListener("click", generateMaterialSections);
    document.getElementById("curriculum-paths")?.addEventListener("click", function (event) {
        const button = event.target.closest(".curriculum-topic-btn");
        if (!button) return;
        if (button.dataset.topicId) {
            lessonSelect.value = button.dataset.topicId;
            startSelectedLesson();
        } else {
            generateTopicSections({
                title: button.dataset.topicTitle,
                objective: button.dataset.topicObjective
            }, button.dataset.topicLevel || "Intermediate");
        }
    });
    document.querySelectorAll("[data-dashboard-return]").forEach(function (button) {
        button.addEventListener("click", returnToDashboard);
    });
    document.getElementById("classroom-dashboard-btn")?.addEventListener("click", returnToDashboard);
    document.getElementById("classroom-dashboard-bottom-btn")?.addEventListener("click", returnToDashboard);

    document.getElementById('view-results-btn')?.addEventListener('click', () => {
        if (state.isThinking) {
            setStatusText("Wait for Aureus to finish reviewing your work before opening results.");
            return;
        }
        stopSpeech();
        saveAssessmentRecord();
        switchView('results-view');
    });

    document.getElementById("restart-btn")?.addEventListener("click", returnToDashboard);

    pauseBtn?.addEventListener("click", pauseClassroom);
    resumeBtn?.addEventListener("click", resumeClassroom);
    retryRequestBtn?.addEventListener("click", retryLastRequest);
    skipActivityBtn?.addEventListener("click", skipCurrentActivity);
    showCorrectionBtn?.addEventListener("click", revealCorrectionAnswer);

    sendBtn?.addEventListener("click", handleQuestion);
    questionInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            handleQuestion();
        }
    });
    submitCodeBtn?.addEventListener("click", handleCodeSubmission);

    sendCodeQuestionBtn?.addEventListener("click", handleCodeQuestion);
    codeQuestionInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            handleCodeQuestion();
        }
    });

    micBtn?.addEventListener("click", handleMicClick);

    if (codeEditor) {
        codeEditor.addEventListener('input', function () {
            const lines = this.value.split('\n').length;
            const lineNumbersEl = document.getElementById('line-numbers');
            if (lineNumbersEl) {
                lineNumbersEl.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
            }
            queueSessionSave();
            scheduleLiveCoach();
        });
        codeEditor.addEventListener('keydown', function (e) {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = this.selectionStart;
                const end = this.selectionEnd;
                this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
                this.selectionStart = this.selectionEnd = start + 4;
                this.dispatchEvent(new Event('input'));
            }
        });
    }

    liveCoachToggle?.addEventListener("change", function () {
        if (!activeProfile) {
            liveCoachToggle.checked = false;
            return;
        }
        activeProfile.liveCoachEnabled = liveCoachToggle.checked;
        try {
            persistActiveProfile();
        } catch (error) {
            liveCoachToggle.checked = false;
            activeProfile.liveCoachEnabled = false;
            setStatusText("Aureus couldn't save the live coach preference.");
        }
        if (!liveCoachToggle.checked) {
            liveCoachSequence += 1;
            if (liveCoachTimer) {
                clearTimeout(liveCoachTimer);
                liveCoachTimer = null;
            }
            if (liveCoachFeedbackEl) liveCoachFeedbackEl.hidden = true;
        } else {
            scheduleLiveCoach();
        }
    });

    voiceSelectEl?.addEventListener("change", saveVoicePreferences);
    voiceRateInput?.addEventListener("input", function () {
        voiceRateValueEl.textContent = Number(voiceRateInput.value).toFixed(2).replace(/0$/, "") + "×";
    });
    voicePitchInput?.addEventListener("input", function () {
        voicePitchValueEl.textContent = Number(voicePitchInput.value).toFixed(1);
    });
    voiceRateInput?.addEventListener("change", saveVoicePreferences);
    voicePitchInput?.addEventListener("change", saveVoicePreferences);
    document.getElementById("preview-teacher-voice-btn")?.addEventListener("click", previewVoice);

    if ("speechSynthesis" in window) {
        refreshVoiceOptions();
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoiceOptions);
    }

    syncPauseControls();
    syncActivityControls();
}

document.addEventListener("DOMContentLoaded", init);
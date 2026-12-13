window.PYTHON_TOPIC_LESSONS = [
    {
        lesson_id: "python_variables_01",
        title: "Python Variables",
        objective: "Store, read, and update values using variable names",
        concept: "A variable is a name that refers to a value. The equals sign assigns a value to that name; it does not mean the same thing as equality in mathematics. You can use the name later, and you can assign it a new value.",
        exampleSpeech: "Here, score first refers to seven. The next line reads the current score, adds two, and assigns the result back to score. That is why the final value is nine.",
        exampleCode: "score = 7\nscore = score + 2\nprint(score)",
        exampleOutput: "9",
        checkQuestion: "If score starts at 7 and then we run score = score + 2, what value does score hold?",
        exercise: "Create a variable called points with the value 10, add 5 to it, and print the result.",
        solutionCode: "points = 10\npoints += 5\nprint(points)",
        rubric: ["Assigns 10 to points", "Updates points by adding 5", "Prints points after the update"],
        expectedAnswer: "The final value of score is 9.",
        summary: "Variables give names to values. Assignment stores a value, and a variable can be updated by using its current value in a new assignment."
    },
    {
        lesson_id: "python_data_types_01",
        title: "Python Data Types",
        objective: "Recognize strings, integers, floats, and booleans",
        concept: "A data type describes what kind of value Python is working with. Text in quotes is a string, whole numbers are integers, decimal numbers are floats, and True or False values are booleans. The type affects which operations make sense.",
        exampleSpeech: "The name value is text, score is a whole number, and is_ready is a boolean. Python can report each type with type().__name__, which makes the type name easy to read.",
        exampleCode: "name = \"Ada\"\nscore = 10\nprice = 2.5\nis_ready = True\nprint(type(name).__name__, type(score).__name__, type(price).__name__, type(is_ready).__name__)",
        exampleOutput: "str int float bool",
        checkQuestion: "What data type would Python use for the value 3.5: an integer, a float, a string, or a boolean?",
        exercise: "Create one string, one integer, and one boolean variable, then print each value.",
        solutionCode: "name = \"Ada\"\ncount = 3\nis_ready = True\nprint(name, count, is_ready)",
        rubric: ["Creates a string value in quotes", "Creates an integer value without quotes", "Creates a boolean using True or False", "Prints the three values"],
        expectedAnswer: "The value 3.5 is a float.",
        summary: "Python values have types. Strings hold text, integers hold whole numbers, floats hold decimal numbers, and booleans hold True or False."
    },
    {
        lesson_id: "python_conditionals_01",
        title: "Python Conditionals",
        objective: "Use if and else to choose code based on a condition",
        concept: "A conditional lets a program choose what to do. Python checks the expression after if; when it is true, the indented block runs. An else block runs when that condition is false. The colon and indentation define each block.",
        exampleSpeech: "Python checks whether age is at least eighteen. Because age is twenty, the condition is true, so the first indented print runs and the else block is skipped.",
        exampleCode: "age = 20\nif age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Under 18\")",
        exampleOutput: "Adult",
        checkQuestion: "If age were 16 in this example, which message would Python print?",
        exercise: "Write an if/else statement that checks whether temperature is greater than 25. Print Warm when it is, otherwise print Cool.",
        solutionCode: "temperature = 30\nif temperature > 25:\n    print(\"Warm\")\nelse:\n    print(\"Cool\")",
        rubric: ["Uses an if condition comparing temperature with 25", "Prints Warm in the if block", "Uses else for the other case", "Prints Cool in the else block"],
        expectedAnswer: "It prints Under 18 because 16 is less than 18.",
        summary: "Use if to run code when a condition is true, and else for the alternative. Python uses a colon and indentation to mark each block."
    },
    {
        lesson_id: "python_lists_01",
        title: "Python Lists",
        objective: "Create lists, access items, and add new items",
        concept: "A list stores multiple values in order. Square brackets create a list, and each item has an index starting at zero. You can add an item with append(), and len() tells you how many items the list contains.",
        exampleSpeech: "This list begins with two fruits. append adds orange to the end. The first item is at index zero, so fruits[0] is mango, and the list now contains three items.",
        exampleCode: "fruits = [\"mango\", \"banana\"]\nfruits.append(\"orange\")\nprint(fruits[0])\nprint(len(fruits))",
        exampleOutput: "mango\n3",
        checkQuestion: "In a Python list, what index refers to the first item: 0 or 1?",
        exercise: "Create a list with three foods and print its second item.",
        solutionCode: "foods = [\"rice\", \"beans\", \"yam\"]\nprint(foods[1])",
        rubric: ["Creates a list containing three items", "Prints the second item using index 1"],
        expectedAnswer: "The first item is at index 0.",
        summary: "Lists keep ordered values in square brackets. Indexing starts at zero, append() adds an item, and len() counts the items."
    },
    {
        lesson_id: "python_functions_01",
        title: "Python Functions",
        objective: "Define and call a function, and pass it an argument",
        concept: "A function is a reusable block of code. The def keyword defines it, parentheses hold its parameters, and indentation marks its body. Calling the function runs that body; an argument supplies a value for a parameter.",
        exampleSpeech: "The function greet has one parameter called name. When we call greet with Ada, Ada becomes the value of name. The function returns a greeting, and print displays the returned text.",
        exampleCode: "def greet(name):\n    return \"Hello, \" + name\n\nprint(greet(\"Ada\"))",
        exampleOutput: "Hello, Ada",
        checkQuestion: "In greet(\"Ada\"), what value is passed to the function's name parameter?",
        exercise: "Define a function called double that accepts a number and returns twice that number. Call it with 4 and print the result.",
        solutionCode: "def double(number):\n    return number * 2\n\nprint(double(4))",
        rubric: ["Defines a function named double with one parameter", "Returns the parameter multiplied by 2", "Calls double with 4", "Prints the returned result"],
        expectedAnswer: "The value Ada is passed to the name parameter.",
        summary: "Use def to create a reusable function. Parameters receive values when it is called, and return sends a result back to the caller."
    }
].map(function (topic) {
    return {
        lesson_id: topic.lesson_id,
        title: topic.title,
        objective: topic.objective,
        beats: [
            {
                beat_id: "intro",
                phase: "introduction",
                speech_text: "Welcome, {studentName}! Today we will learn " + topic.title + ". Our goal is to " + topic.objective + ". Pause me whenever you need to ask a question.",
                visual_actions: [
                    { type: "show_title", text: topic.title },
                    { type: "show_explanation", text: "Today's goal: " + topic.objective + "." }
                ]
            },
            {
                beat_id: "concept",
                phase: "explanation",
                speech_text: topic.concept,
                visual_actions: [
                    { type: "show_title", text: "The key idea" },
                    { type: "show_explanation", text: topic.concept }
                ]
            },
            {
                beat_id: "example",
                phase: "demonstration",
                speech_text: topic.exampleSpeech,
                visual_actions: [
                    { type: "show_title", text: "Let's see it in Python" },
                    { type: "show_code", language: "python", code: topic.exampleCode },
                    { type: "show_output", text: topic.exampleOutput }
                ]
            },
            {
                beat_id: "understanding_check",
                activity_id: topic.lesson_id + "_check_1",
                phase: "understanding_check",
                expects_spoken_answer: true,
                question_text: topic.checkQuestion,
                expected_answer: topic.expectedAnswer,
                assessment_criteria: ["Demonstrates understanding of " + topic.title],
                speech_text: "Quick check: " + topic.checkQuestion + " Say your answer when you are ready.",
                visual_actions: [
                    { type: "show_title", text: "Quick Check" },
                    { type: "show_explanation", text: topic.checkQuestion }
                ]
            },
            {
                beat_id: "exercise",
                phase: "exercise",
                expected_mode: "code",
                code_task: {
                    language: "python",
                    exercise_id: topic.lesson_id + "_exercise_1",
                    exercise: topic.exercise,
                    starter_code: "",
                    solution_code: topic.solutionCode,
                    rubric: topic.rubric
                },
                speech_text: "Now try it yourself. " + topic.exercise + " Ask me for a hint if you get stuck, then submit your code when you are ready.",
                visual_actions: [{ type: "show_exercise", text: topic.exercise }]
            },
            {
                beat_id: "summary",
                phase: "review",
                speech_text: "Let's review. " + topic.summary,
                visual_actions: [{ type: "show_summary", text: topic.summary }]
            }
        ],
        misconceptions: []
    };
});

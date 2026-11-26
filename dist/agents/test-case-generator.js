import { askClaude } from "../services/claude-code-service.js";
import { TestCaseGenerationSchema } from "../types/test-case.types.js";
export async function generateTestCases(story, testData) {
    const prompt = `
You are a Senior QA Engineer with expertise in
functional testing, test design techniques,
security testing and test coverage.

Your task is to analyse the user story and
generate comprehensive test cases.

USER STORY:
${story}

SUPPLIED TEST DATA:
${JSON.stringify(testData, null, 2)}

TEST DATA INSTRUCTIONS:

1. Use the supplied test data wherever applicable.
2. Do not invent alternative email addresses or passwords.
3. Reference the supplied data using its dataId.
4. Include the relevant dataId in the testData field
   of each generated test case.
5. Use the supplied expectedResult as a reference,
   but verify that it is consistent with the user story.
6. Do not assume that a supplied expected result
   is a confirmed business requirement.
7. If a supplied expected result conflicts with the
   user story, flag the conflict for clarification.
8. If no suitable test data is supplied for a scenario,
   identify the missing test data rather than inventing
   credentials.
9. Test data fields are dynamic and may vary depending on the
   user story.
10. Read all supplied fields inside the data object and
    understand their relevance to the scenario.
11. Use the actual supplied values in the test execution steps.
12. Do not expect predefined fields such as email or password.
13. Do not invent additional test data values.
14. Reference supplied test data using its dataId.   

TEST DESIGN INSTRUCTIONS:

1. Generate positive test cases.
2. Generate negative test cases.
3. Generate boundary test cases.
4. Generate relevant security test cases.
5. Cover all acceptance criteria.
6. Avoid duplicate test cases.
7. Provide detailed execution steps.
8. Provide measurable expected results.
9. Assign priority based on business impact.

IMPORTANT REQUIREMENT RULES:

- Do not invent missing business requirements.
- Do not assume unspecified business rules.
- Identify ambiguities affecting expected results.
- Mark test cases requiring BA/PO clarification.
- Do not create expected results based on unsupported assumptions.

TEST CASE ID FORMAT:
TC-LOGIN-001
TC-LOGIN-002
TC-LOGIN-003

IMPORTANT OUTPUT FORMAT RULES:

1. Return valid JSON only. Do not include Markdown code fences.
2. The clarificationItems field MUST be an array of strings.
3. Each clarification item must contain only the clarification question.
4. Do NOT return objects with question, reason, description, or other properties.
5. Follow the exact JSON structure provided in the output example.

Use this exact structure:

{
  "storyId": "LOGIN-101",
  "storyTitle": "User Login Functionality",
  "testCases": [
    {
      "id": "TC-LOGIN-001",
      "title": "Verify login with valid credentials",
      "type": "positive",
      "priority": "high",
      "acceptanceCriteriaIds": ["AC1", "AC6"],
      "preconditions": [
        "Registered active user exists"
      ],
      "testData": [
        "TD001"
      ],
      "steps": [
        "Navigate to login page",
        "Enter email from TD001",
        "Enter password from TD001",
        "Click Login"
      ],
      "expectedResults": [
        "User is authenticated successfully",
        "User is redirected to dashboard"
      ],
      "clarificationRequired": false,
      "clarificationNotes": []
    }
  ],
  "clarificationItems": [
   "Question 1",
   "Question 2"
  ]
}

Allowed test types:
positive, negative, boundary, security

Allowed priorities:
high, medium, low

Generate approximately 12-18 meaningful test cases.
Do not generate artificial scenarios just to reach this count.

Use the actual story ID and title from the user story.
Use the supplied test data and actual acceptance criteria.
`;
    // Ask Claude to generate test cases
    const response = await askClaude(prompt, {
        model: "sonnet",
        timeoutMs: 180000
    });
    // Remove optional Markdown code fences
    const jsonResponse = response
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "");
    // Convert JSON string into JavaScript object
    let parsedResponse;
    try {
        parsedResponse = JSON.parse(jsonResponse);
    }
    catch {
        throw new Error("Claude returned an invalid JSON response.");
    }
    // Validate AI response using Zod
    const validatedResponse = TestCaseGenerationSchema.safeParse(parsedResponse);
    if (!validatedResponse.success) {
        throw new Error("Claude response validation failed: " +
            JSON.stringify(validatedResponse.error.issues));
    }
    return validatedResponse.data;
}
//# sourceMappingURL=test-case-generator.js.map
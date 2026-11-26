import { readUserStory } from "./services/story-reader.js";
import { generateTestCases } from "./agents/test-case-generator.js";
import { exportTestCases } from "./services/test-case-exporter.js";
import { readTestData } from "./services/test-data-reader.js";
import { selectTestCases } from "./services/test-case-selector.js";
async function main() {
    console.log("====================================");
    console.log("   QA TEST CASE GENERATION AGENT");
    console.log("====================================");
    try {
        // Step 1: Read user story
        console.log("\nStep 1: Reading user story...");
        const story = await readUserStory("user_story.txt");
        //const testData = await readTestData("login-test-data.json");    First user story related
        const testData = await readTestData("profile-test-data.json");
        // Step 2: Generate test cases
        console.log("\nStep 2: Generating test cases using Claude...");
        const result = await generateTestCases(story, testData);
        console.log(`\nGenerated ${result.testCases.length} test cases.`);
        console.log("\nStep 3: Reviewing test cases...");
        const selectedResult = await selectTestCases(result);
        // Step 4: Export test cases
        console.log("\nStep 4: Exporting selected test cases...");
        const files = await exportTestCases(selectedResult);
        // Step 5: Display exported file locations
        console.log("\n========== EXPORT COMPLETED ==========");
        console.log("\nJSON file:");
        console.log(files.jsonPath);
        console.log("\nCSV file:");
        console.log(files.csvPath);
        // Step 5: Display summary
        console.log("\n========== GENERATION SUMMARY ==========");
        console.log(`Story ID: ${result.storyId}`);
        console.log(`Story Title: ${result.storyTitle}`);
        console.log(`Total Test Cases: ${result.testCases.length}`);
        console.log(`Clarification Items: ${result.clarificationItems.length}`);
        console.log("\n====================================");
        console.log("QA Test Case Generation completed!");
    }
    catch (error) {
        console.error("\nApplication failed:", error instanceof Error ? error.message : error);
        process.exitCode = 1;
    }
}
main();
//# sourceMappingURL=index.js.map
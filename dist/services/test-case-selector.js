import { checkbox } from "@inquirer/prompts";
export async function selectTestCases(result) {
    console.log("\n========== TEST CASE REVIEW ==========");
    console.log(`Generated ${result.testCases.length} test cases.`);
    console.log("Use SPACE to select/unselect and ENTER to confirm.\n");
    const selectedIds = await checkbox({
        message: "Select test cases for export:",
        choices: result.testCases.map((testCase) => ({
            name: `[${testCase.type.toUpperCase()} | ${testCase.priority.toUpperCase()}] ${testCase.id} - ${testCase.title}`,
            value: testCase.id,
            checked: true
        })),
        pageSize: 12,
        required: true
    });
    const selectedTestCases = result.testCases.filter((testCase) => selectedIds.includes(testCase.id));
    console.log(`\nSelected ${selectedTestCases.length} of ${result.testCases.length} test cases.`);
    return {
        ...result,
        testCases: selectedTestCases
    };
}
//# sourceMappingURL=test-case-selector.js.map
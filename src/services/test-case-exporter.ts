
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

import type {
  TestCaseGeneration
} from "../types/test-case.types.js";

// Define the paths returned after exporting
export interface ExportedFiles {
  jsonPath: string;
  csvPath: string;
}

// Escape CSV values safely
function escapeCsv(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

// Export test cases into JSON and CSV
export async function exportTestCases(
  data: TestCaseGeneration
): Promise<ExportedFiles> {

  // Create output directory if it doesn't exist
  const outputDir = path.resolve(
    process.cwd(),
    "output"
  );

  await mkdir(outputDir, { recursive: true });

  // Generate safe filenames using story ID
  const safeStoryId = data.storyId.replace(
    /[^a-zA-Z0-9_-]/g,
    "_"
  );

  const jsonPath = path.join(
    outputDir,
    `${safeStoryId}-test-cases.json`
  );

  const csvPath = path.join(
    outputDir,
    `${safeStoryId}-test-cases.csv`
  );

  // -----------------------------
  // 1. Generate JSON
  // -----------------------------

  const jsonContent = JSON.stringify(
    data,
    null,
    2
  );

  await writeFile(
    jsonPath,
    jsonContent,
    "utf-8"
  );

  // -----------------------------
  // 2. Generate CSV
  // -----------------------------

  const headers = [
    "Story ID",
    "Story Title",
    "Test Case ID",
    "Test Case Title",
    "Test Type",
    "Priority",
    "Acceptance Criteria",
    "Preconditions",
    "Test Data",
    "Test Steps",
    "Expected Results",
    "Clarification Required",
    "Clarification Notes"
  ];

  const rows = data.testCases.map(testCase => {

    const values = [
      data.storyId,
      data.storyTitle,
      testCase.id,
      testCase.title,
      testCase.type,
      testCase.priority,
      testCase.acceptanceCriteriaIds.join(" | "),
      testCase.preconditions.join(" | "),
      testCase.testData.join(" | "),
      testCase.steps.join(" | "),
      testCase.expectedResults.join(" | "),
      String(testCase.clarificationRequired),
      testCase.clarificationNotes.join(" | ")
    ];

    return values.map(escapeCsv).join(",");
  });

  const csvContent = [
    headers.map(escapeCsv).join(","),
    ...rows
  ].join("\r\n");

  // UTF-8 BOM helps Excel recognise UTF-8 CSV files
  await writeFile(
    csvPath,
    "\uFEFF" + csvContent,
    "utf-8"
  );

  return {
    jsonPath,
    csvPath
  };
}

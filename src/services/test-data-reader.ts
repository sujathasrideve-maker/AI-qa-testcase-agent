
import { readFile } from "node:fs/promises";
import path from "node:path";

import {
  TestDataCollectionSchema,
  type TestDataCollection
} from "../types/test-data.types.js";

export async function readTestData(
  fileName: string
): Promise<TestDataCollection> {

  // Resolve test data file path
  const filePath = path.resolve(
    process.cwd(),
    "test-data",
    fileName
  );

  try {

    // Read JSON file
    const content = await readFile(
      filePath,
      "utf-8"
    );

    // Parse JSON
    const parsedData: unknown = JSON.parse(content);

    // Validate using Zod
    const validationResult =
      TestDataCollectionSchema.safeParse(parsedData);

    if (!validationResult.success) {

      throw new Error(
        "Test data validation failed: " +
        JSON.stringify(validationResult.error.issues)
      );

    }

    console.log("Test data read and validated successfully!");

    return validationResult.data;

  } catch (error) {

    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      throw new Error(
        `Test data file not found: ${filePath}`
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error(
        `Invalid JSON format in test data file: ${filePath}`
      );
    }

    throw error;
  }
}

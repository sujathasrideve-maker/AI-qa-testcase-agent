import { readFile } from "node:fs/promises";

export async function readTestData() {

  const content = await readFile(
    "test-data/login-test-data.json",
    "utf-8"
  );

  return JSON.parse(content);
}
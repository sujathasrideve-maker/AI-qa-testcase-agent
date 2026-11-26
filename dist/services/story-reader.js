import { readFile } from "node:fs/promises";
import path from "node:path";
/**
 * Reads a user story from the input directory.
 *
 * @param fileName - Name of the user story file
 * @returns User story content as a string
 */
export async function readUserStory(fileName) {
    const filePath = path.resolve(process.cwd(), "input", fileName);
    try {
        const storyContent = await readFile(filePath, "utf-8");
        if (!storyContent.trim()) {
            throw new Error("User story file is empty.");
        }
        console.log("User story read successfully!");
        return storyContent;
    }
    catch (error) {
        if (error instanceof Error &&
            "code" in error &&
            error.code === "ENOENT") {
            throw new Error(`User story file not found: ${filePath}`);
        }
        throw error;
    }
}
//# sourceMappingURL=story-reader.js.map
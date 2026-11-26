
import { z } from "zod";

// Define the structure of an individual test case
export const TestCaseSchema = z.object({

  id: z.string(),

  title: z.string(),

  type: z.enum([
    "positive",
    "negative",
    "boundary",
    "security"
  ]),

  priority: z.enum([
    "high",
    "medium",
    "low"
  ]),

  acceptanceCriteriaIds: z.array(z.string()),

  preconditions: z.array(z.string()),

  testData: z.array(z.string()),

  steps: z.array(z.string()).min(1),

  expectedResults: z.array(z.string()).min(1),

  clarificationRequired: z.boolean(),

  clarificationNotes: z.array(z.string())

});

// Define the complete AI response structure
export const TestCaseGenerationSchema = z.object({

  storyId: z.string(),

  storyTitle: z.string(),

  testCases: z.array(TestCaseSchema).min(1),

  clarificationItems: z.array(z.string())

});

// Generate TypeScript types automatically from Zod
export type TestCase = z.infer<typeof TestCaseSchema>;

export type TestCaseGeneration =
  z.infer<typeof TestCaseGenerationSchema>;

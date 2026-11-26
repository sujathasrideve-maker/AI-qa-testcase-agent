import { z } from "zod";
// Schema for an individual test data record
// export const TestDataSchema = z.object({
//     dataId: z.string().min(1),
//     description: z.string().min(1),
//     email: z.string(),
//     password: z.string(),
//     expectedResult: z.string().min(1),
//     category: z.enum([
//         "positive",
//         "negative"
//     ])
// });
export const TestDataSchema = z.object({
  dataId: z.string().min(1),
  description: z.string().min(1),
  email: z.string(),
  password: z.string(),
  phoneNumber: z.string(),
  expectedResult: z.string().min(1),
  category: z.enum(["positive", "negative"])
});
// Schema for the complete test data file
export const TestDataCollectionSchema = z.object({
    scenario: z.string().min(1),
    testData: z.array(TestDataSchema).min(1)
});
//# sourceMappingURL=test-data.types.js.map
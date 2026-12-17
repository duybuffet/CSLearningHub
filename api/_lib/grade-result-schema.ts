import { z } from 'zod';

// Small, flat schema so structured output works across providers. Server post-checks criteria ids against the rubric.
const score = z.number().int().min(1).max(5);

export const gradeResultSchema = z.object({
  overall: score,
  criteria: z.array(z.object({ id: z.string().max(60), score, comment: z.string().max(600) })).min(1).max(12),
  missingPoints: z.array(z.string().max(300)).max(8),
  improvedAnswer: z.string().max(4_000),
});

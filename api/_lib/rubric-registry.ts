import type { GradingRubric } from '../../src/types/interview-content-types.js';
import star from '../../src/interview-content/rubrics/star-behavioral-answer-rubric.json' with { type: 'json' };
import systemDesign from '../../src/interview-content/rubrics/system-design-interview-rubric.json' with { type: 'json' };
import technical from '../../src/interview-content/rubrics/technical-answer-rubric.json' with { type: 'json' };
import hrScreen from '../../src/interview-content/rubrics/hr-screen-rubric.json' with { type: 'json' };

// Static map (not a directory scan) so the function bundler sees and includes every rubric file.
const RUBRICS = new Map<string, GradingRubric>(([star, systemDesign, technical, hrScreen] as GradingRubric[]).map((r) => [r.id, r]));

export const getRubric = (id: string): GradingRubric | undefined => RUBRICS.get(id);

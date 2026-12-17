// Original (self-authored) guidance per competency, used for imported questions that have no guidance of their own.
// Nothing here comes from an upstream repo. Written to behavioral-original-guidance-overlay.json (sourceId "original").
const star = 'Situation and Task in two sentences, then spend most of the time on Action (what *you* did, with the reasoning) and a measurable Result. End with one thing you would do differently.';

export const ORIGINAL_GUIDANCE = {
  'customer-focus': {
    assessesMd: 'Whether you start from the user or customer need and not from the solution, and whether you act on feedback.',
    strongAnswerMd: `${star}\n\nName the customer and what they needed. Show how you learned it (a call, support tickets, data), not a guess. Avoid a story where you only followed instructions.`,
  },
  ownership: {
    assessesMd: 'Whether you act beyond your assigned task, see problems through, and own outcomes including the bad ones.',
    strongAnswerMd: `${star}\n\nShow the moment you chose to act without being asked, and what it cost you. Avoid "we" for everything; the interviewer must hear your part.`,
  },
  learning: {
    assessesMd: 'How quickly and deliberately you close a gap in knowledge, and whether you can say what you learned.',
    strongAnswerMd: `${star}\n\nSay what you did not know, how you found out what to learn (people, docs, small experiments), and how you used it afterwards. A concrete before and after beats "I read a lot".`,
  },
  communication: {
    assessesMd: 'Clarity with different audiences, how you handle pushback, and whether people ended up aligned.',
    strongAnswerMd: `${star}\n\nSay who the audience was and what they cared about, how you adapted your message, and how you checked they understood. Include one concern someone raised and how you answered it.`,
  },
  collaboration: {
    assessesMd: 'How you work with peers across roles, share credit, and ask for help at the right time.',
    strongAnswerMd: `${star}\n\nDescribe the team setup and the friction or gap. Show what you gave to others, not only what you got. Mention how you kept the group moving.`,
  },
  ambiguity: {
    assessesMd: 'How you decide with incomplete information: framing the problem, finding data, and managing risk.',
    strongAnswerMd: `${star}\n\nState what was unknown, how you narrowed it (data, a small spike, an expert), the options you weighed, and why you chose one. Say how you limited the downside if you were wrong.`,
  },
  'disagreement-with-manager': {
    assessesMd: 'Whether you can disagree respectfully with evidence, then commit and support the final decision.',
    strongAnswerMd: `${star}\n\nShow how you raised the disagreement privately with data, listened to their reasons, and what happened next. If you lost the argument, show that you still supported the decision. Avoid blaming the manager.`,
  },
  conflict: {
    assessesMd: 'Whether you address conflict early, focus on the problem and not the person, and rebuild the working relationship.',
    strongAnswerMd: `${star}\n\nDescribe the other person's view fairly, what you did to understand it, and how you reached an agreement or a decision path. Close with the state of the relationship afterwards.`,
  },
  'pressure-deadline': {
    assessesMd: 'How you stay effective under time pressure: scope trade-offs, communication, and quality guardrails.',
    strongAnswerMd: `${star}\n\nShow what you cut or deferred and who agreed to it, how you kept stakeholders informed, and what the outcome was. Mention the cost you accepted and how you paid it back.`,
  },
  prioritization: {
    assessesMd: 'Whether you choose what to do first using impact and urgency, and say no or defer with a reason.',
    strongAnswerMd: `${star}\n\nName the competing items, the criteria you used, and who you told about what you dropped. Give the result of your choice, not only the plan.`,
  },
  mentoring: {
    assessesMd: 'Whether you help others grow: tailored support, feedback, and letting them own the work.',
    strongAnswerMd: `${star}\n\nShow what the person needed (not what you assumed), what you did (pairing, review, stretch task, feedback), and what changed for them. Include a thing that did not work.`,
  },
  leadership: {
    assessesMd: 'Whether you set direction, bring people along without formal authority, and aim higher than the immediate task.',
    strongAnswerMd: `${star}\n\nShow the bigger opportunity you saw, how you made the case, how you got others to join, and the outcome. Be explicit about your role versus the team's.`,
  },
};

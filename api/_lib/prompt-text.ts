// User text is placed inside tagged sections of prompts. Neutralise angle brackets so it cannot close a tag.
/** Topic: a short label, so brackets are simply removed. */
export const cleanTopic = (s: string): string => s.replace(/[<>]/g, '').trim();
/** Question/answer/transcript: keep the content readable (code has generics) but make `<` inert. */
export const escapeAngles = (s: string): string => s.replace(/</g, '&lt;');

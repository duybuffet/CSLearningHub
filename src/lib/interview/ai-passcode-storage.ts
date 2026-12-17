// The AI passcode lives under its own localStorage key: not part of `cs-hub-interview`, so it is never exported or backed up.
export const AI_PASSCODE_KEY = 'cs-hub-interview-ai-passcode';

export function getAiPasscode(): string {
  try {
    return localStorage.getItem(AI_PASSCODE_KEY) ?? '';
  } catch {
    return '';
  }
}

/** Empty string clears it. Returns false when storage is blocked/full. */
export function setAiPasscode(value: string): boolean {
  try {
    if (value) localStorage.setItem(AI_PASSCODE_KEY, value);
    else localStorage.removeItem(AI_PASSCODE_KEY);
    return true;
  } catch {
    return false;
  }
}

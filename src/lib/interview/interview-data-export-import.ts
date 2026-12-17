import { INTERVIEW_STORE_VERSION, migrateInterviewState } from '../../store/interview/interview-state-migrations.ts';
import type { InterviewPersistedState } from '../../types/interview-store-types.ts';

// Backup file for `cs-hub-interview` only — never reads or writes the Learn progress key.
export const BACKUP_APP = 'cs-learning-hub';
export const BACKUP_KIND = 'interview-backup';
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

export interface InterviewBackup {
  app: typeof BACKUP_APP;
  kind: typeof BACKUP_KIND;
  schemaVersion: number;
  exportedAt: string;
  data: InterviewPersistedState;
}

export function buildBackup(data: InterviewPersistedState, now = new Date()): InterviewBackup {
  return { app: BACKUP_APP, kind: BACKUP_KIND, schemaVersion: INTERVIEW_STORE_VERSION, exportedAt: now.toISOString(), data };
}

/** Parse + validate backup text. Throws Error with a readable message; returns migrated state. */
export function parseBackup(text: string): InterviewPersistedState {
  if (new TextEncoder().encode(text).length > MAX_BACKUP_BYTES) throw new Error('File is larger than 5 MB');
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('File is not valid JSON');
  }
  const b = json as Partial<InterviewBackup> | null;
  if (!b || typeof b !== 'object' || b.app !== BACKUP_APP || b.kind !== BACKUP_KIND) {
    throw new Error('Not a CS Learning Hub interview backup');
  }
  if (typeof b.schemaVersion !== 'number' || b.schemaVersion < 0 || b.schemaVersion > INTERVIEW_STORE_VERSION) {
    throw new Error('Backup was made by a newer version of the app');
  }
  return migrateInterviewState(b.data, b.schemaVersion, true);
}

export function backupFileName(now = new Date()): string {
  const d = now.toISOString().slice(0, 10).replace(/-/g, '');
  return `cs-hub-interview-${d}.json`;
}

/** Trigger a browser download of the backup. */
export function downloadBackup(data: InterviewPersistedState): void {
  const blob = new Blob([JSON.stringify(buildBackup(data), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = backupFileName();
  a.click();
  URL.revokeObjectURL(url);
}

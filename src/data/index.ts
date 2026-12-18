import type { Entry } from './types';
import { worldEntries } from './entries/world';
import { characterEntries } from './entries/characters';
import { itemEntries } from './entries/items';
import { mechanicsEntries } from './entries/mechanics';

export type { Entry, Segment, Block, SourceRef, Candidate } from './types';
export { candidates } from './candidates';

export const entries: Entry[] = [...worldEntries, ...characterEntries, ...itemEntries, ...mechanicsEntries];

export const entryById = new Map<string, Entry>(entries.map((e) => [e.id, e]));

export function getEntry(id: string): Entry {
  const entry = entryById.get(id);
  if (!entry) throw new Error(`Unknown entry: ${id}`);
  return entry;
}

/** 收录顺序（新 → 旧），同日期保持数组顺序 */
export const entriesByDate: Entry[] = [...entries].sort((a, b) =>
  a.date === b.date ? entries.indexOf(a) - entries.indexOf(b) : b.date.localeCompare(a.date),
);

export const featuredEntries: Entry[] = entries.filter((e) => e.featured);

export const allTags: string[] = Array.from(new Set(entries.flatMap((e) => e.tags)));

export function countByTag(tag: string): number {
  return entries.filter((e) => e.tags.includes(tag)).length;
}

export const stats = {
  entries: entries.length,
  sourceRefs: entries.reduce((n, e) => n + e.sources.length, 0),
  sourceFiles: new Set(entries.flatMap((e) => e.sources.map((s) => s.file))).size,
  tags: allTags.length,
};

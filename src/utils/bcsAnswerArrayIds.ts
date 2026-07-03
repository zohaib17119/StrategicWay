/** POSSES_CARDS / POSITION_GOALS: answers are populated `{ _id, ... }[]` from GET and bulk-save cache patch. */

export function idsFromPopulatedBcsAnswer(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const ids: string[] = [];
  for (const item of raw) {
    if (item != null && typeof item === "object" && "_id" in item && (item as { _id?: unknown })._id != null) {
      ids.push(String((item as { _id: unknown })._id));
    }
  }
  return ids;
}

export function fingerprintPopulatedBcsAnswer(raw: unknown): string {
  return [...idsFromPopulatedBcsAnswer(raw)].sort().join(",");
}

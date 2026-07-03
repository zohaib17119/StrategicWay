import types from "src/constants/BcsQuestionTypes";

/**
 * Personal culture widgets (WORK_SKILLS, WORK_GOALS, LIFE_EXPERIENCES, CULTURE_GROUPS):
 * GET categories and bulk-user may return `answer` as string[] or populated `{ _id, ... }[]`.
 */

export function catalogAnswerIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const ids: string[] = [];
  for (const item of raw) {
    if (item == null) continue;
    if (typeof item === "string" && item.trim() !== "") {
      ids.push(item.trim());
      continue;
    }
    if (typeof item === "object" && item !== null && "_id" in item && (item as { _id?: unknown })._id != null) {
      ids.push(String((item as { _id: unknown })._id));
    }
  }
  return ids;
}

/** Walk categories map (any order) and collect saved WORK_GOALS answer ids — string[] or populated objects. */
export function collectWorkGoalAnswerIdsFromCategoriesMap(categoriesMap: unknown): Set<string> {
  const ids = new Set<string>();
  if (!Array.isArray(categoriesMap)) return ids;
  for (const cat of categoriesMap) {
    for (const sub of (cat as { subCategories?: unknown[] })?.subCategories ?? []) {
      const q = (sub as { questions?: { type?: string; answers?: { answer?: unknown } } })?.questions;
      if (q?.type !== types.WORK_GOALS) continue;
      for (const id of catalogAnswerIds(q?.answers?.answer)) {
        ids.add(id);
      }
    }
  }
  return ids;
}

export function normalizeSkillsAnswerSelections(raw: unknown): { _id: string; title?: string }[] {
  if (!Array.isArray(raw)) return [];
  const out: { _id: string; title?: string }[] = [];
  for (const item of raw) {
    if (item == null) continue;
    if (typeof item === "string" && item.trim() !== "") {
      out.push({ _id: item.trim(), title: "" });
      continue;
    }
    if (typeof item === "object" && item !== null && "_id" in item && (item as { _id?: unknown })._id != null) {
      const o = item as { _id: unknown; title?: unknown };
      out.push({
        _id: String(o._id),
        title: o.title != null ? String(o.title) : "",
      });
    }
  }
  return out;
}

/** Life / culture lists expect rows with `checked`; seed from saved answer. */
export function catalogAnswersToCheckedRows(raw: unknown): { _id: string; title?: string; checked: boolean; [k: string]: unknown }[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    if (typeof item === "string") {
      return { _id: item.trim(), title: "", checked: true };
    }
    if (item && typeof item === "object" && "_id" in item) {
      const o = item as Record<string, unknown>;
      return {
        ...o,
        _id: String(o._id),
        title: o.title != null ? String(o.title) : "",
        checked: true,
      };
    }
    return { _id: String(item), title: "", checked: true };
  });
}

export function catalogAnswerContainsId(saved: unknown, itemId: string): boolean {
  const id = String(itemId);
  if (!Array.isArray(saved)) return false;
  return saved.some((val) => {
    if (typeof val === "string") return val === id;
    if (val && typeof val === "object" && "_id" in val) return String((val as { _id: unknown })._id) === id;
    return false;
  });
}

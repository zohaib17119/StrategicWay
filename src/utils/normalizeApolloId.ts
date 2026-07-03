/**
 * Normalizes Apollo-related IDs for backwards compatibility.
 * Backend/people DB now uses apolloPeopleId, apolloOrganizationId.
 * FE and other consumers expect apolloId.
 * Ensures apolloId is always set when apolloPeopleId/apolloOrganizationId exists.
 */
export function normalizeApolloId<T extends Record<string, unknown>>(item: T | null | undefined): T {
  if (!item || typeof item !== "object") return item as T;

  const normalized = { ...item };

  const r = normalized as Record<string, unknown>;
  const src = item as Record<string, unknown>;

  // Person/People: apolloId <- apolloPeopleId | id (when apolloId missing)
  const resolvedApolloId = src.apolloId ?? src.apolloPeopleId ?? src.id;
  if (resolvedApolloId != null) {
    r.apolloId = resolvedApolloId;
    // id fallback for components that use contact?.id
    if (r.id == null) r.id = resolvedApolloId;
  }

  // Organization nested object
  if (item.organization && typeof item.organization === "object") {
    const org = item.organization as Record<string, unknown>;
    const orgApolloId =
      org.apolloId ??
      org.apolloOrganizationId ??
      org.apolloPeopleId ??
      org.id;
    (normalized as Record<string, unknown>).organization = {
      ...org,
      apolloId: orgApolloId,
      id: org.id ?? orgApolloId,
    };
  }

  return normalized as T;
}

export function normalizeApolloIds<T extends Record<string, unknown>>(
  items: (T | null | undefined)[] | null | undefined
): T[] {
  if (!items || !Array.isArray(items)) return [];
  return items.map((item) => normalizeApolloId(item)).filter(Boolean);
}

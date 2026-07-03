export type CustomerBrandAuditItem = {
  _id: string;
  heading: string;
  description: { text: string; answer?: string };
};

export const customerBrandAuditMeta: CustomerBrandAuditItem[] = [
  {
    _id: "_07878921",
    heading: "Strength",
    description: {
      text: "Internal factors that give your brand a competitive edge.",
      answer: "",
    },
  },
  {
    _id: "_07878922",
    heading: "Weaknesses",
    description: {
      text: "Internal factors that place your brand at a disadvantage.",
      answer: "",
    },
  },
  {
    _id: "_07878923",
    heading: "Opportunities",
    description: {
      text: "External factors your brand could exploit.",
      answer: "",
    },
  },
  {
    _id: "_07878924",
    heading: "Threats",
    description: {
      text: "External factors that could cause trouble for your brand.",
      answer: "",
    },
  },
];

const headingToMeta = new Map(
  customerBrandAuditMeta.map((m) => [m.heading.trim().toLowerCase(), m])
);

/**
 * API payloads sometimes repeat the same `_id` on every SWOT row; the widget keys updates off `_id`, so one keystroke updates all textareas.
 * Tie rows to meta by heading so each quadrant keeps a stable unique id.
 */
export function normalizeCustomerBrandAuditItems(incoming: CustomerBrandAuditItem[]): CustomerBrandAuditItem[] {
  return incoming.map((it, idx) => {
    const meta = headingToMeta.get((it.heading || "").trim().toLowerCase());
    const uniqueId = meta?._id ?? `${it._id}__${idx}`;
    return {
      ...it,
      _id: uniqueId,
      heading: meta?.heading ?? it.heading,
      description: {
        text: meta?.description?.text ?? it.description?.text ?? "",
        answer: it.description?.answer ?? "",
      },
    };
  });
}

/** Meta (Facebook/Instagram) ad fields sent as `metaAdSetting` on social strategy campaign create. */

export type MetaCampaignObjective = "TRAFFIC" | "ENGAGEMENT" | "AWARENESS" | "LEADS" | "SALES";

export type MetaAudienceType = "BUILD_OWN" | "SAVED" | "CUSTOM_LOOKALIKE";

export const META_OBJECTIVE_OPTIONS: { value: MetaCampaignObjective; label: string }[] = [
    { value: "TRAFFIC", label: "Traffic" },
    { value: "ENGAGEMENT", label: "Engagement" },
    { value: "AWARENESS", label: "Awareness" },
    { value: "LEADS", label: "Leads" },
    { value: "SALES", label: "Sales" },
];

export const META_AUDIENCE_OPTIONS: { value: MetaAudienceType; label: string }[] = [
    { value: "BUILD_OWN", label: "Build your own audience" },
    { value: "SAVED", label: "Use saved audience" },
    { value: "CUSTOM_LOOKALIKE", label: "Use custom or lookalike audiences" },
];

export function formatMetaObjectiveLabels(objectives: MetaCampaignObjective[]): string {
    if (!objectives?.length) return "—";
    const map = new Map(META_OBJECTIVE_OPTIONS.map((o) => [o.value, o.label]));
    return objectives.map((v) => map.get(v) ?? v).join(", ");
}

export function metaAudienceLabel(audience: MetaAudienceType | ""): string {
    if (!audience) return "—";
    return META_AUDIENCE_OPTIONS.find((o) => o.value === audience)?.label ?? audience;
}

export interface MetaAdSetting {
    campaignName: string;
    /** Stored as string in UI; backend may receive number from payload assembly */
    budget: string;
    /** One or more objectives; API field is `campaignObjective` (string[]). */
    campaignObjectives: MetaCampaignObjective[];
    isSpecialCategory: boolean;
    audienceType: MetaAudienceType | "";
    isEUTarget: boolean;
}

/** Distinguishes Meta ad flow vs standard organic post campaign in API body `type`. */
export type SocialStrategyCampaignPayloadType = "META_AD_CAMPAIGN" | "POST_CAMPAIGN";

export const INITIAL_META_AD_SETTING: MetaAdSetting = {
    campaignName: "",
    budget: "",
    campaignObjectives: [],
    isSpecialCategory: false,
    audienceType: "",
    isEUTarget: false,
};

import * as yup from "yup";

const HAS_PROTOCOL = /^[a-zA-Z][a-zA-Z\d+\-.]*:/;

export const normalizeOnboardingWebsiteUrl = (value: string | undefined | null): string => {
    const v = String(value ?? "").trim();
    if (!v) return v;
    if (HAS_PROTOCOL.test(v)) return v;
    return `https://${v}`;
};

export const onboardingCompanyWebsiteField = () =>
    yup
        .string()
        .required("Website is required")
        .transform((value) => (typeof value === "string" ? value.trim() : value))
        .test("non-empty-trimmed", "Website is required", (v) => !!v && v.length > 0)
        .transform((value) => normalizeOnboardingWebsiteUrl(value))
        .url(
            "Please enter a valid URL (e.g. https://example.com or www.example.com)"
        );

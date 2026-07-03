import { SelfAssessmentJSON } from "../types/selfAssessment";

export const isSelfAssessmentValid = (data: SelfAssessmentJSON | null) => {
  if (!data || typeof data !== "object") return false;

  const allTrue = (section?: Record<string, boolean>) => {
    if (!section || typeof section !== "object") return false;

    const values = Object.values(section).filter(
      (v) => typeof v === "boolean"
    );

    if (!values.length) return false; // treat empty / malformed sections as invalid

    return values.every((v) => v === true);
  };

  // Required sections – if any is missing or not fully true → invalid
  if (!allTrue(data.functionalTesting as any)) return false;
  if (!allTrue(data.integrationAndEnvironment as any)) return false;
  if (!allTrue(data.codeQuality as any)) return false;
  if (!allTrue(data.documentation as any)) return false;

  // UI/UX is optional – we don't block on it here
  return true;
};
export const isSelfAssessmentAllFalse = (data: SelfAssessmentJSON | null) => {
  if (!data || typeof data !== "object") return true;

  const sectionKeys: (keyof SelfAssessmentJSON)[] = [
    "functionalTesting",
    "integrationAndEnvironment",
    "codeQuality",
    "documentation",
    "uiux", // optional, but we still count its booleans
  ];

  const bools: boolean[] = [];

  for (const key of sectionKeys) {
    const section = data[key] as Record<string, boolean> | undefined;
    if (section && typeof section === "object") {
      Object.values(section).forEach((v) => {
        if (typeof v === "boolean") {
          bools.push(v);
        }
      });
    }
  }

  // If there are no boolean fields at all, treat it as "all false"
  if (!bools.length) return true;

  return bools.every((v) => v === false);
};
export const validateSelfAssessmentRequiredFields = (data: SelfAssessmentJSON | null) => {
  if (!data) return { valid: false, missing: ["All fields missing"] };

  const missing: string[] = [];

  // Sign-off fields
  if (!data.developerName?.trim()) missing.push("Developer Name");
  if (!data.date?.trim()) missing.push("Date");
  if (!data.ticketNumber?.trim()) missing.push("Ticket / Story #");

  // Text areas
  if (!data.specificAreasTested?.trim()) missing.push("Specific areas tested");
  if (!data.howQAReproduce?.trim()) missing.push("How QA can reproduce your testing");

  return {
    valid: missing.length === 0,
    missing,
  };
};

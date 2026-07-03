// src/components/DeveloperSelfAssessmentForm.tsx
import React, { useCallback, useMemo } from "react";
import { SelfAssessmentJSON } from "src/types/selfAssessment";
import Styles from "./DeveloperSelfAssessmentForm.module.scss";

interface DeveloperSelfAssessmentFormProps {
  value?: SelfAssessmentJSON | null;
  onChange: (val: SelfAssessmentJSON) => void;
  canEdit: boolean;
  currentUser?: {
    firstName?: string;
    lastName?: string;
  };
  /** Last 6 digits of the task ID, e.g. CanvasFormData._id.slice(-6) */
  ticketShortId?: string;
}

// Type-safe defaults
const DEFAULTS = {
  functionalTesting: {
    coreFunctionalityWorks: false,
    acceptanceCriteriaMet: false,
    edgeCasesTested: false,
    errorHandlingVerified: false,
  },
  integrationAndEnvironment: {
    testedInCorrectEnvironment: false,
    integrationsVerified: false,
    configurationVerified: false,
    authenticationFlowTested: false,
  },
  uiux: {
    visualReviewCompleted: false,
    brandingCorrect: false,
    responsiveCrossBrowser: false,
    noDebugContentVisible: false,
  },
  codeQuality: {
    selfCodeReviewDone: false,
    noConsoleErrors: false,
    todosRemoved: false,
    testsUpdated: false,
  },
  documentation: {
    testingNotesProvided: false,
    knownIssuesFlagged: false,
    configurationChangesDocumented: false,
  },
} as const;

// Checkbox configuration for cleaner rendering
const SECTIONS = {
  functionalTesting: {
    title: "Functional Testing",
    required: true,
    hint: undefined,
    items: [
      { key: "coreFunctionalityWorks", label: "Core functionality works as specified" },
      { key: "acceptanceCriteriaMet", label: "All acceptance criteria are met" },
      { key: "edgeCasesTested", label: "Edge cases tested (invalid inputs, empty states, boundaries)" },
      { key: "errorHandlingVerified", label: "Error handling and messages verified" },
    ],
  },
  integrationAndEnvironment: {
    title: "Integration & Environment",
    required: true,
    hint: undefined,
    items: [
      { key: "testedInCorrectEnvironment", label: "Tested in correct environment (matches demo/deploy env)" },
      { key: "integrationsVerified", label: "All integrations / APIs verified" },
      { key: "configurationVerified", label: "Configs (URLs, keys, endpoints) verified for this environment" },
      { key: "authenticationFlowTested", label: "Authentication / login flows tested (if applicable)" },
    ],
  },
  uiux: {
    title: "UI / UX",
    required: false,
    hint: "Frontend devs should complete this. Backend devs may skip.",
    items: [
      { key: "visualReviewCompleted", label: "Visual review completed (layout, spacing, design)" },
      { key: "brandingCorrect", label: "Branding correct (logos, colors, typography)" },
      { key: "responsiveCrossBrowser", label: "Responsive and cross-browser behavior verified" },
      { key: "noDebugContentVisible", label: "No debug content / test data visible to end users" },
    ],
  },
  codeQuality: {
    title: "Code Quality",
    required: true,
    hint: undefined,
    items: [
      { key: "selfCodeReviewDone", label: "I have reviewed my own code for quality & clarity" },
      { key: "noConsoleErrors", label: "No console / runtime errors in logs" },
      { key: "todosRemoved", label: "No leftover TODO / FIXME comments in production code" },
      { key: "testsUpdated", label: "Tests written / updated where needed" },
    ],
  },
  documentation: {
    title: "Documentation",
    required: true,
    hint: undefined,
    items: [
      { key: "testingNotesProvided", label: "Testing notes provided for QA" },
      { key: "knownIssuesFlagged", label: "Known issues / limitations clearly flagged" },
      { key: "configurationChangesDocumented", label: "Configuration changes documented and communicated" },
    ],
  },
} as const;

const DeveloperSelfAssessmentForm: React.FC<DeveloperSelfAssessmentFormProps> = React.memo(
  ({ value, onChange, canEdit, currentUser, ticketShortId }) => {
    // Precompute nice defaults for name & date
    const defaultDeveloperName = useMemo(() => {
      const first = currentUser?.firstName || "";
      const last = currentUser?.lastName || "";
      return `${first} ${last}`.trim();
    }, [currentUser?.firstName, currentUser?.lastName]);

    const defaultDate = useMemo(() => {
      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const year = now.getFullYear();
      // Matches your placeholder: MM/DD/YYYY
      return `${month}/${day}/${year}`;
    }, []);

    // Normalize value with comprehensive null/undefined handling
    const safeValue: SelfAssessmentJSON = useMemo(() => {
      const base: SelfAssessmentJSON = {
        developerName: defaultDeveloperName,
        date: defaultDate,
        ticketNumber: ticketShortId || "",
        specificAreasTested: "",
        howQAReproduce: "",
        ...DEFAULTS,
      };

      if (!value || typeof value !== "object") {
        return base;
      }

      return {
        ...base,
        // allow persisted / user-edited values to override defaults
        developerName: value.developerName ?? base.developerName,
        date: value.date ?? base.date,
        ticketNumber: value.ticketNumber ?? base.ticketNumber,
        specificAreasTested: value.specificAreasTested ?? "",
        howQAReproduce: value.howQAReproduce ?? "",
        functionalTesting: { ...DEFAULTS.functionalTesting, ...(value.functionalTesting ?? {}) },
        integrationAndEnvironment: {
          ...DEFAULTS.integrationAndEnvironment,
          ...(value.integrationAndEnvironment ?? {}),
        },
        uiux: { ...DEFAULTS.uiux, ...(value.uiux ?? {}) },
        codeQuality: { ...DEFAULTS.codeQuality, ...(value.codeQuality ?? {}) },
        documentation: { ...DEFAULTS.documentation, ...(value.documentation ?? {}) },
      };
    }, [value, defaultDeveloperName, defaultDate, ticketShortId]);

    // Generic section updater
    const updateSection = useCallback(
      <K extends keyof typeof DEFAULTS>(section: K, patch: Partial<(typeof DEFAULTS)[K]>) => {
        onChange({
          ...safeValue,
          [section]: { ...safeValue[section], ...patch },
        });
      },
      [safeValue, onChange]
    );

    // Top-level field updater
    const updateField = useCallback(
      (
        field: keyof Pick<
          SelfAssessmentJSON,
          "developerName" | "date" | "ticketNumber" | "specificAreasTested" | "howQAReproduce"
        >,
        value: string
      ) => {
        onChange({ ...safeValue, [field]: value });
      },
      [safeValue, onChange]
    );

    // Render checkbox section
    const renderCheckboxSection = useCallback(
      <K extends keyof typeof SECTIONS>(sectionKey: K) => {
        const section = SECTIONS[sectionKey];
        const sectionData = safeValue[sectionKey];

        return (
          <div className={Styles.section} key={sectionKey}>
            <div className={Styles.sectionHeaderRow}>
              <h5 className={Styles.sectionTitle}>
                {section.title} {section.required && <span className={Styles.required}>*</span>}
              </h5>
              {section.hint && <span className={Styles.optionalHint}>{section.hint}</span>}
            </div>
            <ul className={Styles.checkboxList}>
              {section.items.map((item) => (
                <li key={item.key}>
                  <label className={Styles.checkboxItem}>
                    <input
                      type="checkbox"
                      disabled={!canEdit}
                      checked={sectionData?.[item.key] ?? false}
                      onChange={(e) => updateSection(sectionKey, { [item.key]: e.target.checked } as any)}
                    />
                    <span>{item.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        );
      },
      [safeValue, canEdit, updateSection]
    );

    return (
      <div className={Styles.formWrapper}>
        <p className={Styles.introText}>
            Going forward, before any work goes to QA, you'll complete this checklist. This isn't about trust—it's about having a systematic approach to quality. If you can't check something off, the work isn't ready. If something on here doesn't make sense or isn't relevant, tell me now and we'll adjust it. But the concept is non-negotiable.
        </p>
        <p className={Styles.introText}>
          Before marking this task as <strong>Ready to Test</strong>, please confirm each required item and fill in the
          sign-off details.
        </p>

        {/* Checkbox Sections */}
        {renderCheckboxSection("functionalTesting")}
        {renderCheckboxSection("integrationAndEnvironment")}
        {renderCheckboxSection("uiux")}
        {renderCheckboxSection("codeQuality")}
        {renderCheckboxSection("documentation")}

        {/* Sign-Off Section */}
        <div className={`${Styles.section} ${Styles.sectionBorder}`}>
          <h5 className={Styles.sectionTitle}>Sign-Off</h5>
          <div className={Styles.signOffRow}>
            <div className={Styles.field}>
              <label>
                Developer Name <span className={Styles.required}>*</span>
              </label>
              <input
                type="text"
                className={Styles.input}
                value={safeValue.developerName}
                disabled={!canEdit}
                onChange={(e) => updateField("developerName", e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div className={Styles.field}>
              <label>
                Date <span className={Styles.required}>*</span>
              </label>
              <input
                type="text"
                className={Styles.input}
                value={safeValue.date}
                disabled={!canEdit}
                onChange={(e) => updateField("date", e.target.value)}
                placeholder="MM/DD/YYYY"
              />
            </div>
            <div className={Styles.field}>
              <label>
                Ticket / Story # <span className={Styles.required}>*</span>
              </label>
              <input
                type="text"
                className={Styles.input}
                value={safeValue.ticketNumber}
                disabled={!canEdit}
                onChange={(e) => updateField("ticketNumber", e.target.value)}
                placeholder="e.g., ABC123"
              />
            </div>
          </div>
        </div>

        {/* Text Areas */}
        <div className={Styles.section}>
          <div className={Styles.field}>
            <label>
              Specific areas tested <span className={Styles.required}>*</span>
            </label>
            <textarea
              className={Styles.selfAssessmentTextarea}
              rows={4}
              disabled={!canEdit}
              value={safeValue.specificAreasTested}
              onChange={(e) => updateField("specificAreasTested", e.target.value)}
              placeholder="List what you tested in detail..."
            />
          </div>

          <div className={Styles.field}>
            <label>
              How QA can reproduce your testing <span className={Styles.required}>*</span>
            </label>
            <textarea
              className={Styles.selfAssessmentTextarea}
              rows={4}
              disabled={!canEdit}
              value={safeValue.howQAReproduce}
              onChange={(e) => updateField("howQAReproduce", e.target.value)}
              placeholder="Step-by-step instructions for QA..."
            />
          </div>
        </div>
      </div>
    );
  }
);

DeveloperSelfAssessmentForm.displayName = "DeveloperSelfAssessmentForm";

export default DeveloperSelfAssessmentForm;

import { useMemo, useState } from "react";
import { FiArrowLeft, FiChevronLeft } from "react-icons/fi";
import SelectCustom from "src/components/common/Form/SelectCustom";
import styles from "./styles.module.scss";

interface CallCustomerProps {
  invoiceData?: any;
  onBack: () => void;
  onCallComplete?: (notes: string) => void;
}

const CallCustomer: React.FC<CallCustomerProps> = ({ invoiceData, onBack, onCallComplete }) => {
  const [selectedRole, setSelectedRole] = useState({
    _id: "professional",
    title: "Professional",
    value: "professional",
    label: "Professional",
  });
  const [selectedLanguage, setSelectedLanguage] = useState({
    _id: "english",
    title: "English",
    value: "english",
    label: "English",
  });
  const [selectedNotice, setSelectedNotice] = useState({
    _id: "final",
    title: "Final Payment Notice",
    value: "final",
    label: "Final Payment Notice",
  });
  const [selectedKnowledge, setSelectedKnowledge] = useState<any>({
    _id: "knowledge_base",
    title: "Knowledge Base",
    value: "knowledge_base",
    label: "Knowledge Base",
  });

  const [firstMessage, setFirstMessage] = useState<string>(
    "Hello [Contact Name], this is [Your Name] from [Company Name]. I noticed you recently expressed interest in our [specific feature], and I'm here to help ensure we address what matters most to you."
  );
  const [systemPrompt, setSystemPrompt] = useState<string>(
    "Hello [Contact Name], this is [Your Name] from [Company Name]. I noticed you recently expressed interest in our [specific feature], and I'm here to help ensure we address what matters most to you."
  );

  const roleOptions = useMemo(
    () => [
      { _id: "professional", title: "Professional" },
      { _id: "friendly", title: "Friendly" },
      { _id: "formal", title: "Formal" },
    ],
    []
  );

  const languageOptions = useMemo(
    () => [
      { _id: "english", title: "English" },
      { _id: "spanish", title: "Spanish" },
      { _id: "french", title: "French" },
    ],
    []
  );

  const noticeOptions = useMemo(
    () => [
      { _id: "final", title: "Final Payment Notice" },
      { _id: "second", title: "Second Reminder" },
      { _id: "first", title: "First Reminder" },
    ],
    []
  );

  const knowledgeOptions = useMemo(
    () => [
      { _id: "knowledge_base", title: "Knowledge Base" },
      { _id: "company_policies", title: "Company Policies" },
      { _id: "payment_terms", title: "Payment Terms" },
    ],
    []
  );

  const callDate = useMemo(() => {
    const date = new Date();
    return {
      dateLabel: date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      timeLabel: date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      tzLabel: "EST",
    };
  }, []);

  const robiName = invoiceData?.robi?.name ?? "Robi";
  const robiPhone = invoiceData?.robi?.phone ?? "555-555-5555";

  const handleSave = () => {
    onCallComplete?.(
      JSON.stringify(
        {
          role: selectedRole.label ?? selectedRole.title,
          language: selectedLanguage.label ?? selectedLanguage.title,
          notice: selectedNotice.label ?? selectedNotice.title,
          knowledge: selectedKnowledge.label ?? selectedKnowledge.title,
          firstMessage,
          systemPrompt,
        },
        null,
        2
      )
    );
    onBack();
  };

  return (
    <div className={styles.callContainer}>
      <div className={styles.topRow}>
        <button type="button" className={styles.backButton} onClick={onBack} aria-label="Back">
          <FiChevronLeft />
        </button>
        <div className={styles.topRowSpacer} />
        <button type="button" className={styles.testRobiButton}>
          Test Robi
        </button>
      </div>

      <div className={styles.layout}>
        <div className={styles.leftCol}>
          <div className={styles.title}>{robiName}</div>
          <div className={styles.subtitle}>{robiPhone}</div>


          <p className={styles.subDateTitle}>Date And Time</p>
          <div className={styles.chips}>
            <span className={styles.chip}>{callDate.dateLabel}</span>
            <span className={styles.chip}>{callDate.timeLabel}</span>
            <span className={styles.chip}>{callDate.tzLabel}</span>
          </div>

          <div className={styles.messageRow}>
            <div className={styles.messageLabel}>First Message</div>
            <div className={styles.messageLine}>
              <input
                className={styles.messageInput}
                value={firstMessage}
                onChange={(e) => setFirstMessage(e.target.value)}
              />
              <button type="button" className={styles.generateLink}>
                Generate
              </button>
            </div>
          </div>

          <div className={styles.messageRow}>
            <div className={styles.messageLabel}>System Prompt</div>
            <div className={styles.messageLine}>
              <input
                className={styles.messageInput}
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
              />
              <button type="button" className={styles.generateLink}>
                Generate
              </button>
            </div>
          </div>

          <div className={styles.footerRow}>
            <button type="button" className={styles.saveButton} onClick={handleSave}>
              Save
            </button>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.selectStack}>
            <SelectCustom
              options={roleOptions}
              value={selectedRole}
              onChange={(option) => setSelectedRole(option)}
              placeholder="Professional"
              variant="round"
              customClass={styles.select}
            />
            <SelectCustom
              options={languageOptions}
              value={selectedLanguage}
              onChange={(option) => setSelectedLanguage(option)}
              placeholder="English"
              variant="round"
              customClass={styles.select}
            />
            <SelectCustom
              options={noticeOptions}
              value={selectedNotice}
              onChange={(option) => setSelectedNotice(option)}
              placeholder="Final Payment Notice"
              variant="round"
              customClass={styles.select}
            />

            <div className={styles.knowledgeRow}>
              <SelectCustom
                options={knowledgeOptions}
                value={selectedKnowledge}
                onChange={(option) => setSelectedKnowledge(option)}
                placeholder="Knowledge Base"
                variant="round"
                customClass={styles.select}
              />
              <button type="button" className={styles.plusButton} aria-label="Add">
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallCustomer;

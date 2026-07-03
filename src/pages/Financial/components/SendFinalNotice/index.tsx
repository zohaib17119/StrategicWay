import { useMemo, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./styles.module.scss";

interface SendFinalNoticeProps {
  invoiceData?: any;
  onBack: () => void;
  onSend?: (data: any) => void;
}

const SendFinalNotice: React.FC<SendFinalNoticeProps> = ({ invoiceData, onBack, onSend }) => {
  const [from, setFrom] = useState<string>(invoiceData?.customer?.name ? "Accounts" : "");
  const [to, setTo] = useState<string>(invoiceData?.customer?.email ?? "");
  const [subject, setSubject] = useState<string>(
    invoiceData?.invoiceNumber ? `Final Notice: Invoice ${invoiceData.invoiceNumber}` : ""
  );
  const [bodyHtml, setBodyHtml] = useState<string>(
    '<p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Hi there,</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">This is a final notice regarding your outstanding invoice. Please arrange payment at your earliest convenience.</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Thank you,</p>'
  );

  const editorInit = useMemo(
    () => ({
      menubar: false,
      statusbar: false,
      toolbar_location: "bottom",
      plugins: "link lists table autoresize",
      toolbar:
        "undo redo | bold italic underline | alignleft aligncenter alignright | bullist numlist | link | removeformat",
      content_style: "body { font-family: Inter, helvetica, arial, sans-serif; font-size: 14px; }",
    }),
    []
  );

  const handleSend = () => {
    onSend?.({
      from,
      to,
      subject,
      bodyHtml,
      invoiceId: invoiceData?.invoiceNumber,
    });
    onBack();
  };

  return (
    <div className={styles.noticeContainer}>
      <div className={styles.topRow}>
        <button type="button" className={styles.backButton} onClick={onBack} aria-label="Back">
          <FiArrowLeft />
        </button>
        <div className={styles.topRowSpacer} />
        <button type="button" className={styles.sendButton} onClick={handleSend}>
          Send
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.row}>
          <div className={styles.rowLabel}>From</div>
          <input className={styles.rowInput} value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>
        <div className={styles.row}>
          <div className={styles.rowLabel}>To</div>
          <input className={styles.rowInput} value={to} onChange={(e) => setTo(e.target.value)} />
        </div>
        <div className={styles.row}>
          <div className={styles.rowLabel}>Subject</div>
          <input className={styles.rowInput} value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>

        <div className={styles.editorWrap}>
          <Editor
            apiKey={import.meta.env.VITE_ROBI_TINY_EDITOR_API_KEY}
            value={bodyHtml}
            onEditorChange={(content) => setBodyHtml(content)}
            init={editorInit}
          />
        </div>
      </div>
    </div>
  );
};

export default SendFinalNotice;

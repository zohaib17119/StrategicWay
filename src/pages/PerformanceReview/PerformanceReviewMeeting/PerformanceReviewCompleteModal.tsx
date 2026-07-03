import { Modal } from "react-bootstrap";
import { useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import { saveAs } from "file-saver";
import "./PerformanceReviewCompleteModal.css";

type Props = {
  show: boolean;
  notesText: string;
  onDone: () => void;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export default function PerformanceReviewCompleteModal({
  show,
  notesText,
  onDone,
}: Props) {
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadingWord, setDownloadingWord] = useState(false);

  const canDownload = useMemo(() => Boolean(notesText && notesText.trim()), [notesText]);

  const handleDownloadPdf = async () => {
    if (!canDownload) return;
    setDownloadingPdf(true);
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait" });
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 40;
      const maxWidth = pageWidth - margin * 2;
      const lineHeight = 14;
      const lines = doc.splitTextToSize(notesText, maxWidth);

      let y = 60;
      lines.forEach((line: string) => {
        if (y > pageHeight - margin) {
          doc.addPage();
          y = 60;
        }
        doc.text(line, margin, y);
        y += lineHeight;
      });

      doc.save("performance-review-notes.pdf");
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleDownloadWord = async () => {
    if (!canDownload) return;
    setDownloadingWord(true);
    try {
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /></head><body><pre style="white-space:pre-wrap;font-family:Arial, sans-serif; font-size: 12px;">${escapeHtml(
        notesText
      )}</pre></body></html>`;

      const blob = new Blob(["\ufeff", html], {
        type: "application/msword;charset=utf-8",
      });

      saveAs(blob, "performance-review-notes.doc");
    } finally {
      setDownloadingWord(false);
    }
  };

  return (
    <Modal
      show={show}
      onHide={onDone}
      centered
      backdrop="static"
      keyboard={false}
      contentClassName="prCompleteModalContent"
    >
      <Modal.Body>
        <div className="prCompleteModal">
          <div className="prCompleteTitle">Performance Review Complete</div>
          <div className="prCompleteText">
            Be sure to save your notes before you leave. There will always be a copy in the employee&apos;s Direct
            Reports if you want to download them later.
          </div>

          <div className="prCompleteActions">
            <button
              type="button"
              className="prCompleteBtn prCompleteBtnPdf"
              onClick={handleDownloadPdf}
              disabled={Boolean(!canDownload || downloadingPdf || downloadingWord)}
            >
                {downloadingPdf ? "Downloading…" : "PDF"}
            </button>

            <button
              type="button"
              className="prCompleteBtn prCompleteBtnWord"
              onClick={handleDownloadWord}
              disabled={Boolean(!canDownload || downloadingPdf || downloadingWord)}
            >
                {downloadingWord ? "Downloading…" : "Microsoft Word"}
            </button>

            <button type="button" className="prCompleteBtn prCompleteBtnDone" onClick={onDone}>
              Done
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}

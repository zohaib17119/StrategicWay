import React, { useEffect, useState } from "react";
import { marked } from "marked";

interface TranscriptViewerProps {
  transcript: string;
}

const TranscriptViewer: React.FC<TranscriptViewerProps> = ({ transcript }) => {
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    const convertMarkdown = async () => {
      try {
        const parsed = await marked.parse(transcript, { breaks: true });
        if (isMounted) setHtml(parsed);
      } catch (err) {
        console.error("Error parsing transcript:", err);
      }
    };

    convertMarkdown();

    return () => {
      isMounted = false;
    };
  }, [transcript]);

  return (
    <div
      className="transcriptFormated"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default TranscriptViewer;

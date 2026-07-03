import { memo, useEffect, useState } from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import DOMPurify from "dompurify";
import './style.css';
import { normalizeExtension } from "src/utils/file";

const DocumentViewer = ({ url, extension, height = "60vh" }: { url: string, extension: string, height?: string }) => {
    let fileExtension = extension.replaceAll(".", "");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (fileExtension === "html" || fileExtension === "txt") {
            fetch(url)
                .then((response) => response.text())
                .then((text) => setContent(text))
                .catch((error) => console.error("Error fetching content:", error));
        }
    }, [url, fileExtension]);

    // Check if the content contains HTML tags
    const containsHTML = (text) => {
        return /<[a-z][\s\S]*>/i.test(text);
    };

    if (fileExtension === "html" || (fileExtension === "txt" && containsHTML(content))) {
        return (
            <div
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
                style={{ width: "100%", height: height, padding: "10px", overflow: "auto" }}
            />
        );
    }

    if (fileExtension === "txt") {
        return (
            <pre style={{ whiteSpace: "pre-wrap", padding: "10px", backgroundColor: "#f5f5f5", width: "100%", height: height, overflow: "auto" }}>
                {content}
            </pre>
        );
    }

    fileExtension = normalizeExtension(extension);

    const docs = [{ uri: url, fileType: fileExtension }];
    return (
        <DocViewer
            documents={docs}
            pluginRenderers={DocViewerRenderers}
            style={{ width: "100%", height: height }}
            config={{
                header: {
                    disableHeader: true,
                }
            }}
        />
    );
};

export default memo(DocumentViewer);
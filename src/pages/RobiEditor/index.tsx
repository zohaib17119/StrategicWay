import React, { useRef, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Editor } from "@tinymce/tinymce-react";
import { uploadMultipleAttachmentsToServer } from "src/utils/uploadHelpers";
import { newRobiServer } from "src/Services/httpRobi.service";
import { getSessionToken } from "src/Services/http.service";
import Styles from "./styles.module.scss";
import { marked } from "marked";
import Button from "src/components/common/Button";
import Heading from "src/components/common/Heading";
import { toast } from "react-toastify";
import { AiOutlineUpload } from "react-icons/ai";
import { IoRefresh } from "react-icons/io5";
import { LuDownload } from "react-icons/lu";
import { GrAttachment } from "react-icons/gr";
import { IoChevronDown } from "react-icons/io5";
import RobiChatFileUploadToWSModal from "src/components/Modals/RobiChatFileUploadToWSModal";
import axios from "axios";
import { useAuth } from "src/hooks/useAuth";
import RenderAvatar from "src/components/common/RenderAvatar";
const RobiIconBlack = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg"

// ─── PDF localStorage helpers ─────────────────────────────────────────────────
const PDF_STORAGE_KEY = "robi_pending_pdf";
const SESSION_ID_KEY = "robi_session_id";

export type StoredPDF = { base64: string; filename: string };

export const savePdfToStorage = (blob: Blob, filename: string): void => {
  const reader = new FileReader();
  reader.onloadend = () => {
    try {
      localStorage.setItem(
        PDF_STORAGE_KEY,
        JSON.stringify({ base64: reader.result, filename })
      );
    } catch (e) {
      console.warn("localStorage quota:", e);
    }
  };
  reader.readAsDataURL(blob);
};

export const loadPdfFromStorage = (): StoredPDF | null => {
  try {
    const raw = localStorage.getItem(PDF_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearPdfFromStorage = (): void =>
  localStorage.removeItem(PDF_STORAGE_KEY);

export const base64ToFile = (dataUrl: string, filename: string): File => {
  const [header, b64] = dataUrl.split(",");
  const mime = header.match(/:(.*?);/)?.[1] ?? "application/pdf";
  const bytes = atob(b64);
  const ab = new ArrayBuffer(bytes.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < bytes.length; i++) ia[i] = bytes.charCodeAt(i);
  return new File([ab], filename, { type: mime });
};

type ReferenceFile = {
  id: string;
  name: string;
  url?: string;
  kind: "local" | "url";
};

type ChatMessage = {
  role: string;
  content: string;
  html?: string;
  fileUrl?: string;
  attachments?: ReferenceFile[];
};

const MarkdownMessage: React.FC<{ content: string }> = ({ content }) => {
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    const convertMarkdown = async () => {
      try {
        marked.setOptions({
          breaks: true,
          gfm: true,
        });

        const parsed = await marked.parse(content);
        if (isMounted) setHtml(parsed);
      } catch (err) {
        console.error("Error parsing markdown:", err);
        if (isMounted) setHtml(content);
      }
    };

    convertMarkdown();

    return () => {
      isMounted = false;
    };
  }, [content]);

  return (
    <div
      className="chat-text-formatted"
      dangerouslySetInnerHTML={{ __html: html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "") }}
    />
  );
};

/**
 * Collects all unique reference IDs and URLs from the full message history.
 * This ensures the AI always has access to every file ever attached in the chat.
 */
const collectAllReferences = (
  messages: ChatMessage[],
  pendingFiles: ReferenceFile[]
): { referenceIds: string[]; referenceUrls: string[] } => {
  const allFiles: ReferenceFile[] = [];

  // Gather files from all previous messages
  for (const msg of messages) {
    if (msg.attachments && msg.attachments.length > 0) {
      allFiles.push(...msg.attachments);
    }
  }

  // Add current pending files
  allFiles.push(...pendingFiles);

  // Deduplicate by id
  const seen = new Set<string>();
  const unique = allFiles.filter((f) => {
    if (seen.has(f.id)) return false;
    seen.add(f.id);
    return true;
  });

  const referenceIds = unique
    .filter((f) => f.kind === "local" && f.id)
    .map((f) => f.id);

  const referenceUrls = unique
    .filter((f) => f.url && f.url.trim() !== "")
    .map((f) => f.url!);

  return { referenceIds, referenceUrls };
};

// ─── Feature Flag ─────────────────────────────────────────────────────────
const USE_STREAMING = true;  // Set to false to use blocking /chat endpoint

export default function App() {
  const location = useLocation();
  const { user: currentUser } = useAuth();
  const editorRef = useRef<any>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const [exportPdfLoading, setExportPdfLoading] = useState(false);
  const [exportDocxLoading, setExportDocxLoading] = useState(false);
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);
  const [pdfLoaderForWorkspace, setPdfLoaderForWorkspace] = useState(false);
  const [pendingWorkspacePdf, setPendingWorkspacePdf] = useState<File | null>(
    null
  );

  // Files staged for the NEXT message (cleared after send, then stored in message.attachments)
  const [pendingFiles, setPendingFiles] = useState<ReferenceFile[]>([]);

  const welcomeMessage: ChatMessage = {
    role: "assistant",
    content:
      "<span style='color:#233849; font-weight:600; font-size: 16px'>Hi, I'm Robi.</span><br/><span style='color:#64748B'>Need a document? I create proposals, reports, training materials, and professional deliverables aligned to your business. Just tell me what you need.</span><br/><br/><span style='color:#64748B'>Examples:</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Write a job description for a VP of Operations\"</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Draft an executive summary for our investor packet\"</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Create a training guide for our new sales process\"</span><br/><span style='color:#64748B'>What do you need?</span>",
  };
  const [sessionId, setSessionId] = useState<string>(() => {
    const stored = localStorage.getItem(SESSION_ID_KEY);
    if (stored) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem(SESSION_ID_KEY, newId);
    return newId;
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Streaming state
  const [statusMessage, setStatusMessage] = useState<string>("");
  const streamingMessageIdxRef = useRef<number | null>(null);

  const [chatHistoryLoading, setChatHistoryLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 50,
    offset: 0,
    returned: 0,
    hasMore: false,
  });
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);

  const loadHistory = async (offsetToLoad = 0) => {
    setChatHistoryLoading(true);
    try {
      const { data } = await newRobiServer.get(
        `/ai/chat/history?limit=50&offset=${offsetToLoad}&sessionId=${sessionId}`
      );
      if (data?.code === 200) {
        const h = data.data.history || [];
        const pag = data.data.pagination;

        const mappedHistory: ChatMessage[] = h
          .filter((msg: any) => ["user", "assistant"].includes(msg.role))
          .map((msg: any) => {
            if (msg.role === "assistant" && msg.mode === "document") {
              return {
                role: "assistant",
                content: "Document generated. Preview below. Choose to append or replace.",
                html: msg.fullHTML || msg.text || "",
              };
            }
            return {
              role: msg.role,
              content: msg.content || "",
            };
          });

        if (offsetToLoad === 0) {
          setShouldAutoScroll(true);
          setChatMessages(mappedHistory.length > 0 ? mappedHistory : [welcomeMessage]);
        } else {
          setShouldAutoScroll(false);
          setChatMessages((prev) => [...mappedHistory, ...prev]);
        }
        setPagination(pag);
      }
    } catch (err) {
      console.error("Failed to load history:", err);
      setChatMessages((prev) => (prev.length === 0 ? [welcomeMessage] : prev));
    } finally {
      setChatHistoryLoading(false);
    }
  };

  useEffect(() => {
    loadHistory(0);
  }, []);

  // Auto-scroll chat to bottom on new messages
  useEffect(() => {
    if (!chatBodyRef.current || !shouldAutoScroll) return;

    const scrollToBottom = () => {
      if (chatBodyRef.current) {
        chatBodyRef.current.scrollTo({
          top: chatBodyRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    };

    scrollToBottom();

    const observer = new MutationObserver(scrollToBottom);
    observer.observe(chatBodyRef.current, {
      childList: true,
      subtree: true,
    });

    const t1 = setTimeout(scrollToBottom, 150);
    const t2 = setTimeout(scrollToBottom, 500);

    return () => {
      observer.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [chatMessages, chatLoading, shouldAutoScroll]);

  useEffect(() => {
    const el = chatBodyRef.current;
    if (!el) return;
    const onScroll = () => {
      const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      setShowScrollToBottom(distFromBottom > 80);
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-send prompt from navigation state
  useEffect(() => {
    const prompt = (location as any).state?.prompt;
    if (prompt && prompt.trim()) {
      window.history.replaceState({}, document.title);
      setChatInput(prompt);
      setTimeout(() => {
        sendChatWithPrompt(prompt);
      }, 100);
    }
  }, []);

  useEffect(() => {
    if (loadPdfFromStorage()) setPdfReady(true);
  }, []);

  const callAi = async ({
    input,
    messages,
    referenceIds,
    referenceUrls,
  }: {
    input?: string;
    messages: ChatMessage[];
    referenceIds: string[];
    referenceUrls: string[];
  }) => {
    const { data } = await newRobiServer.post("/ai/chat", {
      input,
      messages,
      referenceIds,
      referenceUrls,
      sessionId,
    });
    return data?.data ?? data;
  };

  const callAiStream = async ({
    input,
    referenceIds,
    referenceUrls,
    onStatus,
    onChunk,
    onDone,
    onError,
  }: {
    input?: string;
    referenceIds: string[];
    referenceUrls: string[];
    onStatus: (msg: string) => void;
    onChunk: (delta: string) => void;
    onDone: (result: any) => void;
    onError: (err: string) => void;
  }) => {
    const baseUrl = import.meta.env.VITE_NEW_ROBI_API_URL;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const token = getSessionToken();
    console.log("[callAiStream] Starting, baseUrl:", baseUrl, "token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/ai/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "text/event-stream",
        "app-id": import.meta.env.VITE_APP_ID,
        "X-Timezone": timezone,
        "X-Request-Origin":
          window.location.hostname === "localhost"
            ? "http://localhost:5173"
            : window.location.origin,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: "include",
      body: JSON.stringify({ input, referenceIds, referenceUrls, sessionId }),
    });

    // console.log("[callAiStream] Response received:", response.status, response.ok, response.body ? "has body" : "no body");

    if (!response.ok || !response.body) {
      onError(`HTTP ${response.status}`);
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let chunkCount = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        // console.log("[callAiStream] Stream done, total chunks read:", chunkCount);
        break;
      }

      chunkCount++;
      const decodedValue = decoder.decode(value, { stream: true });
      // console.log(`[callAiStream chunk ${chunkCount}]`, decodedValue.substring(0, 100));
      buffer += decodedValue;
      const lines = buffer.split("\n\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const dataLine = line.startsWith("data: ") ? line.slice(6) : line;
        if (!dataLine.trim()) continue;

        try {
          const event = JSON.parse(dataLine);
          // console.log("[SSE Event]", event.type, event);
          if (event.type === "status") onStatus(event.message);
          else if (event.type === "chunk") onChunk(event.delta);
          else if (event.type === "done") onDone(event);
          else if (event.type === "error") onError(event.message);
        } catch (err) {
          // Malformed SSE line — skip
          console.error("[SSE Parse Error]", err, "Line:", dataLine);
        }
      }
    }
  };

  const sendChatStreaming = async (userText: string, newMessages: ChatMessage[]) => {
    const placeholderIdx = newMessages.length;
    // console.log("[sendChatStreaming] Starting, placeholderIdx:", placeholderIdx);
    const messagesWithPlaceholder = [
      ...newMessages,
      { role: "assistant", content: "" },
    ];
    setChatMessages(messagesWithPlaceholder);
    streamingMessageIdxRef.current = messagesWithPlaceholder.length - 1;
    setStatusMessage("Thinking...");

    let accumulatedText = "";
    const { referenceIds, referenceUrls } = collectAllReferences(newMessages, []);

    try {
      // console.log("[sendChatStreaming] Calling callAiStream...");
      await callAiStream({
        input: userText,
        referenceIds,
        referenceUrls,
        onStatus: (msg) => {
          // console.log("[onStatus]", msg);
          setStatusMessage(msg);
        },
        onChunk: (delta) => {
          // console.log("[onChunk]", delta);
          accumulatedText += delta;
          setChatMessages((prev) => {
            const updated = [...prev];
            const idx = streamingMessageIdxRef.current;
            if (idx !== null && updated[idx]) {
              updated[idx] = { ...updated[idx], content: accumulatedText };
            }
            return updated;
          });
          setShouldAutoScroll(true);
        },
        onDone: (result) => {
          // console.log("[onDone]", result);
          if (result.mode === "document" || result.fullHTML) {
            setChatMessages((prev) => {
              const updated = [...prev];
              const idx = streamingMessageIdxRef.current;
              if (idx !== null && updated[idx]) {
                updated[idx] = {
                  role: "assistant",
                  content:
                    "Document generated. Preview below. Choose to append or replace.",
                  html: result.text || result.fullHTML || "",
                };
              }
              return updated;
            });
          } else {
            setChatMessages((prev) => {
              const updated = [...prev];
              const idx = streamingMessageIdxRef.current;
              if (idx !== null && updated[idx]) {
                updated[idx] = {
                  ...updated[idx],
                  content: result.message || accumulatedText || "How can I help you?",
                };
              }
              return updated;
            });
          }
          setStatusMessage("");
          streamingMessageIdxRef.current = null;
        },
        onError: (errMsg) => {
          toast.error(errMsg);
          setChatMessages((prev) => {
            const updated = [...prev];
            const idx = streamingMessageIdxRef.current;
            if (idx !== null && updated[idx]) {
              updated[idx] = {
                role: "assistant",
                content: "Sorry, I ran into an error. Please try again.",
              };
            }
            return updated;
          });
          setStatusMessage("");
          streamingMessageIdxRef.current = null;
        },
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(`${errorMessage}`);
      setChatMessages((prev) => {
        const updated = [...prev];
        const idx = streamingMessageIdxRef.current;
        if (idx !== null && updated[idx]) {
          updated[idx] = {
            role: "assistant",
            content: "Sorry, I ran into an error. Please try again.",
          };
        }
        return updated;
      });
      setStatusMessage("");
      streamingMessageIdxRef.current = null;
    } finally {
      setChatLoading(false);
    }
  };

  const sendChatBlocking = async (userText: string, newMessages: ChatMessage[]) => {
    try {
      const { referenceIds, referenceUrls } = collectAllReferences(newMessages, []);
      //  console.log("Sending to API:", { referenceIds, referenceUrls });

      const result = await callAi({
        input: userText,
        messages: newMessages,
        referenceIds,
        referenceUrls,
      });

      if (result.mode === "document" || result.text) {
        setShouldAutoScroll(true);
        setChatMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Document generated. Preview below. Choose to append or replace.",
            html: result.text || "",
          },
        ]);
      } else {
        setShouldAutoScroll(true);
        setChatMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: result.message || "How can I help you?",
          },
        ]);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(`${errorMessage}`);
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I ran into an error. Please try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const sendChatWithPrompt = async (promptText: string) => {
    if (!promptText.trim() || chatLoading) return;

    const userText = promptText.trim();

    // Snapshot the pending files NOW — these belong to this message
    const attachedFiles = [...pendingFiles];

    const userMessage: ChatMessage = {
      role: "user",
      content: userText,
      attachments: attachedFiles.length > 0 ? attachedFiles : undefined,
    };

    const newMessages = [...chatMessages, userMessage];

    setChatMessages(newMessages);
    setChatInput("");
    setShouldAutoScroll(true);
    setPendingFiles([]);
    setChatLoading(true);

    if (USE_STREAMING) {
      await sendChatStreaming(userText, newMessages);
    } else {
      await sendChatBlocking(userText, newMessages);
    }
  };

  const sendChat = async () => {
    await sendChatWithPrompt(chatInput);
  };

  const handleReferenceUpload = async (files: FileList | null) => {
    const items = Array.from(files || []) as File[];
    if (!items.length) return;

    const tooLarge = items.find((f) => f.size > 20 * 1024 * 1024);
    if (tooLarge) {
      toast.error(`File too large: ${tooLarge.name}. Max 20MB each.`);
      return;
    }

    try {
      let uploadedStorageFiles: any[] = [];
      try {
        uploadedStorageFiles = await uploadMultipleAttachmentsToServer(
          items,
          `references/${Date.now()}`
        );
      } catch (err) {
        console.error("Storage upload failed:", err);
      }

      const formData = new FormData();
      items.forEach((file) => formData.append("files", file));

      try {
        const { data } = await newRobiServer.post("/ai/uploads", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const result = data?.data ?? data;

        const uploaded = (result.files || []).map((f: any, index: number) => {
          const storageFile = uploadedStorageFiles[index];
          const storageUrl =
            storageFile?.url ||
            (typeof storageFile === "string" ? storageFile : undefined);

          const resolvedUrl = storageUrl || f.url || undefined;

          return {
            id: f.id,
            name: f.name,
            size: f.size,
            mime: f.mime,
            url: resolvedUrl,
            kind: "local" as const,
          };
        });

        setPendingFiles((prev) => [...prev, ...uploaded]);
        toast.success(`${uploaded.length} file(s) uploaded successfully`);
      } catch (apiErr) {
        console.error("API registration failed:", apiErr);

        if (uploadedStorageFiles.length > 0) {
          const fallbackRefs = uploadedStorageFiles.map(
            (img: any, index: number) => ({
              id: `${Date.now()}-${index}`,
              name: items[index].name,
              url: img?.url || (typeof img === "string" ? img : ""),
              kind: "url" as const,
            })
          );
          setPendingFiles((prev) => [...prev, ...fallbackRefs]);
          toast.success(`${fallbackRefs.length} file(s) uploaded (url-only mode)`);
        } else {
          throw apiErr;
        }
      }
    } catch (err) {
      console.error("Upload error:", err);
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(`Failed to upload files: ${errorMessage}`);
    }
  };

  const removePendingFile = (id: string) => {
    setPendingFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const exportToPDF = async () => {
    if (!editorRef.current) return;

    const htmlContent = editorRef.current.getContent();
    const filenameBase = getFilenameBase(htmlContent);

    try {
      setExportPdfLoading(true);
      const response = await newRobiServer.post(
        "/ai/export/pdf",
        { html: htmlContent },
        { responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filenameBase}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      savePdfToStorage(blob, `${filenameBase}.pdf`);
      setPdfReady(true);

      toast.success('PDF downloaded! Click "Upload to Workspace" to upload it.');
    } catch (err) {
      toast.error(`Failed to export PDF`);
    } finally {
      setExportPdfLoading(false);
    }
  };

  const uploadPdfToWorkspace = async () => {
    if (!editorRef.current) return;

    const htmlContent = editorRef.current.getContent();
    const filenameBase = getFilenameBase(htmlContent);
    const filename = `${filenameBase}.pdf`;
    setPdfLoaderForWorkspace(true);

    try {
      toast.info("Preparing PDF...");
      const response = await newRobiServer.post(
        "/ai/export/pdf",
        { html: htmlContent },
        { responseType: "blob" }
      );
      const blob = new Blob([response.data], { type: "application/pdf" });
      const file = new File([blob], filename, { type: "application/pdf" });

      setPendingWorkspacePdf(file);
      setShowUploadModal(true);
    } catch (err) {
      toast.error("Failed to prepare PDF. Please try again.");
      console.error(err);
    } finally {
      setPdfLoaderForWorkspace(false);
    }
  };

  const exportToDOCX = async () => {
    if (!editorRef.current) return;

    const htmlContent = editorRef.current.getContent();
    const filenameBase = getFilenameBase(htmlContent);

    try {
      setExportDocxLoading(true);
      const response = await newRobiServer.post(
        "/ai/export/docx",
        { html: htmlContent },
        { responseType: "blob" }
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filenameBase}.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast.success("DOCX exported successfully");
    } catch (err) {
      toast.error(`Failed to export DOCX`);
    } finally {
      setExportDocxLoading(false);
    }
  };

  const getFilenameBase = (html: string) => {
    try {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = html || "";
      const h1 = wrapper.querySelector("h1");
      const raw = (h1?.textContent || "document").trim();
      const safe = raw
        .toLowerCase()
        .replace(/[^a-z0-9\s-_]/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 60);
      return safe || `document-${Date.now()}`;
    } catch {
      return `document-${Date.now()}`;
    }
  };

  const appendToDoc = (html: string) => {
    if (!editorRef.current || !html) return;
    editorRef.current.insertContent(html);
  };

  const replaceDoc = (html: string) => {
    if (!editorRef.current || !html) return;
    editorRef.current.setContent(html);
  };

  // Derive user display name for the avatar
  const userDisplayName = currentUser
    ? `${currentUser.firstName || ""} ${currentUser.lastName || ""}`.trim() ||
      currentUser.email ||
      "User"
    : "User";

  return (
    <div className={Styles.App}>
      <div className={Styles.Layout}>
        <section className={Styles.EditorWrap}>
          <div className={Styles.AiActions}>
            <Heading label="Export Options" className="f20" />

            <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
              <Button
                variant="filled"
                size="medium"
                prefixicon={<AiOutlineUpload size={16} />}
                label="Export to Workspace"
                color="outlined"
                customClasses="bg-white f16"
                isLoading={pdfLoaderForWorkspace}
                disable={pdfLoaderForWorkspace}
                onClick={uploadPdfToWorkspace}
              />
              <Button
                onClick={exportToPDF}
                label={exportPdfLoading ? "Downloading PDF" : "Download PDF"}
                isLoading={exportPdfLoading}
                disable={exportPdfLoading}
                className="f16"
                prefixicon={<LuDownload size={16} />}
              />
            </div>
          </div>

          <div className={Styles.Page} style={{ padding: 0, background: "white" }}>
            <div className={Styles.Editor}>
              <Editor
                apiKey={import.meta.env.VITE_ROBI_TINY_EDITOR_API_KEY || "no-api-key"}
                onInit={(evt, editor) => {
                  editorRef.current = editor;
                }}
                initialValue="<p>Your AI-generated documents with real web data will appear here...</p>"
                init={{
                  height: "100%",
                  menubar: true,
                  statusbar: false,
                  branding: false,
                  plugins: [
                    "advlist",
                    "autolink",
                    "lists",
                    "link",
                    "image",
                    "charmap",
                    "preview",
                    "anchor",
                    "searchreplace",
                    "visualblocks",
                    "code",
                    "fullscreen",
                    "insertdatetime",
                    "media",
                    "table",
                    "help",
                    "wordcount",
                  ],
                  toolbar:
                    "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media table | code fullscreen | removeformat | help",
                  font_family_formats:
                    "Inter=Inter,sans-serif; Manrope=Manrope,sans-serif; Fraunces=Fraunces,serif; Georgia=Georgia,serif; Times New Roman=Times New Roman,serif; Arial=Arial,sans-serif; Verdana=Verdana,sans-serif;",
                  font_size_formats:
                    "12px 14px 16px 18px 20px 24px 28px 32px 36px 48px",
                  valid_elements: "*[*]",
                  content_style: `
                    @font-face {
                      font-family: "Grpahik Medium";
                      src: url("https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/fonts/GRAPHIK-MEDIUM.TTF");
                      font-display: swap;
                    }
                    body.mce-content-body {
                      font-family: "Grpahik Medium", sans-serif;
                      margin: 0;
                      padding: 20px 28px;
                      line-height: 1.6;
                    }
                    h1, h2, h3 { font-family: "Grpahik Medium", sans-serif; }
                    h1 {
                      font-size: 30px;
                      color: #0f2c53;
                      margin: 8px 0 16px;
                      border-left: 4px solid #f5a41d;
                      padding-left: 12px;
                    }
                    h2 {
                      font-size: 22px;
                      color: #0f2c53;
                      margin: 22px 0 10px;
                    }
                    h3 {
                      font-size: 18px;
                      color: #2394ae;
                      margin: 16px 0 8px;
                    }
                    h1 + p { color: #1e70a0; }
                    p { margin: 0 0 12px; }
                    blockquote {
                      border-top: 3px solid #f5a41d;
                      background: #f5f5f4;
                      padding: 12px 16px;
                      margin: 16px 0;
                      border-radius: 8px;
                      font-style: italic;
                      color: #545454;
                    }
                    table {
                      width: 100%;
                      border-collapse: collapse;
                      margin: 16px 0 20px;
                      font-size: 15px;
                    }
                    th, td {
                      border: 1px solid #d9d9d9;
                      padding: 12px 10px;
                      vertical-align: top;
                      overflow-wrap: break-word;
                    }
                    table tr:first-child th {
                      background: #0f2c53;
                      color: #ffffff;
                      font-weight: 700;
                    }
                    table tr:nth-child(even) td {
                      background: #f5f5f4;
                    }
                    ul, ol { margin: 8px 0 16px 24px; }
                    li { margin: 6px 0; }
                    ol { counter-reset: item; list-style: none; padding-left: 0; }
                    ol > li { counter-increment: item; position: relative; padding-left: 28px; }
                    ol > li::before { content: counter(item) "."; position: absolute; left: 0; top: 0; font-weight: 700; color: #f5a41d; }
                    .cf-tag { background: #f5f5f4; color: #1e70a0; padding: 2px 8px; border-radius: 999px; }
                    .cf-chip { background: #f5f5f4; color: #2394ae; padding: 2px 8px; border-radius: 6px; }
                    @media print {
                      body { padding: 0 !important; background: white !important; }
                      * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        color-adjust: exact !important;
                      }
                    }
                  `,
                }}
              />
            </div>
          </div>
        </section>

        <aside className={Styles.ChatPanel}>
          <div className={Styles.ChatHeader}>
            <div>
              <Heading label="Robi" className="f20" />
              <p>Chat naturally. Ask for a document when you are ready.</p>
            </div>

            <button
              className={Styles.NewChat}
              onClick={() => {
                const newId = crypto.randomUUID();
                localStorage.setItem(SESSION_ID_KEY, newId);
                setSessionId(newId);
                setChatMessages([
                  {
                    role: "assistant",
                    content:
                      "<span style='color:#233849; font-weight:600; font-size: 16px'>Hi, I'm Robi.</span><br/><span style='color:#64748B'>Need a document? I create proposals, reports, training materials, and professional deliverables aligned to your business. Just tell me what you need.</span><br/><br/><span style='color:#64748B'>Examples:</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Write a job description for a VP of Operations\"</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Draft an executive summary for our investor packet\"</span><span style='color:#64748B; display: block; margin-left: 20px'>• \"Create a training guide for our new sales process\"</span><br/><span style='color:#64748B'>What do you need?</span>",
                  },
                ]);
                setPendingFiles([]);
                setPagination({ total: 0, limit: 50, offset: 0, returned: 0, hasMore: false });
              }}
            >
              <IoRefresh size={14} /> New
            </button>
          </div>

          <div style={{ position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
          <div className={Styles.ChatBody} ref={chatBodyRef}>
            {pagination.hasMore && (
              <div style={{ textAlign: "center", marginBottom: "16px" }}>
                <Button
                  label={chatHistoryLoading ? "Loading..." : "Load older messages"}
                  onClick={() => loadHistory(pagination.offset + pagination.limit)}
                  disable={chatHistoryLoading}
                  color="outlined"
                  size="small"
                  className="f12"
                />
              </div>
            )}

            {!chatHistoryLoading && chatMessages.length === 0 && (
              <div style={{ textAlign: "center", padding: "20px", color: "#64748b" }}>
                No chat history found.
              </div>
            )}

            {chatMessages.map((msg, idx) => {
              if (msg.role === "assistant" && !msg.content && !msg.html && !msg.fileUrl) return null;
              const isUser = msg.role === "user";
              const bubbleClass = isUser
                ? `${Styles.ChatBubble} ${Styles.ChatBubbleUser}`
                : `${Styles.ChatBubble} ${Styles.ChatBubbleAssistant}`;

            return (
              <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "8px",
                    flexDirection: isUser ? "row-reverse" : "row",
                  }}
                >
                  {/* User avatar */}
                  {isUser && (
                    <div style={{ flexShrink: 0, marginTop: "4px" }}>
                      <RenderAvatar
                        image={currentUser?.profilePicUrl || null}
                        name={userDisplayName}
                        varaint="round"
                        size="x-small-2"
                        imageFit="cover"
                        primaryBorder
                      />
                    </div>
                  )}

                  {/* Assistant (Robi) avatar */}
                  {!isUser && (
                    <div style={{ flexShrink: 0, marginTop: "4px" }}>
                      <RenderAvatar
                        image={RobiIconBlack}
                        name="Robi"
                        varaint="square"
                        size="x-small"
                        backgroundColor="secondary"
                        imageFit="contain"
                      />
                    </div>
                  )}

                <div className={bubbleClass} style={{ flex: 1, minWidth: 0 }}>
                  <MarkdownMessage content={msg.content} />

                  {/* Show attachments that were sent with this message */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px",
                        marginTop: "8px",
                        paddingTop: "8px",
                        borderTop: "1px solid #e5e7eb",
                      }}
                    >
                      {msg.attachments.map((file) => (
                        <span
                          key={file.id}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            padding: "4px 8px",
                            background: "#f5f5f4",
                            border: "1px solid #d9d9d9",
                            borderRadius: "999px",
                            fontSize: "11px",
                            color: "#737373",
                          }}
                        >
                          <GrAttachment size={12} />
                          {file.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.html && (
                    <div
                      className="chat-document-preview"
                      style={{
                        marginTop: "10px",
                        border: "1px solid #d9d9d9",
                        borderRadius: "8px",
                        padding: "8px",
                        background: "#f5f5f4",
                        maxHeight: "220px",
                        overflow: "auto",
                        fontSize: "12px",
                      }}
                      dangerouslySetInnerHTML={{
                        __html: msg.html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ""),
                      }}
                    />
                  )}

                  {msg.html && (
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                      <button
                        onClick={() => appendToDoc(msg.html!)}
                        style={{
                          border: "1px solid #1e70a0",
                          background: "transparent",
                          color: "#1e70a0",
                          padding: "6px 10px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        Append to doc
                      </button>
                      <button
                        onClick={() => replaceDoc(msg.html!)}
                        style={{
                          border: "none",
                          background: "#1e70a0",
                          color: "white",
                          padding: "6px 10px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        Replace doc
                      </button>
                    </div>
                  )}

                  {msg.role === "assistant" && msg.fileUrl && (
                    <a
                      href={msg.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "block",
                        marginTop: "10px",
                        color: "#2563eb",
                        textDecoration: "none",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      Open full document →
                    </a>
                  )}
                </div>
              </div>
              );
            })}

            {chatLoading && statusMessage?.trim() !== "" && (
              <div
                style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
              >
                <div style={{ flexShrink: 0, marginTop: "4px" }}>
                  <RenderAvatar
                    image={RobiIconBlack}
                    name="Robi"
                    varaint="square"
                    size="x-small"
                    backgroundColor="secondary"
                    imageFit="contain"
                    
                  />
                </div>
                <div className={`${Styles.ChatBubble} ${Styles.ChatBubbleAssistant}`}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div className={Styles.LoadingSpinner}></div>
                    <span style={{ fontSize: "13px", color: "#64748b" }}>
                      {statusMessage}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showScrollToBottom && (
            <button
              onClick={() => {
                if (chatBodyRef.current) {
                  chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: "smooth" });
                }
              }}
              style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                background: "#1e70a0",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                zIndex: 10,
              }}
            >
              <IoChevronDown size={16} color="#fff" />
            </button>
          )}
          </div>

          <div className={Styles.ChatInput}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 10px",
                  border: "1px solid #d9d9d9",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "12px",
                  background: "#f5f5f4",
                  color: "#1e70a0",
                }}
                title="Attach references"
              >
                <GrAttachment size={14} />
                Attach files
                <input
                  type="file"
                  multiple
                  style={{ display: "none" }}
                  onChange={(e) => handleReferenceUpload(e.target.files)}
                />
              </label>
              <span style={{ fontSize: "12px", color: "#737373" }}>Max 20MB each</span>
            </div>

            {/* Pending files staged for the next message */}
            {pendingFiles.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {pendingFiles.map((file) => (
                  <span
                    key={file.id}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "4px 8px",
                      background: "#eff6ff",
                      border: "1px solid #bfdbfe",
                      borderRadius: "999px",
                      fontSize: "12px",
                      color: "#1e40af",
                    }}
                  >
                    <GrAttachment size={12} />
                    {file.name}
                    <button
                      onClick={() => removePendingFile(file.id)}
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "#1e70a0",
                        fontWeight: 700,
                        lineHeight: 1,
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <textarea
              rows={3}
              placeholder="Type here"
              value={chatInput}
              className="f14"
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendChat();
                }
              }}
            />
            <Button
              label={chatLoading ? "Sending" : "Send"}
              onClick={sendChat}
              disabled={chatLoading || !chatInput.trim()}
              isLoading={chatLoading}
              disable={chatLoading}
            />
          </div>
        </aside>

        <RobiChatFileUploadToWSModal
          show={ShowUploadModal}
          setShow={setShowUploadModal}
          varient="messagesScreenFileUploader"
          pendingFile={pendingWorkspacePdf}
          onUploadComplete={() => {
            setPendingWorkspacePdf(null);
            setShowUploadModal(false);
          }}
        />
      </div>
    </div>
  );
}
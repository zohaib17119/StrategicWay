import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import RobiAiTextEditor from "src/components/common/RobiAITextEditor";
import RobiAiTextField from "src/components/common/RobiAiTextField";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { useAuth } from "src/hooks/useAuth";
import { useRobiAi } from "src/hooks/useRobiAi";
import Styles from "./styles.module.scss";
import { domainConfig } from "src/hooks/useDomainConfig";
import { getVapiChatDetails } from "src/utils/vapi";
import type { ConversationEntry, ConversationRole } from "./robiChatBot.type";
import { headersAdmin } from "src/config/navigation";
import PageHeader from "src/components/PageHeader";

const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";
const RobiLogo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";


const INITIAL_CONVERSATION: ConversationEntry[] = [

];

const HTML_REGEX = /<\/?[a-z][\s\S]*>/i;

const sanitizePlainText = (value: string, isUserMessage: boolean = false) => {
  if (!value) return "";
  if (HTML_REGEX.test(value)) return value;

  const textColor = "#1e1e2f";

  // For AI messages, parse Markdown
  if (!isUserMessage) {
    try {
      // Configure marked options for better formatting
      marked.setOptions({
        breaks: true,
        gfm: true,
      });

      // Parse markdown to HTML
      const htmlContent = marked.parse(value) as string;

      // Wrap in a div with proper styling
      return `<div style="color:${textColor};font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:22px;letter-spacing:0px;">${htmlContent}</div>`;
    } catch (error) {
      console.error("Error parsing markdown:", error);
      // Fallback to plain text if markdown parsing fails
    }
  }

  // For user messages or fallback, use plain text formatting
  return value
    .trim()
    .split(/\n+/)
    .map((sentence) => `<p style="margin:0 0 6px;color:${textColor};font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:22px;letter-spacing:0px;">${sentence}</p>`)
    .join("");
};

const getPlainResponse = (raw: any) => {
  if (!raw) return "";
  if (typeof raw === "string") return raw;
  if (typeof raw === "object") {
    if (typeof raw?.response === "string") return raw.response;
    if (Array.isArray(raw)) {
      return raw
        .map((item) => (typeof item === "string" ? item : JSON.stringify(item)))
        .join("\n")
        .trim();
    }
    return JSON.stringify(raw, null, 2);
  }
  return String(raw);
};

// Clean response by removing JSON payloads at the start
const cleanResponse = (response: string): string => {
  if (!response) return "";

  // Remove JSON objects at the start of the response (e.g., {"name":"owais","page":1,"limit":10})
  const jsonPattern = /^\s*\{[^}]+\}\s*/;
  let cleaned = response.replace(jsonPattern, "");

  // Also remove if it appears after initial whitespace
  cleaned = cleaned.replace(/^\s*\{[^}]+\}\s*/, "");

  // Fix brand name: Replace "Culturefai" or "stretegic" with dynamic brand name
  cleaned = cleaned.replace(/Culturefai/g, domainConfig.brandName);
  cleaned = cleaned.replace(/stretegic/g, domainConfig.brandName);

  return cleaned.trim();
};

const buildHtmlFromConversation = (conversation: ConversationEntry[], userImage?: string, userName?: string) => {
  const markup = conversation
    .map((entry) => {
      if (entry.role === "tool") {
        // Tool message - professional light blue indicator
        const statusText = entry.toolStatus === "executed" ? "Tool executed" : "Tool running";
        return `
          <div style="display:flex;justify-content:center;align-items:center;margin:12px 0;">
            <div style="padding:10px 20px;border-radius:6px;background:#e0f2fe;border:1px solid #bae6fd;box-shadow:0 1px 2px rgba(0,0,0,0.05);">
              <span style="font-size:13px;font-weight:500;color:#0c4a6e;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;letter-spacing:0.01em;">${statusText}: ${entry.toolName}</span>
            </div>
          </div>
        `;
      }
      if (entry.role === "human") {
        // User message - right aligned with light gray background
        const userInitials = userName ? userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U';
        const avatarContent = userImage
          ? `<img src="${userImage}" alt="${userName || 'User'}" style="width:100%;height:100%;object-fit:cover;" />`
          : `<div style="font-weight:600;font-size:12px;color:#fff;">${userInitials}</div>`;

        return `
          <div style="display:flex;justify-content:flex-end;margin-bottom:16px;gap:10px;align-items:flex-start;">
            <div style="max-width:70%;border-radius:12px;background:#F5F5F5;padding:12px 16px;box-shadow:0 1px 2px rgba(0,0,0,0.05);">
              <div style="color:#1e1e2f;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:22px;letter-spacing:0px;">${sanitizePlainText(entry.msg, true)}</div>
            </div>
            <div style="width:32px;height:32px;min-width:32px;border-radius:50%;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;">
              ${avatarContent}
            </div>
          </div>
        `;
      }
      // Robi message - left aligned with light gray background
      return `
        <div style="display:flex;justify-content:flex-start;margin-bottom:16px;gap:10px;align-items:flex-start;">
          <div style="width:30px;height:30px;min-width:30px;border-radius:10px;background:#000000;display:flex;align-items:center;justify-content:center;overflow:hidden;opacity:1;cursor:pointer;flex-shrink:0;">
            <img src="${RobiIcon}" alt="Robi" style="width:100%;height:100%;object-fit:cover;cursor:pointer;" />
          </div>
          <div style="max-width:70%;border-radius:12px;background:#F5F5F5;padding:12px 16px;box-shadow:0 1px 2px rgba(0,0,0,0.05);">
            <div style="color:#1e1e2f;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:400;font-size:16px;line-height:22px;letter-spacing:0px;">${sanitizePlainText(entry.msg, false) || "<p style='margin:0;color:#666;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica Neue,Arial,sans-serif;'>Robi is thinking...</p>"}</div>
          </div>
        </div>
      `;
    })
    .join("");

  return DOMPurify.sanitize(`<div style="font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;padding:16px;background:#ffffff;">${markup}</div>`);
};

const RobiChatBot = () => {
  const [placeholder, setPlaceholder] = useState("");
  const [conversation, setConversation] = useState<ConversationEntry[]>(INITIAL_CONVERSATION);
  const [inputValue, setInputValue] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);
  const [isProcessingPending, setIsProcessingPending] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const activeToolIndexRef = useRef<number | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { user }: any = useAuth();
  const robiContext: any = useRobiAi();
  const { sendChatMessage, currentChatId, chatLoading, pendingMessage, setPendingMessage } = robiContext;

  // Add custom styles for placeholder and markdown content
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .robi-chat-input::placeholder {
        font-size: 16px !important;
        color: #929292 !important;
      }

      /* Markdown formatting styles */
      .tox-tinymce strong {
        font-weight: 700;
      }
      .tox-tinymce em {
        font-style: italic;
      }
      .tox-tinymce ul {
        margin: 8px 0;
        padding-left: 20px;
      }
      .tox-tinymce ul li {
        margin: 4px 0;
        line-height: 1.6;
      }
      .tox-tinymce ol {
        margin: 8px 0;
        padding-left: 20px;
      }
      .tox-tinymce ol li {
        margin: 4px 0;
        line-height: 1.6;
      }
      .tox-tinymce p {
        margin: 8px 0;
      }
      .tox-tinymce h1, .tox-tinymce h2, .tox-tinymce h3 {
        margin: 12px 0 8px;
        font-weight: 600;
      }

      /* Loading spinner animation */
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      /* Fade-in animation for content */
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  const {
    getRobiChatHistory,
    UserQuestion,
    setCurrentResponseAskedThInp,
    store: { messages, latestAIResponse },
  } = useRobiChatBot();

  useEffect(() => {
    if (!user?._id || !user?.businessId) return;
    getRobiChatHistory({
      user_id: user?._id,
      business_id: user?.businessId,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id, user?.businessId]);

  const conversationEntries = useMemo(() => {
    if (messages?.length) {
      return messages;
    }

    if (latestAIResponse?.response) {
      const fallbackHistory = [];
      if (latestAIResponse?.query) {
        fallbackHistory.push({ type: "user", response: latestAIResponse.query });
      }
      fallbackHistory.push({ type: "bot", response: latestAIResponse.response });
      return fallbackHistory;
    }

    return [];
  }, [messages, latestAIResponse]);

  // Load chat history from Vapi API - runs once on mount when currentChatId exists
  useEffect(() => {
    if (isInitialized || !currentChatId) return;

    const loadChatHistory = async () => {
      setIsLoadingHistory(true);
      try {
        const { data: chatDetails } = await getVapiChatDetails(currentChatId);

        if (chatDetails?.messages?.length) {
          const formattedMessages: ConversationEntry[] = chatDetails.messages
            .filter((msg: any) => msg.role === "user" || msg.role === "assistant")
            .map((msg: any) => ({
              msg: msg.content || "",
              role: msg.role === "user" ? ("human" as const) : ("ai" as const),
            }));

          setConversation(formattedMessages);
          setIsInitialized(true);
        } else {
          setConversation(INITIAL_CONVERSATION);
          setIsInitialized(true);
        }
      } catch (error) {
        console.error("Error loading chat history:", error);
        setConversation(INITIAL_CONVERSATION);
        setIsInitialized(true);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadChatHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentChatId]);

  // Initialize from conversationEntries only if no currentChatId
  useEffect(() => {
    if (isInitialized || currentChatId) return;

    if (conversationEntries.length) {
      const formatted: ConversationEntry[] = conversationEntries.map((entry) => ({
        msg: getPlainResponse(entry.response),
        role: entry.type === "user" ? ("human" as const) : ("ai" as const),
      }));
      setConversation(formatted);
      setIsInitialized(true);
    } else {
      setConversation(INITIAL_CONVERSATION);
      setIsInitialized(true);
    }
  }, [conversationEntries, isInitialized, currentChatId]);

  // Define addMessageToConversation before using it
  const addMessageToConversation = useCallback((message: ConversationEntry) => {
    setConversation((prev) => [...prev, message]);
  }, []);

  // Handle pending message from navigation (e.g., from main page)
  useEffect(() => {
    // Only process if there's a pending message, we're initialized, and not already processing
    if (pendingMessage && isInitialized && !isProcessingPending) {
      // Immediately clear the pending message and store it locally to prevent re-triggers
      const messageToProcess = pendingMessage;
      setPendingMessage(null);
      setIsProcessingPending(true);

      const processPendingMessage = async () => {
        // Add user message to conversation immediately
        const userMessage: ConversationEntry = {
          msg: messageToProcess,
          role: "human"
        };
        addMessageToConversation(userMessage);

        // Store in chat history
        UserQuestion(messageToProcess);

        try {
          // Start streaming
          setIsStreaming(true);
          setStreamingMessage("");
          activeToolIndexRef.current = null;

          // Start EventStream from chat page
          await sendChatMessage(messageToProcess, currentChatId || undefined, {
            onChunk: (delta: string) => {
              // Append each chunk to streaming message
              setStreamingMessage((prev) => prev + delta);
            },
            onToolCall: (toolName: string) => {
              // Add tool message to conversation with "running" status
              const toolMessage: ConversationEntry = {
                msg: "",
                role: "tool",
                toolName: toolName,
                toolStatus: "running"
              };
              setConversation((prev) => {
                const newConv = [...prev, toolMessage];
                activeToolIndexRef.current = newConv.length - 1;
                return newConv;
              });
            },
            onToolComplete: () => {
              // Update tool message status to "executed"
              if (activeToolIndexRef.current !== null) {
                setConversation((prev) => {
                  const updated = [...prev];
                  if (updated[activeToolIndexRef.current!]?.role === "tool") {
                    updated[activeToolIndexRef.current!] = {
                      ...updated[activeToolIndexRef.current!],
                      toolStatus: "executed"
                    };
                  }
                  return updated;
                });
                activeToolIndexRef.current = null;
              }
            },
            onComplete: (fullContent: string) => {
              // Clean and finalize the response
              const cleanedResponse = cleanResponse(fullContent);

              setCurrentResponseAskedThInp({
                query: messageToProcess,
                response: cleanedResponse
              });

              // Add final AI response to conversation
              const aiMessage: ConversationEntry = {
                msg: cleanedResponse,
                role: "ai"
              };
              addMessageToConversation(aiMessage);

              // Reset streaming state
              setIsStreaming(false);
              setStreamingMessage("");
              activeToolIndexRef.current = null;
            },
            onError: (error: Error) => {
              console.error("Pending message streaming error:", error);
              setIsStreaming(false);
              setStreamingMessage("");
              activeToolIndexRef.current = null;
            }
          });
        } catch (error) {
          console.error("Error processing pending message:", error);
          setIsStreaming(false);
          setStreamingMessage("");
          activeToolIndexRef.current = null;
        } finally {
          setIsProcessingPending(false);
        }
      };

      processPendingMessage();
    }
  }, [pendingMessage, isInitialized, isProcessingPending]);
  const conversationHtml = useMemo(() => {
    // Include streaming message if active
    const displayConversation = isStreaming
      ? [...conversation, { msg: streamingMessage, role: "ai" as ConversationRole }]
      : conversation;

    return buildHtmlFromConversation(
      displayConversation,
      user?.profilePicUrl,
      `${user?.firstName} ${user?.lastName}`
    );
  }, [conversation, isStreaming, streamingMessage, user?.profilePicUrl, user?.firstName, user?.lastName]);

  // Update placeholder whenever conversation changes
  useEffect(() => {
    setPlaceholder(conversationHtml);
  }, [conversationHtml]);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<ConversationEntry>;
      if (customEvent?.detail) {
        addMessageToConversation(customEvent.detail);
      }
    };
    window.addEventListener("robi:addMessageToConversation", handler);
    return () => {
      window.removeEventListener("robi:addMessageToConversation", handler);
    };
  }, [addMessageToConversation]);

  const HandleSubmit = async () => {
    if (!inputValue.trim()) return;

    // Add user message to conversation
    const userMessage: ConversationEntry = {
      msg: inputValue,
      role: "human"
    };
    addMessageToConversation(userMessage);

    // Clear input immediately
    const currentInput = inputValue;
    setInputValue("");

    UserQuestion(currentInput);

    // Start streaming
    setIsStreaming(true);
    setStreamingMessage("");
    activeToolIndexRef.current = null;

    const response = await sendChatMessage(currentInput, currentChatId || undefined, {
      onChunk: (delta: string) => {
        // Append each chunk to streaming message
        setStreamingMessage((prev) => prev + delta);
      },
      onToolCall: (toolName: string) => {
        // Add tool message to conversation with "running" status
        const toolMessage: ConversationEntry = {
          msg: "",
          role: "tool",
          toolName: toolName,
          toolStatus: "running"
        };
        setConversation((prev) => {
          const newConv = [...prev, toolMessage];
          activeToolIndexRef.current = newConv.length - 1;
          return newConv;
        });
      },
      onToolComplete: () => {
        // Update tool message status to "executed"
        if (activeToolIndexRef.current !== null) {
          setConversation((prev) => {
            const updated = [...prev];
            if (updated[activeToolIndexRef.current!]?.role === "tool") {
              updated[activeToolIndexRef.current!] = {
                ...updated[activeToolIndexRef.current!],
                toolStatus: "executed"
              };
            }
            return updated;
          });
          activeToolIndexRef.current = null;
        }
      },
      onComplete: (fullContent: string) => {
        // Clean and finalize the response
        const cleanedResponse = cleanResponse(fullContent);

        setCurrentResponseAskedThInp({
          query: currentInput,
          response: cleanedResponse
        });

        // Add final AI response to conversation
        const aiMessage: ConversationEntry = {
          msg: cleanedResponse,
          role: "ai"
        };
        addMessageToConversation(aiMessage);

        // Reset streaming state
        setIsStreaming(false);
        setStreamingMessage("");
        activeToolIndexRef.current = null;
      },
      onError: (error: Error) => {
        console.error("Streaming error:", error);
        setIsStreaming(false);
        setStreamingMessage("");
        activeToolIndexRef.current = null;
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e?.key === "Enter" && inputValue.trim()) {
      e?.preventDefault();
      HandleSubmit();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <h1>
        <div className="d-flex gap-1">
        <img fetchPriority="high" decoding="async"src={RobiLogo} alt="Robi Icon" className={Styles.RobiLogo} />
        <PageHeader headers={headersAdmin} />
      </div>
      </h1>
      <div ref={chatContainerRef} style={{ flex: 1, position: "relative" }}>
        {/* Full screen loader only for history loading */}
        {isLoadingHistory && (
          <div style={{
            position: "absolute",
            top: "110px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            borderRadius: "20px",
            background: "rgba(35, 148, 174, 0.1)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(35, 148, 174, 0.2)",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
            animation: "fadeIn 0.3s ease-in"
          }}>
            <div style={{
              width: "16px",
              height: "16px",
              border: "2px solid rgba(35, 148, 174, 0.2)",
              borderTopColor: "#2394ae",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite"
            }} />
            <span style={{
              fontSize: "13px",
              fontWeight: "500",
              color: "#2394ae",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
            }}>
              Loading history...
            </span>
          </div>
        )}
        <RobiAiTextEditor
          placeholder={placeholder}
          setPlaceholder={setPlaceholder}
          height="calc(100vh - 250px)"
        />
      </div>
      <div style={{ padding: "16px" }}>
        <RobiAiTextField
          placeholder="How else can I help?"
          InputPrompt={inputValue}
          setInputPrompt={setInputValue}
          onSubmit={HandleSubmit}
          handleKeyDown={handleKeyDown}
          loading={isStreaming}
          showVoiceIcon={false}
          inputClassName="robi-chat-input"
          style={{
            height: '46px',
            borderRadius: '100px',
            gap: '10px',
            borderWidth: '1px',
            padding: '10px',
            opacity: 1
          }}
          inputStyle={{
            fontSize: '16px',
            color: '#929292'
          }}
          iconStyle={{
            width: '25.93px',
            height: '20px',
            opacity: 1
          }}
          sendIconStyle={{
            fontSize: '23px',
            width: '23px',
            height: '20px'
          }}
        />
      </div>
    </div>
  );
};

export default RobiChatBot;

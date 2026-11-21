"use client";

import {
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  summary?: string;
  followUps?: string[];
  sources?: { id: string; title: string }[];
  citations?: string[];
  sourcesDismissed?: boolean;
};

const chatHistoryKey = "portfolio-chat-history";
const chatHistoryChangeEvent = "portfolio-chat-history-change";
const visitorIdKey = "portfolio-chat-visitor-id";
const welcomeMessage: ChatMessage = {
  role: "assistant",
  content:
    "Hi! Ask me about Stephane's experience, projects, education, or skills.",
};

function getVisitorId() {
  try {
    const savedId = localStorage.getItem(visitorIdKey);
    if (savedId) return savedId;

    const visitorId = window.crypto.randomUUID();
    localStorage.setItem(visitorIdKey, visitorId);
    return visitorId;
  } catch (error) {
    console.error("Failed to create anonymous chat visitor ID:", error);
    return null;
  }
}

function getDeviceType(): "mobile" | "tablet" | "desktop" {
  const userAgent = navigator.userAgent;
  if (/iPad|Tablet/i.test(userAgent)) return "tablet";
  if (/Mobi|Android|iPhone|iPod/i.test(userAgent)) return "mobile";
  return "desktop";
}

function getChatHistorySnapshot() {
  try {
    return localStorage.getItem(chatHistoryKey) ?? "[]";
  } catch (historyError) {
    console.error("Failed to read saved chat history:", historyError);
    return "[]";
  }
}

function getServerChatHistorySnapshot() {
  return "[]";
}

function subscribeToChatHistory(onChange: () => void) {
  window.addEventListener(chatHistoryChangeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(chatHistoryChangeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function saveChatHistory(messages: ChatMessage[]) {
  try {
    localStorage.setItem(chatHistoryKey, JSON.stringify(messages));
    window.dispatchEvent(new Event(chatHistoryChangeEvent));
    return true;
  } catch (historyError) {
    console.error("Failed to save chat history:", historyError);
    return false;
  }
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== "object" || value === null) return false;
  const message = value as Record<string, unknown>;

  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    (message.summary === undefined || typeof message.summary === "string") &&
    (message.sourcesDismissed === undefined ||
      typeof message.sourcesDismissed === "boolean") &&
    (message.followUps === undefined ||
      (Array.isArray(message.followUps) &&
        message.followUps.every((followUp) => typeof followUp === "string"))) &&
    (message.citations === undefined ||
      (Array.isArray(message.citations) &&
        message.citations.every((citation) => typeof citation === "string"))) &&
    (message.sources === undefined ||
      (Array.isArray(message.sources) &&
        message.sources.every(
          (source) =>
            typeof source === "object" &&
            source !== null &&
            "id" in source &&
            typeof source.id === "string" &&
            "title" in source &&
            typeof source.title === "string",
        )))
  );
}

const initialSuggestions = [
  "Tell me about your Full Stack experience",
  "Tell me about your HVAC experience",
  "What did you build at HTS?",
  "What is your salary expectation?",
];

export default function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const historySnapshot = useSyncExternalStore(
    subscribeToChatHistory,
    getChatHistorySnapshot,
    getServerChatHistorySnapshot,
  );
  const messages = useMemo(() => {
    try {
      const savedHistory: unknown = JSON.parse(historySnapshot);
      return [
        welcomeMessage,
        ...(Array.isArray(savedHistory) && savedHistory.every(isChatMessage)
          ? savedHistory
          : []),
      ];
    } catch {
      return [welcomeMessage];
    }
  }, [historySnapshot]);
  const widgetRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsidePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !widgetRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  async function sendMessage(content: string, sourceMessageIndex?: number) {
    const question = content.trim();
    if (!question || isLoading) return;

    const updatedHistory = messages.slice(1).map((message, index) =>
      index === sourceMessageIndex
        ? { ...message, sourcesDismissed: true }
        : message,
    );
    const updatedMessages = [
      welcomeMessage,
      ...updatedHistory,
      { role: "user" as const, content: question },
    ];
    const historySaved = saveChatHistory(updatedMessages.slice(1));
    setInput("");
    setError(
      historySaved ? "" : "Chat history could not be saved in this browser.",
    );
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorId: getVisitorId(),
          deviceType: getDeviceType(),
          messages: updatedMessages
            .filter(
              (message) =>
                message.role !== "assistant" ||
                message.sources ||
                message.followUps,
            )
            .slice(-10)
            .map(({ role, content: messageContent }) => ({
              role,
              content: messageContent,
            })),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to get a response.");
      }

      if (
        !saveChatHistory([
          ...updatedMessages.slice(1),
          {
            role: "assistant",
            content: result.answer,
            summary: result.summary,
            followUps: result.followUps,
            citations: result.citations,
          },
        ])
      ) {
        setError("Chat history could not be saved in this browser.");
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to get a response. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function clearHistory() {
    if (!saveChatHistory([])) {
      setError("Chat history could not be cleared in this browser.");
      return;
    }
    setInput("");
    setError("");
  }

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6"
    >
      {isOpen && (
        <section
          id="portfolio-chat-panel"
          aria-label="Ask about Stephane"
          className="mb-3 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-semibold">Ask about my experience</p>
              <p className="text-xs text-muted">Answers grounded in this portfolio</p>
            </div>
            <button
              type="button"
              onClick={clearHistory}
              disabled={isLoading || messages.length === 1}
              className="text-xs font-medium text-muted transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear history
            </button>
          </header>

          <div
            ref={messagesRef}
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto p-4"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-md bg-accent text-white"
                      : "rounded-bl-md bg-card text-foreground"
                  }`}
                >
                  {message.summary &&
                  message.content.trim().split(/\s+/).length > 60 ? (
                    <>
                      <p className="whitespace-pre-wrap">{message.summary}</p>
                      <details className="mt-2 text-xs">
                        <summary className="cursor-pointer font-medium text-muted transition-colors hover:text-accent">
                          Read full answer
                        </summary>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">
                          {message.content}
                        </p>
                      </details>
                    </>
                  ) : (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  )}
                  {message.citations && message.citations.length > 0 && (
                    <p className="mt-2 text-[10px] leading-relaxed text-muted-dark">
                      Information pulled from{" "}
                      {message.citations.join(", ")}.
                    </p>
                  )}
                  {message.followUps &&
                    message.followUps.length > 0 &&
                    !message.sourcesDismissed && (
                    <div className="mt-2 flex flex-wrap gap-1.5 border-t border-border/70 pt-2">
                      {message.followUps.map((followUp, followUpIndex) => (
                        <button
                          key={`${followUp}-${followUpIndex}`}
                          type="button"
                          onClick={() => void sendMessage(followUp, index - 1)}
                          disabled={isLoading}
                          aria-label={`Ask follow-up: ${followUp}`}
                          className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] text-muted hover:text-accent"
                        >
                          {followUp}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isLoading && (
              <div className="flex flex-wrap gap-2">
                {initialSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    disabled={isLoading}
                    className="rounded-full border border-border px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <p className="text-xs text-muted" role="status">
                Thinking…
              </p>
            )}
          </div>

          <div className="border-t border-border p-3">
            {error && (
              <p className="mb-2 text-xs text-red-600" role="alert">
                {error}
              </p>
            )}
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void sendMessage(input);
                  }
                }}
                maxLength={1000}
                rows={1}
                placeholder="Ask a question..."
                aria-label="Your question"
                className="max-h-24 min-h-10 flex-1 resize-y rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-dark focus:border-accent"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] text-muted-dark">
              Answers may be imperfect. Verify important details.
            </p>
          </div>
        </section>
      )}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls="portfolio-chat-panel"
          className="ml-auto flex h-14 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.03]"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          </svg>
          Stephane&apos;s AI Agent
        </button>
      )}
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Send,
  Bot,
  User,
  ArrowLeft,
  Sparkles,
  CheckCircle,
  MessageSquare,
  Zap,
  Globe,
  RefreshCw,
} from "lucide-react";
import { Message } from "@/lib/types";

const EXAMPLE_PROMPTS = [
  "Was kostet ein Pilot?",
  "Wie funktioniert Francesca?",
  "Kann Francesca meinen Kundenservice übernehmen?",
  "Was ist der Unterschied zwischen den Paketen?",
  "How quickly can you implement a solution?",
  "Welche Branchen betreut ihr?",
];

const FRANCESCA_CAPABILITIES = [
  "Beantwortet Fragen auf Deutsch & Englisch",
  "Erklärt KI-Automatisierung verständlich",
  "Gibt Preisinformationen zu allen Paketen",
  "Zeigt konkrete Anwendungsbeispiele",
  "Hilft bei der Use-Case-Findung",
  "Qualifiziert Leads natural & respektvoll",
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 mb-4">
      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

export default function DemoPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hallo! Ich bin Francesca – eine KI-Assistentin, die zeigt, was KI-Automatisierung für Ihr Unternehmen leisten kann.\n\nIch beantworte Ihre Fragen zu unseren Leistungen, Paketen und Preisen – oder ich demonstriere einfach, wie ein solcher Assistent in der Praxis funktioniert.\n\nWie kann ich Ihnen helfen?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const assistantMessageId = `assistant_${Date.now()}`;
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: content.trim() },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      if (!response.body) {
        throw new Error("No response body");
      }

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
      setIsStreaming(true);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMessageId
              ? { ...m, content: accumulated }
              : m
          )
        );
        scrollToBottom();
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: `error_${Date.now()}`,
          role: "assistant",
          content:
            "Entschuldigung, es gab einen technischen Fehler. Bitte versuchen Sie es erneut.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Hallo! Ich bin Francesca – eine KI-Assistentin, die zeigt, was KI-Automatisierung für Ihr Unternehmen leisten kann.\n\nIch beantworte Ihre Fragen zu unseren Leistungen, Paketen und Preisen – oder ich demonstriere einfach, wie ein solcher Assistent in der Praxis funktioniert.\n\nWie kann ich Ihnen helfen?",
        timestamp: new Date(),
      },
    ]);
    setInput("");
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat("de-DE", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Zurück zur Website</span>
            </Link>
            <div className="h-4 w-px bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-[#0F172A] text-sm">
                Francesca AI
              </span>
              <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium">
                Demo
              </span>
            </div>
          </div>
          <button
            onClick={resetChat}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-accent transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Neu starten</span>
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          {/* Capabilities */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-[#0F172A] text-sm">
                Was Francesca kann
              </h3>
            </div>
            <ul className="space-y-2.5">
              {FRANCESCA_CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-600">{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Language indicator */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-[#0F172A] text-sm">
                Zweisprachig
              </h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Schreiben Sie auf Deutsch oder Englisch – Francesca antwortet
              automatisch in Ihrer Sprache.
            </p>
          </div>

          {/* CTA */}
          <div className="bg-[#0F172A] rounded-2xl p-5 text-white">
            <MessageSquare className="w-5 h-5 text-accent mb-3" />
            <h3 className="font-semibold text-sm mb-2">
              Einen eigenen Assistenten?
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Dieser Demo-Assistent zeigt, was in 2–4 Wochen für Ihr
              Unternehmen möglich ist.
            </p>
            <Link
              href="/#kontakt"
              className="block w-full text-center text-xs font-semibold bg-accent hover:bg-blue-600 text-white py-2 px-3 rounded-lg transition-colors"
            >
              Kostenloses Erstgespräch
            </Link>
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Messages */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 flex flex-col shadow-sm overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 chat-scroll space-y-1 min-h-0 max-h-[calc(100vh-260px)]">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-3 mb-4 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === "user"
                        ? "bg-gray-200"
                        : "bg-accent"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-4 h-4 text-gray-600" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`max-w-[75%] ${
                      message.role === "user" ? "items-end" : "items-start"
                    } flex flex-col gap-1`}
                  >
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        message.role === "user"
                          ? "bg-accent text-white rounded-br-sm"
                          : "bg-white border border-gray-200 text-[#0F172A] rounded-bl-sm shadow-sm"
                      }`}
                    >
                      {message.content || (
                        <span className="text-gray-400 italic">
                          Francesca schreibt...
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400 px-1">
                      {formatTimestamp(message.timestamp)}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && !isStreaming && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Example Prompts */}
            {messages.length <= 1 && (
              <div className="px-4 sm:px-6 py-3 border-t border-gray-100 bg-gray-50">
                <p className="text-xs text-gray-400 mb-2 font-medium">
                  Beispielfragen zum Ausprobieren:
                </p>
                <div className="flex flex-wrap gap-2">
                  {EXAMPLE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendMessage(prompt)}
                      disabled={isLoading}
                      className="text-xs px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full hover:border-accent hover:text-accent transition-colors disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <form onSubmit={handleSubmit} className="flex items-end gap-3">
                <div className="flex-1">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Nachricht schreiben... (Enter zum Senden)"
                    rows={1}
                    disabled={isLoading}
                    className="w-full resize-none border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all disabled:opacity-50 max-h-32"
                    style={{
                      height: "auto",
                      minHeight: "44px",
                    }}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = "auto";
                      target.style.height = `${Math.min(target.scrollHeight, 128)}px`;
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-11 h-11 bg-accent hover:bg-blue-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Dies ist eine Demo. Echte Daten werden nicht gespeichert.
              </p>
            </div>
          </div>

          {/* Mobile CTA */}
          <div className="lg:hidden mt-4 bg-[#0F172A] rounded-xl p-4 text-white text-center">
            <p className="text-sm text-gray-300 mb-3">
              Eigenen KI-Assistenten für Ihr Unternehmen?
            </p>
            <Link
              href="/#kontakt"
              className="inline-block text-sm font-semibold bg-accent hover:bg-blue-600 text-white py-2 px-5 rounded-lg transition-colors"
            >
              Kostenloses Erstgespräch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

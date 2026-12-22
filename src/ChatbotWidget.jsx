
import { useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  LoaderCircle,
} from "lucide-react";
import axios from "axios";

// Public ID of the Azure PDF chatbot.
const CHATBOT_PUBLIC_ID = "ec130f05-d910-442a-a22a-92c36b6f650c"

";

// Use the deployed Render API in production and localhost during development.
const API_BASE_URL = import.meta.env.PROD
  ? "https://chat-test-axkv.onrender.com"
  : "http://localhost:5193";

export default function ChatbotWidget() {
  // Controls whether the chatbot window is open.
  const [isOpen, setIsOpen] = useState(false);

  // Stores conversation messages.
  const [messages, setMessages] = useState([]);

  // Stores the current question.
  const [question, setQuestion] = useState("");

  // Tracks API request status.
  const [isLoading, setIsLoading] = useState(false);

  // Sends the visitor's question to the Azure chatbot API.
  async function handleSend(event) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) return;

    // Display the visitor's question immediately.
    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmedQuestion,
      },
    ]);

    setQuestion("");
    setIsLoading(true);

    try {
      // Call the public chatbot endpoint on the configured API.
      const response = await axios.post(
        `${API_BASE_URL}/api/chat/ask`,
        {
          publicId: CHATBOT_PUBLIC_ID,
          question: trimmedQuestion,
        },
        {
          timeout: 300000,
        }
      );

      // Display the chatbot's response.
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: response.data.answer,
        },
      ]);
    } catch (error) {
      // Display a readable error message.
      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Unable to connect to the chatbot.";

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `Sorry, ${errorMessage}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {/* Floating chatbot button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
          className="fixed bottom-6 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-blue-700 text-white shadow-xl transition hover:scale-110 hover:bg-blue-800"
        >
          <MessageCircle size={30} />
        </button>
      )}

      {/* Chatbot window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[9999] flex h-[550px] w-[370px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-blue-800 px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/20 p-2">
                <Bot size={22} />
              </div>

              <div>
                <h3 className="font-semibold">
                  Library Assistant
                </h3>
                <p className="text-xs text-blue-100">
                  Ask me anything
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="rounded-lg p-2 transition hover:bg-white/20"
            >
              <X size={22} />
            </button>
          </div>

          {/* Conversation messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">

            {/* Welcome message */}
            {messages.length === 0 && (
              <div className="flex gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <Bot size={18} />
                </div>

                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 text-sm text-slate-700 shadow-sm">
                  Hello! How can I help you today?
                </div>
              </div>
            )}

            {/* Display conversation history */}
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={message.id}
                  className={`flex gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <Bot size={18} />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 ${
                      isUser
                        ? "rounded-br-sm bg-blue-700 text-white"
                        : "rounded-bl-sm bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    {message.content}
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                      <User size={18} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <LoaderCircle size={18} className="animate-spin" />
                Assistant is thinking...
              </div>
            )}
          </div>

          {/* Question input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask your question..."
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
            />

            <button
              type="submit"
              disabled={isLoading || !question.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}


import { useState } from "react";
import { sendChatMessage, ChatUnavailableError } from "../services/api";
import type { ChatTurn } from "../types/chat";

export function ChatPage() {
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setError(null);
    const history = messages;
    setMessages([...history, { role: "user", text }]);
    setInput("");
    setSending(true);

    try {
      const reply = await sendChatMessage(text, history);
      setMessages((prev) => [...prev, { role: "model", text: reply }]);
    } catch (err) {
      setMessages((prev) => prev.slice(0, -1));
      setInput(text);
      setError(
        err instanceof ChatUnavailableError
          ? err.message
          : "Bir hata oluştu, lütfen tekrar deneyin."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="w-full max-w-lg flex flex-col gap-3">
      <div className="border border-border rounded-xl bg-surface p-4 h-96 overflow-y-auto flex flex-col gap-3">
        {messages.length === 0 && (
          <p className="text-muted text-sm text-center my-auto">
            Stil danışmanına bir soru sorun, örn. "Yarın iş görüşmesine ne giysem?"
          </p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm whitespace-pre-wrap ${
              msg.role === "user"
                ? "self-end bg-gold text-ink"
                : "self-start bg-surface-2 text-cream border border-border"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {sending && <p className="text-muted text-sm">Yazıyor...</p>}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Mesajınızı yazın..."
          className="flex-1 bg-surface border border-border rounded-md px-3 py-2 text-sm text-cream focus:outline-none focus:border-gold"
          disabled={sending}
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="bg-gold text-ink font-medium rounded-md px-4 py-2 text-sm hover:bg-gold-soft transition-colors disabled:opacity-50"
        >
          Gönder
        </button>
      </form>
    </div>
  );
}

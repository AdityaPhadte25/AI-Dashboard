"use client";

import { useState } from "react";
import Message from "./Message";

interface Props {
  setHistory: (fn: any) => void;
}

export default function ChatBox({ setHistory }: Props) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; content: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
  if (!input) return;

  const userMessage = { role: "user" as const, content: input };
  setMessages((prev) => [...prev, userMessage]);
  setHistory((prev: string[]) => [...prev, input]);

  setLoading(true);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    const aiResponse = {
      role: "ai" as const,
      content: data.reply,
    };

    setMessages((prev) => [...prev, aiResponse]);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
    setInput("");
  }
};

  return (
    <div className="flex flex-col flex-1 p-6">
      <h1 className="text-2xl font-bold mb-4 text-black">
        AI Assistant
      </h1>

      <div className="flex-1 space-y-3 overflow-y-auto mb-4">
        {messages.map((msg, i) => (
          <Message key={i} {...msg} />
        ))}
        {loading && (
          <div className="text-gray-500">AI is thinking...</div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded p-2 text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
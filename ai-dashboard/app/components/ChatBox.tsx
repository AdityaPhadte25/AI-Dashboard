"use client";

import { useState } from "react";
import Message from "./Message";

interface Props {
  setHistory: (fn: any) => void;
  setOpen: (val: boolean) => void;
}

export default function ChatBox({ setHistory, setOpen }: Props) {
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

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      const aiResponse = {
        role: "ai" as const,
        content: data.reply,
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            err instanceof Error
              ? err.message
              : "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full">

      <div className="flex items-center justify-between p-4 bg-white border-b md:hidden">
        <button
          onClick={() => setOpen(true)}
          className="text-black font-bold"
        >
          ☰
        </button>
        <h1 className="font-bold text-black">AI Assistant</h1>
        <div />
      </div>

      <h1 className="hidden md:block text-2xl font-bold p-6 text-black">
        AI Content Assistant
      </h1>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <Message key={i} {...msg} />
        ))}
        {loading && (
          <div className="text-gray-500">AI is thinking...</div>
        )}
      </div>

      <div className="p-4 border-t bg-white flex gap-2">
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

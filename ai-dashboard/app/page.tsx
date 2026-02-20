"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatBox from "./components/ChatBox";

export default function Home() {
  const [history, setHistory] = useState<string[]>([]);

  return (
    <main className="flex h-screen bg-gray-200">
      <Sidebar history={history} />
      <ChatBox setHistory={setHistory} />
    </main>
  );
}
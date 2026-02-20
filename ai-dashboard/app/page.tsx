"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatBox from "./components/ChatBox";

export default function Home() {
  const [history, setHistory] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  return (
    <main className="flex h-screen bg-gray-200">
      <Sidebar history={history} open={open} setOpen={setOpen} />
      <ChatBox setHistory={setHistory} setOpen={setOpen} />
    </main>
  );
}
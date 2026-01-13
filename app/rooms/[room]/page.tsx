"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Message = {
  id: string;
  name: string;
  text: string;
};

function id() {
  return Math.random().toString(36).slice(2);
}

export default function RoomPage() {
  const { room } = useParams<{ room: string }>();
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const n = localStorage.getItem("guestName");
    if (!n) router.push("/");
    setName(n);
  }, [router]);

  function send() {
    if (!text.trim() || !name) return;
    setMessages((m) => [
      ...m,
      { id: id(), name, text },
    ]);
    setText("");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 flex flex-col">
      <button
        onClick={() => router.push("/rooms")}
        className="mb-4 text-zinc-400 hover:text-white"
      >
        ← Back to rooms
      </button>

      <h1 className="text-2xl font-bold">#{room}</h1>

      <div className="flex-1 mt-4 space-y-3 overflow-y-auto">
        {messages.map((m) => (
          <div key={m.id}>
            <span className="font-semibold">{m.name}</span>: {m.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 p-3 rounded-md bg-zinc-900 border border-zinc-800"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button
          onClick={send}
          className="px-4 rounded-md bg-white text-black font-semibold"
        >
          Send
        </button>
      </div>
    </main>
  );
}

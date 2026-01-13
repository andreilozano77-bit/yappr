"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function randomId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");

  useEffect(() => {
    const existing = localStorage.getItem("guestName");
    if (existing) setName(existing);
  }, []);

  function continueToRooms() {
    const trimmed = name.trim();
    if (!trimmed) return;

    let guestId = localStorage.getItem("guestId");
    if (!guestId) {
      guestId = randomId();
      localStorage.setItem("guestId", guestId);
    }

    localStorage.setItem("guestName", trimmed);
    router.push("/rooms");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
      <div className="w-full max-w-md p-6 rounded-xl border border-zinc-800">
        <h1 className="text-3xl font-bold">Yappr</h1>
        <p className="text-zinc-400 mt-2">Drop in. Talk. Yap.</p>

        <input
          className="mt-6 w-full p-3 rounded-md bg-zinc-900 border border-zinc-800"
          placeholder="Enter a name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={continueToRooms}
          className="mt-4 w-full p-3 rounded-md bg-white text-black font-semibold"
        >
          Continue
        </button>
      </div>
    </main>
  );
}

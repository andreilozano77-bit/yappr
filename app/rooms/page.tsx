"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function RoomsPage() {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    setName(localStorage.getItem("guestName"));
  }, []);

  const rooms = ["lobby", "music", "games"];

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-3xl font-bold">Rooms</h1>
      <p className="text-zinc-400 mt-1">Signed in as {name}</p>

      <div className="mt-6 grid gap-4 max-w-md">
        {rooms.map((room) => (
          <Link
            key={room}
            href={`/rooms/${room}`}
            className="block p-4 rounded-lg border border-zinc-800 hover:bg-zinc-900"
          >
            #{room}
          </Link>
        ))}
      </div>
    </main>
  );
}

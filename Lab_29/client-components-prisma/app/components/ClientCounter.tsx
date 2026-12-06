"use client";

import { useState } from "react";

export default function ClientCounter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Student");

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
      <h2 className="text-xl font-semibold">1. Client Component Demo</h2>
      <p className="text-slate-600 text-sm">
        Hello, <strong>{name || "Guest"}</strong>! Current Count:{" "}
        <strong className="text-blue-600">{count}</strong>
      </p>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name..."
        className="rounded border px-3 py-1.5 text-sm"
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white"
        >
          Increment (+1)
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c - 1)}
          className="rounded border px-3 py-1.5 text-sm font-semibold"
        >
          Decrement (-1)
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="rounded border px-3 py-1.5 text-sm text-slate-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [status, setStatus] = useState("");

  function setDemoToken(value: string) {
    document.cookie = `auth_token=${value}; path=/`;
    setStatus(`Set auth_token=${value}`);
  }

  function clearToken() {
    document.cookie = "auth_token=; path=/; max-age=0";
    setStatus("Cleared auth_token cookie");
  }

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">Login Page</h1>
        <p className="text-sm text-slate-600">
          Missing tokens on <code>/dashboard</code> redirect here automatically.
        </p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setDemoToken(`valid:${Date.now() + 3600_000}`)}
            className="rounded bg-blue-600 px-4 py-2 text-white font-semibold"
          >
            Set Valid Token Cookie
          </button>
          <button
            type="button"
            onClick={() => setDemoToken("expired")}
            className="rounded bg-amber-600 px-4 py-2 text-white font-semibold"
          >
            Set Expired Token Cookie
          </button>
          <button
            type="button"
            onClick={clearToken}
            className="rounded border px-4 py-2 text-slate-700"
          >
            Clear Token Cookie
          </button>
        </div>

        {status && <p className="text-sm text-emerald-700 font-medium">{status}</p>}

        <div className="flex gap-4 text-sm pt-2">
          <Link className="text-blue-600 underline" href="/dashboard">
            Go to /dashboard
          </Link>
          <Link className="text-slate-600 underline" href="/">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

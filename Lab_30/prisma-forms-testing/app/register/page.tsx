"use client";

import { useActionState } from "react";
import { ActionFeedback, registerUserAction } from "@/app/actions/dbActions";

const initialState: ActionFeedback = { success: false, message: "" };

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(
    registerUserAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Register User</h1>
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="userName" className="block text-sm font-medium mb-1">
            UserName
          </label>
          <input
            id="userName"
            name="userName"
            type="text"
            required
            placeholder="Enter username"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            placeholder="Minimum 6 characters"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-blue-600 py-2 text-sm font-semibold text-white"
        >
          {isPending ? "Registering..." : "Register User"}
        </button>
      </form>

      {state.message && (
        <div
          role="status"
          className={`rounded-lg border p-3 text-sm ${
            state.success
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          {state.message}
        </div>
      )}
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { ActionFeedback, changePasswordAction } from "@/app/actions/dbActions";

const initialState: ActionFeedback = { success: false, message: "" };

export default function ChangePasswordPage() {
  const [state, formAction, isPending] = useActionState(
    changePasswordAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Change Password</h1>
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
            placeholder="Existing username"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="newPassword" className="block text-sm font-medium mb-1">
            New Password
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            required
            placeholder="New password"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-amber-600 py-2 text-sm font-semibold text-white"
        >
          {isPending ? "Updating..." : "Update Password"}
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

"use client";

import { useActionState } from "react";
import {
  ValidationState,
  validateStudentFormAction,
} from "../actions/formActions";

const initialState: ValidationState = {
  success: false,
  message: "",
  errors: {},
};

export default function ValidatedForm() {
  const [state, formAction, isPending] = useActionState(
    validateStudentFormAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          name="name"
          placeholder="e.g. Aarav Patel"
          className="w-full rounded border px-3 py-2 text-sm"
        />
        {state.errors.name && (
          <p className="mt-1 text-xs text-red-600">{state.errors.name}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          name="email"
          placeholder="e.g. aarav@example.com"
          className="w-full rounded border px-3 py-2 text-sm"
        />
        {state.errors.email && (
          <p className="mt-1 text-xs text-red-600">{state.errors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Age</label>
          <input
            name="age"
            type="number"
            placeholder="20"
            className="w-full rounded border px-3 py-2 text-sm"
          />
          {state.errors.age && (
            <p className="mt-1 text-xs text-red-600">{state.errors.age}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Mobile</label>
          <input
            name="mobile"
            placeholder="9876543210"
            className="w-full rounded border px-3 py-2 text-sm"
          />
          {state.errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{state.errors.mobile}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isPending ? "Validating..." : "Submit & Validate on Server"}
      </button>

      {state.message && (
        <div
          className={`rounded-lg border p-3 text-sm ${
            state.success
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          <p className="font-semibold">{state.message}</p>
          {state.submitted && (
            <pre className="mt-2 text-xs">
              {JSON.stringify(state.submitted, null, 2)}
            </pre>
          )}
        </div>
      )}
    </form>
  );
}

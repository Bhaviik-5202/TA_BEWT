"use client";

import { useActionState } from "react";
import { ActionFeedback, editTaskAction } from "@/app/actions/dbActions";

const initialState: ActionFeedback = { success: false, message: "" };

export default function EditTaskPage() {
  const [state, formAction, isPending] = useActionState(
    editTaskAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Edit Task</h1>
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="taskId" className="block text-sm font-medium mb-1">
            TaskID
          </label>
          <input
            id="taskId"
            name="taskId"
            type="number"
            required
            defaultValue="1"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="taskTitle" className="block text-sm font-medium mb-1">
            New TaskTitle
          </label>
          <input
            id="taskTitle"
            name="taskTitle"
            type="text"
            required
            placeholder="Updated title"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="taskDescription" className="block text-sm font-medium mb-1">
            New TaskDescription
          </label>
          <textarea
            id="taskDescription"
            name="taskDescription"
            rows={3}
            placeholder="Updated description..."
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input name="isCompleted" type="checkbox" />
          IsCompleted
        </label>
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-violet-600 py-2 text-sm font-semibold text-white"
        >
          {isPending ? "Saving..." : "Update Task"}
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

import { prisma } from "@/lib/prisma";
import { deleteTaskAction, deleteUserAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function DeleteRecordsPage() {
  let users: { UserID: number; UserName: string }[] = [];
  let tasks: { TaskID: number; TaskTitle: string; UserID: number }[] = [];
  let errorMsg = "";

  try {
    users = await prisma.user.findMany({
      select: { UserID: true, UserName: true },
      orderBy: { UserID: "asc" },
    });
    tasks = await prisma.task.findMany({
      select: { TaskID: true, TaskTitle: true, UserID: true },
      orderBy: { TaskID: "asc" },
    });
  } catch (err) {
    errorMsg = (err as Error).message;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Delete Records Using Prisma ORM</h1>

      {errorMsg ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Could not connect to MySQL via Prisma ({errorMsg}). Configure <code>DATABASE_URL</code> in{" "}
          <code>.env</code> to load and delete live records.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
            <h2 className="font-semibold text-lg">Tasks ({tasks.length})</h2>
            {tasks.map((task) => (
              <div
                key={task.TaskID}
                className="flex items-center justify-between rounded border px-3 py-2 text-sm"
              >
                <span>
                  #{task.TaskID} – {task.TaskTitle} (User {task.UserID})
                </span>
                <form action={deleteTaskAction}>
                  <input type="hidden" name="taskId" value={task.TaskID} />
                  <button
                    type="submit"
                    className="rounded bg-rose-600 px-3 py-1 text-xs font-semibold text-white"
                  >
                    Delete Task
                  </button>
                </form>
              </div>
            ))}
          </section>

          <section className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
            <h2 className="font-semibold text-lg">Users ({users.length})</h2>
            {users.map((user) => (
              <div
                key={user.UserID}
                className="flex items-center justify-between rounded border px-3 py-2 text-sm"
              >
                <span>
                  #{user.UserID} – {user.UserName}
                </span>
                <form action={deleteUserAction}>
                  <input type="hidden" name="userId" value={user.UserID} />
                  <button
                    type="submit"
                    className="rounded bg-rose-600 px-3 py-1 text-xs font-semibold text-white"
                  >
                    Delete User
                  </button>
                </form>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

import {
  getAllTasks,
  getAllUsers,
  getTaskById,
  getTasksByUserId,
  getUserById,
  searchTasks,
  searchUsers,
} from "@/lib/taskService";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; userId?: string; taskId?: string }>;
}) {
  const params = await searchParams;
  const search = params.search?.trim() ?? "";
  const userId = params.userId ? Number(params.userId) : 1;
  const taskId = params.taskId ? Number(params.taskId) : 1;

  let data: Record<string, unknown> | null = null;
  let errorMsg = "";

  try {
    const [users, tasks, userById, taskById, userTasks] = await Promise.all([
      search ? searchUsers(search) : getAllUsers(),
      search ? searchTasks(search) : getAllTasks(),
      getUserById(userId),
      getTaskById(taskId),
      getTasksByUserId(userId),
    ]);
    data = { users, tasks, userById, taskById, userTasks };
  } catch (err) {
    errorMsg = (err as Error).message;
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Lab 27 – Prisma ORM with MySQL</h1>
        <p className="text-slate-600 text-sm mt-1">
          Demonstrates <code>getAll</code>, <code>getByID</code>, <code>search</code>, and{" "}
          <code>getTasksByUserID</code> using Prisma Client on <code>User</code> &amp;{" "}
          <code>Task</code> models.
        </p>
      </header>

      <form className="rounded-xl border bg-white p-4 shadow-sm flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600">Search Keyword</label>
          <input
            name="search"
            defaultValue={search}
            placeholder="Search users/tasks..."
            className="rounded border px-3 py-1.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">UserID</label>
          <input
            name="userId"
            type="number"
            defaultValue={userId}
            className="rounded border px-3 py-1.5 text-sm w-28"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">TaskID</label>
          <input
            name="taskId"
            type="number"
            defaultValue={taskId}
            className="rounded border px-3 py-1.5 text-sm w-28"
          />
        </div>
        <button type="submit" className="rounded bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white">
          Execute Prisma Queries
        </button>
      </form>

      {errorMsg ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Could not connect to MySQL via Prisma ({errorMsg}). Ensure MySQL is running and run{" "}
          <code>npx prisma db push</code> with valid credentials in <code>.env</code>.
        </div>
      ) : (
        <pre className="rounded-xl bg-slate-900 p-4 text-xs text-slate-100 overflow-x-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}

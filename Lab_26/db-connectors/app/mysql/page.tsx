import {
  getAllTasks,
  getAllUsers,
  getTaskById,
  getTasksByUserId,
  getUserById,
  searchTasks,
  searchUsers,
  TaskRow,
  UserRow,
} from "@/lib/mysql";

export const dynamic = "force-dynamic";

export default async function MySqlPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; userId?: string; taskId?: string }>;
}) {
  const params = await searchParams;
  const search = params.search?.trim() ?? "";
  const selectedUserId = params.userId ? Number(params.userId) : 1;
  const selectedTaskId = params.taskId ? Number(params.taskId) : 1;

  let users: UserRow[] = [];
  let tasks: TaskRow[] = [];
  let userById: UserRow | null = null;
  let taskById: TaskRow | null = null;
  let userTasks: TaskRow[] = [];
  let errorMsg = "";

  try {
    users = search ? await searchUsers(search) : await getAllUsers();
    tasks = search ? await searchTasks(search) : await getAllTasks();
    userById = await getUserById(selectedUserId);
    taskById = await getTaskById(selectedTaskId);
    userTasks = await getTasksByUserId(selectedUserId);
  } catch (err) {
    errorMsg = (err as Error).message;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">MySQL – User &amp; Task Operations</h1>

      <form className="rounded-xl border bg-white p-4 shadow-sm flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600">Search Keyword</label>
          <input
            name="search"
            defaultValue={search}
            placeholder="Search user or task..."
            className="rounded border px-3 py-1.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">UserID (for getByID &amp; Tasks)</label>
          <input
            name="userId"
            type="number"
            defaultValue={selectedUserId}
            className="rounded border px-3 py-1.5 text-sm w-28"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">TaskID (for getByID)</label>
          <input
            name="taskId"
            type="number"
            defaultValue={selectedTaskId}
            className="rounded border px-3 py-1.5 text-sm w-28"
          />
        </div>
        <button type="submit" className="rounded bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white">
          Run Queries
        </button>
      </form>

      {errorMsg ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          MySQL query could not connect ({errorMsg}). Ensure MySQL is running and run{" "}
          <code>schema.sql</code> with credentials in <code>.env</code>.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-white p-5 shadow-sm space-y-2">
            <h2 className="font-semibold">Users ({users.length})</h2>
            <pre className="text-xs bg-slate-900 text-slate-100 p-3 rounded overflow-x-auto">
              {JSON.stringify({ users, userById }, null, 2)}
            </pre>
          </div>
          <div className="rounded-xl border bg-white p-5 shadow-sm space-y-2">
            <h2 className="font-semibold">Tasks &amp; getTasksByUserID ({userTasks.length})</h2>
            <pre className="text-xs bg-slate-900 text-slate-100 p-3 rounded overflow-x-auto">
              {JSON.stringify({ tasks, taskById, userTasks }, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

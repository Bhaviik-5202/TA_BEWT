import { prisma } from "./prisma";

export interface UserRecord {
  UserID: number;
  UserName: string;
  Password: string;
}

export interface TaskRecord {
  TaskID: number;
  TaskTitle: string;
  TaskDescription: string | null;
  IsCompleted: boolean;
  UserID: number;
}

const mockUsers: UserRecord[] = [
  { UserID: 1, UserName: "aarav", Password: "password123" },
];

const mockTasks: TaskRecord[] = [
  {
    TaskID: 1,
    TaskTitle: "Learn Prisma ORM",
    TaskDescription: "Setup MySQL schema and CRUD forms",
    IsCompleted: false,
    UserID: 1,
  },
];

function isMockDbEnabled(): boolean {
  return process.env.USE_MOCK_DB === "true";
}

export async function createUserRecord(userName: string, password: string) {
  if (isMockDbEnabled()) {
    const existing = mockUsers.find((u) => u.UserName === userName);
    if (existing) throw new Error("UserName already exists");
    const nextId = mockUsers.length ? Math.max(...mockUsers.map((u) => u.UserID)) + 1 : 1;
    const created: UserRecord = { UserID: nextId, UserName: userName, Password: password };
    mockUsers.push(created);
    return { UserID: created.UserID, UserName: created.UserName };
  }

  return prisma.user.create({
    data: { UserName: userName, Password: password },
    select: { UserID: true, UserName: true },
  });
}

export async function updateUserPassword(userName: string, newPassword: string) {
  if (isMockDbEnabled()) {
    const user = mockUsers.find((u) => u.UserName === userName);
    if (!user) throw new Error("User not found");
    user.Password = newPassword;
    return { UserID: user.UserID, UserName: user.UserName };
  }

  return prisma.user.update({
    where: { UserName: userName },
    data: { Password: newPassword },
    select: { UserID: true, UserName: true },
  });
}

export async function createTaskRecord(input: {
  TaskID?: number;
  TaskTitle: string;
  TaskDescription: string;
  IsCompleted: boolean;
  UserID: number;
}) {
  if (isMockDbEnabled()) {
    const nextId =
      input.TaskID && input.TaskID > 0
        ? input.TaskID
        : mockTasks.length
        ? Math.max(...mockTasks.map((t) => t.TaskID)) + 1
        : 1;
    const created: TaskRecord = {
      TaskID: nextId,
      TaskTitle: input.TaskTitle,
      TaskDescription: input.TaskDescription,
      IsCompleted: input.IsCompleted,
      UserID: input.UserID,
    };
    mockTasks.push(created);
    return created;
  }

  return prisma.task.create({
    data: {
      ...(input.TaskID && input.TaskID > 0 ? { TaskID: input.TaskID } : {}),
      TaskTitle: input.TaskTitle,
      TaskDescription: input.TaskDescription,
      IsCompleted: input.IsCompleted,
      UserID: input.UserID,
    },
  });
}

export async function updateTaskRecord(input: {
  TaskID: number;
  TaskTitle: string;
  TaskDescription: string;
  IsCompleted: boolean;
}) {
  if (isMockDbEnabled()) {
    const task = mockTasks.find((t) => t.TaskID === input.TaskID);
    if (!task) throw new Error("Task not found");
    task.TaskTitle = input.TaskTitle;
    task.TaskDescription = input.TaskDescription;
    task.IsCompleted = input.IsCompleted;
    return task;
  }

  return prisma.task.update({
    where: { TaskID: input.TaskID },
    data: {
      TaskTitle: input.TaskTitle,
      TaskDescription: input.TaskDescription,
      IsCompleted: input.IsCompleted,
    },
  });
}

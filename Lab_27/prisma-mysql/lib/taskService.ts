import { prisma } from "./prisma";

export async function getAllUsers() {
  return prisma.user.findMany({
    select: { UserID: true, UserName: true },
    orderBy: { UserID: "asc" },
  });
}

export async function getUserById(userId: number) {
  return prisma.user.findUnique({
    where: { UserID: userId },
    select: { UserID: true, UserName: true, tasks: true },
  });
}

export async function searchUsers(keyword: string) {
  return prisma.user.findMany({
    where: {
      UserName: { contains: keyword },
    },
    select: { UserID: true, UserName: true },
    orderBy: { UserID: "asc" },
  });
}

export async function getAllTasks() {
  return prisma.task.findMany({
    include: { user: { select: { UserID: true, UserName: true } } },
    orderBy: { TaskID: "asc" },
  });
}

export async function getTaskById(taskId: number) {
  return prisma.task.findUnique({
    where: { TaskID: taskId },
    include: { user: { select: { UserID: true, UserName: true } } },
  });
}

export async function searchTasks(keyword: string) {
  return prisma.task.findMany({
    where: {
      OR: [
        { TaskTitle: { contains: keyword } },
        { TaskDescription: { contains: keyword } },
      ],
    },
    include: { user: { select: { UserID: true, UserName: true } } },
    orderBy: { TaskID: "asc" },
  });
}

export async function getTasksByUserId(userId: number) {
  return prisma.task.findMany({
    where: { UserID: userId },
    orderBy: { TaskID: "asc" },
  });
}

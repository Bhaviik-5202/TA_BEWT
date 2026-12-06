import mysql from "mysql2/promise";

export interface UserRow {
  UserID: number;
  UserName: string;
}

export interface TaskRow {
  TaskID: number;
  TaskTitle: string;
  TaskDescription: string | null;
  IsCompleted: number | boolean;
  UserID: number;
}

let pool: mysql.Pool | null = null;

export function getMysqlPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST ?? "127.0.0.1",
      port: Number(process.env.MYSQL_PORT ?? 3306),
      user: process.env.MYSQL_USER ?? "root",
      password: process.env.MYSQL_PASSWORD ?? "root",
      database: process.env.MYSQL_DATABASE ?? "bewt_tasks",
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

export async function getAllUsers(): Promise<UserRow[]> {
  const [rows] = await getMysqlPool().query(
    "SELECT UserID, UserName FROM `User` ORDER BY UserID ASC"
  );
  return rows as UserRow[];
}

export async function getUserById(userId: number): Promise<UserRow | null> {
  const [rows] = await getMysqlPool().query(
    "SELECT UserID, UserName FROM `User` WHERE UserID = ?",
    [userId]
  );
  const list = rows as UserRow[];
  return list[0] ?? null;
}

export async function searchUsers(keyword: string): Promise<UserRow[]> {
  const pattern = `%${keyword}%`;
  const [rows] = await getMysqlPool().query(
    "SELECT UserID, UserName FROM `User` WHERE UserName LIKE ? ORDER BY UserID ASC",
    [pattern]
  );
  return rows as UserRow[];
}

export async function getAllTasks(): Promise<TaskRow[]> {
  const [rows] = await getMysqlPool().query(
    "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM `Task` ORDER BY TaskID ASC"
  );
  return rows as TaskRow[];
}

export async function getTaskById(taskId: number): Promise<TaskRow | null> {
  const [rows] = await getMysqlPool().query(
    "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM `Task` WHERE TaskID = ?",
    [taskId]
  );
  const list = rows as TaskRow[];
  return list[0] ?? null;
}

export async function searchTasks(keyword: string): Promise<TaskRow[]> {
  const pattern = `%${keyword}%`;
  const [rows] = await getMysqlPool().query(
    "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM `Task` WHERE TaskTitle LIKE ? OR TaskDescription LIKE ? ORDER BY TaskID ASC",
    [pattern, pattern]
  );
  return rows as TaskRow[];
}

export async function getTasksByUserId(userId: number): Promise<TaskRow[]> {
  const [rows] = await getMysqlPool().query(
    "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM `Task` WHERE UserID = ? ORDER BY TaskID ASC",
    [userId]
  );
  return rows as TaskRow[];
}

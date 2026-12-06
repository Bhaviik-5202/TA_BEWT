"use server";

import {
  createTaskRecord,
  createUserRecord,
  updateTaskRecord,
  updateUserPassword,
} from "@/lib/repository";
import {
  validatePasswordChange,
  validateTaskInput,
  validateUserRegistration,
} from "@/lib/validation";

export interface ActionFeedback {
  success: boolean;
  message: string;
  data?: unknown;
}

export async function registerUserAction(
  _prev: ActionFeedback,
  formData: FormData
): Promise<ActionFeedback> {
  const userName = String(formData.get("userName") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const check = validateUserRegistration(userName, password);
  if (!check.valid) {
    return { success: false, message: check.errors.join(" ") };
  }

  try {
    const user = await createUserRecord(userName, password);
    return {
      success: true,
      message: `User "${user.UserName}" registered successfully (UserID: ${user.UserID}).`,
      data: user,
    };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}

export async function addTaskAction(
  _prev: ActionFeedback,
  formData: FormData
): Promise<ActionFeedback> {
  const taskIdRaw = String(formData.get("taskId") ?? "").trim();
  const taskId = taskIdRaw ? Number(taskIdRaw) : undefined;
  const taskTitle = String(formData.get("taskTitle") ?? "").trim();
  const taskDescription = String(formData.get("taskDescription") ?? "").trim();
  const isCompleted = formData.get("isCompleted") === "on";
  const userId = Number(formData.get("userId"));

  const check = validateTaskInput(taskTitle, userId);
  if (!check.valid) {
    return { success: false, message: check.errors.join(" ") };
  }

  try {
    const task = await createTaskRecord({
      TaskID: taskId,
      TaskTitle: taskTitle,
      TaskDescription: taskDescription,
      IsCompleted: isCompleted,
      UserID: userId,
    });
    return {
      success: true,
      message: `Task "${task.TaskTitle}" created (TaskID: ${task.TaskID}).`,
      data: task,
    };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}

export async function changePasswordAction(
  _prev: ActionFeedback,
  formData: FormData
): Promise<ActionFeedback> {
  const userName = String(formData.get("userName") ?? "").trim();
  const newPassword = String(formData.get("newPassword") ?? "");

  const check = validatePasswordChange(userName, newPassword);
  if (!check.valid) {
    return { success: false, message: check.errors.join(" ") };
  }

  try {
    const user = await updateUserPassword(userName, newPassword);
    return {
      success: true,
      message: `Password updated for user "${user.UserName}".`,
      data: user,
    };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}

export async function editTaskAction(
  _prev: ActionFeedback,
  formData: FormData
): Promise<ActionFeedback> {
  const taskId = Number(formData.get("taskId"));
  const taskTitle = String(formData.get("taskTitle") ?? "").trim();
  const taskDescription = String(formData.get("taskDescription") ?? "").trim();
  const isCompleted = formData.get("isCompleted") === "on";

  if (!Number.isInteger(taskId) || taskId <= 0 || !taskTitle) {
    return { success: false, message: "Valid TaskID and TaskTitle are required." };
  }

  try {
    const updated = await updateTaskRecord({
      TaskID: taskId,
      TaskTitle: taskTitle,
      TaskDescription: taskDescription,
      IsCompleted: isCompleted,
    });
    return {
      success: true,
      message: `Task #${updated.TaskID} updated successfully.`,
      data: updated,
    };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}

"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function deleteTaskAction(formData: FormData) {
  const taskId = Number(formData.get("taskId"));
  if (!Number.isInteger(taskId) || taskId <= 0) return;

  await prisma.task.delete({
    where: { TaskID: taskId },
  });

  revalidatePath("/delete-records");
}

export async function deleteUserAction(formData: FormData) {
  const userId = Number(formData.get("userId"));
  if (!Number.isInteger(userId) || userId <= 0) return;

  await prisma.user.delete({
    where: { UserID: userId },
  });

  revalidatePath("/delete-records");
}

import { NextResponse } from "next/server";
import { getTaskById } from "@/lib/taskService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const task = await getTaskById(Number(id));
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json(
      { error: "Prisma query failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

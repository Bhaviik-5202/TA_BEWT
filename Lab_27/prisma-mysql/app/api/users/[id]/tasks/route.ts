import { NextResponse } from "next/server";
import { getTasksByUserId } from "@/lib/taskService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const tasks = await getTasksByUserId(Number(id));
    return NextResponse.json({ userId: Number(id), count: tasks.length, data: tasks });
  } catch (error) {
    return NextResponse.json(
      { error: "Prisma query failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

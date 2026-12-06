import { NextResponse } from "next/server";
import { getAllTasks, searchTasks } from "@/lib/taskService";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim();
    const tasks = search ? await searchTasks(search) : await getAllTasks();
    return NextResponse.json({ count: tasks.length, data: tasks });
  } catch (error) {
    return NextResponse.json(
      { error: "Prisma query failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

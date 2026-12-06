import { NextResponse } from "next/server";
import { getAllUsers, searchUsers } from "@/lib/taskService";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim();
    const users = search ? await searchUsers(search) : await getAllUsers();
    return NextResponse.json({ count: users.length, data: users });
  } catch (error) {
    return NextResponse.json(
      { error: "Prisma query failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

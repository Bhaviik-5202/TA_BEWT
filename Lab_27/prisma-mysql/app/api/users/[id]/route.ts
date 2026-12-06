import { NextResponse } from "next/server";
import { getUserById } from "@/lib/taskService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getUserById(Number(id));
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: "Prisma query failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { addStudent, getAllStudents } from "@/lib/studentsStore";

export async function GET() {
  return NextResponse.json(getAllStudents());
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.branch || body.semester === undefined) {
    return NextResponse.json(
      { error: "name, branch, and semester are required" },
      { status: 400 }
    );
  }

  const created = addStudent({
    name: String(body.name),
    branch: String(body.branch),
    semester: Number(body.semester),
  });

  return NextResponse.json(created, { status: 201 });
}

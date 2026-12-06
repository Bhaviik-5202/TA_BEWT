import { NextResponse } from "next/server";
import { fetchPostgresRecords } from "@/lib/postgres";

export async function GET() {
  try {
    const rows = await fetchPostgresRecords();
    return NextResponse.json({ database: "postgresql", count: rows.length, data: rows });
  } catch (error) {
    return NextResponse.json(
      { error: "PostgreSQL connection failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

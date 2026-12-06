import { NextResponse } from "next/server";
import { fetchMongoRecords } from "@/lib/mongodb";

export async function GET() {
  try {
    const docs = await fetchMongoRecords();
    return NextResponse.json({ database: "mongodb", count: docs.length, data: docs });
  } catch (error) {
    return NextResponse.json(
      { error: "MongoDB connection failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

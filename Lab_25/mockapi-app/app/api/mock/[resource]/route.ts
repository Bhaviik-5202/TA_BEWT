import { NextResponse } from "next/server";
import { findResourceEntry } from "@/lib/mockData";

export async function GET(
  _request: Request,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  const entry = findResourceEntry(resource);
  if (!entry) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  return NextResponse.json(entry.records);
}

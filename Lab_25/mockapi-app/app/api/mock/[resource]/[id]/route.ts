import { NextResponse } from "next/server";
import { findResourceEntry } from "@/lib/mockData";

export async function GET(
  _request: Request,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await context.params;
  const entry = findResourceEntry(resource);
  if (!entry) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  const item = entry.records.find((r) => String(r.id) === String(id));
  if (!item) {
    return NextResponse.json({ error: `Record ${id} not found` }, { status: 404 });
  }
  return NextResponse.json(item);
}

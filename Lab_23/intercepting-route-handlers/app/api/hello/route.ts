import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Hello from Next.js Route Handler!",
    method: "GET",
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(
    {
      message: "POST received by Route Handler",
      received: body,
    },
    { status: 201 }
  );
}

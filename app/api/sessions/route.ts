import { NextResponse } from "next/server";
import { memoryDb } from "@/features/aiSessions/infrastructure/mock/memoryDb";

export async function GET() {
  return NextResponse.json(memoryDb.listSessions());
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { title?: string };
  const session = memoryDb.createSession(body.title);
  return NextResponse.json(session);
}

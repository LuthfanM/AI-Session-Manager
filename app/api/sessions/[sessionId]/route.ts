import { NextResponse } from "next/server";
import { memoryDb } from "@/features/aiSessions/infrastructure/mock/memoryDb";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await ctx.params;

  const data = memoryDb.getSession(sessionId);
  if (!data) {
    return NextResponse.json(
      { code: "NOT_FOUND", message: "Session not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(data);
}

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await ctx.params;

  const body = (await req.json().catch(() => ({}))) as { title?: string };
  if (!body.title?.trim()) {
    return NextResponse.json(
      { code: "VALIDATION_ERROR", message: "Title required" },
      { status: 400 }
    );
  }

  const updated = memoryDb.renameSession(sessionId, body.title);
  if (!updated) {
    return NextResponse.json(
      { code: "NOT_FOUND", message: "Session not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await ctx.params;

  const ok = memoryDb.deleteSession(sessionId);
  if (!ok) {
    return NextResponse.json(
      { code: "NOT_FOUND", message: "Session not found" },
      { status: 404 }
    );
  }
  return new NextResponse(null, { status: 204 });
}

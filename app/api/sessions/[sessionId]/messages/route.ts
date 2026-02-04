import { NextResponse } from "next/server";
import { memoryDb } from "@/features/aiSessions/infrastructure/mock/memoryDb";
import { randomInt, sleep, shouldFail } from "@/features/aiSessions/infrastructure/mock/delay";

export async function POST(
  req: Request,
  ctx: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await ctx.params;

  const session = memoryDb.getSession(sessionId);
  if (!session) {
    return NextResponse.json(
      { code: "NOT_FOUND", message: "Session not found" },
      { status: 404 }
    );
  }

  const body = (await req.json().catch(() => ({}))) as { content?: string };
  const content = (body.content ?? "").trim();
  if (!content) {
    return NextResponse.json(
      { code: "VALIDATION_ERROR", message: "Message required" },
      { status: 400 }
    );
  }

  const user = memoryDb.addUserMessage(sessionId, content);

  await sleep(randomInt(700, 1400));

  if (shouldFail(0.2)) {
    return NextResponse.json(
      { code: "AI_UPSTREAM_FAILED", message: "Mock AI provider failed (simulated)" },
      { status: 500 }
    );
  }

  const assistant = memoryDb.addAssistantMessage(
    sessionId,
    `Mock AI: I received "${content.slice(0, 140)}"${content.length > 140 ? "…" : ""}`
  );

  return NextResponse.json({ user, assistant });
}

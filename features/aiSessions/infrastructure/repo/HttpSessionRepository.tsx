
import { z } from "zod";
import type { SessionRepository } from "../../domain/ports/SessionRepository";
import type { SessionDetail, SessionSummary } from "../../domain/entities/Session";
import type { Message } from "../../domain/entities/Message";
import { NotFoundError, UpstreamAIError, ValidationError } from "../../domain/errors";

const MessageSchema = z.object({
  id: z.string(),
  sessionId: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.string(),
});

const SessionSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

const SessionDetailSchema = SessionSummarySchema.extend({
  messages: z.array(MessageSchema),
});

const ApiErrorSchema = z.object({
  code: z.string().optional(),
  message: z.string().optional(),
});

async function parseOrThrow<T>(res: Response, schema: z.ZodType<T>): Promise<T> {
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    const err = ApiErrorSchema.safeParse(json);
    const code = err.success ? err.data.code : undefined;

    if (res.status === 404) throw new NotFoundError("Session not found");
    if (code === "AI_UPSTREAM_FAILED") throw new UpstreamAIError("AI upstream failed");
    if (res.status === 400) throw new ValidationError(err.success ? err.data.message || "Bad request" : "Bad request");
    throw new Error(err.success ? err.data.message || `Request failed (${res.status})` : `Request failed (${res.status})`);
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    throw new ValidationError("Server returned invalid shape", parsed.error);
  }
  return parsed.data;
}

export class HttpSessionRepository implements SessionRepository {
  async listSessions(): Promise<SessionSummary[]> {
    const res = await fetch("/api/sessions", { method: "GET" });
    return parseOrThrow(res, z.array(SessionSummarySchema));
  }

  async getSession(sessionId: string): Promise<SessionDetail> {
    const res = await fetch(`/api/sessions/${sessionId}`, { method: "GET" });
    return parseOrThrow(res, SessionDetailSchema);
  }

  async createSession(params?: { title?: string }): Promise<SessionSummary> {
    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: params?.title }),
    });
    return parseOrThrow(res, SessionSummarySchema);
  }

  async deleteSession(sessionId: string): Promise<void> {
    const res = await fetch(`/api/sessions/${sessionId}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Delete failed (${res.status})`);
  }

  async renameSession(sessionId: string, title: string): Promise<SessionSummary> {
    const res = await fetch(`/api/sessions/${sessionId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    return parseOrThrow(res, SessionSummarySchema);
  }

  async addMessage(sessionId: string, content: string): Promise<{ user: Message; assistant: Message }> {
    const res = await fetch(`/api/sessions/${sessionId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    return parseOrThrow(
      res,
      z.object({
        user: MessageSchema,
        assistant: MessageSchema,
      })
    );
  }
}

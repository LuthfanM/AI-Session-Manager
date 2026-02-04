import type { SessionDetail, SessionSummary } from "../entities/Session";
import type { Message } from "../entities/Message";

export interface SessionRepository {
  listSessions(): Promise<SessionSummary[]>;
  getSession(sessionId: string): Promise<SessionDetail>;
  createSession(params?: { title?: string }): Promise<SessionSummary>;
  deleteSession(sessionId: string): Promise<void>;
  renameSession(sessionId: string, title: string): Promise<SessionSummary>;
  addMessage(sessionId: string, content: string): Promise<{ user: Message; assistant: Message }>;
}

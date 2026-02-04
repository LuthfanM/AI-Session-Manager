import type { Message } from "../../domain/entities/Message";
import type {
  SessionDetail,
  SessionSummary,
} from "../../domain/entities/Session";

type Db = {
  sessions: SessionSummary[];
  messages: Message[];
};

declare global {
  var __AI_SESSION_DB__: Db | undefined;
}

export {}

function isoNow() {
  return new Date().toISOString();
}

function makeId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `id_${Math.random().toString(16).slice(2)}`
  );
}

function createSeedDb(): Db {

  return {
    sessions: [],
    messages: [],
  };
}

const db: Db = globalThis.__AI_SESSION_DB__ ?? createSeedDb();
globalThis.__AI_SESSION_DB__ = db;

console.log("current DB", db)

export const memoryDb = {
  listSessions(): SessionSummary[] {
    return [...db.sessions].sort((a, b) =>
      a.updatedAt < b.updatedAt ? 1 : -1,
    );
  },

  getSession(sessionId: string): SessionDetail | null {
    const s = db.sessions.find((x) => x.id === sessionId);
    if (!s) return null;
    const messages = db.messages
      .filter((m) => m.sessionId === sessionId)
      .sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
    return { ...s, messages };
  },

  createSession(title?: string): SessionSummary {
    const now = isoNow();
    const session: SessionSummary = {
      id: makeId(),
      title: title?.trim() || "New session",
      createdAt: now,
      updatedAt: now,
    };
    db.sessions.push(session);

    db.messages.push({
      id: makeId(),
      sessionId: session.id,
      role: "assistant",
      content: "New session created",
      createdAt: now,
    });

    return session;
  },

  renameSession(sessionId: string, title: string): SessionSummary | null {
    const s = db.sessions.find((x) => x.id === sessionId);
    if (!s) return null;
    s.title = title.trim() || s.title;
    s.updatedAt = isoNow();
    return s;
  },

  deleteSession(sessionId: string): boolean {
    const before = db.sessions.length;
    db.sessions = db.sessions.filter((s) => s.id !== sessionId);
    db.messages = db.messages.filter((m) => m.sessionId !== sessionId);
    return db.sessions.length !== before;
  },

  addUserMessage(sessionId: string, content: string): Message {
    const now = isoNow();
    const msg: Message = {
      id: makeId(),
      sessionId,
      role: "user",
      content,
      createdAt: now,
    };
    db.messages.push(msg);
    const s = db.sessions.find((x) => x.id === sessionId);
    if (s) s.updatedAt = now;
    return msg;
  },

  addAssistantMessage(sessionId: string, content: string): Message {
    const now = isoNow();
    const msg: Message = {
      id: makeId(),
      sessionId,
      role: "assistant",
      content,
      createdAt: now,
    };
    db.messages.push(msg);
    const s = db.sessions.find((x) => x.id === sessionId);
    if (s) s.updatedAt = now;
    return msg;
  },
};

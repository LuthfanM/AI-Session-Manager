import type { SessionRepository } from "../../domain/ports/SessionRepository";

export const getSession = (repo: SessionRepository, sessionId: string) =>
  repo.getSession(sessionId);

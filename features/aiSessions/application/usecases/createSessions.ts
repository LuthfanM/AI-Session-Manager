import type { SessionRepository } from "../../domain/ports/SessionRepository";

export const createSession = (repo: SessionRepository, title?: string) =>
  repo.createSession({ title });

import type { SessionRepository } from "../../domain/ports/SessionRepository";

export const listSessions = (repo: SessionRepository) => repo.listSessions();

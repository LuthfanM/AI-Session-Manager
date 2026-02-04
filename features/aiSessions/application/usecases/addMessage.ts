import type { SessionRepository } from "../../domain/ports/SessionRepository";
import { ValidationError } from "../../domain/errors";

const MAX_LENGTH_CONTENT = 2000

export async function addMessage(
  repo: SessionRepository,
  params: { sessionId: string; content: string }
) {
  const content = params.content.trim();
  if (!content) throw new ValidationError("Message cannot be empty");
  
  if (content.length > MAX_LENGTH_CONTENT) throw new ValidationError("Message too long");

  return repo.addMessage(params.sessionId, content);
}

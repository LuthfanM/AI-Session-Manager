
import { describe, it, expect } from "vitest";
import { addMessage } from "@/features/aiSessions/application/usecases/addMessage";
import type { SessionRepository } from "@/features/aiSessions/domain/ports/SessionRepository";
import { ValidationError, UpstreamAIError } from "@/features/aiSessions/domain/errors";

const fakeRepo = (impl: Partial<SessionRepository>): SessionRepository =>
  ({
    listSessions: async () => [],
    getSession: async () => {
      throw new Error("not used");
    },
    createSession: async () => {
      throw new Error("not used");
    },
    deleteSession: async () => {
      throw new Error("not used");
    },
    renameSession: async () => {
      throw new Error("not used");
    },
    addMessage: async () => {
      throw new Error("not implemented");
    },
    ...impl,
  }) satisfies SessionRepository;

describe("addMessage use case", () => {
  it("rejects empty message", async () => {
    const repo = fakeRepo({});
    await expect(addMessage(repo, { sessionId: "s_1", content: "   " })).rejects.toBeInstanceOf(
      ValidationError
    );
  });

  it("calls repository and returns messages", async () => {
    const repo = fakeRepo({
      addMessage: async (sessionId, content) => ({
        user: { id: "u1", sessionId, role: "user", content, createdAt: new Date().toISOString() },
        assistant: {
          id: "a1",
          sessionId,
          role: "assistant",
          content: "ok",
          createdAt: new Date().toISOString(),
        },
      }),
    });

    const result = await addMessage(repo, { sessionId: "s_123", content: "Hello" });
    expect(result.user.role).toBe("user");
    expect(result.assistant.role).toBe("assistant");
    expect(result.user.sessionId).toBe("s_123");
  });

  it("propagates upstream failures", async () => {
    const repo = fakeRepo({
      addMessage: async () => {
        throw new UpstreamAIError("AI failed");
      },
    });

    await expect(addMessage(repo, { sessionId: "s_1", content: "Hi" })).rejects.toBeInstanceOf(
      UpstreamAIError
    );
  });
});

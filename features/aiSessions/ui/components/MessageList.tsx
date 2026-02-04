"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { HttpSessionRepository } from "../../infrastructure/repo/HttpSessionRepository";
import { getSession } from "../../application/usecases/getSessions";

export default function MessageList({ sessionId }: { sessionId: string }) {
  const repo = useMemo(() => new HttpSessionRepository(), []);

  const sessionQ = useQuery({
    queryKey: ["session", sessionId],
    queryFn: () => getSession(repo, sessionId),
  });

  if(!sessionQ)
    return <></>

  if (sessionQ.isLoading) return <div className="card">Loading session…</div>;

  if (sessionQ.isError) {
    throw sessionQ.error;
  }

  const session = sessionQ.data;

  return (
    <div className="card" style={{ display: "grid", gap: 10 }}>
      <div className="row">
        <div style={{ display: "grid", gap: 2 }}>
          <div style={{ fontWeight: 700 }}>{session.title}</div>
          <div className="muted" style={{ fontSize: 12 }}>
            {session.messages.length} messages • Updated {new Date(session.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>

      <div className="hr" />

      <div style={{ display: "grid", gap: 10 }}>
        {session.messages.map((m) => (
          <div
            key={m.id}
            style={{
              display: "grid",
              gap: 4,
              padding: 12,
              borderRadius: 12,
              border: "1px solid var(--border)",
              background:
                m.role === "assistant"
                  ? "color-mix(in srgb, var(--accent) 8%, transparent)"
                  : "transparent",
            }}
          >
            <div className="muted" style={{ fontSize: 12 }}>
              {m.role.toUpperCase()} • {new Date(m.createdAt).toLocaleString()}
            </div>
            <div style={{ whiteSpace: "pre-wrap" }}>{m.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

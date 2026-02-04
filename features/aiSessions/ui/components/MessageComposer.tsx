"use client";

import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { HttpSessionRepository } from "../../infrastructure/repo/HttpSessionRepository";
import { addMessage } from "../../application/usecases/addMessage";
import { reportError } from "@/libs/monitoring/reporter";

export default function MessageComposer({ sessionId }: { sessionId: string }) {
  const repo = useMemo(() => new HttpSessionRepository(), []);
  const qc = useQueryClient();
  const [content, setContent] = useState("");
  const [lastError, setLastError] = useState<string | null>(null);

  const sendM = useMutation({
    mutationFn: async () => addMessage(repo, { sessionId, content }),
    onMutate: () => setLastError(null),
    onSuccess: async () => {
      setContent("");
      await qc.invalidateQueries({ queryKey: ["session", sessionId] });
      await qc.invalidateQueries({ queryKey: ["sessions"] });
    },
    onError: async (e: unknown) => {
      const msg = e instanceof Error ? e.message : String(e);
      setLastError(msg);

      reportError(e, { where: "MessageComposer.send", sessionId });
      
      await qc.invalidateQueries({ queryKey: ["session", sessionId] });
      await qc.invalidateQueries({ queryKey: ["sessions"] });
    },
  });

  return (
    <div className="card" style={{ display: "grid", gap: 10 }}>
      {lastError && (
        <div className="errorBox">
          <div style={{ fontWeight: 700 }}>Send failed</div>
          <div className="muted">{lastError}</div>
          <div className="muted" style={{ marginTop: 6, fontSize: 12 }}>
            (This is expected sometimes — the API randomly fails to simulate an upstream AI provider.)
          </div>
        </div>
      )}

      <textarea
        className="input"
        style={{ minHeight: 90, resize: "vertical" }}
        placeholder="Type a message… (mock API has delay + random failure)"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={sendM.isPending}
      />

      <div className="row">
        <button
          className="btn btnPrimary"
          onClick={() => sendM.mutate()}
          disabled={sendM.isPending}
        >
          {sendM.isPending ? "Sending…" : "Send"}
        </button>

        <button
          className="btn"
          onClick={() => {
            setContent("");
            setLastError(null);
          }}
          disabled={sendM.isPending}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

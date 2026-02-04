"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import SessionRow from "./SessionRow";
import { HttpSessionRepository } from "../../infrastructure/repo/HttpSessionRepository";
import { listSessions } from "../../application/usecases/listSessions";
import { createSession } from "../../application/usecases/createSessions";
import { reportError } from "@/libs/monitoring/reporter";

export default function SessionList() {
  const repo = useMemo(() => new HttpSessionRepository(), []);
  const qc = useQueryClient();
  const [title, setTitle] = useState("");

  const sessionsQ = useQuery({
    queryKey: ["sessions"],
    queryFn: () => listSessions(repo),
  });

  const createM = useMutation({
    mutationFn: () => createSession(repo, title),
    onSuccess: async () => {
      setTitle("");
      await qc.invalidateQueries({ queryKey: ["sessions"] });
    },
    onError: (e) => reportError(e, { where: "SessionList.create" }),
  });

  const deleteM = useMutation({
    mutationFn: async (id: string) => repo.deleteSession(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["sessions"] });
    },
    onError: (e) => reportError(e, { where: "SessionList.delete" }),
  });

  console.log("de", deleteM)
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className="card">
        <div className="row" style={{ alignItems: "end" }}>
          <div style={{ flex: 1 }}>
            <label className="muted" style={{ fontSize: 12 }}>
              Create a new session
            </label>
            <input
              className="input"
              placeholder="Session title (optional)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <button
            className="btn btnPrimary"
            onClick={() => createM.mutate()}
            disabled={createM.isPending}
          >
            {createM.isPending ? "Creating..." : "Create"}
          </button>
        </div>

        <div className="hr" />

        <button
          className="btn"
          onClick={() => {
            throw new Error("Simulated UI crash from SessionList");
          }}
        >
          Simulate UI Error
        </button>
      </div>

      {sessionsQ.isLoading && <div className="card">Loading sessions…</div>}

      {sessionsQ.isError && (
        <div className="errorBox">
          Failed to load sessions.
          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn" onClick={() => sessionsQ.refetch()}>
              Retry
            </button>
          </div>
        </div>
      )}

      {sessionsQ.data?.length === 0 && !sessionsQ.isLoading && (
        <div className="card muted">No sessions yet. Create one above.</div>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {sessionsQ.data?.map((s) => (
          <SessionRow
            key={s.id}
            session={s}
            onDelete={(id) => deleteM.mutate(id)}
          />
        ))}
      </div>
    </div>
  );
}

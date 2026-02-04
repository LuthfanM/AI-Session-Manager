"use client";

import { useEffect } from "react";
import { reportError } from "@/libs/monitoring/reporter";

export default function SessionDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, { where: "app/sessions/[sessionId]/error.tsx" });
  }, [error]);

  return (
    <div className="card">
      <h2>Session failed to load</h2>
      <p className="muted">{error.message}</p>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={reset}>
          Retry
        </button>
      </div>
    </div>
  );
}

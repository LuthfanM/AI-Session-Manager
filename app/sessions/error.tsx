"use client";

import { useEffect } from "react";
import { reportError } from "@/libs/monitoring/reporter";

export default function SessionsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, { where: "app/sessions/error.tsx" });
  }, [error]);

  return (
    <div className="card">
      <h2>Something went wrong</h2>
      <p className="muted">{error.message}</p>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}

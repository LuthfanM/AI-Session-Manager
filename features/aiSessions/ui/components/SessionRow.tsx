"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SessionSummary } from "../../domain/entities/Session";

export default function SessionRow({
  session,
  onDelete,
}: {
  session: SessionSummary;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();

  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="row">
        <div style={{ display: "grid", gap: 4 }}>
          <Link href={`/sessions/${session.id}`} style={{ fontWeight: 650 }}>
            {session.title}
          </Link>
          <div className="muted" style={{ fontSize: 12 }}>
            Updated: {new Date(session.updatedAt).toLocaleString()}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="btn btnPrimary"
            onClick={() => router.push(`/sessions/${session.id}`)}
          >
            View
          </button>

          <button
            className="btn btnDanger"
            onClick={() => onDelete(session.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

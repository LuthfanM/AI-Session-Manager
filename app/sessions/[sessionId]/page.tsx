"use client";

import { useParams, useRouter } from "next/navigation";
import MessageList from "@/features/aiSessions/ui/components/MessageList";
import MessageComposer from "@/features/aiSessions/ui/components/MessageComposer";
import GenericIcon from "@/components/ui/GenericIcon";

export default function SessionDetailPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const router = useRouter();

  const onBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/sessions");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
        width: "100%",
      }}
    >
      <button className="btn" onClick={onBack}>
        <GenericIcon
          name={"back"}
          size={18}
          className="text-current"
        />
      </button>

      <div style={{ width: "100%" }}>
        <MessageList sessionId={sessionId} />
      </div>

      <div style={{ width: "100%" }}>
        <MessageComposer sessionId={sessionId} />
      </div>
    </div>
  );
}

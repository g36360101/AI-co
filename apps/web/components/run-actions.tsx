"use client";

import Link from "next/link";
import { startTransition, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

export function RunActions({
  runId,
  taskId,
  roomId,
  agentId,
  artifactPath,
}: {
  runId: string;
  taskId?: string | null;
  roomId?: string | null;
  agentId?: string | null;
  artifactPath?: string | null;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  function handleRerun() {
    startTransition(() => {
      setIsPending(true);
      setMessage(null);
    });

    void fetch(`${API_BASE_URL}/api/internal/harness-runs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        taskId,
        roomId,
        agentId,
        triggerType: "manual_rerun",
        sourceRunId: runId,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("rerun failed");
        }

        setMessage("Rerun request accepted.");
      })
      .catch(() => {
        setMessage("Rerun request failed.");
      })
      .finally(() => {
        setIsPending(false);
      });
  }

  async function handleCopyPath() {
    if (!artifactPath) {
      return;
    }

    try {
      await navigator.clipboard.writeText(artifactPath);
      setMessage("Artifact path copied.");
    } catch {
      setMessage("Copy failed.");
    }
  }

  return (
    <div className="run-actions-panel">
      <div className="structured-actions">
        {taskId ? (
          <Link className="button" href={`/tasks/${taskId}`}>
            View Task
          </Link>
        ) : null}
        <button className="button" onClick={handleRerun} disabled={isPending}>
          {isPending ? "Re-running..." : "Re-run"}
        </button>
        <button className="button" onClick={handleCopyPath} disabled={!artifactPath}>
          Copy Artifact Path
        </button>
      </div>
      {message ? <div className="run-actions-panel__message">{message}</div> : null}
    </div>
  );
}

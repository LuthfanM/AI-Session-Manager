type ErrorContext = Record<string, unknown>;

export async function reportError(error: unknown, context: ErrorContext = {}) {
  const payload = {
    name: error instanceof Error ? error.name : "UnknownError",
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    context,
    capturedAt: new Date().toISOString(),
  };

  console.error("[captureException]", payload);

  try {
    await fetch("/api/monitoring", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    
  }
}

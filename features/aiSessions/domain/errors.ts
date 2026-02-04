export class DomainError extends Error {
  constructor(message: string, public code: string, public cause?: unknown) {
    super(message);
    this.name = "DomainError";
  }
}

export class NotFoundError extends DomainError {
  constructor(message = "Not found") {
    super(message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class UpstreamAIError extends DomainError {
  constructor(message = "AI upstream failed", cause?: unknown) {
    super(message, "AI_UPSTREAM_FAILED", cause);
    this.name = "UpstreamAIError";
  }
}

export class ValidationError extends DomainError {
  constructor(message = "Invalid data", cause?: unknown) {
    super(message, "VALIDATION_ERROR", cause);
    this.name = "ValidationError";
  }
}

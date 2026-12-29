// Stub shared functions for local development
export async function getCurrentUserId(_req?: unknown): Promise<string> {
  return "local-user-id";
}

export async function getCurrentUser(_req?: unknown): Promise<{ id: string; name: string; email: string }> {
  return { id: "local-user-id", name: "Local User", email: "local@example.com" };
}

export function logError(error: Error, context?: Record<string, unknown>) {
  console.error("Action error:", error, context);
}

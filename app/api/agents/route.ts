import { handleError } from "@/lib/error-response";
import { agentManager } from "@/lib/agents/agent-manager";
import { TaskInputSchema } from "@/lib/agents/types";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const task = TaskInputSchema.parse(body);

    const result = await agentManager.executeTask(task);

    if (!result.success) {
      return new Response(JSON.stringify(result), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(result), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "ResponseAborted")
    ) {
      return new Response("Request aborted by user", { status: 499 });
    }

    return handleError(error, { route: "/api/agents" });
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const action = url.searchParams.get("action");

    switch (action) {
      case "list":
        const agents = agentManager.listAgents();
        return new Response(JSON.stringify({ agents }), {
          headers: { "Content-Type": "application/json" },
        });

      case "status":
        const statuses = agentManager.getAgentStatuses();
        const statusArray = Array.from(statuses.entries()).map(([id, data]) => ({
          id,
          ...data,
        }));
        return new Response(JSON.stringify({ agents: statusArray }), {
          headers: { "Content-Type": "application/json" },
        });

      case "history":
        const limit = parseInt(url.searchParams.get("limit") || "10");
        const history = agentManager.getTaskHistory(limit);
        return new Response(JSON.stringify({ history }), {
          headers: { "Content-Type": "application/json" },
        });

      default:
        return new Response(
          JSON.stringify({
            error: "Invalid action. Use: list, status, or history",
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
    }
  } catch (error) {
    return handleError(error, { route: "/api/agents" });
  }
}

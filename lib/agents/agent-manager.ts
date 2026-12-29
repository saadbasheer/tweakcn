import { BaseAgent, TaskInput, AgentResponse, TaskOutput } from "./types";
import { ThemeAgent } from "./theme-agent";
import { CodeAgent } from "./code-agent";
import { CritiqueAgent } from "./critique-agent";
import { ContentAgent } from "./content-agent";

export class AgentManager {
  private agents: Map<string, BaseAgent> = new Map();
  private taskHistory: Array<{ task: TaskInput; result: TaskOutput; timestamp: Date }> = [];

  constructor() {
    this.initializeAgents();
  }

  private initializeAgents() {
    // Initialize all available agents
    const agents = [new ThemeAgent(), new CodeAgent(), new CritiqueAgent(), new ContentAgent()];

    agents.forEach((agent) => {
      this.agents.set(agent.config.id, agent);
    });

    console.log(
      `🤖 Initialized ${agents.length} agents:`,
      agents.map((a) => `${a.config.name} (${a.config.capabilities.join(", ")})`)
    );
  }

  /**
   * Execute a task by routing it to the appropriate agent
   */
  async executeTask(task: TaskInput): Promise<AgentResponse> {
    try {
      // Validate task input
      const validatedTask = this.validateTask(task);

      // Route to appropriate agent
      const agent = this.routeTask(validatedTask);

      if (!agent) {
        return {
          success: false,
          error: {
            code: "NO_CAPABLE_AGENT",
            message: `No agent available to handle task type: ${task.type}`,
          },
        };
      }

      console.log(`🎯 Routing ${task.type} to ${agent.config.name}`);

      // Execute the task
      const result = await agent.execute(validatedTask);

      // Store in history if successful
      if (result.success && result.data) {
        this.taskHistory.push({
          task: validatedTask,
          result: result.data,
          timestamp: new Date(),
        });
      }

      return result;
    } catch (error) {
      console.error("AgentManager execution failed:", error);
      return {
        success: false,
        error: {
          code: "EXECUTION_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
          details: error,
        },
      };
    }
  }

  /**
   * Route a task to the most appropriate agent
   */
  private routeTask(task: TaskInput): BaseAgent | null {
    // First, check if user has a preferred agent
    if (task.preferences?.preferredAgent) {
      const preferredAgent = this.agents.get(task.preferences.preferredAgent);
      if (preferredAgent && preferredAgent.canHandle(task)) {
        return preferredAgent;
      }
    }

    // Find all agents that can handle this task
    const capableAgents = Array.from(this.agents.values()).filter((agent) => agent.canHandle(task));

    if (capableAgents.length === 0) {
      return null;
    }

    if (capableAgents.length === 1) {
      return capableAgents[0];
    }

    // If multiple agents can handle it, choose based on:
    // 1. Agent health/availability
    // 2. Task-specific preferences
    // 3. Historical performance

    return this.selectBestAgent(capableAgents, task);
  }

  private selectBestAgent(agents: BaseAgent[], task: TaskInput): BaseAgent {
    // Score each agent based on various factors
    const scoredAgents = agents.map((agent) => {
      let score = 1.0;
      const status = agent.getStatus();

      // Health factor
      if (!status.healthy) score *= 0.1;

      // Recency factor (prefer less recently used agents for load balancing)
      if (status.lastUsed) {
        const timeSinceLastUse = Date.now() - status.lastUsed.getTime();
        const hoursAgo = timeSinceLastUse / (1000 * 60 * 60);
        score *= Math.min(1.0, hoursAgo / 24); // Prefer agents not used in last 24h
      }

      // Task-specific preferences
      if (task.type === "generate_theme" && agent.config.id === "theme-agent") {
        score *= 1.5; // Strongly prefer theme agent for theme tasks
      }

      if (task.type === "generate_component" && agent.config.id === "code-agent") {
        score *= 1.5; // Strongly prefer code agent for code tasks
      }

      if (task.type === "review_ui" && agent.config.id === "critique-agent") {
        score *= 1.5; // Strongly prefer critique agent for UI review
      }

      // Image handling preference
      if (task.images && task.images.length > 0) {
        if (agent.config.provider === "google") {
          score *= 1.3; // Prefer Google models for vision tasks
        }
      }

      return { agent, score };
    });

    // Sort by score and return the best agent
    scoredAgents.sort((a, b) => b.score - a.score);
    return scoredAgents[0].agent;
  }

  private validateTask(task: TaskInput): TaskInput {
    // Add any task validation logic here
    // For now, just return the task as-is
    return task;
  }

  /**
   * Get status of all agents
   */
  getAgentStatuses() {
    const statuses = new Map();
    this.agents.forEach((agent, id) => {
      statuses.set(id, {
        config: agent.config,
        status: agent.getStatus(),
      });
    });
    return statuses;
  }

  /**
   * Get task history
   */
  getTaskHistory(limit?: number) {
    const history = this.taskHistory.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return limit ? history.slice(0, limit) : history;
  }

  /**
   * Get agent by ID
   */
  getAgent(agentId: string): BaseAgent | undefined {
    return this.agents.get(agentId);
  }

  /**
   * List all available agents
   */
  listAgents() {
    return Array.from(this.agents.values()).map((agent) => ({
      id: agent.config.id,
      name: agent.config.name,
      description: agent.config.description,
      capabilities: agent.config.capabilities,
      provider: agent.config.provider,
      healthy: agent.getStatus().healthy,
    }));
  }
}

// Singleton instance
export const agentManager = new AgentManager();

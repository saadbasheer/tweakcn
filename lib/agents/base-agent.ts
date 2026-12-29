import { generateText, generateObject, Message, LanguageModelV1 } from "ai";
import { BaseAgent, AgentConfig, TaskInput, AgentResponse, TaskOutput } from "./types";

export abstract class AbstractAgent implements BaseAgent {
  public config: AgentConfig;
  private stats = {
    totalRequests: 0,
    lastUsed: undefined as Date | undefined,
    healthy: true,
  };

  constructor(config: AgentConfig) {
    this.config = config;
  }

  abstract canHandle(task: TaskInput): boolean;
  abstract getModel(): LanguageModelV1;
  abstract buildPrompt(task: TaskInput): string | Message[];

  async execute(task: TaskInput): Promise<AgentResponse> {
    const startTime = Date.now();

    try {
      this.stats.totalRequests++;
      this.stats.lastUsed = new Date();

      const model = this.getModel();
      const prompt = this.buildPrompt(task);

      let result: unknown;

      if (this.config.responseFormat === "json" || this.config.responseFormat === "structured") {
        result = await generateObject({
          model,
          prompt: typeof prompt === "string" ? prompt : undefined,
          messages: typeof prompt === "string" ? undefined : prompt,
          mode: "json",
          output: "no-schema",
          maxTokens: this.config.maxTokens,
          temperature: this.config.temperature,
        });
      } else {
        result = await generateText({
          model,
          prompt: typeof prompt === "string" ? prompt : undefined,
          messages: typeof prompt === "string" ? undefined : prompt,
          maxTokens: this.config.maxTokens,
          temperature: this.config.temperature,
        });
      }

      const processingTime = Date.now() - startTime;

      const output: TaskOutput = {
        agentId: this.config.id,
        content: this.extractContent(result),
        metadata: {
          tokensUsed: this.estimateTokens(result),
          processingTime,
          confidence: this.calculateConfidence(task, result),
        },
        artifacts: this.extractArtifacts(result),
      };

      this.stats.healthy = true;
      return { success: true, data: output };
    } catch (error) {
      this.stats.healthy = false;
      return {
        success: false,
        error: {
          code: error instanceof Error ? error.name : "UNKNOWN_ERROR",
          message: error instanceof Error ? error.message : "Unknown error occurred",
        },
      };
    }
  }

  getStatus() {
    return { ...this.stats };
  }

  protected abstract getResponseSchema(): Record<string, unknown>;
  protected abstract extractContent(result: unknown): string;
  protected abstract extractArtifacts(result: unknown): TaskOutput["artifacts"];
  protected abstract calculateConfidence(task: TaskInput, result: unknown): number;

  protected estimateTokens(result: unknown): number {
    const resultStr = JSON.stringify(result);
    return Math.ceil(resultStr.length / 4);
  }

  protected buildSystemMessage(_task: TaskInput): string {
    return this.config.systemPrompt;
  }
}

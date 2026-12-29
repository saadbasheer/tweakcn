import { Message } from "ai";
import { AbstractAgent } from "./base-agent";
import { TaskInput, AgentConfig } from "./types";
import { nanoid } from "nanoid";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export class CodeAgent extends AbstractAgent {
  private google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
  });

  constructor() {
    const config: AgentConfig = {
      id: "code-agent",
      name: "Code Architect",
      description: "Expert at generating React components and TypeScript code",
      capabilities: ["code_generation"],
      provider: "google",
      model: "gemini-pro",
      systemPrompt: `You are an expert React/TypeScript developer...`,
      responseFormat: "structured",
      temperature: 0.3,
      maxTokens: 3000,
    };
    super(config);
  }

  canHandle(task: TaskInput): boolean {
    return task.type === "generate_component";
  }

  getModel() {
    return this.google(this.config.model, {
      structuredOutputs: true,
    });
  }

  buildPrompt(task: TaskInput): Message[] {
    const messages: Message[] = [
      {
        id: nanoid(),
        role: "system",
        content: this.buildSystemMessage(task),
      },
      {
        id: nanoid(),
        role: "user",
        content: task.content,
      },
    ];

    return messages;
  }

  protected getResponseSchema(): Record<string, unknown> {
    return {
      explanation: { type: "string" },
      code: { type: "string" },
      dependencies: { type: "array", items: { type: "string" }, optional: true },
      usage: { type: "string", optional: true },
      tests: { type: "array", items: { type: "string" }, optional: true },
    };
  }

  protected extractContent(result: any): string {
    return result.object?.explanation || "Code generated successfully";
  }

  protected extractArtifacts(result: any) {
    return {
      code: result.object?.code,
      suggestions: [
        ...(result.object?.dependencies || []).map((dep: string) => `Install: ${dep}`),
        result.object?.usage,
        result.object?.tests,
      ].filter(Boolean),
    };
  }

  protected calculateConfidence(task: TaskInput, result: any): number {
    const hasValidCode = result.object?.code && result.object?.code.length > 50;
    const hasExplanation = result.object?.explanation && result.object?.explanation.length > 20;
    const complexity = task.preferences?.complexity || "intermediate";

    let confidence = 0.8; // Base confidence for code generation
    if (hasValidCode) confidence += 0.1;
    if (hasExplanation) confidence += 0.05;

    // Adjust based on complexity
    if (complexity === "simple") confidence += 0.05;
    if (complexity === "advanced") confidence -= 0.1; // More complex = slightly less confident

    return Math.min(confidence, 1.0);
  }
}

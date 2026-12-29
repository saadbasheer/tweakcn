import { Message } from "ai";
import { AbstractAgent } from "./base-agent";
import { TaskInput, AgentConfig } from "./types";
import { nanoid } from "nanoid";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export class ContentAgent extends AbstractAgent {
  private google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
  });

  constructor() {
    const config: AgentConfig = {
      id: "content-agent",
      name: "Content Creator",
      description: "Expert at creating marketing copy and engaging content",
      capabilities: ["content_generation"],
      provider: "google",
      model: "gemini-pro",
      systemPrompt: `You are a professional content writer...`,
      responseFormat: "structured",
      temperature: 0.7,
      maxTokens: 2000,
    };
    super(config);
  }

  canHandle(task: TaskInput): boolean {
    return task.type === "create_content";
  }

  getModel() {
    return this.google(this.config.model, {
      structuredOutputs: true,
    });
  }

  buildPrompt(task: TaskInput): Message[] {
    let content = task.content;

    if (task.context?.tone) {
      content += `\n\nTone: ${task.context.tone}`;
    }

    if (task.context?.target_audience) {
      content += `\n\nTarget Audience: ${task.context.target_audience}`;
    }

    const messages: Message[] = [
      {
        id: nanoid(),
        role: "system",
        content: this.buildSystemMessage(task),
      },
      {
        id: nanoid(),
        role: "user",
        content,
      },
    ];

    return messages;
  }

  protected getResponseSchema(): Record<string, unknown> {
    return {
      content: { type: "string" },
      tone: {
        type: "string",
        enum: ["professional", "casual", "friendly", "technical", "marketing"],
      },
      word_count: { type: "number" },
      suggestions: { type: "array", items: { type: "string" }, optional: true },
      variants: { type: "array", items: { type: "string" }, optional: true },
    };
  }

  protected extractContent(result: any): string {
    return result.object?.content || "Content generated successfully";
  }

  protected extractArtifacts(result: any) {
    const data = result.object;
    if (!data) return {};

    return {
      suggestions: [
        `Tone: ${data.tone}`,
        `Word Count: ${data.word_count}`,
        ...(data.suggestions || []),
        ...(data.variants || []).map(
          (variant: string, idx: number) => `Variant ${idx + 1}: ${variant}`
        ),
      ].filter(Boolean),
    };
  }

  protected calculateConfidence(task: TaskInput, result: any): number {
    const hasValidContent = result.object?.content && result.object?.content.length > 20;
    const hasToneAnalysis = result.object?.tone;
    const complexity = task.preferences?.complexity || "intermediate";

    let confidence = 0.85; // Base confidence for content generation
    if (hasValidContent) confidence += 0.1;
    if (hasToneAnalysis) confidence += 0.05;

    // Content generation is generally high confidence
    return Math.min(confidence, 1.0);
  }
}

import { AbstractAgent } from "./base-agent";
import { TaskInput, TaskOutput, AgentConfig, AgentCapability } from "./types";
import { Message } from "ai";
import { nanoid } from "nanoid";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export class ThemeAgent extends AbstractAgent {
  private google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
  });

  constructor() {
    const config: AgentConfig = {
      id: "theme-agent",
      name: "Theme Designer",
      description: "Expert at generating beautiful and accessible color themes",
      capabilities: ["theme_generation"] as AgentCapability[],
      provider: "google",
      model: "gemini-pro",
      systemPrompt: `You are an expert UI designer specializing in color themes...`,
      responseFormat: "structured",
      temperature: 0.7,
      maxTokens: 2000,
    };
    
    super(config);
  }

  canHandle(task: TaskInput): boolean {
    return task.type === "generate_theme";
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
        content: this.buildSystemMessage(task)
      },
      {
        id: nanoid(),
        role: "user",
        content: task.content
      }
    ];

    if (task.images?.length) {
      const imageContent = task.images.map(img => `![Image](${img.url})`).join("\n");
      messages[1] = {
        ...messages[1],
        content: `${messages[1].content}\n\n${imageContent}`
      };
    }

    return messages;
  }

  protected getResponseSchema(): Record<string, unknown> {
    return {
      text: { type: "string" },
      theme: {
        type: "object",
        properties: {
          light: {
            type: "object",
            properties: {
              background: { type: "string" },
              foreground: { type: "string" },
              primary: { type: "string" },
              secondary: { type: "string" },
              accent: { type: "string" },
              border: { type: "string" }
            }
          },
          dark: {
            type: "object",
            properties: {
              background: { type: "string" },
              foreground: { type: "string" },
              primary: { type: "string" },
              secondary: { type: "string" },
              accent: { type: "string" },
              border: { type: "string" }
            }
          }
        }
      }
    };
  }

  protected extractContent(result: unknown): string {
    const response = result as { text: string };
    return response.text;
  }

  protected extractArtifacts(result: unknown): TaskOutput["artifacts"] {
    const response = result as { theme: Record<string, unknown> };
    return { theme: response.theme };
  }

  protected calculateConfidence(_task: TaskInput, _result: unknown): number {
    return 0.9; // High confidence for theme generation
  }
} 
import { z } from "zod";

// Base agent types
export type AgentCapability = 
  | "theme_generation"
  | "code_generation" 
  | "ui_critique"
  | "content_generation"
  | "architecture_planning"
  | "accessibility_audit"
  | "performance_optimization";

export type ModelProvider = "google" | "openai" | "anthropic" | "local";

export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  capabilities: AgentCapability[];
  provider: ModelProvider;
  model: string;
  systemPrompt: string;
  maxTokens?: number;
  temperature?: number;
  responseFormat?: "text" | "json" | "structured";
}

// Task input/output schemas
export const TaskInputSchema = z.object({
  type: z.enum([
    "generate_theme",
    "generate_component", 
    "review_ui",
    "create_content",
    "plan_architecture",
    "audit_accessibility",
    "optimize_performance"
  ]),
  content: z.string(),
  context: z.record(z.any()).optional(),
  images: z.array(z.object({ url: z.string() })).optional(),
  preferences: z.object({
    preferredAgent: z.string().optional(),
    outputFormat: z.string().optional(),
    complexity: z.enum(["simple", "intermediate", "advanced"]).optional(),
  }).optional(),
});

export type TaskInput = z.infer<typeof TaskInputSchema>;

export interface TaskOutput {
  agentId: string;
  content: string;
  metadata: {
    tokensUsed: number;
    processingTime: number;
    confidence: number;
  };
  artifacts?: {
    code?: string;
    theme?: Record<string, any>;
    images?: string[];
    suggestions?: string[];
  };
}

// Agent response interface
export interface AgentResponse {
  success: boolean;
  data?: TaskOutput;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

// Agent base class interface
export interface BaseAgent {
  config: AgentConfig;
  canHandle(task: TaskInput): boolean;
  execute(task: TaskInput): Promise<AgentResponse>;
  getStatus(): { healthy: boolean; lastUsed?: Date; totalRequests: number };
} 
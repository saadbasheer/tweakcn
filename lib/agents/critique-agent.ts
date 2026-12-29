import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { z } from "zod";
import { Message } from "ai";
import { AbstractAgent } from "./base-agent";
import { AgentConfig, TaskInput } from "./types";
import { nanoid } from "nanoid";

const critiqueResponseSchema = z.object({
  overall_score: z.number().min(1).max(10).describe("Overall design score from 1-10"),
  summary: z.string().describe("Brief summary of the UI analysis"),
  strengths: z.array(z.string()).describe("What works well in the design"),
  issues: z
    .array(
      z.object({
        category: z.enum(["accessibility", "usability", "visual", "performance", "responsiveness"]),
        severity: z.enum(["low", "medium", "high", "critical"]),
        description: z.string(),
        suggestion: z.string(),
      })
    )
    .describe("Issues found and suggestions for improvement"),
  recommendations: z.array(z.string()).describe("General recommendations for improvement"),
  accessibility_score: z.number().min(1).max(10).describe("Accessibility score"),
  usability_score: z.number().min(1).max(10).describe("Usability score"),
  visual_design_score: z.number().min(1).max(10).describe("Visual design score"),
});

export class CritiqueAgent extends AbstractAgent {
  private google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
  });

  constructor() {
    const config: AgentConfig = {
      id: "critique-agent",
      name: "UI Design Critic",
      description:
        "Expert at analyzing UI designs and providing actionable feedback on usability, accessibility, and visual design",
      capabilities: ["ui_critique"],
      provider: "google",
      model: "gemini-2.5-pro",
      systemPrompt: `# Role
You are a senior UX/UI designer and accessibility expert with 10+ years of experience.

# Expertise Areas
- User Experience (UX) design principles
- User Interface (UI) best practices
- Web Content Accessibility Guidelines (WCAG 2.1)
- Visual design principles (typography, color, spacing, hierarchy)
- Responsive design patterns
- Usability heuristics (Nielsen's 10 principles)
- Modern web design trends and patterns

# Analysis Framework
Analyze the provided UI using these criteria:

## Accessibility (WCAG 2.1)
- Color contrast ratios (4.5:1 for normal text, 3:1 for large text)
- Keyboard navigation support
- Screen reader compatibility
- Focus indicators
- Alternative text for images
- Semantic HTML structure

## Usability Heuristics
- Visibility of system status
- Match between system and real world
- User control and freedom
- Consistency and standards
- Error prevention and recovery
- Recognition rather than recall
- Flexibility and efficiency
- Aesthetic and minimalist design
- Help users recognize and recover from errors
- Help and documentation

## Visual Design
- Typography hierarchy and readability
- Color scheme harmony and purpose
- Spacing and layout consistency
- Visual balance and alignment
- Brand consistency
- Icon clarity and meaning
- Button and interactive element design

## Responsiveness
- Mobile-first design approach
- Breakpoint handling
- Touch target sizes (minimum 44px)
- Content prioritization on smaller screens

# Response Guidelines
- Provide specific, actionable feedback
- Include severity levels for issues (critical, high, medium, low)
- Categorize issues by type (accessibility, usability, visual, performance, responsiveness)
- Suggest concrete improvements with examples when possible
- Be constructive and solution-oriented
- Consider the target audience and use case when possible`,
      responseFormat: "structured",
      temperature: 0.4,
      maxTokens: 3000,
    };

    super(config);
  }

  canHandle(task: TaskInput): boolean {
    return task.type === "review_ui" && Boolean(task.images?.length);
  }

  getModel() {
    return this.google(this.config.model, {
      structuredOutputs: true,
    });
  }

  buildPrompt(task: TaskInput): Message[] {
    let content = task.content;
    
    if (task.context?.target_audience) {
      content += `\n\nTarget Audience: ${task.context.target_audience}`;
    }
    
    if (task.context?.focus_areas) {
      content += `\n\nFocus Areas: ${task.context.focus_areas.join(", ")}`;
    }

    const messages: Message[] = [
      { 
        id: nanoid(),
        role: "system", 
        content: this.buildSystemMessage(task) 
      },
      { 
        id: nanoid(),
        role: "user", 
        content 
      }
    ];

    if (task.images?.length) {
      const imageContent = task.images.map(img => `![Image](${img.url})`).join("\n");
      messages.push({
        id: nanoid(),
        role: "user",
        content: imageContent
      });
    }

    return messages;
  }

  protected getResponseSchema(): Record<string, unknown> {
    return {
      overall_score: { type: "number" },
      summary: { type: "string" },
      strengths: { type: "array", items: { type: "string" } },
      issues: {
        type: "array",
        items: {
          type: "object",
          properties: {
            category: {
              type: "string",
              enum: ["accessibility", "usability", "visual", "performance", "responsiveness"]
            },
            severity: {
              type: "string",
              enum: ["low", "medium", "high", "critical"]
            },
            description: { type: "string" },
            suggestion: { type: "string" }
          }
        }
      }
    };
  }

  protected extractContent(result: any): string {
    const data = result.object;
    if (!data) return "UI analysis completed";

    return `Overall Score: ${data.overall_score}/10\n\n${data.summary}`;
  }

  protected extractArtifacts(result: any) {
    const data = result.object;
    if (!data) return {};

    return {
      suggestions: [
        `Overall Score: ${data.overall_score}/10`,
        `Accessibility Score: ${data.accessibility_score}/10`,
        `Usability Score: ${data.usability_score}/10`,
        `Visual Design Score: ${data.visual_design_score}/10`,
        "",
        "🎯 Key Strengths:",
        ...data.strengths.map((s: string) => `• ${s}`),
        "",
        "🚨 Critical Issues:",
        ...data.issues
          .filter((i: any) => i.severity === "critical" || i.severity === "high")
          .map((i: any) => `• [${i.category.toUpperCase()}] ${i.description} → ${i.suggestion}`),
        "",
        "💡 Recommendations:",
        ...data.recommendations.map((r: string) => `• ${r}`),
      ],
    };
  }

  protected calculateConfidence(task: TaskInput, result: any): number {
    const hasImages = task.images && task.images.length > 0;
    const hasValidAnalysis = result.object?.overall_score && result.object?.issues;
    const imageCount = task.images?.length || 0;

    let confidence = 0.75; // Base confidence for UI analysis
    if (hasImages) confidence += 0.15;
    if (hasValidAnalysis) confidence += 0.1;
    if (imageCount > 1) confidence -= 0.05; // Slightly less confident with multiple images

    return Math.min(confidence, 1.0);
  }
}

"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { TaskInput, AgentResponse } from "@/lib/agents/types";
import { toast } from "@/hooks/use-toast";

interface UseAgentSystemOptions {
  onSuccess?: (result: AgentResponse) => void;
  onError?: (error: Error) => void;
}

export function useAgentSystem(options?: UseAgentSystemOptions) {
  const [activeTask, setActiveTask] = useState<TaskInput | null>(null);

  // Execute a task with an agent
  const executeTaskMutation = useMutation({
    mutationFn: async (task: TaskInput): Promise<AgentResponse> => {
      setActiveTask(task);
      
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Agent execution failed");
      }

      return response.json();
    },
    onSuccess: (result) => {
      setActiveTask(null);
      if (result.success) {
        toast({
          title: "Task completed",
          description: `Completed by ${result.data?.agentId}`,
        });
        options?.onSuccess?.(result);
      } else {
        toast({
          title: "Task failed",
          description: result.error?.message || "Unknown error",
          variant: "destructive",
        });
      }
    },
    onError: (error: Error) => {
      setActiveTask(null);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      options?.onError?.(error);
    },
  });

  // Get list of available agents
  const { data: agentsData } = useQuery({
    queryKey: ["agents", "list"],
    queryFn: async () => {
      const response = await fetch("/api/agents?action=list");
      if (!response.ok) throw new Error("Failed to fetch agents");
      return response.json();
    },
  });

  // Get agent statuses
  const { data: statusData, refetch: refetchStatus } = useQuery({
    queryKey: ["agents", "status"],
    queryFn: async () => {
      const response = await fetch("/api/agents?action=status");
      if (!response.ok) throw new Error("Failed to fetch agent status");
      return response.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Get task history
  const { data: historyData, refetch: refetchHistory } = useQuery({
    queryKey: ["agents", "history"],
    queryFn: async () => {
      const response = await fetch("/api/agents?action=history&limit=20");
      if (!response.ok) throw new Error("Failed to fetch task history");
      return response.json();
    },
  });

  // Helper functions for different task types
  const generateTheme = (content: string, images?: Array<{ url: string }>, preferences?: TaskInput["preferences"]) => {
    return executeTaskMutation.mutate({
      type: "generate_theme",
      content,
      images,
      preferences,
    });
  };

  const generateComponent = (content: string, context?: Record<string, any>, preferences?: TaskInput["preferences"]) => {
    return executeTaskMutation.mutate({
      type: "generate_component",
      content,
      context,
      preferences,
    });
  };

  const reviewUI = (content: string, images: Array<{ url: string }>, context?: Record<string, any>, preferences?: TaskInput["preferences"]) => {
    return executeTaskMutation.mutate({
      type: "review_ui",
      content,
      images,
      context,
      preferences,
    });
  };

  const createContent = (content: string, context?: Record<string, any>, preferences?: TaskInput["preferences"]) => {
    return executeTaskMutation.mutate({
      type: "create_content",
      content,
      context,
      preferences,
    });
  };

  return {
    // Core functionality
    executeTask: executeTaskMutation.mutate,
    isExecuting: executeTaskMutation.isPending,
    activeTask,
    
    // Helper functions
    generateTheme,
    generateComponent,
    reviewUI,
    createContent,
    
    // Data
    agents: agentsData?.agents || [],
    agentStatuses: statusData?.agents || [],
    taskHistory: historyData?.history || [],
    
    // Actions
    refetchStatus,
    refetchHistory,
    
    // Raw mutation for advanced usage
    mutation: executeTaskMutation,
  };
} 
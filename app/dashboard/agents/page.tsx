"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Bot,
  Code,
  Palette,
  Search,
  Upload,
  Loader,
  CheckCircle,
  XCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { useAgentSystem } from "@/hooks/use-agent-system";
import { cn } from "@/lib/utils";
import { ErrorBoundary } from "@/components/error-boundary";

const agentIcons = {
  "theme-agent": Palette,
  "code-agent": Code,
  "critique-agent": Search,
};

const agentColors = {
  "theme-agent": "bg-purple-100 text-purple-700 border-purple-200",
  "code-agent": "bg-blue-100 text-blue-700 border-blue-200",
  "critique-agent": "bg-green-100 text-green-700 border-green-200",
};

export default function AgentsPage() {
  const [taskContent, setTaskContent] = useState("");
  const [selectedTaskType, setSelectedTaskType] = useState<string>("generate_theme");
  const [complexity, setComplexity] = useState<string>("intermediate");
  const [lastResult, setLastResult] = useState<any>(null);

  const {
    executeTask,
    isExecuting,
    activeTask,
    agents,
    agentStatuses,
    taskHistory,
    refetchStatus,
  } = useAgentSystem({
    onSuccess: (result) => {
      setLastResult(result);
      setTaskContent("");
    },
  });

  const handleExecuteTask = () => {
    if (!taskContent.trim()) return;

    executeTask({
      type: selectedTaskType as any,
      content: taskContent,
      preferences: {
        complexity: complexity as any,
      },
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      // TODO: Handle file upload for images
      console.log("Files selected:", files);
    }
  };

  return (
    <ErrorBoundary>
      <div className="container mx-auto space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">AI Agent System</h1>
            <p className="text-muted-foreground">
              Coordinate multiple specialized AI agents for different tasks
            </p>
          </div>
          <Button onClick={() => refetchStatus()} variant="outline" size="sm">
            <Bot className="mr-2 h-4 w-4" />
            Refresh Status
          </Button>
        </div>

        <Tabs defaultValue="execute" className="space-y-6">
          <TabsList>
            <TabsTrigger value="execute">Execute Task</TabsTrigger>
            <TabsTrigger value="agents">Agent Status</TabsTrigger>
            <TabsTrigger value="history">Task History</TabsTrigger>
          </TabsList>

          <TabsContent value="execute" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Task Input */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Create Task
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="task-type">Task Type</Label>
                    <Select value={selectedTaskType} onValueChange={setSelectedTaskType}>
                      <SelectTrigger id="task-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="generate_theme">Generate Theme</SelectItem>
                        <SelectItem value="generate_component">Generate Component</SelectItem>
                        <SelectItem value="review_ui">Review UI</SelectItem>
                        <SelectItem value="create_content">Create Content</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="complexity">Complexity</Label>
                    <Select value={complexity} onValueChange={setComplexity}>
                      <SelectTrigger id="complexity">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="simple">Simple</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Task Description</Label>
                    <Textarea
                      id="content"
                      placeholder="Describe what you want the AI to do..."
                      value={taskContent}
                      onChange={(e) => setTaskContent(e.target.value)}
                      rows={4}
                    />
                  </div>

                  {selectedTaskType === "review_ui" && (
                    <div className="space-y-2">
                      <Label htmlFor="file-upload">Upload Screenshots</Label>
                      <Input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                      />
                    </div>
                  )}

                  <Button
                    onClick={handleExecuteTask}
                    disabled={!taskContent.trim() || isExecuting}
                    className="w-full"
                  >
                    {isExecuting ? (
                      <>
                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                        Executing...
                      </>
                    ) : (
                      <>
                        <Bot className="mr-2 h-4 w-4" />
                        Execute Task
                      </>
                    )}
                  </Button>

                  {activeTask && (
                    <div className="rounded-md border border-blue-200 bg-blue-50 p-3">
                      <p className="text-sm font-medium text-blue-800">
                        Active Task: {activeTask.type}
                      </p>
                      <p className="text-xs text-blue-600">Processing your request...</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Results</CardTitle>
                </CardHeader>
                <CardContent>
                  {lastResult ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        {lastResult.success ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                        <Badge variant={lastResult.success ? "default" : "destructive"}>
                          {lastResult.success ? "Success" : "Failed"}
                        </Badge>
                        {lastResult.data?.agentId && (
                          <Badge variant="outline">{lastResult.data.agentId}</Badge>
                        )}
                      </div>

                      {lastResult.data && (
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium">Response:</h4>
                            <p className="text-muted-foreground text-sm">{lastResult.data.content}</p>
                          </div>

                          {lastResult.data.artifacts?.code && (
                            <div>
                              <h4 className="font-medium">Generated Code:</h4>
                              <pre className="overflow-x-auto rounded bg-gray-100 p-2 text-xs">
                                {lastResult.data.artifacts.code}
                              </pre>
                            </div>
                          )}

                          {lastResult.data.artifacts?.suggestions && (
                            <div>
                              <h4 className="font-medium">Suggestions:</h4>
                              <ul className="space-y-1 text-sm">
                                {lastResult.data.artifacts.suggestions.map(
                                  (suggestion: string, idx: number) => (
                                    <li key={idx} className="text-muted-foreground">
                                      • {suggestion}
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}

                          <div className="text-muted-foreground text-xs">
                            Processing time: {lastResult.data.metadata.processingTime}ms • Confidence:{" "}
                            {Math.round(lastResult.data.metadata.confidence * 100)}%
                          </div>
                        </div>
                      )}

                      {lastResult.error && (
                        <div className="text-sm text-red-600">Error: {lastResult.error.message}</div>
                      )}
                    </div>
                  ) : (
                    <div className="text-muted-foreground py-8 text-center">
                      <Bot className="mx-auto mb-2 h-8 w-8 opacity-50" />
                      <p>Execute a task to see results here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="agents" className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {agents.map((agent: any) => {
                const Icon = agentIcons[agent.id as keyof typeof agentIcons] || Bot;
                const status = agentStatuses.find((s: any) => s.id === agent.id);
                const colorClass =
                  agentColors[agent.id as keyof typeof agentColors] ||
                  "bg-gray-100 text-gray-700 border-gray-200";

                return (
                  <Card
                    key={agent.id}
                    className={cn(
                      "border-2",
                      status?.status.healthy ? "border-green-200" : "border-red-200"
                    )}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={cn("rounded-md border p-2", colorClass)}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <CardTitle className="text-sm">{agent.name}</CardTitle>
                            <p className="text-muted-foreground text-xs">{agent.provider}</p>
                          </div>
                        </div>
                        <Badge variant={status?.status.healthy ? "default" : "destructive"}>
                          {status?.status.healthy ? "Healthy" : "Error"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-0">
                      <p className="text-muted-foreground text-xs">{agent.description}</p>

                      <div className="flex flex-wrap gap-1">
                        {agent.capabilities.map((cap: string) => (
                          <Badge key={cap} variant="outline" className="text-xs">
                            {cap.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>

                      {status && (
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Requests:</span>
                            <span>{status.status.totalRequests}</span>
                          </div>
                          {status.status.lastUsed && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Last used:</span>
                              <span>{new Date(status.status.lastUsed).toLocaleTimeString()}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                {taskHistory.length > 0 ? (
                  <div className="space-y-3">
                    {taskHistory.map((entry: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <Clock className="text-muted-foreground h-4 w-4" />
                          <div>
                            <p className="text-sm font-medium">{entry.task.type}</p>
                            <p className="text-muted-foreground max-w-md truncate text-xs">
                              {entry.task.content}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Badge variant="outline">{entry.result.agentId}</Badge>
                          <span className="text-muted-foreground">
                            {new Date(entry.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-muted-foreground py-8 text-center">
                    <Clock className="mx-auto mb-2 h-8 w-8 opacity-50" />
                    <p>No task history yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ErrorBoundary>
  );
}

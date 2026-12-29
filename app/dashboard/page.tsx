import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Eye, Bot, Palette, Code, Search } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI UI Studio Dashboard</h1>
          <p className="text-muted-foreground">
            Build your application with AI-powered tools and customizable themes
          </p>
        </div>
        <Badge variant="secondary" className="px-3 py-1">
          Development Mode
        </Badge>
      </div>
      
      {/* AI Tools Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-2 border-purple-200 bg-purple-50/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-md border border-purple-200">
                <Palette className="h-5 w-5 text-purple-700" />
              </div>
              <div>
                <CardTitle className="text-lg">Theme Designer</CardTitle>
                <p className="text-sm text-muted-foreground">Visual & AI theme generation</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Create and customize themes with our visual editor or generate them with AI from images and prompts.
            </p>
            <div className="flex gap-2">
              <Button asChild size="sm" className="flex-1">
                <Link href="/editor/theme">
                  Visual Editor
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="flex-1">
                <Link href="/ai">
                  AI Generator
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 bg-blue-50/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-md border border-blue-200">
                <Bot className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <CardTitle className="text-lg">AI Agent System</CardTitle>
                <p className="text-sm text-muted-foreground">Multi-agent AI coordination</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Coordinate specialized AI agents for theme generation, code creation, UI critique, and more.
            </p>
            <div className="flex gap-1 mb-2">
              <Badge variant="outline" className="text-xs">
                <Code className="h-3 w-3 mr-1" />
                Code Gen
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Search className="h-3 w-3 mr-1" />
                UI Review
              </Badge>
            </div>
            <Button asChild size="sm" className="w-full">
              <Link href="/dashboard/agents">
                Launch Agents
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 bg-green-50/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-md border border-green-200">
                <BarChart3 className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <CardTitle className="text-lg">Analytics Example</CardTitle>
                <p className="text-sm text-muted-foreground">See themed components in action</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              View a complete analytics dashboard built with themed components to see your designs in action.
            </p>
            <Button asChild size="sm" variant="outline" className="w-full">
              <Link href="/dashboard/analytics">
                View Example
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Models</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <span>Google Gemini, OpenAI, Local</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Theme Components</CardTitle>
            <Palette className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50+</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <span>Pre-built UI components</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Development Mode</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Active</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <span>Local development server</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Status</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Ready</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <span>Configure API keys to start</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold">1</div>
                Configure AI APIs
              </h3>
              <p className="text-sm text-muted-foreground">
                Add your Google Gemini API key (and optionally OpenAI) to <code className="bg-gray-100 px-1 rounded">.env.local</code> to enable AI features.
              </p>
              <div className="bg-gray-50 p-3 rounded-md text-xs font-mono">
                GOOGLE_API_KEY=&quot;your_key_here&quot;<br/>
                OPENAI_API_KEY=&quot;optional_for_code_gen&quot;
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                Start Building
              </h3>
              <p className="text-sm text-muted-foreground">
                Create new pages in <code className="bg-gray-100 px-1 rounded">app/dashboard/</code> and use our themed components. All components automatically use your custom theme.
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" asChild>
                  <Link href="/editor/theme">Design Theme</Link>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/dashboard/agents">Try AI Agents</Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

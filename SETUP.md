# 🚀 AI UI Studio Setup Guide

## Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Google Gemini API key

## Step 1: Environment Setup

1. **Database Setup**
   ```bash
   # Option A: Local PostgreSQL
   createdb aiui_studio
   
   # Option B: Use a cloud database (Neon, Supabase, etc.)
   # Get connection string from your provider
   ```

2. **Get Google Gemini API Key**
   - Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create a new API key
   - Copy the key

3. **Configure Environment**
   - Edit `.env.local` file
   - Add your database URL and API key:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/aiui_studio"
   GOOGLE_API_KEY="your_actual_google_api_key_here"
   ```

## Step 2: Install & Setup

```bash
# Install dependencies
npm install

# Setup database schema
npm run db:push

# Start development server
npm run dev
```

## Step 3: Access Your Studio

Open http://localhost:3000 in your browser:

- **Dashboard**: `/dashboard` - Your app development area
- **Theme Editor**: `/editor/theme` - Visual theme customization
- **AI Generator**: `/ai` - Generate themes from images/prompts

## Step 4: Build Your First Feature

1. **Create a new page**: `app/dashboard/my-feature/page.tsx`
2. **Use themed components**: Import from `@/components/ui`
3. **Customize your theme**: Use the visual editor or AI generation
4. **See changes in real-time**: All components automatically use your theme

## Example: Your First Custom Page

```typescript
// app/dashboard/analytics/page.tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Users, TrendingUp } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,345</div>
            <p className="text-xs text-muted-foreground">+15.3% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex gap-4">
        <Button>Export Data</Button>
        <Button variant="outline">Generate Report</Button>
      </div>
    </div>
  )
}
```

## Available Components

Your studio includes all shadcn/ui components, automatically themed:

- **Layout**: Card, Sheet, Dialog, Popover
- **Forms**: Input, Button, Select, Checkbox, Switch
- **Data**: Table, Badge, Avatar, Skeleton
- **Navigation**: Tabs, Breadcrumb, Pagination
- **Feedback**: Alert, Toast, Progress
- **Charts**: Built-in Recharts integration

## Pro Tips

1. **Start with AI**: Generate a theme from your brand image first
2. **Use the visual editor**: Fine-tune colors, fonts, spacing in real-time
3. **Build incrementally**: Add features to `/dashboard` progressively
4. **Copy examples**: Use components from `/components/examples` as templates

## Troubleshooting

- **Database connection issues**: Check your DATABASE_URL
- **AI generation not working**: Verify your GOOGLE_API_KEY
- **Build errors**: Run `npm run build` to check for issues

Need help? The transformation preserved all the original theme editor functionality! 
# AI UI Studio

A local AI-powered development environment for building beautiful applications with customizable themes and AI-generated design systems.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Google Gemini API key (for AI theme generation)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment:**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` and add your:
   - Database URL
   - Google Gemini API key
   - (Optional) OpenAI API key

3. **Setup database:**
   ```bash
   npx drizzle-kit push
   ```

4. **Start development:**
   ```bash
   npm run dev
   ```

5. **Open your studio:**
   http://localhost:3000

## 🎯 What You Get

### Core Features
- **Visual Theme Editor** (`/editor/theme`) - Customize colors, fonts, spacing with real-time preview
- **AI Theme Generation** (`/ai`) - Generate themes from images or text descriptions  
- **Component Library** - Pre-built, theme-aware components ready for your app
- **Your Application** (`/dashboard`) - Start building your app here

### Development Workflow
1. **Design Your Theme**: Use the visual editor or AI generation
2. **Build Your App**: Create pages in `/dashboard` or new routes
3. **Use Components**: All UI components automatically use your custom theme
4. **Iterate**: Real-time theme changes across your entire application

## 🛠️ Project Structure

```
your-app/
├── app/
│   ├── dashboard/        # 👈 BUILD YOUR APP HERE
│   ├── editor/theme/     # Theme customization
│   ├── ai/              # AI theme generation
│   └── your-features/   # Add new pages here
├── components/
│   ├── editor/          # Theme editor (don't modify)
│   ├── examples/        # Component showcases
│   ├── ui/              # Your themed UI components
│   └── your-app/        # Add your components here
```

## 🤖 AI Configuration

### Google Gemini (Recommended)
1. Get API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add to `.env.local`:
   ```
   GOOGLE_API_KEY="your_key_here"
   ```

### OpenAI (Alternative)
1. Get API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add to `.env.local`:
   ```
   OPENAI_API_KEY="your_key_here"
   ```

## 📚 Usage Examples

### Building Your First Page
```typescript
// app/dashboard/my-page/page.tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function MyPage() {
  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>My Custom Page</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>This uses your custom theme!</Button>
        </CardContent>
      </Card>
    </div>
  )
}
```

### Generating Themes with AI
1. Go to `/ai`
2. Upload an image or describe your vision
3. AI generates a matching theme
4. Customize further in the editor
5. Use in your application

## 🎨 Available Components

All components automatically use your custom theme:
- Buttons, Cards, Forms, Tables
- Charts, Data visualization  
- Navigation, Layouts
- Dashboard components
- E-commerce interfaces
- And many more...

## 🔧 Development

- **Theme Development**: Modify themes in `/editor/theme`
- **Component Development**: Add components to `components/ui/`
- **App Development**: Build features in `app/dashboard/`
- **Real-time Updates**: Changes apply instantly across your app

## 🚀 Deployment

This is a standard Next.js application. Deploy to:
- Vercel (recommended)
- Netlify
- Your own server

Make sure to set environment variables in your deployment platform.

---

**Start building beautiful applications with AI-powered theming!** 🎨✨

# Getting Started with @sushify-dev/ai-chat-ui

## 🎯 Project Overview

@sushify-dev/ai-chat-ui is a collection of beautiful, copy-paste React components for building AI chat interfaces. Inspired by LangUI, this project focuses on providing pure UI components without business logic dependencies.

## 📁 Project Structure

```
ai-chat-ui/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Main showcase page
│   └── globals.css        # Global styles and theme variables
├── components/
│   ├── ui/                # Pure UI components (copy these!)
│   │   ├── message-bubble.tsx
│   │   ├── message-modern.tsx
│   │   ├── chat-input-bubble.tsx
│   │   ├── chat-input-modern.tsx
│   │   ├── empty-state.tsx
│   │   ├── loading-dots.tsx
│   │   ├── chat-sidebar.tsx
│   │   └── file-preview.tsx
│   ├── theme-provider.tsx # Theme context provider
│   ├── theme-toggle.tsx   # Dark mode toggle button
│   └── code-block.tsx     # Code display with copy button
├── lib/
│   └── utils.ts           # Utility functions (cn helper)
└── public/                # Static assets

```

## 🚀 Running the Project

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start Development Server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the showcase.

### 3. Build for Production

```bash
pnpm build
pnpm start
```

## 📦 Using Components in Your Project

### Step 1: Setup Required Dependencies

```bash
npm install clsx tailwind-merge lucide-react
```

### Step 2: Add Utility Function

Copy `lib/utils.ts` to your project:

```tsx
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Step 3: Add Theme Variables

Add these CSS variables to your `globals.css`:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    /* ... see app/globals.css for full list */
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    /* ... see app/globals.css for full list */
  }
}
```

### Step 4: Copy Components

Choose any component from `components/ui/` and copy it to your project!

## 🎨 Component Design Philosophy

### Pure UI Components

Unlike traditional React components that require function props for interactivity, these components are designed as **pure UI components**:

**Traditional Approach (with functions):**
```tsx
<MessageInput
  value={value}
  onChange={setValue}           // ❌ Function prop
  onSubmit={handleSubmit}       // ❌ Function prop
  onFileSelect={handleFile}     // ❌ Function prop
/>
```

**Our Approach (pure UI):**
```tsx
<ChatInputBubble
  value="Type your message..."  // ✅ Just display
  showFileButton={true}          // ✅ Just styling
/>
```

### Why Pure UI?

1. **Easy to Copy & Paste** - No complex state management needed
2. **Flexible Integration** - Add your own logic as needed
3. **Visual Showcase** - Perfect for design systems and documentation
4. **No Dependencies** - Works with any state management solution

### Adding Interactivity

When you want to make components interactive in your app:

```tsx
"use client"

import { useState } from "react"
import { ChatInputBubble } from "@/components/ui/chat-input-bubble"

export function InteractiveChatInput() {
  const [value, setValue] = useState("")

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      console.log(value)
    }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="hidden"
      />
      <ChatInputBubble value={value} />
    </form>
  )
}
```

## 🌗 Dark Mode

The project includes a complete dark mode setup:

1. **ThemeProvider** - Manages theme state
2. **ThemeToggle** - Button to switch themes
3. **CSS Variables** - All colors use HSL variables
4. **Automatic Detection** - Respects system preferences

## 📝 Component Examples

### Message Components

- **MessageBubble** - Classic WhatsApp-style bubbles
- **MessageModern** - Card-based modern design with actions

### Input Components

- **ChatInputBubble** - Rounded, minimal input
- **ChatInputModern** - Feature-rich with multiple buttons

### Utility Components

- **EmptyState** - Welcome screen
- **LoadingDots** - AI thinking animation
- **FilePreview** - Image/document previews
- **ChatSidebar** - Conversation list

## 🔧 Customization

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Change primary color */
}
```

### Styling

All components accept `className` prop:

```tsx
<MessageBubble
  className="border-2 border-red-500"
  // ...
/>
```

## 📚 Next Steps

1. Browse components at http://localhost:3000
2. Copy components you like to your project
3. Customize colors and styles
4. Add your own interactivity
5. Build amazing chat UIs!

## 🤝 Contributing

Want to add more components? Follow this pattern:

1. Create component in `components/ui/`
2. Make it pure UI (no function props)
3. Add showcase in `app/page.tsx`
4. Update README.md

## 📧 Support

Questions? Issues? Open a GitHub issue!

---

Happy building! 🚀

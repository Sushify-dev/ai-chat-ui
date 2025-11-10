# @sushify-dev/ai-chat-ui

Beautiful, customizable AI chat UI components for React. Copy and paste into your apps.

![AI Chat UI](https://img.shields.io/badge/React-18.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-blue) ![MIT License](https://img.shields.io/badge/License-MIT-green)

## 🔗 Live Preview

**[View Components & Copy Code →](https://sushify.dev/ai-chat-ui)**

Browse all components with live previews and copy-paste ready code snippets.

## ✨ Features

- 🎨 **Beautiful Designs** - Modern, polished components ready to use
- 📦 **Zero Dependencies** - Just copy and paste, powered by Tailwind CSS
- 🌗 **Dark Mode** - Full dark mode support out of the box
- 📱 **Responsive** - Mobile-first design that works everywhere
- 🎯 **TypeScript** - Fully typed for better developer experience
- ⚡ **Lightweight** - No npm install needed, just copy the code

## 🚀 Quick Start

### Prerequisites

Make sure you have the following in your project:

- React 18+
- Tailwind CSS 3+
- lucide-react (for icons)

### Installation

1. **Install required dependencies**:

```bash
npm install clsx tailwind-merge lucide-react
# or
pnpm add clsx tailwind-merge lucide-react
```

2. **Add theme variables to your CSS file** (e.g., `globals.css` or `index.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

3. **Copy the utility function** - Add this to `lib/utils.ts`:

```tsx
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

4. **Copy components** - Browse the component files in this repository and copy the ones you need into your project.

## 📦 Components

### Message Bubble

Classic chat message bubbles with user and assistant variants.

```tsx
import { MessageBubble } from "@/components/ui/message-bubble"

<MessageBubble
  role="user"
  content="Hello! Can you help me with my React project?"
/>
<MessageBubble
  role="assistant"
  content="Of course! I'd be happy to help."
/>
```

**Props:**
- `role`: "user" | "assistant" - Message sender type
- `content`: string - Message text content
- `timestamp?`: string - Optional timestamp (default: "2:30 PM")
- `className?`: string - Additional CSS classes

### Message Modern

Modern card-style messages with badges and action buttons.

```tsx
import { MessageModern } from "@/components/ui/message-modern"

<MessageModern
  role="assistant"
  content="Here are some key React performance optimization techniques..."
  showActions={true}
/>
```

**Props:**
- `role`: "user" | "assistant" - Message sender type
- `content`: string - Message text content
- `timestamp?`: string - Optional timestamp
- `showActions?`: boolean - Show copy/regenerate buttons (default: true)
- `className?`: string - Additional CSS classes

### Chat Input - Bubble Style

Rounded bubble-style input with smooth animations.

```tsx
import { ChatInputBubble } from "@/components/ui/chat-input-bubble"

<ChatInputBubble
  placeholder="Type your message..."
  showFileButton={true}
/>
```

**Props:**
- `placeholder?`: string - Input placeholder text
- `value?`: string - Current input value
- `disabled?`: boolean - Disable input
- `showFileButton?`: boolean - Show file attachment button
- `className?`: string - Additional CSS classes

### Chat Input - Modern Style

Feature-rich modern input with file upload, voice, and send buttons.

```tsx
import { ChatInputModern } from "@/components/ui/chat-input-modern"

<ChatInputModern
  placeholder="Ask anything..."
  isLoading={false}
  showFileButton={true}
/>
```

**Props:**
- `placeholder?`: string - Input placeholder text
- `value?`: string - Current input value
- `disabled?`: boolean - Disable input
- `isLoading?`: boolean - Show loading state
- `showFileButton?`: boolean - Show file attachment button
- `className?`: string - Additional CSS classes

### Empty State

Welcoming empty state for new conversations.

```tsx
import { EmptyState } from "@/components/ui/empty-state"

<EmptyState
  title="How can I help you today?"
  description="Start a conversation to explore AI assistance"
/>
```

**Props:**
- `title?`: string - Main heading text
- `description?`: string - Description text
- `className?`: string - Additional CSS classes

### Loading Dots

Animated loading indicator for AI responses.

```tsx
import { LoadingDots } from "@/components/ui/loading-dots"

<LoadingDots />
```

### File Preview

Preview uploaded images and documents.

```tsx
import { FilePreview } from "@/components/ui/file-preview"

<FilePreview
  files={files}
  size="md"
  showRemoveButton={true}
/>
```

**Props:**
- `files?`: FileItem[] - Array of file objects
- `size?`: "sm" | "md" | "lg" - Preview size
- `showRemoveButton?`: boolean - Show remove file button
- `className?`: string - Additional CSS classes

### Chat Sidebar

Sidebar for managing multiple conversations.

```tsx
import { ChatSidebar } from "@/components/ui/chat-sidebar"

<ChatSidebar chats={chats} />
```

**Props:**
- `chats?`: ChatItem[] - Array of chat conversations
- `className?`: string - Additional CSS classes

## 🎨 Customization

All components use Tailwind CSS and CSS variables for theming. You can customize colors by modifying the CSS variables shown in the installation section above.

## 🌗 Dark Mode

Dark mode is supported out of the box. Add the `dark` class to your root element:

```tsx
<html className="dark">
  {/* Your app */}
</html>
```

The theme variables for dark mode are already included in the CSS shown above.

## 📝 License

MIT License - feel free to use this in your projects!

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new components
- Submit pull requests
- Improve documentation

## 🙏 Credits

Built with:
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- Inspired by [LangUI](https://langui.dev/)

## 📧 Contact

Questions or feedback? Open an issue on GitHub!

---

Made with ❤️ for the React community

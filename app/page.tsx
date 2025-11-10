"use client"

import { Github, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { CodeBlock } from "@/components/code-block"
import { MessageBubble } from "@/components/ui/message-bubble"
import { MessageModern } from "@/components/ui/message-modern"
import { ChatInputBubble } from "@/components/ui/chat-input-bubble"
import { ChatInputModern } from "@/components/ui/chat-input-modern"
import { EmptyState } from "@/components/ui/empty-state"
import { LoadingDots } from "@/components/ui/loading-dots"
import { ChatSidebar } from "@/components/ui/chat-sidebar"
import { FilePreview } from "@/components/ui/file-preview"

export default function Home() {
  return (
    <div className="w-screen min-h-screen bg-background ">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="size-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold">@sushify-dev/ai-chat-ui</h1>
              <p className="text-xs text-muted-foreground">Beautiful React Components</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background hover:bg-accent transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-4 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border bg-muted/50">
            <Sparkles className="size-4 text-primary" />
            <span className="text-sm font-medium">Copy & Paste Components</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Beautiful AI Chat UI Components
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A collection of stunning, customizable chat components for your React applications.
            No installation required - just copy, paste, and customize.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#components"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Browse Components
            </a>
            <a
              href="https://github.com"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-background px-8 text-sm font-medium hover:bg-accent transition-colors"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 rounded-lg border bg-card">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Zero Dependencies</h3>
            <p className="text-sm text-muted-foreground">
              Built with Tailwind CSS. Just copy and paste - no npm install needed.
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">TypeScript Ready</h3>
            <p className="text-sm text-muted-foreground">
              Fully typed components with TypeScript for better developer experience.
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Dark Mode Support</h3>
            <p className="text-sm text-muted-foreground">
              All components support dark mode out of the box with Tailwind CSS.
            </p>
          </div>
        </div>
      </section>

      {/* Components Showcase */}
      <section id="components" className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-16">

          {/* Message Bubbles */}
          <ComponentSection
            title="Message Bubble"
            description="Classic chat message bubbles with user and assistant variants"
          >
            <div className="space-y-4 max-w-2xl mx-auto">
              <MessageBubble
                role="user"
                content="Hello! Can you help me with my React project?"
              />
              <MessageBubble
                role="assistant"
                content="Of course! I'd be happy to help with your React project. What specifically would you like assistance with?"
              />
            </div>
            <CodeBlock
              code={`import { MessageBubble } from "@/components/ui/message-bubble"

<MessageBubble
  role="user"
  content="Hello! Can you help me with my React project?"
/>
<MessageBubble
  role="assistant"
  content="Of course! I'd be happy to help."
/>`}
            />
          </ComponentSection>

          {/* Modern Message */}
          <ComponentSection
            title="Modern Message"
            description="Modern card-style messages with badges and action buttons"
          >
            <div className="space-y-4 max-w-3xl mx-auto">
              <MessageModern
                role="user"
                content="What are the best practices for React performance optimization?"
              />
              <MessageModern
                role="assistant"
                content="Here are some key React performance optimization techniques: Use React.memo for component memoization, implement code splitting with lazy loading, optimize re-renders with useMemo and useCallback hooks, and use the Profiler to identify bottlenecks."
              />
            </div>
            <CodeBlock
              code={`import { MessageModern } from "@/components/ui/message-modern"

<MessageModern
  role="assistant"
  content="Here are some key React performance..."
  showActions={true}
/>`}
            />
          </ComponentSection>

          {/* Chat Input Bubble */}
          <ComponentSection
            title="Chat Input - Bubble Style"
            description="Rounded bubble-style input with smooth animations"
          >
            <div className="max-w-2xl mx-auto">
              <ChatInputBubble value="Type your message..." />
            </div>
            <CodeBlock
              code={`import { ChatInputBubble } from "@/components/ui/chat-input-bubble"

<ChatInputBubble
  placeholder="Type your message..."
  showFileButton={true}
/>`}
            />
          </ComponentSection>

          {/* Chat Input Modern */}
          <ComponentSection
            title="Chat Input - Modern Style"
            description="Feature-rich modern input with file upload, voice, and send buttons"
          >
            <div className="max-w-2xl mx-auto">
              <ChatInputModern value="Ask anything or share your thoughts..." />
            </div>
            <CodeBlock
              code={`import { ChatInputModern } from "@/components/ui/chat-input-modern"

<ChatInputModern
  placeholder="Ask anything..."
  isLoading={false}
  showFileButton={true}
/>`}
            />
          </ComponentSection>

          {/* Empty State */}
          <ComponentSection
            title="Empty State"
            description="Welcoming empty state for new conversations"
          >
            <div className="max-w-xl mx-auto">
              <EmptyState />
            </div>
            <CodeBlock
              code={`import { EmptyState } from "@/components/ui/empty-state"

<EmptyState
  title="How can I help you today?"
  description="Start a conversation to explore AI assistance"
/>`}
            />
          </ComponentSection>

          {/* Loading Dots */}
          <ComponentSection
            title="Loading Animation"
            description="Animated loading indicator for AI responses"
          >
            <div className="max-w-xl mx-auto">
              <LoadingDots />
            </div>
            <CodeBlock
              code={`import { LoadingDots } from "@/components/ui/loading-dots"

<LoadingDots />`}
            />
          </ComponentSection>

          {/* File Preview */}
          <ComponentSection
            title="File Preview"
            description="Preview uploaded images and documents"
          >
            <div className="max-w-xl mx-auto">
              <FilePreview showRemoveButton={true} />
            </div>
            <CodeBlock
              code={`import { FilePreview } from "@/components/ui/file-preview"

<FilePreview
  files={files}
  size="md"
  showRemoveButton={true}
/>`}
            />
          </ComponentSection>

          {/* Chat Sidebar */}
          <ComponentSection
            title="Chat Sidebar"
            description="Sidebar for managing multiple conversations"
          >
            <div className="h-[500px] max-w-xs mx-auto border rounded-lg overflow-hidden">
              <ChatSidebar />
            </div>
            <CodeBlock
              code={`import { ChatSidebar } from "@/components/ui/chat-sidebar"

<ChatSidebar chats={chats} />`}
            />
          </ComponentSection>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Built with Next.js, TypeScript, and Tailwind CSS.{" "}
            <a href="https://github.com" className="underline hover:text-foreground">
              View on GitHub
            </a>
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            MIT License - Free to use for personal and commercial projects
          </p>
        </div>
      </footer>
    </div>
  )
}

function ComponentSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <div className="space-y-6">
        {children}
      </div>
      <div className="border-b"></div>
    </div>
  )
}

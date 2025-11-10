import { Sparkles } from "lucide-react";

export function LoadingDots() {
  return (
    <div className="flex gap-4 py-6">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Sparkles className="size-4 text-white animate-pulse" />
        </div>
      </div>
      <div className="flex-1">
        <div className="flex h-full items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  )
}

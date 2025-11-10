import { User, Sparkles, Clock, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageModernProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  showActions?: boolean;
  className?: string;
}

export function MessageModern({
  role,
  content,
  timestamp = "2:30 PM",
  showActions = true,
  className
}: MessageModernProps) {
  const isUser = role === "user";

  return (
    <div className={cn(
      "group flex gap-4 py-4 px-2 rounded-lg hover:bg-accent/5 transition-colors",
      className
    )}>
      {/* Avatar */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg flex items-center justify-center ring-2 ring-blue-500/20">
            <User className="size-5 text-white" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 shadow-lg flex items-center justify-center ring-2 ring-emerald-500/20">
            <Sparkles className="size-5 text-white" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <span className={cn(
            "text-xs px-2 py-0.5 rounded-full font-medium",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground"
          )}>
            {isUser ? "You" : "AI Assistant"}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3" />
            {timestamp}
          </div>
        </div>

        {/* Content Card */}
        <div className={cn(
          "shadow-sm border rounded-lg p-4",
          isUser
            ? "bg-primary/5 border-primary/10"
            : "bg-muted/50 border-border"
        )}>
          <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {content}
          </div>
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 hover:bg-accent rounded-md transition-colors">
              <Copy className="size-3.5 text-muted-foreground" />
            </button>
            {!isUser && (
              <button className="p-1.5 hover:bg-accent rounded-md transition-colors">
                <RotateCcw className="size-3.5 text-muted-foreground" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

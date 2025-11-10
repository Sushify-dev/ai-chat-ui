import { SendIcon, PaperclipIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputBubbleProps {
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  showFileButton?: boolean;
  className?: string;
}

export function ChatInputBubble({
  placeholder = "Type your message...",
  value = "",
  disabled = false,
  showFileButton = true,
  className
}: ChatInputBubbleProps) {
  return (
    <div className={cn("", className)}>
      <div className="relative">
        <div className="flex items-end bg-muted/30 rounded-3xl p-2 gap-2 border border-border/20 shadow-sm focus-within:shadow-md focus-within:border-primary/30 transition-all">
          {showFileButton && (
            <button
              type="button"
              disabled={disabled}
              className="size-8 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground shrink-0 flex items-center justify-center transition-colors"
            >
              <PaperclipIcon className="size-4" />
            </button>
          )}

          <div className="flex-1">
            <div className="min-h-[44px] max-h-[140px] px-2 py-2 text-base text-foreground placeholder:text-muted-foreground/60 flex items-center">
              {value || <span className="text-muted-foreground/60">{placeholder}</span>}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="submit"
              disabled={disabled || !value}
              className={cn(
                "size-9 rounded-full transition-all shrink-0 flex items-center justify-center",
                value
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
                  : "bg-muted/50 text-muted-foreground cursor-not-allowed"
              )}
            >
              <SendIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Status Info */}
      <div className="flex items-center justify-between mt-2 px-4 text-xs text-muted-foreground">
        <span className="text-muted-foreground/50">
          Enter to send • Shift+Enter for new line
        </span>
      </div>
    </div>
  );
}

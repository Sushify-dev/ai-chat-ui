import { SendIcon, PaperclipIcon, Sparkles, Mic } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputModernProps {
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  isLoading?: boolean;
  showFileButton?: boolean;
  className?: string;
}

export function ChatInputModern({
  placeholder = "Ask anything or share your thoughts...",
  value = "",
  disabled = false,
  isLoading = false,
  showFileButton = true,
  className
}: ChatInputModernProps) {
  const canSend = !disabled && !isLoading && value.trim();

  return (
    <div className={cn("space-y-3", className)}>
      {/* Main Input Area */}
      <div className="shadow-lg border-border/20 bg-card/50 backdrop-blur-sm rounded-xl border">
        <div className="p-3">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <div className="relative">
                <div className="min-h-[56px] max-h-[160px] px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 flex items-center">
                  {value || <span className="text-muted-foreground/60">{placeholder}</span>}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              {showFileButton && (
                <button
                  type="button"
                  disabled={disabled}
                  className="size-10 rounded-xl border-border/30 hover:border-primary/30 hover:bg-primary/5 border flex items-center justify-center transition-colors"
                >
                  <PaperclipIcon className="size-4" />
                </button>
              )}

              <button
                type="button"
                className="size-10 rounded-xl border-border/30 hover:border-primary/30 hover:bg-primary/5 border flex items-center justify-center transition-colors"
              >
                <Mic className="size-4" />
              </button>

              <button
                type="submit"
                disabled={!canSend}
                className={cn(
                  "size-10 rounded-xl transition-all shadow-sm flex items-center justify-center",
                  canSend
                    ? "bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-primary/20"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                {isLoading ? (
                  <Sparkles className="size-5 animate-spin" />
                ) : (
                  <SendIcon className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          {isLoading && (
            <span className="text-xs px-2 py-1 bg-secondary rounded-full flex items-center gap-1">
              <Sparkles className="size-3 animate-pulse" />
              AI is thinking...
            </span>
          )}
        </div>

        <div className="text-xs text-muted-foreground/60 flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 text-xs bg-muted/50 border border-border/30 rounded">⌘</kbd>
          <kbd className="px-1.5 py-0.5 text-xs bg-muted/50 border border-border/30 rounded ml-1">↵</kbd>
          <span className="ml-2">to send</span>
        </div>
      </div>
    </div>
  );
}

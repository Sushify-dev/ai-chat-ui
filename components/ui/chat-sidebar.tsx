import { MessageSquare, PlusIcon, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatItem {
  id: string;
  title: string;
  preview?: string;
  date: string;
  isActive?: boolean;
}

interface ChatSidebarProps {
  chats?: ChatItem[];
  className?: string;
}

const defaultChats: ChatItem[] = [
  {
    id: "1",
    title: "Website redesign ideas",
    preview: "Can you help me...",
    date: "Nov 8",
    isActive: true
  },
  {
    id: "2",
    title: "React performance tips",
    preview: "What are the best...",
    date: "Nov 7"
  },
  {
    id: "3",
    title: "TypeScript generics",
    preview: "How do I use...",
    date: "Nov 6"
  }
];

export function ChatSidebar({
  chats = defaultChats,
  className
}: ChatSidebarProps) {
  return (
    <div className={cn(
      "flex flex-col h-full bg-background/95 backdrop-blur-sm border-r",
      className
    )}>
      {/* Header */}
      <div className="p-3 border-b">
        <button className="w-full flex items-center justify-start gap-2 h-10 px-3 rounded-lg bg-background hover:bg-muted/50 border border-border/50 transition-colors">
          <PlusIcon className="size-4" />
          <span className="text-sm font-medium">New chat</span>
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={cn(
                "group relative w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-secondary/50 cursor-pointer",
                chat.isActive && "bg-accent hover:bg-muted/70"
              )}
            >
              <div className="flex items-start gap-2">
                <MessageSquare className="size-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-medium">
                    {chat.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {chat.date}
                  </p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity size-7 flex items-center justify-center hover:bg-accent rounded-md">
                  <MoreHorizontal className="size-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t">
        <p className="text-xs text-muted-foreground text-center">
          {chats.length} conversation{chats.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}

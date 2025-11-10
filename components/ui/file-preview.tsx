import { FileTextIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileItem {
  id: string;
  name: string;
  url?: string;
  type: "image" | "document";
  size?: string;
}

interface FilePreviewProps {
  files?: FileItem[];
  size?: "sm" | "md" | "lg";
  showRemoveButton?: boolean;
  className?: string;
}

const defaultFiles: FileItem[] = [
  {
    id: "1",
    name: "screenshot.png",
    type: "image",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop"
  },
  {
    id: "2",
    name: "document.pdf",
    type: "document",
    size: "2.5 MB"
  }
];

export function FilePreview({
  files = defaultFiles,
  size = "md",
  showRemoveButton = false,
  className
}: FilePreviewProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-20 h-20",
    lg: "w-24 h-24"
  };

  const cardSizeClasses = {
    sm: "w-28",
    md: "w-32",
    lg: "w-36"
  };

  if (files.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {files.map((file) => (
        <div key={file.id} className="relative">
          {file.type === "image" ? (
            <div className="relative group">
              <img
                src={file.url}
                alt={file.name}
                className={cn(
                  "object-cover rounded-lg border-2 border-border",
                  sizeClasses[size]
                )}
              />
              {showRemoveButton && (
                <button className="absolute -top-2 -right-2 size-6 rounded-full bg-secondary border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="size-3" />
                </button>
              )}
            </div>
          ) : (
            <div className={cn(
              "relative group bg-muted/50 border border-border rounded-lg p-3",
              cardSizeClasses[size]
            )}>
              <div className="flex items-center gap-2">
                <FileTextIcon className="size-4 text-muted-foreground flex-shrink-0" />
                <span className="text-xs truncate">{file.name}</span>
              </div>
              {file.size && (
                <div className="text-xs text-muted-foreground mt-1">
                  {file.size}
                </div>
              )}
              {showRemoveButton && (
                <button className="absolute -top-2 -right-2 size-6 rounded-full bg-secondary border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="size-3" />
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

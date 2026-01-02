import { cn } from "@/lib/utils";
import { CheckSquare } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <CheckSquare className="h-6 w-6 text-primary" />
      <span className="text-xl font-semibold text-foreground font-headline">
        ClarityFlow
      </span>
    </div>
  );
}

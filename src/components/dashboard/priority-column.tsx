import type { Priority, Task } from "@/lib/types";
import { cn } from "@/lib/utils";
import { TaskCard } from "./task-card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "../ui/scroll-area";


interface PriorityColumnProps {
  priority: Priority;
  tasks: Task[];
  onViewDetails: (task: Task) => void;
}

const priorityConfig = {
  High: {
    title: "High Priority",
    color: "border-destructive",
    icon: "🔥",
  },
  Medium: {
    title: "Medium Priority",
    color: "border-yellow-500",
    icon: "⭐",
  },
  Low: {
    title: "Low Priority",
    color: "border-green-500",
    icon: "🍃",
  },
};

export function PriorityColumn({ priority, tasks, onViewDetails }: PriorityColumnProps) {
  const config = priorityConfig[priority];
  const emptyStateImage = PlaceHolderImages.find(img => img.id === 'empty-state');

  return (
    <div className="rounded-lg bg-card border shadow-sm flex flex-col">
      <div className={cn("p-4 border-b-4 rounded-t-lg", config.color)}>
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>{config.icon}</span>
          {config.title}
          <span className="ml-auto text-sm font-medium bg-muted text-muted-foreground rounded-full px-2 py-0.5">
            {tasks.length}
          </span>
        </h2>
      </div>

      <ScrollArea className="h-[60vh]">
        <div className="p-4 space-y-4">
          {tasks.length > 0 ? (
            tasks.map((task) => <TaskCard key={task.id} task={task} onViewDetails={onViewDetails} />)
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-10 px-4">
              {emptyStateImage && (
                 <Image
                    src={emptyStateImage.imageUrl}
                    alt={emptyStateImage.description}
                    width={200}
                    height={150}
                    className="rounded-lg mb-4 opacity-75"
                    data-ai-hint={emptyStateImage.imageHint}
                />
              )}
              <h3 className="font-semibold text-lg">All Clear!</h3>
              <p className="text-muted-foreground text-sm">No {priority.toLowerCase()} priority tasks here.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

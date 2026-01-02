"use client";

import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow, isPast } from "date-fns";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore } from "@/firebase";

import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Calendar } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onViewDetails: (task: Task) => void;
}

export function TaskCard({ task, onViewDetails }: TaskCardProps) {
  const isOverdue = isPast(task.dueDate.toDate()) && task.status === 'Pending';
  const firestore = useFirestore();

  const handleStatusChange = async (checked: boolean) => {
    if (!task.userId) return;
    const taskRef = doc(firestore, "users", task.userId, "tasks", task.id);
    try {
      await updateDoc(taskRef, {
        status: checked ? "Completed" : "Pending",
        completedAt: checked ? serverTimestamp() : null,
      });
    } catch (error) {
      console.error("Error updating task status:", error);
    }
  };

  return (
    <Card
      className={cn(
        "group transition-all hover:shadow-md",
        task.status === "Completed" && "bg-card/50"
      )}
    >
      <div className="flex items-start p-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.status === "Completed"}
          onCheckedChange={handleStatusChange}
          className="mt-1"
          aria-label={`Mark task ${task.title} as ${task.status === 'Completed' ? 'pending' : 'completed'}`}
        />
        <div className="ml-4 flex-1 cursor-pointer" onClick={() => onViewDetails(task)}>
          <p
            className={cn(
              "font-medium leading-none",
              task.status === "Completed" && "line-through text-muted-foreground"
            )}
          >
            {task.title}
          </p>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {formatDistanceToNow(task.dueDate.toDate(), { addSuffix: true })}
              </span>
            </div>
            {isOverdue && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                Overdue
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

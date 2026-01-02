"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { TaskForm } from "./task-form";
import type { Task } from "@/lib/types";

interface TaskFormDialogProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  task: Task | null;
}

export function TaskFormDialog({
  isOpen,
  setOpen,
  task,
}: TaskFormDialogProps) {
  const onOpenChange = (open: boolean) => {
    if (!open) {
      setOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline">
            {task ? "Edit Task" : "Create a New Task"}
          </DialogTitle>
          <DialogDescription>
            {task
              ? "Update the details of your task."
              : "Fill out the form to add a new task to your list."}
          </DialogDescription>
        </DialogHeader>
        <TaskForm
          task={task}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

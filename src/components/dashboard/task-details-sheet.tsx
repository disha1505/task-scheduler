"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import type { Task } from "@/lib/types";
import { Button } from "../ui/button";
import { Edit, Trash2 } from "lucide-react";
import { TaskDetails } from "./task-details";
import { useState } from "react";
import { DeleteTaskAlert } from "./delete-task-alert";

interface TaskDetailsSheetProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  task: Task | null;
  onEdit: (task: Task) => void;
}

export function TaskDetailsSheet({
  isOpen,
  setOpen,
  task,
  onEdit,
}: TaskDetailsSheetProps) {
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false);

  const onOpenChange = (open: boolean) => {
    if (!open) {
      setOpen(false);
    }
  };

  if (!task) return null;

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-headline truncate">{task.title}</SheetTitle>
            <SheetDescription>
              Details and timeline for your task.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto">
            <TaskDetails task={task} />
          </div>
          <SheetFooter className="mt-auto">
            <div className="flex w-full justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setDeleteAlertOpen(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete
              </Button>
              <Button onClick={() => onEdit(task)}>
                <Edit className="mr-2 h-4 w-4" /> Edit
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <DeleteTaskAlert
        isOpen={isDeleteAlertOpen}
        setOpen={setDeleteAlertOpen}
        taskId={task.id}
        onDeleted={() => setOpen(false)}
      />
    </>
  );
}

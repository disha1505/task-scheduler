"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState, useEffect } from "react";
import * as Tone from 'tone';
import { deleteTask } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/firebase";

interface DeleteTaskAlertProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  taskId: string;
  onDeleted: () => void;
}

export function DeleteTaskAlert({ isOpen, setOpen, taskId, onDeleted }: DeleteTaskAlertProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();
  const [synth, setSynth] = useState<Tone.Synth | null>(null);
  const auth = useAuth();

  useEffect(() => {
    // Initialize synth on client
    setSynth(new Tone.Synth().toDestination());
  }, []);

  const playSound = () => {
    if (synth && Tone.context.state !== 'running') {
        Tone.context.resume();
    }
    synth?.triggerAttackRelease("C4", "8n");
  }

  const handleDelete = async () => {
    if(!auth.currentUser) return;
    setIsDeleting(true);
    const result = await deleteTask(auth.currentUser.uid, taskId);
    if(result.success) {
      toast({
        title: "Task Deleted",
        description: "The task has been successfully removed.",
      });
      onDeleted();
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.message,
      })
    }
    setIsDeleting(false);
    setOpen(false);
  }

  const handleOpenChange = (open: boolean) => {
    if(open) {
        playSound();
    }
    setOpen(open);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this
            task and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isDeleting ? "Deleting..." : "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

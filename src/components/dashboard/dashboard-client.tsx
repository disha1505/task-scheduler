"use client";

import { useState, useMemo } from "react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import type { Task } from "@/lib/types";

import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { PriorityColumn } from "./priority-column";
import { TaskFormDialog } from "./task-form-dialog";
import { TaskDetailsSheet } from "./task-details-sheet";
import { Skeleton } from "../ui/skeleton";
import { MotivationalQuote } from "./motivational-quote";
import { Progress } from "../ui/progress";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

export function DashboardClient() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [showCompleted, setShowCompleted] = useState(false);

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDetailsOpen, setDetailsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const tasksQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, "users", user.uid, "tasks"),
        orderBy("createdAt", "desc")
    );
  }, [firestore, user]);

  const { data: tasks, isLoading: loading } = useCollection<Task>(tasksQuery);


  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setDetailsOpen(false);
    setFormOpen(true);
  };
  
  const handleViewDetails = (task: Task) => {
    setSelectedTask(task);
    setDetailsOpen(true);
  }

  const handleAddNewTask = () => {
    setSelectedTask(null);
    setFormOpen(true);
  };

  const { highPriority, mediumPriority, lowPriority, progress } = useMemo(() => {
    if (!tasks) return { highPriority: [], mediumPriority: [], lowPriority: [], progress: 0 };
    const filteredTasks = showCompleted ? tasks : tasks.filter(task => task.status === 'Pending');
    const high = filteredTasks.filter(t => t.priority === "High");
    const medium = filteredTasks.filter(t => t.priority === "Medium");
    const low = filteredTasks.filter(t => t.priority === "Low");
    
    const allTasks = tasks || [];
    const totalTasks = allTasks.filter(t => t.status === 'Pending').length + allTasks.filter(t => t.status === 'Completed').length;
    const completedTasks = allTasks.filter(t => t.status === 'Completed').length;
    const prog = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    
    return { highPriority: high, mediumPriority: medium, lowPriority: low, progress: prog };
  }, [tasks, showCompleted]);


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-3xl font-bold font-headline text-foreground">
            My Tasks
          </h1>
          <p className="text-muted-foreground">
            Welcome back, let&apos;s get things done!
          </p>
        </div>
        <Button onClick={handleAddNewTask}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </div>
      
      <div className="mb-6 p-4 border rounded-lg bg-card shadow-sm space-y-4">
          <MotivationalQuote />
          <div>
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-muted-foreground">Task Progress</span>
                <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
      </div>
      
       <div className="mb-6 flex justify-end items-center gap-2">
          <Label htmlFor="show-completed" className="text-sm font-medium">Show Completed Tasks</Label>
          <Switch id="show-completed" checked={showCompleted} onCheckedChange={setShowCompleted} />
        </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <PriorityColumn priority="High" tasks={highPriority} onViewDetails={handleViewDetails} />
          <PriorityColumn priority="Medium" tasks={mediumPriority} onViewDetails={handleViewDetails} />
          <PriorityColumn priority="Low" tasks={lowPriority} onViewDetails={handleViewDetails} />
        </div>
      )}

      <TaskFormDialog
        isOpen={isFormOpen}
        setOpen={setFormOpen}
        task={selectedTask}
      />
      
      <TaskDetailsSheet
        isOpen={isDetailsOpen}
        setOpen={setDetailsOpen}

        task={selectedTask}
        onEdit={handleEditTask}
      />
    </div>
  );
}

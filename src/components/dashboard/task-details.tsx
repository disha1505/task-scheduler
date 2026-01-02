import type { Task } from "@/lib/types";
import { Badge } from "../ui/badge";
import { format } from "date-fns";
import { Calendar, CheckCircle, Circle, Clock, Info, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";

interface TaskDetailsProps {
  task: Task;
}

const priorityDetails = {
    High: {
        icon: ShieldAlert,
        color: "text-destructive",
        label: "High Priority"
    },
    Medium: {
        icon: ShieldCheck,
        color: "text-yellow-600",
        label: "Medium Priority"
    },
    Low: {
        icon: ShieldQuestion,
        color: "text-green-600",
        label: "Low Priority"
    }
}

export function TaskDetails({ task }: TaskDetailsProps) {
    const priority = priorityDetails[task.priority];
    const statusIcon = task.status === 'Completed' ? CheckCircle : Circle;

  return (
    <div className="space-y-6 py-4">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2"><Info className="h-4 w-4"/>Description</h3>
        <p className="text-foreground bg-secondary p-3 rounded-md text-sm">
          {task.description || "No description provided."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2"><priority.icon className={cn("h-4 w-4", priority.color)} />Priority</h3>
            <Badge variant={task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'secondary' : 'outline'}>{task.priority}</Badge>
        </div>
         <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2"><statusIcon className={cn("h-4 w-4", task.status === "Completed" ? "text-green-600" : "text-muted-foreground")} />Status</h3>
            <Badge variant={task.status === "Completed" ? 'default' : 'outline'} className={cn(task.status === 'Completed' && 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800')}>{task.status}</Badge>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2"><Calendar className="h-4 w-4"/>Timeline</h3>
        <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground"/>
                <span className="font-medium">Due:</span>
                <span>{format(task.dueDate.toDate(), 'PPP')}</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-muted-foreground"/>
                <span className="font-medium">Created:</span>
                <span>{format(task.createdAt.toDate(), 'PPP')}</span>
            </li>
            {task.completedAt && (
                 <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600"/>
                    <span className="font-medium">Completed:</span>
                    <span>{format(task.completedAt.toDate(), 'PPP')}</span>
                </li>
            )}
        </ul>
      </div>
    </div>
  );
}

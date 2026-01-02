"use server";

import { z } from "zod";
import { getFirestore } from "firebase-admin/firestore";
import {
  addDoc,
  collection,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { suggestDueDate } from "@/ai/flows/intelligent-due-date-suggestion";
import { initializeFirebase } from "@/firebase";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().optional(),
  priority: z.enum(["High", "Medium", "Low"]),
  dueDate: z.date(),
  userId: z.string(),
});

export async function saveTask(prevState: any, formData: FormData) {
  const { firestore } = initializeFirebase();
  const userId = formData.get("userId") as string;
  if (!userId) {
    return { message: "Not authenticated" };
  }

  const parse = taskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    priority: formData.get("priority"),
    dueDate: new Date(formData.get("dueDate") as string),
    userId: userId,
  });

  if (!parse.success) {
    console.log(parse.error.flatten().fieldErrors)
    return { message: "Invalid form data" };
  }
  const data = parse.data;
  const taskId = formData.get("taskId") as string | null;

  try {
    if (taskId) {
      // Update task
      const taskRef = doc(firestore, "users", userId, "tasks", taskId);
      await updateDoc(taskRef, { ...data });
    } else {
      // Create new task
      await addDoc(collection(firestore, "users", userId, "tasks"), {
        ...data,
        status: "Pending",
        createdAt: serverTimestamp(),
        completedAt: null,
      });
    }
    revalidatePath("/dashboard");
    return { success: true, message: `Task ${taskId ? "updated" : "created"}` };
  } catch (error: any) {
    console.error(error);
    return { message: `Database error: ${error.message}` };
  }
}

export async function deleteTask(userId: string, taskId: string) {
    const { firestore } = initializeFirebase();
    if (!userId) {
        return { success: false, message: "Not authenticated" };
    }
    try {
        await deleteDoc(doc(firestore, "users", userId, "tasks", taskId));
        revalidatePath("/dashboard");
        return { success: true, message: "Task deleted" };
    } catch (error) {
        return { success: false, message: "Failed to delete task" };
    }
}


export async function getSuggestedDueDate(taskDescription: string, priority: 'High' | 'Medium' | 'Low') {
  try {
    const result = await suggestDueDate({
      taskDescription,
      priority,
      historicalCompletionData: "User generally completes tasks on time. Medium priority tasks take 2-3 days on average.",
    });
    return { success: true, ...result };
  } catch (error) {
    console.error("AI suggestion failed:", error);
    return { success: false, message: "Failed to get AI suggestion." };
  }
}

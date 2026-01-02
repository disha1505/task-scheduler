import type { Timestamp } from 'firebase/firestore';

export type Priority = 'High' | 'Medium' | 'Low';
export type Status = 'Pending' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: Timestamp;
  createdAt: Timestamp;
  completedAt: Timestamp | null;
  userId: string;
}

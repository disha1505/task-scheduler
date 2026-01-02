# **App Name**: ClarityFlow Tasks

## Core Features:

- Firebase Authentication: Secure user authentication using Firebase Auth with email/password login and protected routes.
- Smart Task Prioritization: Display tasks in visually distinct sections based on priority (High, Medium, Low) with corresponding color-coding (Red, Yellow, Green).
- Real-time Updates: Utilize Firestore real-time updates to reflect status changes, edits, and deletions without page reloads.
- Task Details Modal: Show task's full description, due date, priority, assigned user, and a status timeline.
- Priority Reassignment: Enable moving tasks between priority columns with drag-and-drop or dropdown-based priority switching with smooth animation.
- Motivational Prompt: Provide helpful encouraging feedback to the user with a short sentence.
- Intelligent Scheduling Tool: Leverage generative AI to analyze task details and suggest optimal due dates based on task complexity, priority, and user's historical task completion data.  The LLM will act as a scheduling "tool" in this case.

## Style Guidelines:

- Primary color: Slate blue (#708090) for a calm and focused feel.
- Background color: Very light gray (#F5F5F5), nearly white, providing a clean backdrop.
- Accent color: Soft lavender (#E6E6FA) to highlight interactive elements without being overwhelming.
- Body and headline font: 'Inter', sans-serif, known for its modern, machined, objective, neutral look.
- Use simple, outlined icons from a set like Feather or Lucid, ensuring consistency.
- Clean and spacious layout with consistent padding and margins to ensure optimal readability and a sense of calm.
- Subtle, smooth transitions for state changes (e.g., task completion, priority movement) to enhance user experience.
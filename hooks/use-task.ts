import { Task, TaskStatus } from "@/models/task";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "kanban-tasks";

const initialTasks: Task[] = [
  { id: 1, text: "Buy groceries", status: "todo" },
  { id: 2, text: "Walk the dog", status: "in-progress" },
  { id: 3, text: "Write code", status: "done" },
];

const statusOrder: TaskStatus[] = ["todo", "in-progress", "done"];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Task[];
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTasks(parsed);
      } catch {
        setTasks(initialTasks);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = useCallback((text: string) => {
    setTasks((prev) => [...prev, { id: Date.now(), text, status: "todo" }]);
  }, []);

  const moveTask = useCallback((id: number, direction: "left" | "right") => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        const currentIndex = statusOrder.indexOf(task.status);
        const newIndex =
          direction === "left" ? currentIndex - 1 : currentIndex + 1;

        if (newIndex < 0 || newIndex >= statusOrder.length) return task;

        return { ...task, status: statusOrder[newIndex] };
      }),
    );
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const editTask = useCallback((id: number, newText: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task)),
    );
  }, []);

  const getTasksByStatus = useCallback(
    (status: TaskStatus) => tasks.filter((task) => task.status === status),
    [tasks],
  );

  return {
    tasks,
    totalTasks: tasks.length,
    isLoaded,
    addTask,
    moveTask,
    deleteTask,
    editTask,
    getTasksByStatus,
  };
}

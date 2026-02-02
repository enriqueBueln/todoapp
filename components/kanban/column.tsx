"use client";
import { cva } from "class-variance-authority";
import { TaskCard } from "./task-card";
import { Task } from "@/models/task";

interface ColumnProps {
  title: string;
  tasks: Task[];
  status: Task["status"];
  onMoveTask: (id: number, direction: "left" | "right") => void;
  onDeleteTask: (id: number) => void;
  onEditTask: (id: number, newText: string) => void;
}

const columnVariants = cva(
  "flex flex-col rounded-xl border p-4 min-h-75 md:min-h-125",
  {
    variants: {
      status: {
        "todo": "bg-zinc-100 border-zinc-200 dark:bg-zinc-800/50 dark:border-zinc-700",
        "in-progress": "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800",
        "done": "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800",
      },
    },
  }
);

const badgeVariants = cva("text-xs font-medium px-2 py-1 rounded-full", {
  variants: {
    status: {
      "todo": "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300",
      "in-progress": "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300",
      "done": "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
    },
  },
});

const dotVariants = cva("w-2 h-2 rounded-full", {
  variants: {
    status: {
      "todo": "bg-zinc-500",
      "in-progress": "bg-blue-500",
      "done": "bg-green-500",
    },
  },
});

export function Column({
  title,
  tasks,
  status,
  onMoveTask,
  onDeleteTask,
  onEditTask,
}: ColumnProps) {

  return (
    <div className={columnVariants({ status })}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={dotVariants({ status })} />
          <h2 className="font-semibold text-foreground">{title}</h2>
        </div>
        <span className={badgeVariants({ status })}>{tasks.length}</span>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-600">
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-muted-foreground italic">No tasks </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={onMoveTask}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

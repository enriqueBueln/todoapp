"use client";
import { useTasks } from "@/hooks/use-task";
import { TaskStatus } from "@/models/task";
import { AddTaskInput } from "./add-input";
import { Column } from "./column";
import { ThemeToggle } from "../theme-toggle";

const columnConfig: { status: TaskStatus; title: string }[] = [
  { status: "todo", title: "To Do" },
  { status: "in-progress", title: "In Progress" },
  { status: "done", title: "Done" },
];

const KanbanBoard = () => {
  const {
    totalTasks,
    isLoaded,
    addTask,
    moveTask,
    deleteTask,
    editTask,
    getTasksByStatus,
  } = useTasks();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-foreground">Kanban Board</h1>
            <ThemeToggle />
          </div>
          <p className="text-muted-foreground">
            Manage your tasks efficiently. {" "}
            <span className="text-primary font-medium">
              {totalTasks} tasks total
            </span>
          </p>
        </header>

        {/* Add Task Input */}
        <div className="mb-8 max-w-md">
          <AddTaskInput onAddTask={addTask} />
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columnConfig.map(({ status, title }) => (
            <Column
              key={status}
              title={title}
              status={status}
              tasks={getTasksByStatus(status)}
              onMoveTask={moveTask}
              onDeleteTask={deleteTask}
              onEditTask={editTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;

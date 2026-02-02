"use client";

import React from "react";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Trash2,
  Pencil,
  Check,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Task } from "@/models/task";

interface TaskCardProps {
  task: Task;
  onMove: (id: number, direction: "left" | "right") => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

export function TaskCard({ task, onMove, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const canMoveLeft = task.status !== "todo";
  const canMoveRight = task.status !== "done";

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <Card className="group gap-3 py-3 shadow-md hover:shadow-lg transition-all duration-200">
      {isEditing ? (
        <CardContent className="flex items-center gap-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-input border border-border rounded px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
          />
          <Button
            onClick={handleSaveEdit}
            variant="ghost"
            size="icon-xs"
            aria-label="Save edit"
          >
            <Check className="text-primary" />
          </Button>
          <Button
            onClick={handleCancelEdit}
            variant="ghost"
            size="icon-xs"
            aria-label="Cancel edit"
          >
            <X />
          </Button>
        </CardContent>
      ) : (
        <>
          <CardContent className="flex items-start justify-between gap-2">
            <p
              className="text-sm text-card-foreground flex-1 cursor-pointer hover:text-primary transition-colors"
              onClick={() => setIsEditing(true)}
              title="Click to edit"
            >
              {task.text}
            </p>
            <Button
              onClick={() => setIsEditing(true)}
              variant="ghost"
              size="icon-xs"
              className="opacity-0 group-hover:opacity-100"
              aria-label="Edit task"
            >
              <Pencil />
            </Button>
          </CardContent>

          <CardFooter className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button
                onClick={() => onMove(task.id, "left")}
                disabled={!canMoveLeft}
                variant="ghost"
                size="icon-sm"
                aria-label="Move task left"
              >
                <ChevronLeft />
              </Button>
              <Button
                onClick={() => onMove(task.id, "right")}
                disabled={!canMoveRight}
                variant="ghost"
                size="icon-sm"
                aria-label="Move task right"
              >
                <ChevronRight />
              </Button>
            </div>

            <Button
              onClick={() => onDelete(task.id)}
              variant="ghost"
              size="icon-sm"
              className="hover:text-destructive hover:bg-destructive/10"
              aria-label="Delete task"
            >
              <Trash2 />
            </Button>
          </CardFooter>
        </>
      )}
    </Card>
  );
}

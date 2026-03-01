"use client";

import { useState } from "react";
import { Task } from "@/types/task.types";
import { deleteTask, toggleTask, updateTask } from "@/services/task.service";
import toast from "react-hot-toast";
import { Check, X, Edit2, Trash2, Clock, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function TaskCard({
  task,
  reload,
}: {
  task: Task;
  reload: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || "");
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    try {
      await toggleTask(task.id);
      toast.success(`Task ${task.completed ? "marked as pending" : "completed"}!`);
      reload();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(task.id);
      toast.success("Task deleted successfully!");
      reload();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to delete task");
    }
  };

  const handleEdit = async () => {
    if (!editTitle.trim()) {
      toast.error("Task title is required");
      return;
    }

    try {
      setLoading(true);
      await updateTask(task.id, {
        title: editTitle,
        description: editDescription || undefined,
      });
      toast.success("Task updated successfully!");
      setIsEditing(false);
      reload();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update task");
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              onClick={cancelEdit}
              variant="outline"
              disabled={loading}
              className="flex items-center gap-2"
            >
              <X size={16} />
              Cancel
            </Button>
            <Button
              onClick={handleEdit}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <Check size={16} />
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 transition-all hover:shadow-lg ${
      task.completed ? "border-l-4 border-green-500" : "border-l-4 border-blue-500"
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {task.completed ? (
              <CheckCircle className="text-green-500" size={20} />
            ) : (
              <Clock className="text-blue-500" size={20} />
            )}
            <h3 className={`text-lg font-semibold ${
              task.completed ? "text-gray-500 line-through" : "text-gray-900"
            }`}>
              {task.title}
            </h3>
          </div>
          
          {task.description && (
            <p className={`text-sm mb-3 ${
              task.completed ? "text-gray-400" : "text-gray-600"
            }`}>
              {task.description}
            </p>
          )}
          
          <div className="text-xs text-gray-400">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={handleToggle}
            className={`p-2 rounded-lg transition-colors ${
              task.completed
                ? "bg-yellow-100 hover:bg-yellow-200 text-yellow-700"
                : "bg-green-100 hover:bg-green-200 text-green-700"
            }`}
            title={task.completed ? "Mark as pending" : "Mark as completed"}
          >
            {task.completed ? <Clock size={16} /> : <Check size={16} />}
          </button>

          <button
            onClick={() => setIsEditing(true)}
            className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
            title="Edit task"
          >
            <Edit2 size={16} />
          </button>

          <button
            onClick={handleDelete}
            className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
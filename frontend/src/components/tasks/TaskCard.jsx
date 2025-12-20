import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../../api/task.api";
import TaskForm from "./TaskForm";

const TaskCard = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    }
  });

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteMutation.mutate(task._id);
    }
  };

  if (isEditing) {
    return (
      <TaskForm
        task={task}
        onClose={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-1">
      <h3 className="font-cursive text-2xl font-bold text-gray-800 mb-2">{task.title}</h3>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description || "No description"}</p>
      {task.dueDate && (
        <p className="text-xs text-gray-500 mb-3 flex items-center">
          <span className="mr-1">📅</span>
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
        <div className="flex gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              task.priority === "Urgent"
                ? "bg-red-100 text-red-700"
                : task.priority === "High"
                ? "bg-orange-100 text-orange-700"
                : task.priority === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {task.priority}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              task.status === "Completed"
                ? "bg-green-100 text-green-700"
                : task.status === "In Progress"
                ? "bg-blue-100 text-blue-700"
                : task.status === "Review"
                ? "bg-purple-100 text-purple-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {task.status}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold hover:bg-indigo-200 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors disabled:opacity-50"
          >
            {deleteMutation.isPending ? "..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

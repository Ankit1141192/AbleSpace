import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { getTasks } from "../../api/task.api";
import TaskCard from "./TaskCard";
import { useSocket } from "../../hooks/useSocket";

const TaskList = () => {
  const queryClient = useQueryClient();
  const socket = useSocket();

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks
  });

  // 🔴 Real-time listeners
  useEffect(() => {
    if (!socket) return;

    socket.on("taskCreated", () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    socket.on("taskUpdated", () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    socket.on("taskDeleted", () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    return () => {
      socket.off("taskCreated");
      socket.off("taskUpdated");
      socket.off("taskDeleted");
    };
  }, [socket, queryClient]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white/60 backdrop-blur-md rounded-xl shadow-lg">
        <p className="text-gray-600 text-lg">No tasks found</p>
        <p className="text-gray-500 text-sm mt-2">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;

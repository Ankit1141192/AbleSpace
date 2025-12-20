import { useState } from "react";
import TaskList from "../components/tasks/TaskList";
import TaskForm from "../components/tasks/TaskForm";
import Navbar from "../components/layout/Navbar";

const Dashboard = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="font-cursive text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Manage your tasks efficiently</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {showForm ? "Cancel" : "+ Create Task"}
          </button>
        </div>
        {showForm && (
          <div className="mb-6">
            <TaskForm onClose={() => setShowForm(false)} />
          </div>
        )}
        <TaskList />
      </div>
    </div>
  );
};

export default Dashboard;

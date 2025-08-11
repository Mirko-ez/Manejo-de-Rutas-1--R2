import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { initialTasks } from "./data/tasks";
import Home from "./pages/Home";
import TaskDetail from "./pages/TaskDetail";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import NavBar from "./components/NavBar";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks(prev => [...prev, { ...newTask, id: Date.now() }]);
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const updateTask = (id, updatedTask) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, ...updatedTask } : task));
  };

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home tasks={tasks} deleteTask={deleteTask} />} />
        <Route path="/task/:id" element={<TaskDetail tasks={tasks} deleteTask={deleteTask} />} />
        <Route path="/create" element={<CreateTask addTask={addTask} />} />
        <Route path="/edit/:id" element={<EditTask tasks={tasks} updateTask={updateTask} />} />
      </Routes>
    </Router>
  );
}

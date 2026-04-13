import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useTasks = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error("useTasks must be used within StudyProvider");

  const { tasks, setTasks, uuid } = context;

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: uuid(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) => 
      prev.map(task => task.id === id ? { ...task, ...updates } : task)
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter(task => task.id !== id));
  };

  const getTaskById = (id) => tasks.find(t => t.id === id);

  return { tasks, addTask, updateTask, deleteTask, getTaskById };
};

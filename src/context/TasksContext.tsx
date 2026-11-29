import { createContext, useContext, useState, type ReactNode } from "react";
import { tasks as initialTasks, type Task } from "../data/tasks";

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string) => void;
  removeTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      date: new Date().toISOString().split('T')[0],
      place: 'Unknown',
      room: 'Unknown',
    };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <TasksContext.Provider value={{ tasks: tasks, addTask, removeTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const ctx = useContext(TasksContext);
  if (ctx === undefined) {
    throw new Error("useTasks must be used inside a <TasksProvider>");
  }
  return ctx;
}
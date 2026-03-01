"use client";

import { useEffect, useState } from "react";
import { fetchTasks } from "@/services/task.service";
import { Task } from "@/types/task.types";

export const useTasks = (page: number, status?: string, search?: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const load = async () => {
    const data = await fetchTasks(page, 10, status, search);
    setTasks(data);
  };

  useEffect(() => {
    load();
  }, [page, status, search]);

  return { tasks, reload: load };
};
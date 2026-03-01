import api from "./api";

export const fetchTasks = async (
  page = 1,
  limit = 10,
  status?: string,
  search?: string
) => {
  const res = await api.get("/tasks", {
    params: { page, limit, status, search },
  });

  return res.data;
};

export const createTask = async (title: string, description?: string) => {
  return api.post("/tasks", { title, description });
};

export const updateTask = async (
  id: string,
  data: { title?: string; description?: string }
) => {
  return api.patch(`/tasks/${id}`, data);
};

export const deleteTask = async (id: string) => {
  return api.delete(`/tasks/${id}`);
};

export const toggleTask = async (id: string) => {
  return api.patch(`/tasks/${id}/toggle`);
};
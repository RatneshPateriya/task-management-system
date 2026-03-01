import { Response } from "express";
import { prisma } from "../server";
import { AuthRequest } from "../middleware/auth.middleware";

export const getTasks = async (req: AuthRequest, res: Response) => {
  const { page = "1", limit = "10", status, search } = req.query;

  const pageNum = parseInt((Array.isArray(page) ? page[0] : page) as string);
  const limitNum = parseInt((Array.isArray(limit) ? limit[0] : limit) as string);
  const statusValue = Array.isArray(status) ? status[0] : status;
  const searchValue = Array.isArray(search) ? search[0] : search;

  const tasks = await prisma.task.findMany({
    where: {
      userId: req.userId,
      ...(statusValue && { completed: statusValue === "true" }),
      ...(searchValue && {
        title: { contains: searchValue as string, mode: "insensitive" },
      }),
    },
    skip: (pageNum - 1) * limitNum,
    take: limitNum,
    orderBy: { createdAt: "desc" },
  });

  res.json(tasks);
};

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, description } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      userId: req.userId!,
    },
  });

  res.status(201).json(task);
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const task = await prisma.task.updateMany({
    where: { 
      id: Array.isArray(id) ? id[0] : id, 
      userId: req.userId 
    },
    data: { title, description, completed },
  });

  if (!task.count)
    return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Updated" });
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const task = await prisma.task.deleteMany({
    where: { 
      id: Array.isArray(id) ? id[0] : id, 
      userId: req.userId 
    },
  });

  if (!task.count)
    return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Deleted" });
};

export const toggleTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const task = await prisma.task.findFirst({
    where: { 
      id: Array.isArray(id) ? id[0] : id, 
      userId: req.userId 
    },
  });

  if (!task)
    return res.status(404).json({ message: "Task not found" });

  const updated = await prisma.task.update({
    where: { id: Array.isArray(id) ? id[0] : id },
    data: { completed: !task.completed },
  });

  res.json(updated);
};
// src/server/queries.ts — Node.js 后端查询逻辑
// Wasp 自动生成类型安全的 RPC 层，前后端共享类型

import { type Task } from "./schema.js";

// ============================================================
//  查询：获取所有任务
// ============================================================
export const getTasks = async (_args: unknown, context: { user: { id: number } }) => {
  // Wasp 自动注入 user上下文，无需手动鉴权
  const tasks = await context.entities.Task.findMany({
    where: { userId: context.user.id },
    orderBy: { createdAt: "desc" },
  });
  return tasks;
};

// ============================================================
//  操作：创建新任务
// ============================================================
export const createTask = async (
  args: { description: string },
  context: { user: { id: number } }
) => {
  const task = await context.entities.Task.create({
    data: {
      description: args.description,
      isDone: false,
      userId: context.user.id,
    },
  });
  return task;
};

// ============================================================
//  操作：切换任务完成状态
// ============================================================
export const toggleTask = async (
  args: { id: number },
  context: { user: { id: number } }
) => {
  const task = await context.entities.Task.findUnique({
    where: { id: args.id },
  });

  if (!task || task.userId !== context.user.id) {
    throw new Error("Task not found or unauthorized");
  }

  return await context.entities.Task.update({
    where: { id: args.id },
    data: { isDone: !task.isDone },
  });
};

// ============================================================
//  操作：删除任务
// ============================================================
export const deleteTask = async (
  args: { id: number },
  context: { user: { id: number } }
) => {
  const task = await context.entities.Task.findUnique({
    where: { id: args.id },
  });

  if (!task || task.userId !== context.user.id) {
    throw new Error("Task not found or unauthorized");
  }

  await context.entities.Task.delete({
    where: { id: args.id },
  });

  return { success: true };
};
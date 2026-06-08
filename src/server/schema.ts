// src/server/schema.ts —共享类型定义
// Wasp 基于 Prisma schema 自动生成类型，此文件用于 TypeScript 类型提示

export interface User {
  id: number;
  email: string;
  createdAt: Date;
}

export interface Task {
  id: number;
  description: string;
  isDone: boolean;
  createdAt: Date;
  userId: number;
}
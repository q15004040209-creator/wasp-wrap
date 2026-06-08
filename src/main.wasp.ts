// main.wasp.ts — Wasp 应用主规范文件
// Wasp 框架的核心配置文件，声明式地描述整个应用的结构和行为

import { app, page, route, query } from "@wasp.sh/spec";
import { MainPage } from "./src/MainPage" with { type: "ref" };
import { DashboardPage } from "./src/DashboardPage" with { type: "ref" };
import { LoginPage } from "./src/LoginPage" with { type: "ref" };
import { getTasks, createTask, toggleTask, deleteTask } from "./src/server/queries" with { type: "ref" };
import type { Task, User } from "./src/server/schema" with { type: "ref" };

// ============================================================
//  应用主入口
// ============================================================
export default app({
  name: "TodoApp",
  title: "TODO App — Powered by Wasp",
  wasp: { version: "^0.24.0" },

  // HTML head 配置
  head: [
    "<link rel='icon' href='/favicon.ico' />",
    "<meta name='description' content='A full-stack TODO app built with Wasp' />",
  ],

  // ============================================================
  //  认证配置 — 开箱即用的完整认证流程
  // ============================================================
  auth: {
    userEntity: "User",

    methods: {
      //邮箱密码认证
      email: {
        // 使用 Wasp 内置的 email 认证路由
        userSignupFields: [],
      },
      // Google OAuth 认证
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      },
    },

    // 认证失败时重定向
    onAuthFailedRedirectTo: "/login",
  },

  // ============================================================
  // 页面路由配置
  // ============================================================
  decls: [
    // 首页 — 公开
    route("RootRoute", "/", page(MainPage)),

    // 登录页 — 公开
    route("LoginRoute", "/login", page(LoginPage)),

    // 控制台 — 需要登录
    route(
      "DashboardRoute",
      "/dashboard",
      page(DashboardPage, {
        authRequired: true,
      })
    ),

    // ============================================================
    //  数据查询配置
    //  Wasp 自动生成类型安全的 RPC 层
    // ============================================================
    query(getTasks, {
      entities: { Task: { select: { id: true, description: true, isDone: true } } },
    }),

    query(createTask, {
      entities: { Task: { select: { id: true, description: true, isDone: true } } },
    }),

    query(toggleTask, {
      entities: { Task: { select: { id: true, description: true, isDone: true } } },
    }),

    query(deleteTask, {
      entities: { Task: { select: { id: true } } },
    }),
  ],
});
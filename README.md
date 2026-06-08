# wasp-wrap

> **Wasp 全栈 Web 框架封装** — 用 React + Node.js 以最快方式构建全栈 Web 应用

[English](#english) | 中文

---

## 🎯 项目简介

**Wasp**（Web Application Specification）是一个类似 Rails 的全栈框架，用于 React、Node.js 和 Prisma。
用极少的声明式代码描述你的应用，一个 CLI 命令即可完成构建和部署！

本封装项目（`wasp-wrap`）对 Wasp框架进行了结构化整理，提供快速上手模板和示例代码。

---

## ⭐ 核心特性

| 特性 | 说明 |
|------|------|
| 🚀 **快速启动** | 用少量声明式代码即可创建可部署的生产级 Web 应用 |
| 🔥 **零样板代码** | 抽象掉复杂全栈功能，大幅减少样板代码，降低维护成本 |
|🔓 **无厂商锁定** | 可部署到任意平台，完全掌控代码 |
| 🤖 **AI 友好** | 高层次规范 + 内置全栈功能，AI Agent 更容易理解和生成代码 |
| 🔐 **开箱即用的认证** | 内置完整全栈认证（Email/Google/OAuth） |
| 📡 **类型安全 RPC** | 前后端类型自动共享 |
| 📧 **邮件发送** | 内置邮件发送支持 |
| ⚙️ **后台任务** | 支持 Jobs 定时任务 |
| 📦 **简化部署** | 一键部署到多种平台 |

---

##🛠️ 技术栈

- **前端**：React + TanStack Query
- **后端**：Node.js + Express.js
- **数据库**：Prisma ORM
- **DSL**：Wasp 领域特定语言（`.wasp.ts`）

---

## 📦 安装

```bash
npm i -g @wasp.sh/wasp-cli@latest
```

---

##🚀 快速开始

### 1. 创建新项目

```bash
wasp new my-app
cd my-app
```

### 2. 启动开发服务器

```bash
wasp start
```

### 3. 访问

打开浏览器访问 `http://localhost:3000`

---

## 📁 项目结构

```
my-app/
├── main.wasp.ts        # 应用主规范文件（声明式配置）
├── schema.prisma       # 数据库 schema
├── src/
│   ├── client/         # React 前端代码
│   │   ├── pages/ # 页面组件
│   │   └── query.ts # 客户端查询
│   └── server/
│       ├── queries.ts # Node.js 端查询逻辑
│       └── actions.ts  # Node.js 端操作逻辑
└── .wasp/              # Wasp 编译器输出（自动生成，勿手动修改）
```

---

## 📝 示例代码

### main.wasp.ts

```ts
import { app, page, route } from "@wasp.sh/spec";
import { MainPage } from "./src/MainPage" with { type: "ref" };
import { DashboardPage } from "./src/DashboardPage" with { type: "ref" };
import { getTasks } from "./src/server/queries" with { type: "ref" };

export default app({
  name: "TodoApp",
  title: "TODO App",
  wasp: { version: "^0.24.0" },
  head: ["<link rel='icon' href='/favicon.ico' />"],
  auth: {
    userEntity: "User",
    methods: {
      email: {},
      google: {},
    },
    onAuthFailedRedirectTo: "/login",
  },
  decls: [
    route("RootRoute", "/", page(MainPage)),
    route("DashboardRoute", "/dashboard", page(DashboardPage, { authRequired: true })),
    query(getTasks, { entities: ["Task"] }),
  ],
});
```

### schema.prisma

```prisma
model Task {
  id          Int     @id @default(autoincrement())
  description String
  isDone      Boolean @default(false)
}

model User {
  id       Int @id @default(autoincrement())
  email    String @unique
  password String
}
```

---

## 📚 资源链接

| 资源 | 链接 |
|------|------|
| 🌐 官网 | https://wasp.sh |
| 📖 文档 | https://wasp.sh/docs |
| 💬 Discord | https://discord.gg/rzdnErX |
|🐦 Twitter | https://x.com/WaspLang |
| 📺 YouTube | https://www.youtube.com/@wasplang |
| 🐙 GitHub | https://github.com/wasp-lang/wasp |

---

## 📄 许可证

本项目基于 MIT 许可证开源。主项目 [wasp-lang/wasp](https://github.com/wasp-lang/wasp) 采用 MIT 许可证。

---

# English

# wasp-wrap

> **Wasp Full-Stack Web Framework Wrapper** — The fastest way to build full-stack web apps with React & Node.js

**Wasp** (Web Application Specification) is a Rails-like framework for React, Node.js, and Prisma.
Build your app in a day and deploy it with a single CLI command!

##⭐ Key Features

- 🚀 **Quick Start** — Create and deploy a production-ready app with minimal declarative code
- 🔥 **No Boilerplate** — Abstracts complex full-stack features, less code to maintain
- 🔓 **No Lock-in** — Deploy anywhere, full control over your code
- 🤖 **AI-Friendly** — High-level spec gives AI agents clear structure and guardrails
- 🔐 **Full-Stack Auth** — Built-in authentication (Email/Google/OAuth)
- 📡 **Type-Safe RPC** — Auto-shared types between client and server
- 📧 **Email Sending** — Built-in email support
- ⚙️ **Background Jobs** — Built-in job scheduling
- 📦 **Simple Deployment** — One-command deployment

##🛠️ Tech Stack

- **Frontend**: React + TanStack Query
- **Backend**: Node.js + Express.js
- **Database**: Prisma ORM
- **DSL**: Wasp (`.wasp.ts`)

## 📦 Install

```bash
npm i -g @wasp.sh/wasp-cli@latest
```

## 🚀 Quick Start

```bash
wasp new my-app
cd my-app
wasp start
```

## 📚 Resources

| Resource | Link |
|---------|------|
| 🌐 Website | https://wasp.sh |
| 📖 Docs | https://wasp.sh/docs |
| 💬 Discord | https://discord.gg/rzdnErX |
| 🐙 GitHub | https://github.com/wasp-lang/wasp |

## 📄 License

MIT License — see [wasp-lang/wasp](https://github.com/wasp-lang/wasp)
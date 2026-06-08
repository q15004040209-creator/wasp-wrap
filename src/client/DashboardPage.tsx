// src/client/DashboardPage.tsx — React 控制台页面（需要登录）
// Wasp 自动注入 user上下文，无需手动获取当前用户

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Task {
  id: number;
  description: string;
  isDone: boolean;
}

// Wasp 通过类型安全的 RPC 调用后端 query
// import { getTasks, createTask, toggleTask, deleteTask } from "@wasp/sdk/operations";

export function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(false);

  // 模拟 Wasp query 调用
  // 实际使用中：const tasks = useQuery(getTasks);
  useEffect(() => {
    // Wasp 会自动处理 loading / error / data
    setTasks([
      { id: 1, description: "学习 Wasp 框架", isDone: false },
      { id: 2, description: "构建 TodoApp", isDone: true },
    ]);
  }, []);

  const handleAddTask = async () => {
    if (!newTask.trim()) return;
    setLoading(true);
    // 实际：await useQuery(createTask, { description: newTask });
    setTasks([...tasks, { id: Date.now(), description: newTask, isDone: false }]);
    setNewTask("");
    setLoading(false);
  };

  const handleToggle = (id: number) => {
    // 实际：await useQuery(toggleTask, { id });
    setTasks(tasks.map(t => t.id === id ? { ...t, isDone: !t.isDone } : t));
  };

  const handleDelete = (id: number) => {
    // 实际：await useQuery(deleteTask, { id });
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", padding: "2rem" }}>
      {/* 头部 */}
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>
              📋 我的任务
            </h1>
            <p style={{ color: "#666", marginTop: "0.25rem", fontSize: "0.9rem" }}>
              {tasks.filter(t => t.isDone).length} / {tasks.length} 已完成
            </p>
          </div>
          <button
            onClick={() => {
              // Wasp 内置 logout
              console.log("Logout");
            }}
            style={{
              padding: "0.5rem 1rem",
              background: "white",
              border: "1px solid #ddd",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.875rem",
              color: "#666",
            }}
          >
            退出登录
          </button>
        </div>

        {/* 添加任务 */}
        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem" }}>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
            placeholder="输入新任务，按 Enter 添加..."
            style={{
              flex: 1,
              padding: "0.875rem 1rem",
              border: "2px solid #e0e0e0",
              borderRadius: "10px",
              fontSize: "1rem",
              outline: "none",
              transition: "border-color 0.2s",
            }}
          />
          <button
            onClick={handleAddTask}
            disabled={loading || !newTask.trim()}
            style={{
              padding: "0.875rem 1.5rem",
              background: loading ? "#ccc" : "#ff6b35",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.2s",
            }}
          >
            添加
          </button>
        </div>

        {/* 任务列表 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {tasks.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#999" }}>
              <p style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📭</p>
              <p>暂无任务，添加一个吧！</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem 1.25rem",
                  background: "white",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  transition: "all0.2s",
                }}
              >
                {/* 复选框 */}
                <button
                  onClick={() => handleToggle(task.id)}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: `2px solid ${task.isDone ? "#4caf50" : "#ddd"}`,
                    background: task.isDone ? "#4caf50" : "transparent",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.2s",
                  }}
                >
                  {task.isDone &&<span style={{ color: "white", fontSize: "0.75rem" }}>✓</span>}
                </button>

                {/* 任务描述 */}
                <span
                  style={{
                    flex: 1,
                    textDecoration: task.isDone ? "line-through" : "none",
                    color: task.isDone ? "#aaa" : "#333",
                    fontSize: "1rem",
                    transition: "all 0.2s",
                  }}
                >
                  {task.description}
                </span>

                {/* 删除按钮 */}
                <button
                  onClick={() => handleDelete(task.id)}
                  style={{
                    padding: "0.375rem 0.75rem",
                    background: "#fff0f0",
                    color: "#e53935",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    transition: "background 0.2s",
                  }}
                >
                  删除
                </button>
              </div>
            ))
          )}
        </div>

        {/* 底部 */}
        <div style={{ marginTop: "3rem", textAlign: "center", color: "#bbb", fontSize: "0.8rem" }}>
          <p>🐝 由 Wasp 框架驱动 · React + Node.js + Prisma</p>
        </div>
      </div>
    </div>
  );
}
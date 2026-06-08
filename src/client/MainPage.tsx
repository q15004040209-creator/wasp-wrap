// src/client/MainPage.tsx — React 首页组件
// Wasp 使用标准的 React 组件，通过 with { type: "ref" } 引用

import { useState } from "react";
import { Link } from "react-router-dom";

export function MainPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ background: "white", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#ff6b35", margin: 0 }}>🐝 Wasp TodoApp</h1>
          <p style={{ color: "#666", marginTop: "0.5rem" }}>用最少的代码构建全栈应用</p>
        </div>

        {/* 登录表单 */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Wasp 内置认证，这里可以调用 wasp.auth.login(email, password)
            console.log("Login:", { email, password });
          }}
        >
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#333" }}>
              邮箱
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "1rem",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#333" }}>
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "1rem",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "0.875rem",
              background: "#ff6b35",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            登录 / 注册
          </button>
        </form>

        {/* 分隔符 */}
        <div style={{ display: "flex", alignItems: "center", margin: "1.5rem 0", gap: "1rem" }}>
          <div style={{ flex: 1, height: "1px", background: "#eee" }} />
          <span style={{ color: "#999", fontSize: "0.875rem" }}>或者</span>
          <div style={{ flex: 1, height: "1px", background: "#eee" }} />
        </div>

        {/* Google 登录 */}
        <button
          onClick={() => {
            // Wasp 内置 Google OAuth
            console.log("Google OAuth");
          }}
          style={{
            width: "100%",
            padding: "0.875rem",
            background: "white",
            color: "#333",
            border: "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.536.16-4.53z"/>
          </svg>
          使用 Google 登录
        </button>

        {/* 特性展示 */}
        <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #eee" }}>
          <p style={{ fontSize: "0.75rem", color: "#999", textAlign: "center", marginBottom: "1rem" }}>
            基于 Wasp框架构建 —零样板 · 全栈认证 · AI 友好
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
            {[
              { icon: "🔥", text: "零样板代码" },
              { icon: "🔐", text: "内置认证" },
              { icon: "🤖", text: "AI 友好" },
              { icon: "⚡", text: "一键部署" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  padding: "0.5rem",
                  background: "#f9f9f9",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  textAlign: "center",
                  color: "#555",
                }}
              >
                {icon} {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
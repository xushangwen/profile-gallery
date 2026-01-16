# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

摄影师作品集网站，模拟 macOS 桌面交互体验，支持 CoverFlow 3D 翻书式作品展示。

## 技术栈

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion（动画）
- Swiper（图片轮播）
- Zustand（状态管理）

## 常用命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 生产预览
npm run start

# 代码检查
npm run lint
```

## 架构

```
src/
├── app/              # Next.js App Router 路由
├── components/
│   ├── ui/          # 基础 UI（Button, WindowFrame 等）
│   └── layout/      # 布局组件（Desktop, Dock, MenuBar）
├── data/            # 作品集静态数据
├── types/           # TypeScript 类型定义
├── hooks/           # 自定义 Hooks（useWindowDrag, useKeyboard 等）
├── store/           # Zustand store（窗口状态、拖拽状态）
└── lib/             # 工具函数（cn, 图片预加载等）
```

## 核心模块

**窗口系统**: WindowFrame 组件处理拖拽/缩放/最小化/最大化，Zustand 管理窗口层级（z-index）

**Dock 栏**: 底部固定 + 毛玻璃效果，图标悬停放大动画

**CoverFlow**: CSS 3D transforms + Framer Motion 实现翻书效果

**状态管理**:
```typescript
interface AppState {
  windows: Record<string, WindowState>;
  activeWindow: string | null;
  dockApps: DockApp[];
  desktopIcons: DesktopIcon[];
}
```

## 键盘快捷键

- ESC: 退出全屏
- 方向键: 切换图片
- Cmd+W: 关闭窗口
- Cmd+M: 最小化窗口

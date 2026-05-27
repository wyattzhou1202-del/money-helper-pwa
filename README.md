# 存钱助手 PWA

轻量级个人存钱与资金管理 PWA 项目，基于 React + Vite + TailwindCSS。

## 结构说明

- `src/`
  - `App.tsx`: 主应用页面切换逻辑
  - `main.tsx`: React 入口
  - `components/`: 通用 UI 组件
  - `pages/`: Dashboard、添加记录、统计、定投、设置页面
  - `lib/`: 本地存储与工具函数
  - `data/`: 默认初始数据
  - `types.ts`: 类型定义
- `public/`: PWA 资源文件
- `vite.config.ts`: Vite + PWA 配置
- `tailwind.config.js`: Tailwind 配置

## 安装步骤

1. 安装 Node.js（建议 18+）。
2. 在项目根目录运行：
   ```bash
   npm install
   ```

## 本地运行

```bash
npm run dev
```

浏览器访问 `http://localhost:5173`。

## 构建发布

```bash
npm run build
```

## 功能已实现

- Dashboard 首页
- 添加记录页
- 统计页面（图表展示）
- 定投页面
- 设置页面
- 本地 `localStorage` 保存数据
- PWA 清单与 service worker 配置
- ICS 导出提醒预留功能

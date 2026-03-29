# apps/web

`apps/web` 是 `AI-co` 的前端控制台。

## 目标

承载以下核心页面：

- `Dashboard`
- `会议室`
- `Inbox`
- `Goals`
- `Tasks`
- `Agents`
- `Org`

## 第一版重点

优先实现：

1. 左侧双栏骨架
2. `Dashboard`
3. `会议室`
4. `Org`

## 依赖

- `packages/shared-types`
- `packages/sdk`
- `packages/ui`

## 当前状态

当前目录已完成第一版前端骨架：

- `Next.js + TypeScript` 初始化文件
- 左侧双栏应用壳
- `Dashboard`
- `会议室`
- `Org`
- 其他一级入口占位页
- 已接入 `packages/shared-types`
- 已支持 `npm run dev:web`
- 已通过 `Next.js build`

## 下一步建议

1. 安装依赖后运行 `npm run dev:web`
2. 继续把页面数据从 mock 逐步切到真实 API
3. 把会议室右栏和结构化输入区继续做细

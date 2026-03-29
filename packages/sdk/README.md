# packages/sdk

`packages/sdk` 用于封装前端对控制平面 API 的调用。

## 第一版职责

- Dashboard 接口调用
- MeetingRoom 接口调用
- Org 接口调用
- Goals / Tasks / Agents 基础接口调用

## 目标

让 `apps/web` 不直接散落大量 fetch 逻辑。


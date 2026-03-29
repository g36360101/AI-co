# packages/shared-types

`packages/shared-types` 用于统一前后端共享的数据结构和接口类型。

## 第一版建议包含

- Dashboard 返回类型
- MeetingRoom 详情与时间线类型
- Org 组织树与策略类型
- Goal / Task / Agent 基础类型
- Review / Approval / Decision 类型
- HarnessRun 与内部编排接口类型

## 目标

避免：

- 前端手写一套类型
- 后端再写另一套类型
- 文档、接口、页面三者逐渐漂移

## 当前状态

当前已落下：

- `package.json`
- `tsconfig.json`
- `src/index.ts`

下一步建议：

1. 让 `apps/api` 开始引用这些类型
2. 后续让 `apps/web` 直接复用同一套响应结构

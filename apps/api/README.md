# apps/api

`apps/api` 是 `AI-co` 的控制平面后端。

## 目标

负责：

- 公司、目标、项目、任务、Agent 等核心对象 API
- Dashboard 聚合接口
- 会议室接口
- Org 组织与通信规则接口
- 审核、审批、审计接口

## 第一版重点

优先实现：

1. `Dashboard` 聚合接口
2. `MeetingRoom` 列表、详情、时间线、动作接口
3. `Org` 组织树和通信规则接口
4. `Goals / Tasks` 基础接口

## 依赖

- `packages/db`
- `packages/shared-types`

## 当前状态

当前目录已完成第一版轻骨架：

- `Fastify + TypeScript` 基础运行结构
- `/health` 健康检查
- `dashboard / meeting-rooms / org / goals / tasks / agents / inbox` 路由分组
- `internal harness-runs` 编排接口
- 基于 demo data 的 mock 响应

下一步建议：

1. 接入 `packages/db`
2. 用真实查询替换 `demo-data`
3. 把请求和响应类型抽到 `packages/shared-types`

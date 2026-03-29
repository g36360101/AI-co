# packages/db

`packages/db` 用于承载数据库 schema、migration、seed 和查询辅助层。

## 第一版职责

- 落数据库表定义
- 管理 migration
- 提供 seed 数据
- 封装常用查询

## 首批重点对象

- `companies`
- `roles`
- `agents`
- `goals`
- `projects`
- `meeting_rooms`
- `room_participants`
- `messages`
- `room_events`
- `tasks`
- `reports`
- `reviews`
- `approvals`
- `artifacts`
- `decision_records`
- `audit_events`
- `communication_policies`

## 参考文档

- `/Users/lwl/Agent/AI-co/docs/schema-draft.md`
- `/Users/lwl/Agent/AI-co/docs/database-schema-plan.md`

## 当前骨架

- `migrations/0001_initial_schema.sql`
- `seeds/0001_demo_seed.sql`
- `src/`

## 当前代码结构

- `src/client.ts`
- `src/dashboard-repository.ts`
- `src/index.ts`

## 当前策略

当前先使用 `SQL-first` 方式建立稳定的结构基线，不提前绑定具体 ORM。

同时，查询层采用轻量 `repository` 方式，先服务 `apps/api` 的真实读接口。

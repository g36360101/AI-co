# Local Development

## 目的

这份文档用于说明 `AI-co` 当前阶段的本地开发方式。

当前项目还处在初始化阶段，所以这份说明强调：

- 最小可启动路径
- 当前哪些部分已经能跑
- 下一步怎么接数据库

---

## 当前可用模块

当前已经有初始骨架的模块：

- `apps/web`
- `apps/api`
- `packages/shared-types`
- `packages/db`

其中：

- `apps/web` 已有 `Next.js + App Router` 前端骨架
- `apps/api` 已有 `Fastify + TypeScript` 基础结构
- `packages/shared-types` 已有首批共享类型
- `packages/db` 已有 SQL migration 和 demo seed

---

## 当前工作区约定

根目录使用 `npm workspaces`。

当前已声明的 workspace 包括：

- `apps/*`
- `packages/*`

---

## 第一步：安装依赖

在仓库根目录执行：

```bash
npm install
```

说明：

- 这会安装当前 workspace 中已声明的依赖
- 目前 `apps/web`、`apps/api`、`packages/shared-types`、`packages/db` 都已接入 workspace
- `apps/harness-py` 仍未进入依赖初始化阶段

---

## 第二步：启动 Web 与 API

前端开发：

```bash
npm run dev:web
```

当前前端已具备：

- 左侧 `Company Rail + Workspace Navigation` 双栏骨架
- `Dashboard`
- `会议室`
- `Org`
- 其他一级入口占位页

前端检查命令：

```bash
npm run check:web
```

---

## 第三步：启动 API

在仓库根目录执行：

```bash
npm run dev:api
```

默认环境变量：

- `PORT=3001`
- `HOST=0.0.0.0`

当前可用入口：

- `GET /health`
- `GET /api/dashboard/overview`
- `GET /api/meeting-rooms`
- `GET /api/org/roles`
- `POST /api/internal/harness-runs`

说明：

- `Dashboard / MeetingRooms / Org` 已支持数据库优先查询，失败时回退 mock data
- 路由、service、shared types 和 Harness 入口已经成型

---

## 第四步：类型检查

在仓库根目录执行：

```bash
npm run check:types
npm run check:api
npm run check:web
```

---

## 数据库现状

当前数据库层还没有接入运行时连接，但已经具备基线文件：

- [0001_initial_schema.sql](/Users/lwl/Agent/AI-co/packages/db/migrations/0001_initial_schema.sql)
- [0001_demo_seed.sql](/Users/lwl/Agent/AI-co/packages/db/seeds/0001_demo_seed.sql)
- [run-sql-file.mjs](/Users/lwl/Agent/AI-co/scripts/db/run-sql-file.mjs)
- [migrate.mjs](/Users/lwl/Agent/AI-co/scripts/db/migrate.mjs)
- [seed.mjs](/Users/lwl/Agent/AI-co/scripts/db/seed.mjs)

当前机器如果已经具备 PostgreSQL 且设置了 `DATABASE_URL`，可以执行：

```bash
npm run db:migrate
npm run db:seed
```

然后再启动：

```bash
npm run dev:api
```

### 当前阻塞说明

在这台机器上，我已经检查过：

- 没有 `postgres`
- 没有 `psql`
- 没有 `initdb`
- 没有 `docker`
- 没有 `brew`
- 没有现成的 `DATABASE_URL`

所以当前还不能完成“真实 PostgreSQL 链路验证”，但执行脚手架已经补好。

---

## 下一步数据库接入顺序

建议按下面顺序把 mock 数据替换为真实查询：

1. `Dashboard`
2. `Meeting Rooms`
3. `Org Policies`
4. `Harness Runs`

原因：

- 这 4 组最能验证当前规划是否成立
- 也最直接服务后续前端首页和会议室页面

---

## 当前建议

如果继续推进，我建议下一步做：

1. 启动 `apps/web` 和 `apps/api`
2. 用前端页面实际消费现有 API
3. 把前端剩余 mock 数据逐步切到真实接口
4. 继续接通 `Harness Runs`

# packages/db/src

这里后续用于承载 ORM schema、查询辅助函数和 seed 装配逻辑。

当前阶段先采用：

- `migrations/` 放 SQL 基线
- `seeds/` 放最小演示数据

等技术栈冻结后，再把这些结构转成对应的 `Drizzle` 或 `Prisma` 定义。


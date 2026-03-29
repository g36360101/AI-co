# apps/harness-py

`apps/harness-py` 是 `AI-co` 的 `Agent Harness` 执行层。

## 目标

负责：

- Manager Agent 流程
- Worker Agent 流程
- tools / skills / sandbox
- artifact 生成
- 后续 memory 挂接

## 第一版定位

第一版不抢在控制平面之前深入实现。

建议顺序：

1. 先稳定 `packages/db`
2. 再稳定 `apps/api`
3. 最后接入 `harness-py`

## 当前状态

当前目录仅作为骨架占位，等待正式初始化 Python 工程。


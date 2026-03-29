# Reference Study: autoresearch vs HyperAgents

## 目的

这份笔记用于总结两个参考项目对 `AI-co` 的启发：

- `references/autoresearch`
- `references/HyperAgents`

重点不是复述实现细节，而是回答三个问题：

1. 它们各自解决的核心问题是什么
2. 哪些思想适合吸收到 `AI-co`
3. 哪些部分不应该直接照搬

---

## 一、autoresearch 在做什么

`autoresearch` 的核心不是“多 Agent 系统”，而是一个极度收敛的自主研究循环。

从 [README.md](/Users/lwl/Agent/AI-co/references/autoresearch/README.md) 和 [program.md](/Users/lwl/Agent/AI-co/references/autoresearch/program.md) 看，它的设计重点是：

- 只允许 agent 修改一个核心文件：`train.py`
- 人类不直接改训练代码，而是改 `program.md`
- 每次实验都有固定预算：5 分钟
- 有单一清晰目标：`val_bpb` 越低越好
- 每轮实验都是严格的 `修改 -> 运行 -> 评估 -> keep/discard`

### autoresearch 最值得注意的思想

1. **组织代码化**
   - 人类写的不是具体实现，而是研究组织的操作规程
   - `program.md` 实际上是“研究组织的 runtime policy”

2. **极限收敛作用域**
   - agent 可操作的范围非常小
   - 这让自治变得可控、可评估、可比较

3. **固定预算 + 固定指标**
   - 每次实验时长固定，评价指标固定
   - 所以每次迭代都是直接可比的

4. **不可暂停的持续循环**
   - 一旦进入实验循环，agent 不再等待人类确认
   - 这是一个明确的“自主研究 worker”模型

### autoresearch 对 AI-co 的启发

最适合吸收进 `AI-co` 的不是训练代码，而是下面这套产品思想：

- `会议室 / Org / Policy` 其实也可以像 `program.md` 一样，成为“组织运行代码”
- 每个 `Goal` 最好有清晰的成功指标和有限预算，不要无限开放
- 每个 `HarnessRun` 都应该进入明确的 `propose -> run -> evaluate -> keep/discard` 循环
- `AI-co` 后续可以把“持续运行的工作流”抽象成一种 `Program` 或 `Operating Procedure`

### autoresearch 不该直接照搬的地方

- 它的环境高度单一，`AI-co` 则是多对象、多角色、多页面系统
- 它对人类交互几乎极简，`AI-co` 需要更强的治理、可见性和介入能力
- 它默认持续无限运行，但 `AI-co` 不能轻易把这种 autonomy 暴露给所有场景

结论：

> `autoresearch` 更像是 `AI-co` 未来“自治工作循环”模块的灵感来源，而不是整体产品形态模板。

---

## 二、HyperAgents 在做什么

`HyperAgents` 的目标更大，它在做“可对任意可计算任务进行自我改进的 agent 系统”。

从 [README.md](/Users/lwl/Agent/AI-co/references/HyperAgents/README.md)、[generate_loop.py](/Users/lwl/Agent/AI-co/references/HyperAgents/generate_loop.py)、[meta_agent.py](/Users/lwl/Agent/AI-co/references/HyperAgents/meta_agent.py)、[task_agent.py](/Users/lwl/Agent/AI-co/references/HyperAgents/task_agent.py)、[domains/harness.py](/Users/lwl/Agent/AI-co/references/HyperAgents/domains/harness.py) 可以看到，它的核心是：

- 区分 `TaskAgent` 和 `MetaAgent`
- 用 patch/diff 作为 agent 产物
- 在 domain-specific harness 中评估 agent 表现
- 用 Docker 隔离执行环境
- 维护 lineage / archive / parent selection
- 不只是解决任务，还在迭代“解题 agent 本身”

### HyperAgents 最值得注意的思想

1. **任务 agent 和元 agent 分层**
   - `TaskAgent` 解决具体问题
   - `MetaAgent` 修改整个 agent 系统
   - 这是非常清晰的双层结构

2. **Patch 是一等产物**
   - agent 不直接覆盖“最终答案”
   - 它输出 patch，再由 harness 评估 patch 效果

3. **Harness 先于产品**
   - 它真正的核心不是 UI，而是评测和运行基础设施
   - domain harness 决定了 agent 是否真的可比较、可进化

4. **容器化安全边界**
   - 对不可信代码执行高度依赖 Docker
   - 这是现实世界 agent 执行系统必须具备的工程观

5. **谱系和父节点选择**
   - 它不是简单线性迭代
   - 系统会保留历史、比较分支、选择下一代父节点

### HyperAgents 对 AI-co 的启发

它对 `AI-co` 的启发比 `autoresearch` 更工程化，尤其体现在执行层：

1. **`HarnessRun` 应成为一等对象**
   - 不是“任务附属状态”
   - 而是可追踪、可评估、可回放的执行实体

2. **Patch / artifact / report 要形成闭环**
   - agent 输出不应只是一段消息
   - 应明确区分：
     - 文字说明
     - 结构化报告
     - 代码或文件产物
     - patch/diff

3. **控制平面和执行平面要硬分层**
   - `AI-co` 的 Dashboard / Org / MeetingRoom 是控制平面
   - 真正执行应该在独立 harness 中完成

4. **不同任务类型最终需要不同 harness**
   - coding task
   - research task
   - review task
   - browsing / synthesis task
   - 后面不应只有一个统一 worker

5. **运行结果要可比较**
   - 只知道“完成/失败”是不够的
   - 还要知道：
     - 运行时间
     - 资源消耗
     - 测试结果
     - 产物质量
     - 是否优于上一个版本

### HyperAgents 不该直接照搬的地方

- 它首先是 research system，不是 end-user product
- 它把“自我改进”放得很前，`AI-co` 当前更该先把“组织化协作”做稳
- 它对 UI 和治理考虑相对少，而这正是 `AI-co` 的差异化重点
- 它大量依赖 Docker、domain harness 和 benchmark evaluation，直接完整照搬会让项目过重

结论：

> `HyperAgents` 更像 `AI-co` 的执行与评估基础设施参考，而不是前台交互产品参考。

---

## 三、两个项目的本质区别

可以把它们粗略理解成：

- `autoresearch`：极简、单任务、自主实验循环
- `HyperAgents`：多域、可进化、带 harness 的 agent 研究系统

如果映射到 `AI-co`：

- `autoresearch` 更接近 `MeetingRoom + Program + Goal Loop`
- `HyperAgents` 更接近 `HarnessRun + Evaluation + Patch Artifact + Sandbox`

---

## 四、对 AI-co 的直接建议

### 应该吸收的

1. 来自 autoresearch
   - 把“组织运行方式”显式写成配置或文档对象
   - 给每条工作循环设置固定预算、明确指标、keep/discard 机制
   - 尽量缩小 agent 每次可操作范围

2. 来自 HyperAgents
   - 强化 `HarnessRun`
   - 把 `patch / report / eval result` 做成一等对象
   - 在执行层坚持 sandbox / container 思路
   - 逐渐引入任务类型专属 harness

### 不应该现在就吸收的

1. `autoresearch` 的无限自治
   - 现在 `AI-co` 仍应保留强管理可见性

2. `HyperAgents` 的完整自我改进谱系系统
   - 这个想法很好，但比当前 MVP 早一到两阶段

3. 过度 benchmark-first
   - `AI-co` 首先是产品和控制平面
   - 不应在 MVP 阶段被“评测平台化”拖慢

---

## 五、建议的产品演化路径

### 近期（MVP）

先坚持当前方向：

- `Dashboard`
- `会议室`
- `Org`
- `Task`
- `HarnessRun`

目标是把“组织治理约束执行”的主闭环跑顺。

### 中期（MVP+1）

吸收 `autoresearch` 思路，新增一种更强的工作循环对象，例如：

- `Program`
- `Runbook`
- `Operating Procedure`

让用户不只是开会议室，而是定义“这个组织如何自动工作”。

### 后期（MVP+2）

吸收 `HyperAgents` 思路，新增更强的执行和评估层：

- 多种 harness
- patch lineage
- run comparison
- best-run selection
- staged evaluation

这时 `AI-co` 会从“AI 公司控制台”进一步进化成“AI 组织操作系统”。

---

## 六、一句话结论

- `autoresearch` 最重要的启发是：**把组织运行方式当成可编程对象**
- `HyperAgents` 最重要的启发是：**把 agent 执行和评估做成独立基础设施**

而 `AI-co` 真正有机会做出的差异化，是把这两者放进一个可治理、可视化、可协作的控制平面里。

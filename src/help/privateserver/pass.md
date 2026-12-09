---
title: 查询最近通过成绩
icon: square-check
order: 3
---

请参阅：[成绩指令/查询最近通过成绩](../scores/pass.md)。

::::: info 使用方法

?pass / p / 查询最近通过成绩 (`s` 多成绩) (`:` ::gamepad:: 游戏模式) ( ::address-card:: 玩家名) ( ::filter:: 查询条件) (`#` ::ruler-horizontal:: 偏移量或区间)

:::: tabs

@tab `s` 多成绩

可选。在指令名后添加 `s`，即可进入多成绩模式。

@tab ::gamepad:: 游戏模式

可选。参见：[字段/游戏模式](../../tips/field/mode.md)

@tab ::address-card:: 玩家名

可选。参见：[字段/玩家名](../../tips/field/player.md)

@tab:active ::filter:: 查询条件

可选。参见：[字段/查询条件·成绩查询器](../../tips/field/filter.md#score)

@tab ::ruler-horizontal:: 偏移量或区间

可选。`#` 不可省略。

需要查询从新到老排序中的第几个或是某几个成绩。

- 输入单个数字，则返回对应的单个成绩。
- 输入区间（最小数`-`最大数），则返回对应的多个成绩。

::::

:::::

::: tip 提示

和正式服不同，ppysb 不会限定 24h 之内的成绩。

:::

---
title: 查询谱面成绩
icon: pager
order: 5
---

请参阅：[成绩指令/查询谱面成绩](../scores/score.md)。

::::: info 使用方法

?score / s / 查询谱面成绩 (`s` 多成绩) (`:` ::gamepad:: 游戏模式) ( ::hashtag:: 谱面编号) ( ::address-card:: 玩家名) (`+` ::music:: 模组名称)

:::: tabs

@tab `s` 多成绩

可选。在指令名后添加 `s`，即可进入多成绩模式。

@tab ::gamepad:: 游戏模式

可选。参见：[字段/游戏模式](../../tips/field/mode.md)

@tab:active ::hashtag:: 谱面编号

可选。参见：[字段/谱面编号](../../tips/field/mapid.md)

@tab ::address-card:: 玩家名

可选。参见：[字段/玩家名](../../tips/field/player.md)

@tab ::music:: 模组名称

可选。参见：[字段/模组名](../../tips/field/mod.md)

::::

:::::

::: tip 提示

由于 ppysb 只会返回谱面上最近 100 个成绩，所以如果您的成绩在 100 个成绩记录之前，那么就不能查询到您预期的结果。

同样地，?ss 对应的多成绩功能，也只会返回一个成绩。

:::

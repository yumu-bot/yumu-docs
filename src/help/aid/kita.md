---
title: 查询喜多杯谱面展览图
icon: hippo
order: 5
---

这个功能是定制功能，可以根据输入的谱面来渲染出一张符合喜多杯的谱面介绍图。

::::: info 使用方法

!kita / kt / 查询喜多杯谱面展览图 (x) [ ::hashtag:: 谱面编号] ( ::map-location-dot:: 模组池) ( ::mound:: 轮次名称)

:::: tabs

@tab ::x:: 文件标记

可选。如果这里添加了字母 `x`，则谱面介绍图片会以文件形式发出，且不附带背景图片，方便玩家更细化的编辑。

@tab:active ::hashtag:: 谱面编号

必填。需要查询的谱面编号 (BID)。

@tab ::map-location-dot:: 模组池

必填。谱面所处的模组池。

- 可以输入 NM、HD、HR、DT、FM、TB 及其后的数字（比如 NM1）。
- 谱面会视作添加了这些模组，并计算出对应的谱面参数。

@tab ::mound:: 轮次名称

可选。位于图片左侧的轮次名称，不填默认 Unknown。

::::

:::::

![喜多杯谱面展览图，指令：!k 3880594 HD1 Grand Finals](https://yumemuzi.s-ul.eu/yumu/1wVDkGka)

---
title: 获取谱面背景
icon: image
order: 12
---

获取 ppy API 提供的谱面背景。这个背景可以用于绘制表格，或者其他。

效果等同于获取 **https://assets.ppy.sh/beatmaps/0/covers/cover.jpg**。

::::: info 使用方法

!getcover / gc / 获取谱面背景 ( `:` ::image:: 类别) ( ::hashtag:: 谱面集编号)

:::: tabs

@tab:active ::image:: 类别

可选。需要获取的背景类别。默认 cover。

可以输入的参数：

| 全称 | 简称 | 说明 |
| :-: | :-: | :-: |
| cover | c | 谱面集封面 |
| cover@2x | c2 | 谱面集封面（2 倍分辨率） |
| list | l | 列表小图 |
| list@2x | l2 | 列表小图（2 倍分辨率） |
| card | d | 卡片图 |
| card@2x | d2 | 卡片图（2 倍分辨率） |
| silmcover | s | 精简封面 |
| silmcover@2x | s2 | 精简封面（2 倍分辨率） |
| raw | r | 谱面集的原始背景 |

@tab ::hashtag:: 谱面集编号

必填。需要获取背景的谱面集编号 (SID)。参见：[字段/谱面编号](../../tips/field/mapid.md)

可以按英文逗号分隔，来同时获取多张谱面集的背景。

::::

:::::

::: tip 提示

raw 类型并非是谱面难度当前的背景，而是谱面集的背景。因此，如果谱面难度的背景与谱面集的背景不一致时，想要获取它们，需要分别使用 [获取谱面完整背景](./getbackground.md) 和 `!gc:r` 获取。

:::

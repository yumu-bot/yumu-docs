---
title: 获取比赛最近成绩
icon: square-xmark
order: 6
---

输出玩家在某比赛房间内的特定一个或所有成绩。

::::: info 使用方法

!matchrecent / mr / 获取比赛最近成绩 [ ::hashtag:: 比赛编号] ( ::address-card:: 玩家名) (`#` ::map-marker:: 位置)

:::: tabs

@tab ::hashtag:: 比赛编号

必填。需要查询的比赛编号 (MATCHID)。

@tab:active ::address-card:: 玩家名

可选。需要查询的玩家名称。留空默认查询自己。

- 支持使用 ::icon fa-brands fa-qq:: QQ 查询，输入格式为：qq=114514。
- 支持使用 ::slash:: UID 查询，输入格式为：uid=1919810。
- 支持使用 ::at:: @ 查询，输入格式为：@nana7michan。
- 如果玩家名符合比赛编号的定义（7-9 位数），则会自动按比赛编号查询自己的最近成绩。

@tab ::map-marker:: 位置

可选。如果输入一个值，则会返回这一个位置的成绩。

- 不输入默认返回 50 个成绩。

::::

:::::

---
title: 查询对局信息
icon: chalkboard-user
order: 7
---

输出一张比赛房间内的某场对局图。

::::: info 使用方法

!matchround / ro / 查询对局信息 [ ::hashtag:: 比赛编号] ( ::location-dot:: 对局位置) ( ::key:: 关键字)

:::: tabs

@tab ::hashtag:: 比赛编号

必填。需要查询的比赛编号 (MATCHID)。

@tab:active ::location-dot:: 对局位置

可选。需要查询的对局场次位置。

- 可以输入一个整数。输入 2 就是从开始算起第二局。

@tab ::key:: 关键字

可选。如果不知道具体的对局位置，可以忽略，并填写关键字的字段。

- 关键字查询范围：谱面的歌曲名称（罗马音）、艺术家名称（罗马音）、谱师名称、难度名称。
- 如果关键字是很小的数字，则会被匹配进对局位置中。请注意。

::::

:::::

![对局信息面板，指令：!mr 59438351 back to](https://yumemuzi.s-ul.eu/yumu/FODuMtPO)

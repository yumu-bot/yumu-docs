---
title: 获取比赛结果
icon: house-chimney-user
order: 5
---

输出一张比赛房间内的全览图。

::::: info 使用方法

!matchnow / mn / 获取比赛结果 [ ::hashtag:: 比赛编号] ( ::forward:: 跳过开头) ( ::rotate-left:: 忽略结尾) ( ::person-falling:: f) ( ::slash:: r)

:::: tabs

@tab:active ::hashtag:: 比赛编号

必填。需要查询的比赛编号 (MATCHID)。

@tab ::forward:: 跳过开头

可选。需要跳过的开头对局数量。

- 如不填写，默认为 0。

@tab ::rotate-left:: 忽略结尾

可选。需要忽略的结尾对局数量。

- 如不填写，默认为 0。

@tab ::person-falling:: f

可选。如果填入 f，则表示统计玩家低于 1 万分的成绩。

- 如不填写，默认忽略玩家低于 1 万分的成绩。

@tab ::slash:: r

可选。如果填入 r，则表示忽略重复的对局，只保留靠后的那一场。

- 如不填写，默认统计重复的对局。

::::

:::::

::: tip 提示

此功能的参数和 ra 完全一致。记住一个即可。

:::

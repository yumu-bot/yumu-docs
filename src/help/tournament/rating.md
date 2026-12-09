---
title: 查询比赛斗力（评分）
icon: scale-balanced
order: 2
---

通过分析比赛所有对局，来给玩家赋予一个斗力（表现评分）。

::::: info 使用方法

!rating / mra / ra / 查询比赛斗力（评分） [ ::hashtag:: 比赛编号] (`e` ::circle-plus:: Easy 倍率) ( ::forward:: 跳过开头) ( ::rotate-left:: 忽略结尾) (`[` ::trash-can:: 筛除对局`]`) ( ::person-falling:: f) ( ::slash:: r)

:::: tabs

@tab:active ::hashtag:: 比赛编号

必填。需要查询的比赛编号 (MATCHID)。

- 获取方法：进入房间，点击 #multiplayer 下，BanchoBot 发送的第一条消息中的蓝色 here。之后，在弹出的网站内找到网站链接末尾的数字，即比赛编号 (MATCHID)。

@tab ::circle-plus:: Easy 倍率

可选。如果您的比赛对于 Easy 模组有分数加成，请填写此字段（开头加 e）。

- 允许填写 0~20 内的数字（允许小数）。比如：**e** 1.8。
- 如不填写，默认为 1（不修改）。

@tab ::forward:: 跳过开头

可选。需要跳过的开头对局数量。这适用于比赛含有**热手**等不需要统计玩家表现的开头对局。

- 如不填写，默认为 0。想要输入忽略结尾的参数时，也可输入 0 来占位。

@tab ::rotate-left:: 忽略结尾

可选。需要忽略的结尾对局数量。这适用于比赛含有**决胜局表演或娱乐局**等不需要统计玩家表现的结尾对局。

- 如不填写，默认为 0。

@tab ::trash-can:: 筛除对局

可选。如果您并不能仅依靠以上两个操作就能实现筛除无用对局的目标，也可以输入要筛除的对局所对应的位置。

- 格式为中括号 `[]` 括起来的数组。从 1 开始。
  - 比如 !ra matchID [1, 2, 3] = 筛去前三场 = !ra matchID **3**。
- 可与以上两个功能搭配使用。
  - 比如 !ra matchID [1, 2, 3] = !ra matchID **2** [3]。

@tab ::person-falling:: f

可选。如果填入 f，则表示统计玩家低于 1 万分的成绩。

- 如不填写，默认忽略玩家低于 1 万分的成绩（**默认去除房间内的裁判**）。

@tab ::slash:: r

可选。如果填入 r，则表示忽略重复的对局，只保留靠后的那一场。

- 如不填写，默认统计重复的对局。

::::

:::::

![获取比赛编号](https://yumemuzi.s-ul.eu/yumu/zSFydj9w)

![比赛斗力面板，指令：!ra 117474455](https://yumemuzi.s-ul.eu/yumu/F6BpXpAt)

::: details 内容解析

- **左上角的比赛信息卡片**：
  - 卡片左上角是比赛的 ::heading:: 房间标题。
  - 卡片左下角依次是 ::hashtag:: 对局数量、::clock:: 比赛时间区间以及 ::calendar:: 比赛日期。
  - 卡片右下角依次是比赛 ::star:: 平均星数、::hashtag:: 比赛编号以及 ::clipboard:: 计分板。
- **玩家个人信息卡片**：
  - 卡片左侧是玩家的 ::palette:: 队伍颜色和 ::circle-user:: 头像。
  - 卡片中间靠左依次是玩家的 ::heading:: 昵称、::person-rays:: 比赛总分（总输出）、::chess-king:: 胜负和胜率、::user-plus:: 玩家评分排名和 ::wave-square:: RWS。
    - RWS 指 ::wave-square:: 平均胜利分配（(average) Rounds Win Share），即为了所属队伍的**胜利**做出了多少贡献。有时候玩家评分很高，但不一定很有用。
    - 想要了解更多，请参考 ::link:: [这篇文章](https://baijiahao.baidu.com/s?id=1724882889457381886&wfr=spider&for=pc)。
  - 卡片中间靠右是 ::tags:: 玩家类型和 ::sun:: 玩家评分。
    - 玩家类型：见下。
    - 玩家评分：只需要记住：==平均分是 **1** 分，毫无参与感的玩家是 **0** 分。==

:::

::: details 玩家类型详解

在 MRA v1.2 中，玩家被分为 11 个基础类型。

| 总分/均分 | 高 | 中 | 低 |
|:-:|:-:|:-:|:-:|
| 高 | <span style="color:#FF9800">⬤</span> 大哥 | <span style="color:#0068B7">⬤</span> 打工 | <span style="color:#9922EE">⬤</span> 抗压 |
| 中 | <span style="color:#22AC38">⬤</span> 主力 | <span style="color:#BDBDBD">⬤</span> 普通 | <span style="color:#E4007F">⬤</span> 背锅 |
| 低 | <span style="color:#92D050">⬤</span> 专精 | <span style="color:#00A0E9">⬤</span> 客串 | <span style="color:#EB6877">⬤</span> 小弟 |

总分最靠前、均分最靠前的 <span style="color:#FF9800">⬤</span> 大哥即 <span style="color:#FFF100">⬤</span> 大爹，总分最靠后、均分最靠后的 <span style="color:#EB6877">⬤</span> 小弟即 <span style="color:#D32F2F">⬤</span> 炮灰。

- <span style="color:#FFF100">⬤</span> 大爹：强。
- <span style="color:#FF9800">⬤</span> 大哥：均分高，总分高。不管输赢与否，已经把自己的实力完全发挥出来了。是队伍的主心骨。
- <span style="color:#22AC38">⬤</span> 主力：均分高，总分中。上场相比于大哥稍微低了点，但在大部分对局中，仍旧能够撑起场面。
- <span style="color:#92D050">⬤</span> 专精：均分高，总分低。能在自己擅长的谱面上发挥较好的玩家，能够打对手一个措手不及，拿下关键对局。
- <span style="color:#0068B7">⬤</span> 打工：均分中，总分高。发挥尚可的全能玩家，通常会去填补阵容中的空缺位置。如果赢下了对局，那就是值得的。否则，等同于打白工。
- <span style="color:#BDBDBD">⬤</span> 普通：均分中，总分中。代表了这一场比赛的平均水平。如果最后他们的总评分约等于 1.0，那就是纯正的比赛质检员了。
- <span style="color:#00A0E9">⬤</span> 客串：均分中，总分低。偶尔上场的玩家，至少打出来的分数达到了平均分。
- <span style="color:#9922EE">⬤</span> 抗压：均分低，总分高。非常罕见的类型。可以说，他们是真正的“全面型玩家”，但什么都会，也可能等于什么都不精通。
- <span style="color:#E4007F">⬤</span> 背锅：均分低，总分中。赢了和他们没关系，输了都怪他们。
- <span style="color:#EB6877">⬤</span> 小弟：均分低，总分低。他们可能不属于这个分段，也可能是没发挥出来，手感不好。
- <span style="color:#D32F2F">⬤</span> 炮灰：菜。

在 MRA v3.4 中，根据贡献 (RWS，Rounds Win Share，对局胜利分享)，玩家被更加细致地分为 33 个扩展类型，力求给玩家最精准的评价。

玩家的 RWS 越高，则他在自己队伍中做出的贡献（有效输出）越多。反之则越少。

| 玩家类型/RWS | ✔️贡献高 | ➖贡献中 | ❌贡献低 |
|:-:|:-:|:-:|:-:|
| <span style="color:#FFF100">⬤</span> 大爹 | 最强元帅 | 称职元帅 | 不屈元帅 |
| <span style="color:#FF9800">⬤</span> 大哥 | 常胜将军 | 勤奋将军 | 尽力将军 |
| <span style="color:#22AC38">⬤</span> 主力 | 突破主力 | 可靠主力 | 坚守主力 |
| <span style="color:#92D050">⬤</span> 专精 | 精锐刺客 | 普通刺客 | 冒牌刺客 |
| <span style="color:#0068B7">⬤</span> 打工 | 金领工人 | 白领工人 | 蓝领工人 |
| <span style="color:#BDBDBD">⬤</span> 普通 | 关键人 | 普通人 | 路人甲 |
| <span style="color:#00A0E9">⬤</span> 客串 | 主要角色 | 次要角色 | 群众演员 |
| <span style="color:#9922EE">⬤</span> 抗压 | 稳如泰山 | 坚若磐石 | 伤痕累累 |
| <span style="color:#E4007F">⬤</span> 背锅 | 上等忍者 | 普通忍者 | 不入流 |
| <span style="color:#EB6877">⬤</span> 小弟 | 幸运儿 | 合格学徒 | 初学者 |
| <span style="color:#D32F2F">⬤</span> 炮灰 | 救命稻草 | 点点星火 | 湮灭尘埃 |

:::

::: tip 提示

使用 !ura 可以获取文字版消息。

使用 !cra 可以获取逗号分隔文件 (csv)，可以被 Excel 系列软件读取。

使用 !crx/!crs 可以获取另一个格式的逗号分隔文件 (csv)，并且可以输入多场比赛。

只有管理员或群主可以使用这一部分功能。

:::

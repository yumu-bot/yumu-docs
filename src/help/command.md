---
title: 指令列表
icon: play
order: 2
date: 2025-02-23
category: 指令
footer: Yumu Docs - 指令列表
copyright: false
---
# 指令列表

以下的功能，均可在简称或英文名前**添加感叹号**，直接调用。

语法内，中括号 `[]` 为必填（也给你加粗显示了），小括号 `()` 为选填。由 \` 括起来的符号，最好是全填写上。

备注里会填写这个功能的更多介绍，或是另一种常用的指令：比如 !audio 功能，也可以使用 !song 调用。

点击英文名可进入对应功能的详细介绍。

| 简称 | 语法 | 功能英文名 | 功能中文名 | 备注 |
| :-: | :-- | :-- | :-- | :-- |
| A | !a(`s`) (bid) | [Audio](./beatmap/audio.md) | 试听谱面 | *即 Song。*<br />!as 按谱面集编号 (**SID**) 查询。 |
| B | !b(`s`) (`:`mode) (user) (filter) (`#`num) | [Best Performance](./scores/best.md) | 查询最好成绩 | *!bs 使用多成绩模式。*<br />**mode**：游戏模式<br />**user**：玩家名，`qq=`qq号，`uid=`玩家 ID<br />**filter**：筛选条件<br />**num**：也可输入 `-` 分隔的区间 |
| C | !c (`:`operate) (type) | [Custom](./custom/custom.md) | 自定义 | *可自定义横幅或卡片。*<br />**operate**：操作，比如添加和删除 add/delete<br />**type**：种类，现支持 banner/card |
| D | !d (num) (decision) | [Dice](./fun/dice.md) | 扔骰子 | *即 Roll。*<br />**decision**：想做的决定，比如去不去玩 |
| E | !e (`:`type) (@user) (filter) | [Explore](./beatmap/explore.md) | 探索谱面 | **type**：搜索种类<br />**filter**：筛选条件 |
| F | !f (name) (num) | [Friend](./player/friend.md) | 查询好友列表 | **num**：也可输入 `-` 分隔的区间 |
| G | !g (`:`mode)  (result/character/user) (`#`index) | [Friend](./fun/guess.md) | 猜歌游戏 | 一个字母视作 **char**<br />多个字母视作 **result**<br />单独输入 # **index** 可以获取提示 |
| H | !h (category) | [Help](./bot/help.md) | 获取帮助文档 | **category**：功能所属的类别 |
| I | !i (`:`mode) (user) (`#`day) | [Information](./player/info.md) | 查询玩家信息 | **day**：可与过去几天的信息作比较 |
| J | - | - | - | - |
| K | !k (user) | [Skill](./player/skill.md) | 分析玩家技巧 | *测试中* |
| L | !l (`:`mode) **[bid]** | [Leader](./beatmap/leaderboard.md) | 查询谱面排行榜 | - |
| M | !m (`:`mode) **[bid]** (acc`%`) (`x`combo) (`-`miss) (`+`mod) | [Map](./beatmap/map.md) | 查询谱面信息 | **acc**：准确率<br />**combo**：连击数，或连击占比 (0-1)<br />**miss**：失误数<br />**mod**：模组名称 |
| N | !n(`b`) **[sid]** | [Nomination](./beatmap/nomination.md) | 查询上架流程 | *!nb 按谱面编号 (**BID**) 查询。* |
| O | !o (users) | [Old Avatar](./aid/oldavatar.md) | 获取旧版头像 | - |
| P | !p(`s`) (`:`mode) (user) (filter) (`#`num) | [Pass](./scores/pass.md) | 查询通过成绩 | **num**：也可输入 `-` 分隔的区间 |
| Q | !q (`:`mode) (`#`status) (`*`sort) (num) | [Qualified](./beatmap/qualified.md) | 查询过审谱面 | **status**：谱面状态。gwpraql，默认 q<br />**sort**：排序方式，ta(ds)mp(rt) + (asc/desc) |
| R | !r(`s`) (`:`mode) (user) (filter) (`#`num) | [Recent](./scores/recent.md) | 查询最近成绩 | **num**：也可输入 `-` 分隔的区间 |
| S | !s(`s`) (`:`mode) (bid) (user) (`+`mod) | [Score](./scores/score.md) | 查询谱面成绩 | **mod**：模组名称 |
| T | !t (`:`mode) (user) (`#`num) | [Today BP](./scores/todaybest.md) | 查询今日最好成绩 | **num**：也可输入 `-` 分隔的区间 |
| U | - | - | - | - |
| V | - | - | - | - |
| W | - | - | - | - |
| X | !x (user) (`#`num) | [Maimai Best](./maimai/maibest.md) | 查询舞萌最好成绩 | *使用了水鱼查分器的数据。* |
| Y | !y (user) (`#`num) | [Chunithm Best](./maimai/chubest.md) | 查询中二节奏最好成绩 | *使用了水鱼查分器的数据。* |
| Z | - | - | - | - |
|  |  |  |  |  |
| BA | !ba (`:`mode) (user) | [BP Analysis](./scores/bestanalysis.md) | 分析最好成绩 | *之前也叫 bpht (bp head tail)。* |
| BF | !bf (`:`mode) (user) | [BP Fix](./scores/bestfix.md) | 修补最好成绩 | - |
| BI | !bi | [Bind](./bot/bind.md) | 绑定玩家账号 | *绑定时不用输入玩家名。解绑时请使用 !ub，也不用输入玩家名。* |
| CK | !ck (user) | [Check](./bot/check.md) | 检查绑定状态 | *仅管理员使用* |
| EC | !ec (message) | [Echo](./bot/echo.md) | 回声 | *仅管理员使用* |
| GB | !gb (bid) | [Get Background](./beatmap/getbackground.md) | 获取谱面完整背景 | - |
| GC | !gc (`:`type) (sid) | [Get Cover](./beatmap/getcover.md) | 获取谱面背景 | **type**：封面类别。cover、list、card、silmcover、raw |
| GD | !gd (user) (`#`page) | [Guest Diff](./player/guest.md) | 获取客串谱师 | - |
| GI | !gi (users) | [Get ID](./player/getid.md) | 获取玩家 ID | *仅管理员或群主使用。* |
| GL | !gl (bid) (filter) (`#`page) | [Group Leaderboard](./beatmap/groupleaderboard.md) | 查询群谱面排行榜 | - |
| GN | !gn (ids) | [Get Name](./player/getname.md) | 获取玩家名称 | *仅管理员或群主使用。* |
| GP | !gp (`:`mode) (`#`name`#`) [[mod] [bids]] | [Get Pool](./tournament/getpool.md) | 生成图池图片 | **mod bids**：请**按组输入**模组和谱面编号，比如：NM 123 456 789。 |
| IC | !ic (`:`mode) (user) | [Info Card](./player/info.md) | 查询迷你信息 | *Information 功能的明信片设计。* |
| IM | !im (user) | [I'm Mapper](./player/mapper.md) | 查询谱师信息 | - |
| ML | !ml **[mid]** (operate) | [Match Listen](./tournament/matchlisten.md) | 监听比赛房间 | **mid**：比赛房间号<br />**operate**：操作，比如开始和停止 start/stop |
| MN | !mn **[mid]** (`e`easy) (skip) (ignore) (`[`filter`]`) (`f`) (`r`) | [Match Now](./tournament/matchnow.md) | 查询比赛结果 | *与 **RA** 功能的参数相同。* |
| MR | !mr **[mid]** (user) (`#`num) | [Match Recent](./tournament/matchrecent.md) | 查询比赛成绩 | - |
| MS | !ms **[title/id]** | [Maimai Song](./maimai/maifind.md) | 查询舞萌歌曲 | *不支持输入日本汉字的罗马音。* |
| MU | !mu (user) | [Mutual](./player/mutual.md) | 获取主页链接 | - |
| MV | !mv (user) **[`#`plate]** | [Maimai Version](./maimai/version.md) | 查询舞萌姓名框 | - |
| OC | !oc (users) | [Osu Avatar Card](./aid/oldavatar.md) | 获取卡片头像 | *春晚设计。* |
| OR | !or **[star]** | [Over Rating](./aid/overrating.md) | 计算超星禁言 | **star**：星数 |
| PA | !pa **[bid]** (bid2) | [Performance Plus Map](./player/ppplus.md) | 对比谱面 PP+ | - |
| PC | !pc (`:`mode) (user) | [Pass Card](./scores/pass.md) | 查询迷你成绩 | *Pass 功能的明信片设计。* |
| PI | !pi | [Ping](./bot/ping.md) | 查询服务状态 | *也可通过 yumu? 调用。* |
| PM | !pm (`:`mode) (user) | [Performance Minus](./player/ppminus.md) | 查询 PP- | - |
| PP | !pp (`:`mode) (user) | [Performance Plus](./player/ppplus.md) | ~~查询 PP+~~ | - |
| PV | !pv (`:`mode) (user) | [Performance Minus Vs](./player/ppminus.md) | 对比 PP- | *也可通过 !pmvs 调用。* |
| PX | !px (`:`mode) (user) | [Performance Plus Vs](./player/ppplus.md) | 对比 PP+ | *也可通过 !ppvs 调用。* |
| RA | !ra **[mid]** (`e`easy) (skip) (ignore) (`[`filter`]`) (`f`) (`r`) | [Rating](./tournament/rating.md) | 查询比赛评分 | *即查询木斗力。也可通过 !mra 调用。*<br />**mid**：比赛房间号<br />**easy**：Easy 模组倍率，支持 0-20<br />**skip**：跳过开头场次<br />**ignore**：忽略结尾场次<br />**filter**：剔除特定场次<br />**f**：统计低分成绩<br />**r**：忽略重复对局 |
| RB | !rb (`:`mode) (user) | [Recent Best](./scores/recentbest.md) | 查询最近较好成绩 | - |
| RO | !ro **[mid]** (position/keyword) | [Match Round](./tournament/matchround.md) | 查询对局信息 | **position**: 对局位置<br />**keyword**: 关键词 |
| RV | !rv | [Revoke](./bot/revoke.md) | 撤回消息 | *必须回复需要操作的消息* |
| SC | !sc (time) | [Service Count](./bot/servicecount.md) | 查询服务调用 | *仅管理员使用*<br />**time**：可输入小时或天数，比如 7h 和 2d。默认 1d |
| SM | !sm (mode) | [Set Mode](./scores/mode.md) | 修改默认游戏模式 | **mode**：游戏模式：<br />0，osu，o：主模式<br />1，taiko，t：太鼓模式<br />2，catch，c：接水果模式<br />3，mania，m：下落模式 |
| S* | !so/!sf/!sl (qq/group) (functions) | [Switch](./bot/switch.md) | 切换服务开关 | *也可以禁用不需要的服务* |
| TK | !tk (user) | [Take](./aid/take.md) | 查询玩家名状态 | - |
| TM | !tm (user) (`#`tid) | [Team](./player/team.md) | 查询战队 | - |
| TP | !tp (`:`mode)  (page) | [Top Plays](./scores/topplays.md) | 查询顶流成绩 | *最多 20 页* |
| TR | !tr **[tone]** | [Transfer](./aid/trans.md) | 大调转换 | *根据十二平分律计算* |
| XA | !xa **[song/id]** | [mai audio](./maimai/maiaudio.md) | 试听舞萌歌曲 | - |
| X* | !xc/!xp (user) (`#`num) | [mai filter](./maimai/maifilter.md) | 查询舞萌全连、完美成绩 | - |

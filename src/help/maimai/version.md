---
title: 查询舞萌姓名框
icon: id-card-clip
order: 5
---

这个功能可以查询到玩家在某个姓名框内的完成度。

::::: info 使用方法

!maimaiversion / mv / 查询舞萌姓名框 ( ::address-card:: 玩家名) (`#` ::id-card-clip:: 姓名框)

:::: tabs

@tab ::address-card:: 玩家名

可选。需要查询的玩家名称。留空默认使用发送者的 QQ 查询。

- 这里的玩家名是玩家在[==水鱼官网==](https://www.diving-fish.com/maimaidx/prober/)上的账号名。
  - 可以输入特殊字符或中文（如果玩家名内有）。
- 支持使用 ::icon fa-brands fa-qq:: QQ 查询，输入格式为：qq=114514。
  - 如果您查询自己的成绩时显示未绑定，则可以前往[==水鱼官网==](https://www.diving-fish.com/maimaidx/prober/)，登录，点击右上角的 `编辑个人资料` ，最后在 `绑定 QQ` 段落填写自己的 QQ。
- 支持使用 ::at:: @ 查询，输入格式为：@某S氏。

@tab:active ::id-card-clip:: 姓名框

姓名框的名称，即版本号 + 姓名框类别。

- 版本号：可输入英文全称，以及两字母简称、三字母简称、版本代号（不带前面的 `v`）、版本号（内部编号）。
  - 举例：想要查询 `maimai でらっくす Splash PLUS` 版本的姓名框，可以输入：`splashplus`、`splash plus`、`spl+`、`splash+`、`spp`、`1.1`、`1.10`。
  - 请参见下表。
- 姓名框：可输入解锁条件，以及原名。
  - 请参见下表。
- 如果玩家只输入一个字段，并且这个字段可以正常匹配成姓名框，则会查询玩家自己的姓名框。

::::

:::::

::: details 版本号对应表

查询的字段可输入版本简称，版本号，或是版本全称中（除了初代）剔除掉 maimai 之后，剩下的字段。

| 版本全称 | 代号 | 简称 | 版本代号 | 版本号 |
| :-: | :-: | :-: | :-: | :-: |
| maimai | 初[^1] | m, mi, mai | 0.1 | 10000 |
| maimai PLUS | 真 | m+, mp, pl, pls, mi+, mai+ | 0.15 | 11000 |
| maimai GreeN | 超 | g, gr, gre, grn | 0.2 | 12000 |
| maimai GreeN PLUS | 檄 | g+, gr+, gre+, grn+ | 0.25 | 13000 |
| maimai ORANGE | 橙 | o, or, org | 0.3 | 14000 |
| maimai ORANGE PLUS | 暁 | o+, or+, org+, 晓 | 0.35 | 15000 |
| maimai PiNK | 桃 | p, pk, pnk | 0.4 | 16000 |
| maimai PiNK PLUS | 櫻 | p+, pk+, pnk+, 樱 | 0.45 | 17000 |
| maimai MURASAKi | 紫 | k, ms, msk | 0.5 | 18000 |
| maimai MURASAKi PLUS | 堇 | k+, ms+, msk+ | 0.55 | 18500 |
| maimai MiLK | 白 | l, mk, mlk | 0.6 | 19000 |
| maimai MiLK PLUS | 雪 | l+, mk+, mlk+ | 0.65 | 19500 |
| maimai FiNALE | 輝 | n, fn, fnl, 辉 | 0.7 | 19900 |
| ALL FiNALE[^2] | 舞 | n+, afn, fn+ | 0.75 | - |
| maimai でらっくす | 熊 | d, dx, dlx, 2020 | 1.0 | 20000 |
| maimai でらっくす PLUS[^3] | 華 | d+, dx+, dlx+, 华 | 1.05 | 20500 |
| maimai でらっくす Splash | 爽 | s, sl, spl, 2021 | 1.1 | 21000 |
| maimai でらっくす Splash PLUS[^3] | 煌 | s+, sp+, spl+ | 1.15 | 21500 |
| maimai でらっくす UNiVERSE | 星 | u, un, uv, unv, 2022 | 1.2 | 22000 |
| maimai でらっくす UNiVERSE PLUS[^3] | 宙 | u+, un+, uv+, unv+ | 1.25 | 22500 |
| maimai でらっくす FESTiVAL | 祭 | f, fs, fes, 2023 | 1.3 | 23000 |
| maimai でらっくす FESTiVAL PLUS[^3] | 祝 | f+, fs+, fes+ | 1.35 | 23500 |
| maimai でらっくす BUDDiES | 双 | b, bd, bud, 2024 | 1.4 | 24000 |
| maimai でらっくす BUDDiES PLUS[^3] | 宴 | b+, bd+, bud+ | 1.45 | 24500 |
| maimai でらっくす PRiSM | 鏡 | r, pr, pri, prs, 2025, 镜 | 1.5 | 25000 |
| maimai でらっくす PRiSM PLUS | 彩 | r+, pr+, pri+, prs+, 2026 | 1.55 | 25500 |
| maimai でらっくす CiRCLE[^4] | 丸 | c, ci, cr, cc, cir, 2027 | 1.6 | 26000 |
| maimai でらっくす CiRCLE PLUS[^4] | 廻 | c+, ci+, cr+, cc+, cir+, 回 | 1.65 | 26500 |
| maimai でらっくす MAGiCAL[^4] | 魔[^5] | a, ma, mg, mag, mgc, 2028 | 1.7 | 27000 |
| maimai でらっくす MAGiCAL PLUS[^4] | 奏[^5] | a+, ma+, mg+, mag+, mgc+ | 1.75 | 27500 |

:::

::: details 姓名框类别对应表

姓名框中，真代没有将牌，并且霸者姓名框的获取条件比较特殊。

| 姓名框类别 | 别名 | 完成条件 |
| :-: | :-: | :-: |
| 极 | fc、極 | 某版本：全曲/BASIC～MASTER/FULL COMBO |
| 将 | sss | 某版本：全曲/BASIC～MASTER/RANK SSS |
| 神 | ap | 某版本：全曲/BASIC～MASTER/ALL PERFECT |
| 舞舞 | fdx、fsd | 某版本：全曲/BASIC～MASTER/FULL SYNC DX |
| 霸者 | clear、覇者 | maimai FiNALE 及之前的版本：全曲/BASIC～Re:MASTER/CLEAR |

:::

[^1]: 实际上，最初始的版本和 `maimai PLUS` 版本同归属于`真`代。姓名框同理。
[^2]: 这个版本指的是包括 `FiNALE` 版本之前的所有歌曲。实际上并不指代特定的游戏框体。
[^3]: 当前国服的命名规则是”舞萌DX“+推出的年份，因此，无法查询到这几个 PLUS 版本的成绩（都归类到非 PLUS 版本中了）。
[^4]: 目前国服并没有这个版本的歌曲。
[^5]: 该名称为推测的临时名称。一切以官方发布为准。

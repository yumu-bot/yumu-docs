---
title: 查询水鱼玩家
icon: magnifying-glass
order: 8
---

这个功能可以搜索注册了水鱼查分器的玩家，并输出可能的玩家名和玩家评级 (DX Rating)。

::::: info 使用方法

!maimaiseek / mk / 查询水鱼玩家 ( ::address-card:: 玩家名 / 玩家评级)

:::: tabs

@tab:active ::address-card:: 玩家名 / 玩家评级

可选。需要查询的玩家名称。留空默认使用发送者的 QQ 查询。

- 这里的玩家名是玩家在[==水鱼官网==](https://www.diving-fish.com/maimaidx/prober/)上的账号名。
  - 可以输入特殊字符或中文（如果玩家名内有）。
- 支持使用 ::icon fa-brands fa-qq:: QQ 查询，输入格式为：qq=114514。
  - 如果您查询自己的成绩时显示未绑定，则可以前往[==水鱼官网==](https://www.diving-fish.com/maimaidx/prober/)，登录，点击右上角的 `编辑个人资料` ，最后在 `绑定 QQ` 段落填写自己的 QQ。
- 支持使用 ::at:: @ 查询，输入格式为：@某S氏。

如果输入的是数字，则会返回评级绝对值最接近的 15 个玩家。

::::

:::::

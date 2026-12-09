---
title: 获取旧版头像
icon: id-badge
order: 1
---

这个功能可以生成旧版主页风格的截图，含有玩家头像和玩家名称，方便玩家在面基 P 图的时候使用（遮挡住面部）。

::::: info 使用方法

!oldavatar / oa / 获取旧版头像 ( ::address-card:: 玩家名)

:::: tabs

@tab:active ::address-card:: 玩家名

可选。需要查询的玩家名称。留空默认查询自己。

- 可以按逗号分隔，一次性输入多个玩家名。
- 支持使用 ::icon fa-brands fa-qq:: QQ 查询，输入格式为：qq=114514。
- 支持使用 ::slash:: UID 查询，输入格式为：uid=1919810。
- 支持使用 ::at:: @ 查询，输入格式为：@nana7michan。

::::

:::::

![旧主页头像面板，指令：!oa 970](https://yumemuzi.s-ul.eu/yumu/MYOkR6U9)

::: tip 提示

由于腾讯官方机器人对发送的图片数量有限制，因此无法在官方机器人下使用 !oa + 多个玩家名的形式获取多张图片。

:::

::: tip 提示

在电脑上使用鼠标右键复制图片，即可使用 `ctrl` + `v` 粘贴到 PS 中，快速制作出面基合照。

![面基合照](https://yumemuzi.s-ul.eu/osu/7LhKYNtK)

也可以使用 !oc 获取包含主页背景的卡片设计。

:::

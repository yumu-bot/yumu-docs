---
title: 猜歌游戏
icon: guitar
order: 2
---

::::: info 使用方法

!guess / g / 猜歌游戏 (`:` ::gamepad:: 游戏模式) ( ::a:: 字母 / ::magnifying-glass:: 猜测 / ::address-card:: 玩家名) (`#` ::lightbulb:: 编号)

:::: tabs

@tab ::gamepad:: 游戏模式

可选。启动猜歌时，想要猜测的游戏模式。

不输入默认玩家的绑定模式，以及玩家的默认游戏模式。

@tab:active ::a:: 字母 / ::magnifying-glass:: 猜测 / ::address-card:: 玩家名

- ::a:: 字母：想要展示的字母。
- ::magnifying-glass:: 猜测：想要猜测的结果。
- ::address-card:: 玩家名：启动猜歌时，提供猜歌来源的玩家。不输入时默认自己。
  - 支持使用 ::icon fa-brands fa-qq:: QQ 提供，输入格式为：qq=114514。
  - 支持使用 ::slash:: UID 提供，输入格式为：uid=1919810。
  - 支持使用 ::at:: @ 提供，输入格式为：@nana7michan。

@tab ::lightbulb:: 编号

可选。在前面的参数均不输入时，输入编号可以获取对应题目的提示。

::::

:::::

![猜歌面板，指令：!g:o muziyami](https://yumemuzi.s-ul.eu/yumu/b4rUXHt4)

::: tip 提示

这套指令有 2 种状态：正在猜歌和未在猜歌。

如果想要启动猜歌，只需要考虑 !g (`:` ::gamepad:: 游戏模式) ( ::address-card:: 玩家名)。

如果想要终止猜歌，猜歌发起者、群聊的管理员或群主都可以仅发送 !g，并且在确认后，关闭当前的猜歌。

:::

::: tip 提示

在猜歌中，可以输入 !g ( ::a:: 字母)/( ::magnifying-glass:: 猜测) 来展示字母或是直接猜。

猜测的内容至少需要 2 字符长，并且会默认应用到所有题目中，所以您无需输入编号。

如果没有头绪，可以输入 !g (`#` ::lightbulb:: 编号) 来获取提示。

提示的获取数量有上限，并且会损失大量的得分。

:::

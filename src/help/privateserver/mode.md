---
title: 绑定游戏模式
icon: list
order: 1
---

请参阅：[成绩指令/绑定游戏模式](../scores/mode.md)。

::::: info 使用方法

?mode / ?sm / ?mo / 绑定游戏模式 ( ::gamepad:: 游戏模式)

:::: tabs

@tab:active ::gamepad:: 游戏模式

可选。需要绑定的 ::gamepad:: 游戏模式。可输入：

- osu / o / 0：::circle-dot:: 主模式，osu!standard，osu!std
- taiko / t / 1：::drum:: 太鼓模式，osu!taiko
- catch / fruits / c / 2：::apple-whole:: 接水果模式，osu!catch
- mania / m / 3：::keyboard:: 下落模式，键盘模式，osu!mania
- osu relax / 0rx / 4：::circle-dot:: 主模式 (Relax 模组)，osu!standard，osu!std
- taiko relax / 1rx / 5：::drum:: 太鼓模式 (Relax 模组)，osu!taiko
- catch relax / fruits relax / 2rx / 6：::apple-whole:: 接水果模式 (Relax 模组)，osu!catch
- osu autopilot / ap / 8：::circle-dot:: 主模式 (Autopilot 模组)，osu!standard，osu!std
- 如果不输入，则会移除玩家绑定的游戏模式。此时其他功能会尝试获取玩家主页的默认游戏模式。

::::

:::::

::: warning 注意

由于大多数玩家私服的游戏模式和正式服的游戏模式经常不一样，因此私服所有指令的游戏模式获取逻辑，不会受到群聊游戏模式 (`!gm` 功能) 的影响。

游戏模式的获取先后顺序：

==玩家绑定的游戏模式 > 玩家主页上的默认游戏模式 (通常是 osu!standard)==

:::

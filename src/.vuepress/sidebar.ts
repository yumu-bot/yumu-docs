import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    "",
    {
      text: "帮助",
      icon: "book",
      prefix: "help/",
      link: "help/",
      children: [
          "command",
          {
              icon: "terminal",
              text: "内部指令",
              prefix: "bot/",
              link: "bot/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "gamepad",
              text: "成绩指令",
              prefix: "scores/",
              link: "scores/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "user",
              text: "玩家指令",
              prefix: "player/",
              link: "player/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "map",
              text: "谱面指令",
              prefix: "beatmap/",
              link: "beatmap/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "handshake-simple",
              text: "比赛指令",
              prefix: "tournament/",
              link: "tournament/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "comments",
              text: "聊天指令",
              prefix: "chat/",
              link: "chat/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "paw",
              text: "娱乐指令",
              prefix: "fun/",
              link: "fun/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "wheelchair",
              text: "辅助指令",
              prefix: "aid/",
              link: "aid/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "spinner",
              text: "舞萌 & 中二指令",
              prefix: "maimai/",
              link: "maimai/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "pen-nib",
              text: "自定指令",
              prefix: "custom/",
              link: "custom/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
          {
              icon: "object-ungroup",
              text: "私服指令",
              prefix: "privateserver/",
              link: "privateserver/",
              collapsible: true,
              expanded: false,
              children: "structure"
          },
      ],
    },
     {
      text: "使用",
      icon: "circle-nodes",
      prefix: "deploy/",
      link: "deploy/",
      children: "structure",
    },
     {
      text: "小提示",
      icon: "lightbulb",
      prefix: "tips/",
      link: "tips/",
      children: "structure",
    },
    {
      text: "维基",
      icon: "shapes",
      prefix: "wiki/",
      link: "wiki/",
      children: "structure",
    },
    {
      text: "关于",
      icon: "info",
      prefix: "about/",
      link: "about/",
      children: "structure",
    },
    // "slides",
  ],
});

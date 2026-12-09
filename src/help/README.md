---
title: 帮助
index: false
icon: book
date: 2025-10-19
category: 功能介绍
footer: Yumu Docs - 帮助
sticky: false
star: false
copyright: false
---

# 目录

<button class="link-like" @click="showNextMessage">{{buttonText}}</button> ::credit-card:: ::arrow-pointer:: 即可进入对应文章。

<script setup>
import { ref, computed } from 'vue';

const clickCount = ref(0);
const messages = [
  '是点击下面的卡片，不是点这里',
  '？',
  '？？？',
  '点卡片就行了，点我做甚么？',
  '你还真是闲呢...',
  '那你点吧...'
];

const buttonText = computed(() => {
  const texts = ['点击卡片', '点击下面的卡片', '点击下面的长得很方又有点圆的卡片', '我说点击下面的卡片你二多龙吗？', '别点了...', '点击...'];
  return texts[Math.min(clickCount.value, texts.length - 1)];
});

function showNextMessage() {
  const messageIndex = Math.min(clickCount.value, messages.length - 1);
  
  if (clickCount.value >= messages.length) {
    alert('你当前已经点击了 ' + (clickCount.value + 1) + ' 次')
  } else {
    alert(messages[messageIndex]);
  }

  clickCount.value++;
}
</script>

<style>

.link-like {
  background: none;
  border: none;
  color: #007bff;
  cursor: pointer;
  padding: 0;
  font: inherit;
}

.link-like:hover {
  color: #0056b3;
  text-decoration: none;
}
</style>

<VPCard
  class="help-card help-icon-play"
  title="指令列表"
  desc="所有指令按首字母排列"
  logo="./assets/icon/icon-play.svg"
  link="command.md"
  background="rgba(200, 200, 200, 0.15)"
/>

**最近更新**

<VPCard
  class="help-card help-icon-rectangle-list"
  title="查询群组排行"
  desc="group leaderboard"
  logo="./assets/icon/icon-rectangle-list.svg"
  link="./beatmap/groupleaderboard.md"
  background="rgba(200, 200, 200, 0.15)"
/>

<VPCard
  class="help-card help-icon-guitar"
  title="猜歌游戏"
  desc="guess"
  logo="./assets/icon/icon-guitar.svg"
  link="./fun/guess.md"
  background="rgba(200, 200, 200, 0.15)"
/>

<VPCard
  class="help-card help-icon-dumbbell"
  title="查询玩家技巧"
  desc="skill"
  logo="./assets/icon/icon-dumbbell.svg"
  link="./player/skill.md"
  background="rgba(200, 200, 200, 0.15)"
/>

**指令分类**

<VPCard
  class="help-card help-icon-terminal"
  title="内部指令"
  desc="Ping、绑定、封禁玩家、控制功能"
  logo="./assets/icon/icon-terminal.svg"
  link="bot/"
  background="rgba(242, 108, 79, 0.15)"
/>

<VPCard
  class="help-card help-icon-gamepad"
  title="成绩指令"
  desc="最近最好成绩、修改模式"
  logo="./assets/icon/icon-gamepad.svg"
  link="scores/"
  background="rgba(246, 142, 85, 0.15)"
/>

<VPCard
  class="help-card help-icon-user"
  title="玩家指令"
  desc="个人信息、好友，PPM"
  logo="./assets/icon/icon-user.svg"
  link="player/"
  background="rgba(251, 175, 92, 0.15)"
/>

<VPCard
  class="help-card help-icon-map"
  title="谱面指令"
  desc="搜索、试听、查询参数和表现分"
  logo="./assets/icon/icon-map.svg"
  link="beatmap/"
  background="rgba(255, 244, 103, 0.15)"
/>

<VPCard
  class="help-card help-icon-handshake-simple"
  title="比赛指令"
  desc="监控，计算斗力，查询图池"
  logo="./assets/icon/icon-handshake-simple.svg"
  link="tournament/"
  background="rgba(172, 211, 114, 0.15)"
/>

<VPCard
  class="help-card help-icon-comments"
  title="聊天指令"
  desc="接收、回复官网消息、被动回话"
  logo="./assets/icon/icon-comments.svg"
  link="chat/"
  background="rgba(124, 197, 118, 0.15)"
/>

<VPCard
  class="help-card help-icon-paw"
  title="娱乐指令"
  desc="扔骰子、猜歌"
  logo="./assets/icon/icon-paw.svg"
  link="fun/"
  background="rgba(59, 184, 120, 0.15)"
/>

<VPCard
  class="help-card help-icon-wheelchair"
  title="辅助指令"
  desc="天气、百科、睡眠、其他"
  logo="./assets/icon/icon-wheelchair.svg"
  link="aid/"
  background="rgba(26, 187, 180, 0.15)"
/>

<VPCard
  class="help-card help-icon-spinner"
  title="舞萌 & 中二指令"
  desc="查询成绩、歌曲、姓名框"
  logo="./assets/icon/icon-spinner.svg"
  link="maimai/"
  background="rgba(67, 140, 202, 0.15)"
/>

<VPCard
  class="help-card help-icon-pen-nib"
  title="自定指令"
  desc="自定义横幅背景、卡片背景与别名库"
  logo="./assets/icon/icon-pen-nib.svg"
  link="custom/"
  background="rgba(89, 80, 158, 0.15)"
/>

<VPCard
  class="help-card help-icon-ungroup"
  title="私服指令"
  desc="支持偏偏要上班"
  logo="./assets/icon/icon-ungroup.svg"
  link="privateserver/"
  background="rgba(158, 135, 142, 0.15)"
/>

**其他**

<VPCard
  class="help-card help-icon-filter"
  title="查询条件"
  desc="部分筛选器的语法"
  logo="./assets/icon/icon-filter.svg"
  link="../tips/field/filter.md"
  background="rgba(200, 200, 200, 0.15)"
/>

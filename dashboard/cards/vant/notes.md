# 旁批 — 有赞 Vant（为什么这样写）

## 1

**主蓝 #1989FA 只给主按钮、链接与选中**

「只给」划定强调边界，防止主蓝被当主题色铺开。#1989FA 对应官方 --van-blue/--van-primary-color；官方导航栏的返回箭头与文字按钮也默认取主色，实现导航层时一并带上。

## 2

**触摸反馈是整块透明度降到 0.6（active-opacity）**

官方按压态是 van-haptics-feedback 的 :active 透明度（--van-active-opacity 0.6），不变色不投影；写明机制，防止被实现成「按压变灰」的常见误传。

## 3

**导航栏 46px（标题居中 16px/600）、底部标签栏 50px**

结构常量为官方组件 token 实测：--van-nav-bar-height 46px、--van-tabbar-height 50px，标题 16px/600 来自 nav-bar 样式；给出常量，页面骨架不会漂。

## 4

**0.2s（duration-fast，按压过渡）、0.3s**

官方全局动效只有两档时长（--van-duration-fast / --van-duration-base），ease-out 进、ease-in 出；标明各档用途，转场不会被随意提速，也不会自创回弹曲线。

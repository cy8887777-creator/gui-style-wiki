# 旁批 — 腾讯 TDesign（为什么这样写）

## 1

**页面底 #EEEEEE、次级容器 #F3F3F3、容器 #FFFFFF**

两档浅灰的归属最易混：页面底取 gray-2 #EEE，#F3F3F3 是次级容器（gray-1）。旧版提示词把 #F3F3F3 当页面底，与现行全局 token 有出入，这里按官方值写清各层归属，防止浅灰层次被抹平。

## 2

**控件 3px、卡片 6px、弹窗 9px**

档位归属有组件级出处：Card 样式取 @border-radius-medium（6px），Dialog 取 @border-radius-large（9px），3px 即默认档。写成对应关系，生成端才知道谁用哪档，不会同屏混用。

## 3

**0.2s 基础（hover、折叠等组件内变化）**

三档时长与三支曲线出自官方动画 token：anim-duration-base/moderate/slow 与三支 cubic-bezier。0.2s 只覆盖状态与折叠类变化，进出场归 0.28s——拆开写，防「一律 0.2s」的偷懒。

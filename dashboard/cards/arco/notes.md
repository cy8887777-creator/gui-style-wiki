# 旁批 — 字节 Arco Design（为什么这样写）

## 1

**标题字重只到 500、控件圆角收到 2px**

两个数字都是官方 token 实测：Card 标题取 @font-weight-500，Button 圆角取 @radius-small（2px），所以轻与小是硬约束，不是感觉描述。两者并置，防 AI 只学到一半。

## 2

**primary-5 提亮、active 走 primary-7 压深**

官方 Button token 把实底主按钮的 hover/active 直接指向 primary-5 与 primary-7，不是叠黑透明或加阴影。写明白这点，按下态就只会是同色阶明暗移动，不会被做成滤镜或投影变化。

## 3

**暗色（body[arco-theme=dark]）**

这是官方发布的暗色入口：在 theme 上设 arco-theme=dark。点出它，实现才会把暗色当成一套语义阶换值，而不是给整页叠 CSS filter；后面的表面色与白字透明度都取自官方 dark token。

## 4

**图表另走 20 色 data 序列，从 arcoblue 低阶起排**

Arco 把可视化色单独定义成 data-1…data-20（arcoblue-5、arcoblue-2、orange-6 等），与界面操作色分离；起点取低阶色而非饱和档，因为图表面积大、要压住浓度。

## 5

**同屏只留一个实底主按钮**

主按钮的语义是每屏唯一主动作，Arco 又同时给出 secondary、outline、text 三档降级样式，层级才落得下来。这句是取舍规则而非配色规则，防的是整屏蓝按钮、重点全失。

## 6

**颜色与阴影的 hover 过渡用 linear**

官方 Card 的 box-shadow 与 actions 颜色过渡就是用 @transition-duration-2 配 linear，而不是标准曲线。这条区分了容器自身的悬停与浮层进出场，解释了一套界面里为何两种曲线并存。

# 明日方舟官网设计研究 · 琪亚娜纪念站

2026-12-12（上海），研究对象为鹰角《明日方舟》中文官网。截图作为本次设计分析的证据，版权归原权利人，纪念站页面不引用这些图像。[官网首页](https://ak.hypergryph.com/#index)

## 采集与验证

使用官方 Firecrawl 云 API v2，未使用账户凭据。HTML 和 screenshot 请求等待 3 秒，返回 HTTP 200，最终 URL 为 #index，HTML 共 166,956 个字符，含 4 个 canvas、1 个 video、92 个 SVG。云端图片停在加载层。追加 browser action 的请求受到 Firecrawl 区域限制。详见 [响应摘要](firecrawl.json)、[云端截图](firecrawl.jpg) 和 [API 文档](https://docs.firecrawl.dev/features/scrape)。

以 Playwright 1.62.1 / Chromium 打开 1440×900 桌面以及 390×844 触屏模拟，等待首屏主视觉出现，逐一进入首页、世界设定、干员和情报章节，对照 hash、画面文字、视频状态、点击命中元素和导航高亮。

| 章节 | 桌面 | 手机 | 观察 |
|---|---|---|---|
| 首页 | [截图](desktop-index.jpg) | [截图](mobile-index.jpg) | 视频与巨大截断字形共用主舞台；常驻顶部栏、右侧章节编号和底层对齐线维持框架。手机改为纵向人物构图。 |
| 干员 | [截图](desktop-operator.jpg) | [截图](mobile-operator.jpg) | 背景为灰度放大的角色形象，右侧彩色人物形成前景，左下配置档案、语音和头像选择。手机把人物上移，文字区域压在下部暗带上，保留面部对比。 |
| 设定 | [截图](desktop-world.jpg) | [截图](mobile-world.jpg) | 桌面为左侧划线双语索引、右侧图形和细网格背景。手机直接给出单项对象、图形与释文。情报与档案之间通过信息密度切换节奏。 |
| 情报 | [截图](desktop-information.jpg) | [截图](mobile-information.jpg) | 大幅当前内容与左侧小型目录形成主次。手机先放横幅和标题，下接单列摘要列表。 |
| 导航 | [悬停](desktop-navigation.jpg) | [展开](mobile-navigation.jpg) | 悬停项由白转青，约 0.3s；移动端右上角菜单展开为双语划线目录，正文在其后暗化。 |

## 视觉与交互测量

黑色固定框架与高明度青色当前状态 rgb(25,209,255) 组成界面基础，主体色彩由人物和情报图决定。世界设定桌面对象名采用 SourceHanSans-Bold 约 30px，英文并列标签为 Novecentosanswide-Bold 15px；另有 Oswald 的 84px 深灰背景字，低对比限定装饰层级。全幅人物、缩略选择器与详细说明互有尺度差。浅色细线处理按钮、列表与导航之间的空间关系。

在 #world 送入一次滚轮后转为 #media，scrollY 始终为 0、文档高度等于视口高度，表明实测桌面章节由程序切换。首页有播放中的 1920px video，中央命中 canvas；进入干员后视频暂停，中央命中图像，过渡期间检测到 CSSTransition。仅据这些证据无法判定每个 canvas 的图形后端。[交互测量](interaction.json)

## 在原站采用的做法

保留首页左侧寄语、右侧终焉立绘与原有手机裁切。操作沿用站内紫色与可见焦点，触控输入沿用原生网页控件。参考站在章节离屏时暂停视频的做法，也用在首页星空与列车上。读者进入音乐或游戏章节后，背景星空停止刷新。

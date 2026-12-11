# 琪亚娜纪念站 · 原版风格修订验收

第一轮检查原列车首访、月夜人物和毕业旅行的构图，并在手机上操作留言、播放器与跑酷。第二轮在低核心、减少动态以及直达章节等条件下检查开场与焦点，复核滑块及文字标签。最终轮扩大了首屏下方三个章节入口的触控区，以相同视口再次渲染和回归。

| 版本 | 桌面 1440×900 | 手机 390×844 |
|---|---|---|
| 原版 | [桌面全页](baseline/1440x900.jpg) | [手机全页](baseline/390x844.jpg) |
| 第一轮 | [桌面全页](first/1440x900.webp) | [手机全页](first/390x844.webp) |
| 第二轮 | [桌面全页](second/1440x900.webp) | [手机全页](second/390x844.webp) |
| 最终版 | [桌面全页](final/1440x900.webp) | [手机全页](final/390x844.webp) |

## 最终七档截图

[1920×1080](final/1920x1080.webp) · [2560×1440](final/2560x1440.webp) · [1440×900](final/1440x900.webp) · [1280×720](final/1280x720.webp) · [768×1024](final/768x1024.webp) · [390×844](final/390x844.webp) · [375×667](final/375x667.webp)

## 实测记录

桌面 1440px、平板 768px、手机 390px 的首屏标题与主体通过同视口布局对照。核对了边界框、字号、字体、颜色及背景。完整页面另在七档 Chromium 视口和两档 WebKit 视口渲染。

[首屏原版与本次并排对照、功能与性能报告](acceptance/README.md) · [逐元素布局测量](acceptance/geometry.json) · [独立评审](review.md)

首次进入首页可能播放列车。为识别主视觉的加载开销，额外测试冷启动直达 #welcome，手机样本 LCP 为 2.8 s。[该次 Lighthouse 原始结果](acceptance/article-mobile.json.gz)。原仓库 15 项 Node 测试通过。

[上一套独立视觉提案的历史验收](https://github.com/Ts1ngyun/kaslana1337/tree/1b1350e21e54d76384ea3111ebdf55de2b8aa3ab/docs/qa)

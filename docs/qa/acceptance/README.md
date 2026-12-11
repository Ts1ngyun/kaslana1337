# 琪亚娜纪念站 · 发布验收

## 修改前后

左为主分支，右为重构版。以下均为相同视口、同一浏览器的实拍首屏。

![桌面首屏对比](compare-1440x900.webp)

![手机首屏对比](compare-390x844.webp)

## 浏览器与功能

Playwright 驱动 Chromium 151.0.7922.34 实拍七个指定视口；WebKit 26.5 另测 1440×900 与 390×844。逐页滚动使懒加载图进入视口，再返回页顶检查。核对同源资源状态、断图、未解析锚点、横向溢出及未捕获的脚本异常。手机和触屏使用模拟设备。见[浏览器结果](render.json)。

在 390×844 测过旧最高分读取、首访与减少动态偏好、问候与祝福、四首歌、游戏开始与暂停、历史版本和 GitHub 跳转。用本地静音 WAV 验证浏览器原生播放、拖动和暂停，并模拟外源失败。用受控 API 响应分别验证留言预览的成功、空状态和出错后重试，未对线上 Issues 执行写操作。 共 10 项独立回归通过。见[交互结果](interactions.json)。

## Lighthouse 与无障碍

Lighthouse 13.8.0 通过本机 HTTP 在新的 Chrome 进程中以默认 mobile 及 desktop preset 测试，每个视口列出一次冷启动实验室样本。数字受测试主机负载影响。另用 axe-core 4.14.1 扫描桌面及手机首次呈现的页面，规则范围为 WCAG 2 A、AA 及 2.1 AA，最终扫描均为零条违规。真实访客数据与屏幕阅读器人工认证不在本次测量内。

| 版本 | 配置 | 性能 | 无障碍 | 最佳实践 | SEO | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| baseline | mobile | 81 | 100 | 100 | 100 | 4.3 s | 240 ms | 0 |
| baseline | desktop | 99 | 100 | 100 | 100 | 0.8 s | 0 ms | 0 |
| final | mobile | 94 | 100 | 100 | 100 | 3.0 s | 50 ms | 0 |
| final | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 ms | 0 |

原始 Lighthouse JSON 已用 gzip 存档：[原版手机](baseline-mobile.lhr.json.gz)、[原版桌面](baseline-desktop.lhr.json.gz)、[新版手机](final-mobile.lhr.json.gz)、[新版桌面](final-desktop.lhr.json.gz)。解压后可用 Lighthouse Viewer 导入查看。

## 部署物核对

最终测试从 `37cfa660cf` 的 Git 树导出全新的静态目录，通过本机 HTTP 提供入口及依赖。Nu HTML Checker 对入口报告 0 个错误，原站 SEO 元数据字段均保留。

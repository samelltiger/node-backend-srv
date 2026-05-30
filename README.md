# 服务器环境信息监控系统

## 项目简介

这是一个基于 Node.js 开发的前后端分离项目，专门用于实时监控和展示服务器的基本环境信息。系统通过简洁美观的界面，为用户提供服务器运行状态的实时可视化展示。

## 其他教程/文章
[🚀 保姆级教程 | 从0到1搭建AI提示词网站（Go+Vue+Claude全流程）](https://egtmutdg24.feishu.cn/docx/OlzFdN9NWoskXGxJn0rcTMwFnEd?from=from_copylink)

[Claude Code+宝塔面板：Nodejs/Next.js 网站上线部署的喂饭级教程，前端后端分分钟搞定！](https://mp.weixin.qq.com/s/Rth5GhqlffSzaz2WnvQfhQ)

[Claude Code+宝塔面板：网站上线部署的喂饭级教程，前端后端分分钟搞定！](https://mp.weixin.qq.com/s/iFLmoLe_cr0xPaIcXGZvSw)

[Claude 和 Cursor 的最佳拍档！宝塔面板 1 小时成功上线（前端篇）](https://mp.weixin.qq.com/s/RiZziuB_xrLwmpTWmxgIug)

[3个月变永久！claude code给我写了一套脚本，帮我把网站HTTPS成本降为0](https://mp.weixin.qq.com/s/Yvp7UTLM4w75ILE-yAwIgA)

[Claude Code+Jenkins急速打造网站部署的上线系统](https://mp.weixin.qq.com/s/vjzw9K4TMwSnt-wel-prFg)

[“别再让AI网站丑下去了！”涛哥用Claude code实战MinIO主题移植，效果炸裂！完全去掉AI味！](https://mp.weixin.qq.com/s/3OGKZqAT7-i--Qhl19eu9w)

## 核心功能

### 🔒 安全信息展示
- **IP地址保护机制**：默认以星号(*)屏蔽真实IP地址
- **点击查看功能**：用户需主动点击按钮才能查看完整IP信息
- **信息安全保障**：确保敏感信息不会在页面上直接暴露

### 📊 实时环境监控
- **系统信息**：操作系统类型、架构、主机名、运行时间
- **内存状态**：总内存、可用内存、CPU核心数
- **性能指标**：系统负载平均值、实时运行状态

### 🔄 自动数据更新
- **智能轮询**：前端每5秒自动获取最新服务器数据
- **实时刷新**：无需手动操作即可查看最新状态
- **状态指示**：清晰的加载动画和更新时间显示

## 技术特点

### 后端技术栈
- **Node.js + Express**：轻量级高性能服务器框架
- **CORS支持**：跨域资源共享配置
- **原生OS模块**：直接获取系统环境信息

### 前端技术栈
- **纯HTML/CSS/JavaScript**：无框架依赖，性能优秀
- **响应式设计**：适配各种屏幕尺寸
- **现代化UI**：渐变背景、卡片布局、悬停效果

### 安全特性
- **信息脱敏**：敏感数据默认隐藏
- **用户控制**：重要信息需要用户主动查看
- **错误处理**：完善的异常捕获和用户提示

## 使用场景

- 🏢 **运维监控**：实时查看服务器运行状态
- 🎓 **教学演示**：展示服务器环境信息
- 🔧 **开发调试**：快速获取开发环境信息
- 📈 **性能监控**：监控系统资源使用情况

## 快速开始

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动服务**
   ```bash
   npm start
   ```

3. **访问系统**
   打开浏览器访问 `http://localhost:3000`

## 项目优势

- ✅ **轻量级**：无需复杂配置，开箱即用
- ✅ **实时性**：数据自动更新，无需手动刷新
- ✅ **安全性**：敏感信息保护机制完善
- ✅ **美观性**：现代化UI设计，用户体验优秀
- ✅ **兼容性**：支持主流浏览器，响应式布局

## 注意事项

- 本项目仅展示不涉及系统安全的基本环境信息
- 所有敏感信息都有相应的保护机制
- 系统设计遵循最小权限原则，只获取必要信息

---

## 联系方式

- 项目主页：[https://github.com/samelltiger/prompt-backend-template](https://github.com/samelltiger/prompt-backend-template)
- 微信：ithulianwang  （加我好友，拉你进AI编程交流群）
- 公众号： 涛哥AI编程
![](images/微信公众号.jpg)
- 网站：[https://nano-banana.yueshu365.cn/](https://nano-banana.yueshu365.cn/)

## 我的产品

我正在做一个英语学习网站：**Video Language Learn**。

它把真实英文视频拆成可以逐句训练的学习页面，支持逐句精听、影子跟读、盲听、听写训练和重点词汇沉淀。

- 首页：https://www.yueshu365.com/
- 英语口语素材库：https://www.yueshu365.com/library/english-speaking-materials/
- 影子跟读资料库：https://www.yueshu365.com/library/shadowing-materials/
- 视频学英语指南：https://www.yueshu365.com/guides/how-to-learn-english-with-videos/


**项目定位**：一个专注于服务器环境信息展示的轻量级监控工具，适合开发、测试和教学使用。

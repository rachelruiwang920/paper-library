# 文献库 · Paper Library

一个纯前端静态文献库网站，用于记录论文的基本信息、研究地图和关键图，支持本地存储、文献上传解析和分类筛选。

## 项目结构

```text
paper-library/
├── index.html          # 页面结构
├── styles.css          # 样式
├── app.js              # 主要逻辑：数据、渲染、上传解析、分类筛选
├── assets/             # 内置论文关键图
│   ├── nerf/
│   └── alphafold/
├── vendor/             # 本地化的 PDF.js，离线可用
└── README.md
```

## 数据字段

每篇论文包含：

- 基本信息：标题、作者、会议/年份、链接、主题标签
- 分类字段：`category`（AI / AI医学交叉 / AI算法研究 / 神经网络3D视觉建模方法 / 机器学习 / 智能体隐私保护 / 区块链 / 信息安全 / 网络通信）
- 期刊级别：`venueLevel`（如 CCF-A、JCR Q1）
- 第一作者介绍：`authorIntro`（100 字以内）
- 研究地图：Problem、Contribution、Method、Evidence、Limitations、Follow-up idea
- 引用追踪：Backward citations、Forward citations
- 关键图：`figures`（图片地址 + 图注）

数据保存在浏览器 `localStorage` 中，键名为 `paper-library.v1`。

## 本地运行

直接用浏览器打开 `index.html` 即可，不需要服务器。

## 发布更新

```powershell
cd C:\Users\36242\Documents\ChatGPT\信息隐私与安全\paper-library
git add .
git commit -m "更新文献库"
git push origin main
```

推送后 GitHub Pages 会自动重新构建：

```text
https://rachelruiwang920.github.io/paper-library/
```

## 注意事项

- 新增、编辑、上传的文献只保存在当前浏览器，换设备不会同步。
- PDF 上传解析依赖本地 `vendor/pdf.min.js`，可离线使用。
- 上传图片会自动压缩到长边 1600px 的 JPEG，以节省 `localStorage` 空间。

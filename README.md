# FlexRAG 产品介绍站

独立的中文静态单页，用于项目介绍与产品演示。不依赖 React、构建工具或 FlexRAG 后端。目录放在应用仓库之外，避免开发服务器误将它作为应用源码热更新。

## 预览

在本目录运行：

```bash
python3 serve.py
```

访问 `http://localhost:4175`。`serve.py` 支持 HTTP Range，内嵌视频可以正常拖动进度；Safari 播放本地视频也需要这一点。

## 内容

- 首屏下方的产品演示视频（`#film`），65 秒，英文配音、烧录英文字幕
- 入库与提问双阶段管线，各环节可独立调节
- OCR 版面分析、结构化分块与图文上下文
- 多轮改写、复杂问题分解与可选 RAPTOR 层级摘要
- PDF 分块与原文高亮对照
- 聚焦单个实体的轻量关系图谱与关系证据
- 检索参数调试与结果检查
- 多轮对话、会话级检索配置、流式回答与来源文档查看
- 可插拔组件、Python SDK、FastAPI 与 CLI

截图来自本地运行的真实 FlexRAG，保存在 `assets/` 中。网站不会读取数据库、发送登录凭据或请求应用 API。截图中的演示文档为公开论文，公开部署时请遵循原论文的许可与引用要求。

## 文件

- `index.html`：语义化页面内容
- `styles.css`：响应式布局、主题与减少动态效果支持
- `script.js`：移动导航、截图预览与代码复制
- `serve.py`：支持 Range 的本地静态服务器，供视频播放与拖动
- `assets/flexrag-product-story.mp4`：产品演示成片
- `assets/flexrag-product-story-poster.jpg`：视频封面

重新生成视频后，把成片与封面复制到 `assets/`，保持页面引用同名文件即可。

公开部署时只上传 `index.html`、`styles.css`、`script.js` 与 `assets/`；`README.md` 和 `serve.py` 仅用于本地预览。

字体与截图均在本地，无需外部网络。DM Sans 来自 Google Fonts，按 SIL Open Font License 使用；中文回退到系统字体。

# 每日计划 AI

一个可直接在浏览器中运行的个人计划工具。项目使用原生 HTML、CSS 和 JavaScript，不需要安装依赖或启动服务。

## 在线使用

[打开每日计划 AI](https://08meteor.github.io/daily-plan-ai/)

建议在 Windows 或 macOS 上使用最新版 Chrome、Edge；macOS 也可使用最新版 Safari。网页通过 HTTPS 提供，可直接导入 Markdown、保存任务并导出 CSV。

> GitHub 仓库页用于查看代码和说明；请使用上面的在线地址打开应用。

## 功能

- 用自然语言添加当天或未来日期的任务，也可从 Markdown 清单导入。
- 创建按顺序解锁的系列任务，并从 Markdown 文件导入系列步骤。
- 手动调整任务时长、记录完成情况和实际用时。
- 查看月历和后续计划；未完成的每日任务会顺延，并保留来源日期。
- 用星星、连续完成天数和阶段奖励记录进度。
- 导出 CSV，备份任务与完成记录。

## 本地运行

1. 下载或克隆本仓库。
2. 用 Chrome、Edge 或其他现代浏览器打开 `index.html`。
3. 直接开始记录任务。AI API 配置是可选的；留空时使用本地解析逻辑。

建议优先使用在线地址。直接打开本地 HTML 时，浏览器对 `file://` 页面的本地存储处理可能不同；在线版可以让同一浏览器配置稳定保存。应用数据仍保存在各自浏览器中，Windows 与 Mac 之间不会自动同步，可通过导出 CSV 备份。

## 数据与隐私

任务、系列、完成记录和 AI 设置保存在当前浏览器的本地存储中，不会自动同步到其他浏览器或设备。请使用应用内的 CSV 导出功能自行备份。

如果填写兼容 OpenAI 的服务地址、模型和 API Key，提交的计划文本会发送给该服务处理；API Key 保存在当前浏览器本地。所用服务必须允许来自 `https://08meteor.github.io` 的浏览器跨域请求（CORS），否则浏览器会阻止请求并改用本地解析。未配置时，任务解析在本机完成。导入的 Markdown 文件由浏览器读取，应用不会主动上传文件。

## 项目结构

```text
daily-plan-ai/
├── index.html    # 独立运行的应用，包含界面样式和交互逻辑
├── README.md     # 使用说明
├── LICENSE       # MIT License
└── .gitignore
```

应用保持单文件形式，便于下载后直接运行，也方便作为桌面快捷入口打开。

## 跨平台验证

每次推送或提交 Pull Request 时，GitHub Actions 会在 Windows 和 macOS 上运行浏览器冒烟检查，覆盖任务保存、Markdown 导入、系列任务和 CSV 导出。macOS 上也已手动检查最新版 Safari。

本地运行检查：

```sh
npm ci
npx playwright install chromium
npm test
```

## 许可证

本项目以 MIT License 发布，详见 [LICENSE](LICENSE)。

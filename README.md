# BenJoang.github.io · 个人主页与作品集

默认深色（支持右上角一键切换浅色画廊纸面）纯静态个人作品集网站，零构建依赖，可直接推送至 GitHub Pages 免费上线。

## 页面结构

* **首屏**：大号 `BenJoang` 标题 + 真实 GitHub 黑白漫画头像（[assets/avatar.png](./assets/avatar.png)，带 3D 视差倾斜与点击彩蛋）
* **01 《魔塔救公主·零》**：大傻水工作室像素魔塔 RPG（Windows v1.0.0），3 张实机截图切换与全屏灯箱
* **02 Basalt 开源社区贡献**：常青展示 Blackwell 双平台（PRO 6000 & RTX 5090）NVFP4 / MXFP8 硬件基准与部署链路，不写死版本号，并直连 GitHub 实时 PR 列表
* **03 LLM-Graph**：QQ 群聊持久运行场景（按群独立 `MEMORY.md` 记忆压缩、审图、TTS、联网搜索）+ Electron 桌面工作台与事件溯源存储
* **04 突发水体识别与山洪监测平台**：EoMT × WAFT 光流 4 场景真实识别图切换 + 核心指标卡片（97% mIoU、2.07× 加速、二三维测流、平台入口）
* **经历与关于**：仅展示两段实习经历（上海神工智航、上海勘察设计研究院），已隐去就读学校、年级与手机号等隐私信息

## 本地预览

直接双击打开 `index.html`，或在当前目录运行：

```powershell
python -m http.server 8080
```

## 部署到 GitHub Pages（免费）

1. 在 GitHub（`BenJoang`）新建名为 `BenJoang.github.io` 的 Public 仓库。
2. 在本目录执行：

```powershell
git init
git add .
git commit -m "init BenJoang portfolio"
git branch -M main
git remote add origin https://github.com/BenJoang/BenJoang.github.io.git
git push -u origin main
```

3. 打开仓库 **Settings → Pages** → **Build and deployment** → 选择 `Deploy from a branch` → `main` / `/ (root)` → Save，等待 1–2 分钟即可访问 `https://benjoang.github.io`。

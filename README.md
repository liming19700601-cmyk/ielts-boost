# 🍁 IELTS 6.5/7.0 靶向冲刺工作台（英华 OSSD 高二专属定制版）

专为 **现阶段总分 5.5（听力 5.5 / 阅读 4.5 / 写作 5.5 / 口语 6.0）**、在读 **OSSD 高二（G11）**、目标冲刺 **加拿大名校本科（总分 6.5~7.0，单项不低于 6.0）** 定制的纯前端雅思弱项提分 Web 应用。

无需任何后端服务器或数据库，**直接上传到 GitHub 开启 GitHub Pages 即可免费永久在线访问**（支持电脑、iPad、手机自适应）。

---

## 🎯 核心针对性设计

1. **头号攻坚 · 阅读 4.5 → 6.5/7.0（占每日精力 50%）**
   - **仿真机考分屏限时训练**：还原真实雅思机考左文右题界面，支持**机考荧光笔划选高亮**、倒计时、一键**定位原文绿色证据句**及同义替换拆解。
   - **剑雅高频同义替换连连看 + 语境表**：解决国际高中学生「用原词去原文硬找找不到」的头号痛点。
   - **长难句 X 光主干秒抓器**：一键高亮主句核心主谓宾、弱化插入语与后置定语，告别逐词硬译。
   - **T / F / NG 逻辑断案室**：专治 `FALSE` 与 `NOT GIVEN` 过度脑补混淆。

2. **提分王牌 · 听力 5.5 → 7.0+（占每日精力 25%）**
   - 内置多口音语音合成（英音 / 加拿大北美音 / 澳音 + `0.85x / 1.0x / 1.15x` 调速），无外链音频失效烦恼。
   - **Part 1/3 自我修正干扰项训练**（含加拿大邮编格式如 `M5S 2E8`、数字与转折词陷阱）。
   - **必拼高频易错词听写王** & **Part 4 学术讲座词性预判填空**。

3. **破 6 红线 · 写作 5.5 → 6.5（满足加本单项 ≥ 6.0 硬指标）**
   - **OSSD 典型 5.5 分病句急救室**：专治逗号连句（Comma Splice）、口语词入文（`kids / a lot of / big problem`）、可数名词漏冠词/复数、逻辑跳步。
   - **Task 2 计时写作台 + 本地智能体检 + 可选 AI 考官精批**（自带 7.0+ 范文对照，也可在设置中填入 DeepSeek / OpenAI API Key 开启逐句精改，Key 仅保存在本地浏览器）。

4. **口语 6.0 → 6.5 保温舱 + 自动错题本**
   - Part 2 准备/陈述计时器 + 浏览器本地录音回放自查过去时态；所有做错题目自动汇总至【错题与同义词本】，支持 JSON 跨设备备份导入导出。

---

## 🚀 3 分钟部署到 GitHub Pages 教程

### 方法一：网页直接拖拽上传（最简单，无需命令行）
1. 登录你的 GitHub，点击右上角 **`+` → `New repository`**。
2. 仓库名填例如 `ielts-boost`，选择 **Public**（免费开启 GitHub Pages 推荐 Public），点击 **Create repository**。
3. 在新建的空仓库页面点击 **`uploading an existing file`**。
4. 打开本项目的文件夹 `/Users/forrestfu/.gemini/antigravity/scratch/ielts-boost-ossd`，把里面的所有文件和文件夹（`index.html`、`.nojekyll`、`css`、`js`、`README.md`）一起拖进网页上传框，点击底部绿色的 **Commit changes**。
5. 点击仓库顶部的 **Settings** → 左侧菜单找到 **Pages**。
6. 在 **Build and deployment → Branch** 下拉框选择 **`main`**（或 `master`），文件夹保持 **`/ (root)`**，点击 **Save**。
7. 等待约 1 分钟刷新页面，顶部就会出现专属网址：`https://<你的GitHub用户名>.github.io/ielts-boost/`，发给孩子收藏到电脑和 iPad 浏览器书签即可每天打卡！

### 方法二：使用 Git 命令行推送
```bash
cd /Users/forrestfu/.gemini/antigravity/scratch/ielts-boost-ossd
git init
git add .
git commit -m "Init IELTS 6.5/7.0 OSSD targeted practice app"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<你的仓库名>.git
git push -u origin main
```
推送后同样在 GitHub 仓库的 **Settings → Pages** 中将 Branch 设为 `main` / `/ (root)` 即可。

# Jerry · 个人主页

一个用 [Astro](https://astro.build) 搭的静态单页站点：**首屏自我介绍 → 关于我 → 作品集 → 联系方式**。
明亮活泼的配色，全站自建 CSS，没有 Tailwind、没有第三方 UI 组件库、没有外部图片/字体请求。

线上地址：<https://xiaoxinge2008.github.io/jerry/>

---

## 1. 你需要改的地方：只有一个文件

```
src/data/site.ts
```

里面所有的个人信息、项目、技能、链接都在这个文件中集中管理。
凡是 **【方括号】** 包住的都是我放的占位文字（不是真实信息），换成你自己的即可。

留成 `''` 或 `[]` 的字段，对应模块会**自动从页面上消失**，不用改任何组件。

改完保存，浏览器立刻热更新。

## 2. 本地跑起来

前置条件：Node.js **22.23.4 或更高**（Astro 7 的最低要求，建议直接装 Node 24 LTS）。

```bash
npm install     # 或 bun install
npm run dev     # 或 bun run dev
```

打开终端提示的地址（默认 <http://localhost:4321>）。

其它命令：

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 开发服务器，带热更新 |
| `npm run build` | 产出静态站点到 `dist/` |
| `npm run preview` | 本地预览 build 之后的结果（上线前建议看一眼这个） |
| `npm run check` | TypeScript + Astro 类型检查 |

## 3. 目录结构

```
jerry/
├─ astro.config.mjs          # site 地址在这里，换域名只改这一行
├─ .github/workflows/deploy.yml  # 推 main → 自动发 GitHub Pages
├─ public/                   # 原样拷贝的文件：favicon、简历 pdf 放这里
└─ src/
   ├─ data/site.ts           # ★ 唯一需要你填的内容文件
   ├─ styles/global.css      # 设计变量（配色/圆角/阴影/字体）都在这
   ├─ layouts/Layout.astro   # <head>、SEO、分享卡片、JSON-LD
   ├─ components/            # Hero / About / Projects / Contact / Header / Footer / Icon
   └─ pages/                 # index.astro（首页）、404.astro
```

## 4. 上线（GitHub Pages）

仓库推上去之后，只需在 GitHub 上点一次设置：

1. 打开仓库 → **Settings** → **Pages**
2. **Build and deployment** → Source 选 **GitHub Actions**（不要选 Deploy from a branch）
3. 推送 `git push origin main`
4. **Actions** 标签页看 `Deploy to GitHub Pages` 跑完，绿色就是成功了
5. 访问 `https://xiaoxinge2008.github.io/jerry/`

> Workflow 文件已经写好放在仓库里，不需要再做别的配置。
> 部署凭证用的是仓库自带的 Pages 权限（`GITHUB_TOKEN`），**不需要**你填任何 secret。

### 想用独立域名？

1. 在域名商处加一条 `CNAME` 记录指向 `<用户名>.github.io`
2. GitHub → Settings → Pages → Custom domain 填上你的域名
3. 改 `astro.config.mjs`：`site` 改成 `https://你的域名/`，**同时把 `base` 删掉或改成 `'/'`**
4. 顺手把 `public/robots.txt` 里的地址一起改掉

> ⚠️ `site` 和 `base` 必须成对修改。Astro **不会**从 `site` 自动推导 `base`，
> 漏改 `base` 会出现「本地正常、线上白屏」——因为 CSS/JS 被请求到了域名根目录。

## 5. 想加内容 / 改样式

- **加一个项目**：复制 `src/data/site.ts` 里 `projects` 数组中的一个对象改掉就行。
- **加社交链接**：编辑 `contact.links`，任意数量，页面自动排列。
- **加简历下载**：把 pdf 放进 `public/`（比如 `public/resume.pdf`），然后把 `contact.resume` 写成 `'/resume.pdf'`。
- **放头像**：图片放进 `src/assets/`，把 `site.avatar` 指向它；不放的话会显示名字首字母的渐变图形。
- **改配色**：`src/styles/global.css` 顶部的 `:root` 变量，改一处全站生效。

## 6. 隐私提醒

公开页面上的邮箱很容易被爬虫抓走用于发垃圾邮件。当前实现是直接把邮箱写进 `mailto:` 链接（对正常使用最方便）。
如果你很在意，可以考虑：只留 GitHub / 社交链接，或用 GitHub Issue 表单当联系方式。要哪种跟我说，我来改。

---

Built with Astro · MIT 许可自由使用这份模板

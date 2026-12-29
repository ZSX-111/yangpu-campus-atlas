# 参与改进

欢迎纠错、提问和 PR。这个项目是一个**非官方**的校园资料原型：事实尽量给出官方出处，推断与设计化内容单独标注，不把猜测写成校史。

## 最需要的帮助

### 1. 资料纠错

请使用 [资料纠错 / 补充](.github/ISSUE_TEMPLATE/data_correction.yml) 模板，尽量提供：

- 涉及页面或直达路由（如 `/#/map/library`、`/#/colleges/jiaoshi`）；
- 页面当前文字；
- 建议改成什么；
- 官方链接、标题与日期，或官方文件截图。

尤其欢迎补充：

- 各栋楼的开工 / 封顶 / 竣工年份；
- 教学楼、宿舍、食堂的准确楼层与内部功能；
- 室外排球场的位置、片数、朝向；
- 校园道路正式命名图；
- 体育中心各馆与“一期体育馆”的对应关系。

### 2. 打不开 / 显示异常

请使用 [故障反馈](.github/ISSUE_TEMPLATE/bug_report.yml) 模板，写清浏览器、系统、访问方式、截图和控制台报错。如果地图页显示“2D 兼容模式”，请一并说明——那通常表示 WebGL 被关闭或不被该浏览器支持。

### 3. 使用疑问与建议

请使用 [使用疑问 / 讨论](.github/ISSUE_TEMPLATE/question.yml)。也可以直接开一个普通 Issue。

## 本地开发

环境：Node.js 18 或更高（建议 22 LTS）。

```bash
npm install
npm run build      # 打包 js/app.bundle.js 并刷新 index.html 中的资源哈希
npm run check      # 数据完整性 + 构建一致性检查
npm run serve      # http://127.0.0.1:4173/
npm run stage      # 生成 dist/（GitHub Pages 用）
```

> Windows PowerShell 若提示“禁止运行脚本 npm.ps1”，把 `npm` 换成 `npm.cmd`，或直接运行对应的 `node scripts/…` 文件。

也可以**不运行任何命令**，直接双击 `index.html`：脚本和校园数据已内嵌，可离线打开。

### 代码结构

- `js/app.js`：视图/路由、学院与档案渲染、地图 UI 联动、2D 兼容地图。
- `js/scene.js`：Three.js 3D 校园沙盘。
- `js/data.js`：学校、20 个学院、资料与推断文字。
- `assets/campus.json`：从官方公开地图整理的几何、名录数据。
- `js/app.bundle.js`：构建产物，已提交，供 Pages 与离线打开使用。
- `scripts/build.mjs`、`scripts/check.mjs`、`scripts/stage.mjs`：构建、检查、部署暂存。

### 提交约定

1. 改完源文件后运行 `npm run build`，**同时提交重新生成的 `js/app.bundle.js` 和 `index.html` 资源哈希**。
2. 至少运行一次 `npm run check`。
3. 新增或更正资料时，请同时更新：
   - 页面用到的 `js/data.js`；
   - 相应来源信息；
   - 如果影响“待确认清单”，更新 `/method` 与 `SOURCES_AND_ASSUMPTIONS.md`；
   - 如果改变几何数量，更新 `scripts/check.mjs` 与 README 中的数字。
4. **不要把推断包装成官方事实**。无法核对的年份、层数、内部构造，应继续标为“待确认”并说明原因。
5. UI 改动请在 1440、1024、768、390 宽度和 Chrome、Firefox、Safari/WebKit 至少各看一遍；如改动 3D，还应在关闭 WebGL 时确认 2D 兼容地图仍然可用。

## 图片与版权

- 学校校标、官网照片与官方地图实景图只用于本非官方原型的展示与说明；不要作为自己的原创素材再发布。
- 提交新图片前，请确认你有权使用，并注明来源与许可。
- 不提交抓取到的整站源码、登录态 Cookie、密钥、Token 或其他个人数据。

## 问题处理

Issues 会按“故障 / 资料 / 疑问”区分。涉及官方口径的更正，会优先核对来源再改；无法核实的建议会保留在待确认说明里，而不是直接写进正文。

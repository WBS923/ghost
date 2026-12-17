# 鬼刀 GHOSTBLADE · 非官方粉丝介绍页（原生版）

纯 HTML + CSS + JavaScript，无框架、无构建步骤、无外部依赖。

## 运行

直接双击 `ghost.html` 即可（图片为相对路径，本地打开也能显示）。

如果希望用本地服务器预览：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 文件结构

```
ghostblade-native/
├── ghost.html      页面结构
├── ghost.css      全部样式（颜色/字体/间距/动效变量在 :root）
├── ghost.js       数据 + 交互（导航、人物弹窗、画廊、灯箱）
├── favicon.svg
└── img/
    ├── hero.jpg            首屏背景（1280×604）
    ├── char-haqinyan.jpg   人物图（900×1432）
    ├── char-fengling.jpg   人物图（900×1328）
    ├── ghostblade.jpg      鬼刀立绘（800×995）
    └── 01/06/07/11/12/14/17/23/34/35.jpg   画廊图
```

## 替换内容

- **人物信息**：`ghost.js` 顶部 `CHARACTERS` 对象，字段为 `no / name / role / img / alt / desc / facts / tags`。
  某位角色暂无立绘时把 `img` 设为 `null`，弹窗会自动收成单列文字档案。
  鬼刀使用宽幅图文卡（`ghost.html` 中 `char--wide`），其余角色为竖版卡；新增角色复制一张竖版卡即可。
- **画廊**：`ghost.js` 的 `ARTWORKS` 数组，`src / w / h / alt`。
  `w/h` 必须填真实像素，用于预留空间、避免图片加载时布局跳动；新增或删除后无需手动排队，JS 会自动按“最矮列优先”分列。
- **首屏**：`img/hero.jpg`，建议横版 16:9 或更宽、短边 ≥1400px 的图；替换后在 `ghost.css` 中调整 `.hero__bg` 的 `background-position` 以保住人物主体。
- **作者链接**：`ghost.html` 中 `#author` 区块的 `.author__links`。
- **配色 / 字体**：`ghost.css` 顶部 `:root` 变量。

## 交互说明

- 导航：滚动 24px 后加深并模糊；移动端全屏菜单（Esc 关闭、锁滚动、焦点圈定）。
- 人物卡片：点击打开档案弹窗，Esc 关闭，Tab 焦点限制在弹窗内，关闭后焦点回到触发卡片。
- 画廊：3 / 2 / 1 列自适应瀑布流，点击进入大图；← → 切换、Esc 关闭、手机左右滑动，关闭后焦点回到原图。
- 动效：`prefers-reduced-motion` 下全部关闭。

## 待核实 / 待补充

1. 10 张画作的作品名与创作年份未核实，页面统一显示“作品名待核实”。
2. 两张人物立绘是否为对应角色的官方图未获确认，必要时请替换或在页脚注明。
3. “鬼刀”角色暂无可靠立绘，现为纯文字档案。
4. 作者四个外链（ArtStation / DeviantArt / Patreon / X）为公开资料整理，上线前建议逐个打开确认。
5. 图片版权归 WLOP 所有；公开上线前请取得授权或替换为已授权素材。

## 已验证

- 1440 / 1920 / 1024 / 768 / 390 宽度下无横向溢出。
- 无控制台报错、无破图。
- 人物弹窗、灯箱的 Tab / Esc / 方向键与焦点归还均实测通过。
- 移动端菜单展开、关闭与品牌标识显示正常。

未验证：Safari / Firefox、真机、读屏软件、弱网加载表现。

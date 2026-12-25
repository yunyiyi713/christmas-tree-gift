# Christmas Tree Gift — 伪装背单词解锁的 3D 粒子圣诞树

[![CI](https://github.com/yunyiyi713/christmas-tree-gift/actions/workflows/ci.yml/badge.svg)](https://github.com/yunyiyi713/christmas-tree-gift/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2563eb)](https://yunyiyi713.github.io/christmas-tree-gift/)
[![Three.js](https://img.shields.io/badge/Three.js-0.160.0-black)](https://threejs.org/)
[![Single File](https://img.shields.io/badge/delivery-single%20index.html-10b981)](./index.html)
[![License: MIT](https://img.shields.io/badge/license-MIT-f59e0b)](./LICENSE)

> **在线体验**：[https://yunyiyi713.github.io/christmas-tree-gift/](https://yunyiyi713.github.io/christmas-tree-gift/)

表面上是正经的 **WordFlow 背单词打卡页**；把 12 个单词全部标记为「已掌握」后，卡片突然变为「Merry Christmas」——拆开礼物，**72,000 粒子 3D 圣诞树**在星夜里织出，附带 6 个表白礼盒、7 款小游戏、7 种魔法玩法、12 个隐藏彩蛋与冬夜小狗终章。手机 / 平板 / 电脑全端适配。

---

## 核心创意与工程亮点

- **双层叙事状态机**：设计「伪装学习页 → 星种点亮 → 点字暗号 → 流星织树 → 礼盒表白 → 粒子绽名 → 冬夜终章」多阶段状态流转，并用 `localStorage` 持久化进度。
- **7.2 万粒子 WebGL 渲染引擎**：基于 Three.js `EffectComposer` + `UnrealBloomPass` + `OutputPass`，支持多形态位置 / 颜色 / 大小插值变形、旋转缩放、流星与 DIY 装扮。
- **零构建单文件交付**：全部 HTML / CSS / ES Module JS 与内联素材打包进单个 `index.html`，修改顶部 3 行 `window.CHRISTMAS_CONFIG` 即可自定义专属名字，双击即玩。
- **零依赖实时音频合成**：使用 Web Audio API 现场合成背景音乐与交互音效，无外部音频文件依赖。

## 性能优化实践

- **高分屏 DPR 封顶**：`renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`，避免平板/Retina 屏过度渲染。
- **按场景休眠 3D 管线**：在学习伪装页、全屏小游戏以及 `document.hidden`（切后台）期间直接跳过 3D 粒子计算与后期泛光渲染，降低 GPU/CPU 功耗。
- **时间步长钳制与对象复用**：动画循环统一限制 `dt <= 0.05s` 防止切回前台物理跳变；循环内复用临时 `THREE.Vector3` 减少 GC 压力。
- **DOM 写入节流**：通过 `mainHudDomCache` 仅在显隐状态变化时才操作 HUD DOM 类名。

---

## 实机预览

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/01-disguise-study-page.png" alt="WordFlow 伪装背单词页" width="100%" /><br />
      <sub>① 伪装层：WordFlow 每日词汇打卡页</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/04-particle-tree.png" alt="3D 粒子圣诞树" width="100%" /><br />
      <sub>② 主场景：72,000 粒子 3D 圣诞树与泛光</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/03-climax-name.png" alt="粒子绽放名字" width="100%" /><br />
      <sub>③ 高潮形态：粒子重组为专属名字</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/06-gift-card.png" alt="礼盒情话卡" width="100%" /><br />
      <sub>④ 互动礼盒：拆封动效与情话卡片</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/07-night-playground.png" alt="星夜游乐场" width="100%" /><br />
      <sub>⑤ 星夜游乐场：7 款内置小游戏</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/10-bed-finale.png" alt="冬夜小床终章" width="100%" /><br />
      <sub>⑥ 冬夜终章：小狗陪伴与隐藏彩蛋</sub>
    </td>
  </tr>
</table>

---

## 快速使用与自定义

1. 打开 `index.html` 顶部（第 8–16 行）修改配置：

```html
<script>
  window.CHRISTMAS_CONFIG = {
    owner: '顾云舟',             // 送礼人（开场点字暗号自动拆字）
    name: '小仙女',              // 收礼人（粒子绽名形态）
    nameSub: '圣诞快乐，我的女孩' // 副标题
  };
</script>
```

2. 双击 `index.html` 或启动本地静态服务器预览：

```bash
python -m http.server 8080
# 或运行仓库静态校验
node scripts/check.mjs
```

3. **解锁方式**：把伪装页 12 个单词全部标记为「已掌握」→ 轻点「Merry Christmas」卡片。想重置进度，在控制台执行 `localStorage.clear()` 后刷新。

---

## 仓库结构

```text
christmas-tree-gift/
├── index.html                  # 单文件主程序（Three.js 粒子引擎 + 全部玩法）
├── scripts/check.mjs           # 零依赖静态校验脚本（配置 / 脚本语法 / 截图）
├── .github/workflows/          # CI 校验与 GitHub Pages 自动部署
├── screenshots/                # 实机预览截图
├── LICENSE                     # MIT 开源协议
└── README.md                   # 项目说明
```

## License

[MIT License](./LICENSE)。第三方依赖 Three.js 遵循其 MIT 协议。

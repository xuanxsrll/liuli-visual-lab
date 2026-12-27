# <img src="brand/liuli.png" width="40" height="40" alt="" /> 琉璃 · 网页特效与提示词工作台

**[在线体验](https://xuanxsrll.github.io/liuli-visual-lab/)** · [A/B 对照台](https://xuanxsrll.github.io/liuli-visual-lab/compare.html) · [下载离线版 ZIP](https://github.com/xuanxsrll/liuli-visual-lab/releases/latest/download/liuli-visual-lab.zip) · [English](README.en.md) · [代码 MIT](LICENSE) · [标志使用说明](brand/NOTICE.md)

不知道怎么向 AI 描述网页特效？先看效果、调颜色、叠图层，再把你选定的色值、参数和绘制顺序复制给 AI。

**133 个中英词条 · 124 项带演示 · 22 种可调效果**。原生 HTML、CSS 和 JavaScript，无需安装、构建或 API Key。

[![中文参考库与组合画布。顶部可切换独立示例和融入项目两种提示词用途](docs/zh.png)](https://xuanxsrll.github.io/liuli-visual-lab/)

## 从效果到提示词

1. **搜词条**。用「长虹玻璃」或 `Reeded Glass` 搜索，直接在卡片里试效果。
2. **调画布**。点「加入」或拖入画布，调 HEX、色相、不透明度和图层顺序。
3. **选用途并复制**。在顶部切换用途，点「复制组合提示词」。复制单个词条或图层时也使用当前模式。

| 想做什么 | 选择 | 导出的提示词会要求 AI 做什么 |
| --- | --- | --- |
| 单开一个对话看效果 | **独立示例**（默认） | 生成离线单文件 HTML，按容器缩放。只有动态背景才要求播放控制。 |
| 给已有页面的卡片或首屏加质感 | **融入项目** | 沿用现有技术栈和组件样式，适配容器和设备像素比，保留原文与交互。粘贴时请指定目标组件。 |

## 导出绘制算法

需要精确复现时，勾选顶部的「**附绘制算法**」。两种用途和 A/B 对照台都支持这个选项。展开画布下方的「预览提示词」可查看完整内容，点「保存为 TXT」即可带走当前方案。[查看界面](docs/algorithm.png)

22 种可调效果会按当前参数附上绘制公式、取样顺序和图层合成规则。例如，纸纤维密度为 68 时，提示词会指定用种子 531 生成 14,280 根短直线。下面的封面将这些短线先画在透明图层上，再以 35% 不透明度一次合成。普通界面词条保留简短说明。

## 试做一张纸感封面

[直接打开组合](https://xuanxsrll.github.io/liuli-visual-lab/?example=paper&mode=project#studio)，拖动「纸纤维」的不透明度，观察颗粒如何影响底层渐变。试着降到 0%，再调回 35%。

[![网格渐变上叠加不透明度为 35% 的纸纤维，未启用纤维底图](docs/paper.png)](https://xuanxsrll.github.io/liuli-visual-lab/?example=paper&mode=project#studio)

要从头搭建，先清空画布和预览文字，依次加入「网格渐变」和「纸纤维」。关闭「显示该层底图」，把纸纤维不透明度设为 **35%**。选择「融入项目」，保持「附绘制算法」关闭，即可复制下面的常规提示词。

```text
在当前项目的目标组件内实现以下效果，沿用现有技术栈和样式规范。保留业务内容、语义结构与交互，不新建演示页，不引入外部素材或特效库。
底板 #101928。从底到顶按 source-over 合成各层，前景文字与控件独立渲染。
1. 网格渐变 / Mesh Gradient。两团径向渐变在底色上缓慢漂移，边缘平滑衰减。完整背景 · 底色 #572594 / 主色 #ff654a / 辅色 #f5c763，半径 370 px（范围 150–520 px），按容器宽度等比缩放，当前约占宽度的 61.7%。
2. 纸纤维 / Paper Fibers。只叠加明暗交错的短纤维和固定噪点，保持纹理静止、不闪烁。透明叠层，无底图 · #f6e1ba / #e96638 / #86382d，不透明度 35%，纤维密度 68（范围 5–100）。
跟随父容器尺寸和设备像素比（DPR）重绘，背景不拦截前景操作。
缓存静态图层，只在尺寸或参数变化时重绘。
沿用项目的动效控制。尊重 prefers-reduced-motion，减少动态时默认静止，离屏时暂停。
确保文字对比度和键盘焦点清晰。
```

## 比较长虹玻璃的棱距

[打开 14 px 与 34 px 对照](https://xuanxsrll.github.io/liuli-visual-lab/compare.html?example=reed)。两边使用同一张虚构的 ORBIT 海报，只有棱距不同。点「将 A 复制到 B」让两边一致，再只改 B 的一个参数。比较动画时可点「同步重播」。

## 离线使用

[下载 ZIP](https://github.com/xuanxsrll/liuli-visual-lab/releases/latest/download/liuli-visual-lab.zip)，完整解压后用近期版本的 Edge 或 Chrome 打开 `index.html`。独立对照台入口是 `compare.html`。页面在浏览器内生成提示词，不调用 AI 服务，也不上传编辑内容。

<details>
<summary>操作细节与限制</summary>

- 顶部「English / 中文」切换语言时保留用途、算法开关、图层、已调参数和自定义文字。卡片小样会重新创建。多关键词搜索用空格分隔。
- 窄屏点「加入」可跳到画布，点「返回参考库」回到原卡片。列表从底到顶，箭头调序，× 移除。界面模块独立显示在画布下方。
- 在组合里单独复制一层会保留其透明状态。复制词条卡片时使用该卡片的独立效果。色相为零和不透明度为 100% 的默认设置会省略。
- 剪贴板不可用时，按 Ctrl+C、⌘C 或长按复制选中的文本。刷新或关闭页面会清空本次编辑，请提前复制方案。
- 部分词条共享示例，9 项仅提供说明。流体墨水使用柔光与衰减轨迹近似，卡片静止，在大画布手动启用。系统偏好减少动态时，画布默认暂停。

</details>

<details>
<summary>开发与测试</summary>

直接编辑原生文件。`effects.js` 定义并绘制效果，`catalog.js` 和 `samples.js` 提供词条与小样，`app.js` 和 `language.js` 管理交互与双语界面，`prompts.js` 生成提示词。

开发者可用 Node.js 运行 `node --test tests/prompts.test.cjs` 检查两种模式、绘制算法、参数和 README 示例。使用工作台本身无需 Node.js。

</details>

[效果清单与研究资料](docs/references.md) · [反馈问题或建议](https://github.com/xuanxsrll/liuli-visual-lab/issues)

代码采用 [MIT 许可证](LICENSE)。琉璃 Logo 单独保留版权，不在 MIT 授权范围内。发布自己的版本时，请[替换品牌标志](brand/NOTICE.md)。外部参考项目保留各自许可。

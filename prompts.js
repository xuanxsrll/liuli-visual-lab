'use strict'

// The first effect (not necessarily the first item) supplies the initial background.
// An overlay copied on its own should keep the transparency it had in the editor.
function paintsBase(layer, first) {
  return first || layer.backdrop || !layer.overlay
}

function buildPrompt(items, { mode, en, caption = '', ink = false, overlayOnly = false, path = '' }) {
  const project = mode === 'project'
  const say = (zh, english) => (en ? english : zh)
  const backgrounds = items.filter((item) => item.id)
  const hasModules = backgrounds.length !== items.length
  const animated = backgrounds.some((item) => item.motion)
  const pointing = backgrounds.some((item) => item.pointer)
  const staticLayer = (item) => !item.motion && !item.pointer
  const lines = []
  if (project) {
    lines.push(
      say(
        '在当前项目的目标组件内实现以下效果，沿用现有技术栈和样式规范。保留业务内容、语义结构与交互，不新建演示页，不引入外部素材或特效库。',
        'Apply these effects to the target component using the existing stack and styling conventions. Preserve content, semantics and behavior. Do not create a demo page or add external assets or effects libraries.'
      )
    )
  } else {
    lines.push(
      say(
        '制作一个可离线打开的响应式单文件 HTML 示例，使用原生 CSS 和 JavaScript、虚构内容，不依赖外部资源。',
        'Build one offline, responsive HTML file using native CSS and JavaScript, fictional content and no external assets.'
      )
    )
  }
  if (backgrounds.length) {
    if (!project)
      lines.push(
        say(
          '以 600×330 为逻辑坐标，显示尺寸随容器缩放。',
          'Use 600×330 logical coordinates and scale the display to its container.'
        )
      )
    const base = overlayOnly
      ? say(
          '保持背景透明，叠在已有内容下方。',
          'Keep the background transparent under existing content. '
        )
      : say('底板 #101928。', 'Base surface #101928. ')
    lines.push(
      base +
        say(
          '从底到顶按 source-over 合成各层，前景文字与控件独立渲染。',
          'Composite layers bottom to top with source-over. Render text and controls separately.'
        )
    )
  }
  if (hasModules) {
    lines.push(
      project
        ? say(
            '界面词条应用于对应的现有元素，不绘入背景。',
            'Apply UI references to the corresponding existing elements outside the background bitmap.'
          )
        : say(
            '按顺序展示界面模块，放在背景画布之外。',
            'Show UI modules in list order outside the background bitmap.'
          )
    )
  }

  let first = !overlayOnly
  items.forEach((l, i) => {
    const name = en ? l.en : l.cn + ' / ' + l.en
    const prefix = i + 1 + '. ' + name + say('。', '. ')
    if (!l.id) {
      lines.push(prefix + l.desc)
      return
    }
    const base = paintsBase(l, first)
    first = false
    const paper = l.id === 'paper'
    let description = l.desc
    if (paper && !base)
      description = say(
        '只叠加明暗交错的短纤维和固定噪点，保持纹理静止、不闪烁。',
        'Overlay short light and dark fibers with fixed noise. Keep the texture still and flicker-free.'
      )
    if (project && l.id === 'reed')
      description = say(
        '用竖向条带做正弦位移并添加窄高光，形成长虹玻璃折射，保留原有底图。',
        'Refract the existing backdrop in vertical bands with sinusoidal displacement and narrow highlights.'
      )
    if (l.id === 'ink')
      description =
        say(
          '用柔光墨团和衰减轨迹近似墨水，移动或点按注入。',
          'Approximate ink with soft glows and fading trails on pointer movement or tap.'
        ) +
        (ink
          ? say('初始启用。', ' Start enabled.')
          : say('初始静止，手动启用。', ' Start still and require manual activation.'))
    const colors = base || paper ? l.colors : l.colors.slice(1)
    const roles = base ? [say('底色', 'base'), say('主色', 'primary'), say('辅色', 'accent')] : []
    const palette = colors.map((color, j) => (roles[j] ? roles[j] + ' ' + color : color)).join(' / ')
    const parts = [
      (base
        ? say('完整背景', 'Full background')
        : say('透明叠层，无底图', 'Transparent overlay without base artwork')) +
        ' · ' +
        palette,
    ]
    if (l.hue !== 0) parts.push('hue-rotate(' + l.hue + 'deg)')
    if (l.opacity !== 100) parts.push(say('不透明度 ', 'opacity ') + l.opacity + '%')
    // Values are slider settings, not percentages unless the control itself says so.
    const param = l.param.replace(/ \(?(ms|px|%)\)?$/, '')
    const length = [
      'bayer',
      'reed',
      'ink',
      'weave',
      'mesh',
      'mist',
      'aurora',
      'dots',
      'spot',
      'glass',
      'parallax',
    ].includes(l.id)
    const unit = length ? ' px' : /ms/.test(l.param) ? ' ms' : l.param.includes('%') ? '%' : ''
    let setting =
      (en ? param.toLowerCase() : param) +
      ' ' +
      l.value +
      unit +
      say('（范围 ', ' (range ') +
      l.min +
      '–' +
      l.max +
      unit +
      say('）', ')')
    if (project && length)
      setting +=
        say('，按容器宽度等比缩放，当前约占宽度的 ', '. Scale with the container, using about ') +
        ((100 * l.value) / 600).toFixed(1) +
        say('%', '% of its width')
    parts.push(setting)
    if (l.id === 'path') parts.push('d="' + path + '"')
    lines.push(prefix + description + (en ? ' ' : '') + parts.join(say('，', ', ')) + say('。', '.'))
  })

  if (caption) {
    const value = JSON.stringify(caption)
    lines.push(
      project
        ? say(
            '预览文字 ' + value + ' 仅供排版参考，保留项目原文。',
            'Use ' + value + ' for layout reference only. Keep the original copy.'
          )
        : say(
            '左下角用白色粗体显示 ' + value + '，加暗色渐隐衬底。',
            'Place ' + value + ' in bold white at bottom left over a dark fade.'
          )
    )
  }
  if (backgrounds.length) {
    lines.push(
      say(
        '跟随父容器尺寸和设备像素比（DPR）重绘，背景不拦截前景操作。',
        'Redraw for container size and device pixel ratio (DPR). Keep the background from intercepting foreground input.'
      )
    )
    if (backgrounds.some(staticLayer))
      lines.push(
        say(
          '缓存静态图层，只在尺寸或参数变化时重绘。',
          'Cache static layers and redraw them only when dimensions or parameters change.'
        )
      )
    if (pointing)
      lines.push(
        say(
          '在容器上监听指针移动和触屏点按，按交互更新。',
          'Handle pointer movement and taps on the container and update on input.'
        )
      )
    if (animated)
      lines.push(
        project
          ? say(
              '沿用项目的动效控制。尊重 prefers-reduced-motion，减少动态时默认静止，离屏时暂停。',
              'Use existing motion controls. Start still under prefers-reduced-motion and pause when off screen.'
            )
          : say(
              '提供暂停、重播和重置。启用 prefers-reduced-motion 时默认静止。',
              'Include pause, replay and reset. Start still under prefers-reduced-motion.'
            )
      )
    else
      lines.push(
        say('背景不启动持续动画循环。', 'Do not run a continuous animation loop for the background.')
      )
  }
  if (hasModules)
    lines.push(
      say(
        '界面操作支持键盘和触控，转场遵循系统减少动态设置。',
        'Support keyboard and touch input for controls. Respect reduced motion for transitions.'
      )
    )
  lines.push(say('确保文字对比度和键盘焦点清晰。', 'Keep text readable and keyboard focus visible.'))
  return lines.join('\n')
}

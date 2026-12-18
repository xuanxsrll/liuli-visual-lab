'use strict'

// The first effect (not necessarily the first item) supplies the initial background.
// An overlay copied on its own should keep the transparency it had in the editor.
function paintsBase(layer, first) {
  return first || layer.backdrop || !layer.overlay
}

function buildPrompt(
  items,
  { mode, en, caption = '', ink = false, overlayOnly = false, path = '', algorithm = false }
) {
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
  if (algorithm) lines.push(...algorithmSpec(items, en, overlayOnly, project))
  return lines.join('\n')
}

// Optional, language-independent math uses the same logical coordinates as draw().
function algorithmSpec(items, en, overlayOnly = false, project = false) {
  const t = (zh, english) => (en ? english : zh)
  if (!items.some((l) => l.id)) return []
  const out = [
    t(
      '绘制算法（以下数值优先于前面的概括）',
      'Rendering algorithm (use these values over the summary above)'
    ),
    t(
      '600×330 是内部逻辑坐标，不是页面布局尺寸。以 Canvas 2D 分层实现。每层独立绘制到透明的 600×330 离屏位图，保持原始像素网格。最后合成到随容器 × DPR 自适应的可见画布。容器比例不同时按宽、高分别缩放，禁止裁切。前景 DOM 独立。',
      'Use a 600×330 logical grid, not a fixed page size. Render each Canvas 2D layer to a separate transparent 600×330 bitmap. Composite to a visible canvas sized to the container times DPR. Scale x and y separately without cropping. Keep foreground DOM separate.'
    ),
    t(
      '每层内部默认 globalAlpha=1，source-over。只在最终 drawImage 时对整层一次性应用给定色相和不透明度，不要逐笔应用图层透明度。每层合成前后保存并恢复上下文。只画指定内容，不增加纹理、滤镜或色标。',
      'Draw within each layer at globalAlpha=1 using source-over by default. Save and restore context per layer. Apply the specified hue and opacity once to the entire layer on final drawImage, never to individual strokes. Add no extra textures, filters or color stops.'
    ),
  ]
  if (items.some((l) => l.motion))
    out.push(
      t(
        't 为从 0 开始的有效播放秒数，首帧及重播先绘 t=0，所有角度为弧度。暂停不累计时间。大画布每秒约 30 帧，单步不超过 0.1 秒。',
        't is elapsed playback time in seconds starting at zero. Render t=0 first and on replay. Use radians. Do not accumulate time while paused. Target 30 fps and cap each step at 0.1 s.'
      )
    )
  let first = !overlayOnly
  for (const [index, l] of items.entries()) {
    if (!l.id) continue
    const base = paintsBase(l, first)
    first = false
    const [a, b, c] = l.colors
    const v = l.value
    const lines = []
    const add = (zh, english) => lines.push(t(zh, english))
    out.push(
      index +
        1 +
        '. ' +
        l.en +
        ' · ' +
        (base ? t('先铺满 ', 'Fill first with ') + a : t('透明起始', 'Start transparent'))
    )
    const rng = () =>
      add(
        '本层每次重建时从 n=531 开始。每调用一次 U()，先令 n=(Math.imul(n,1664525)+1013904223)>>>0，再返回 n/4294967296。严格按给定次序取样，不得额外取随机数。',
        'Restart with n=531 on each rebuild. Each U() sets n=(Math.imul(n,1664525)+1013904223)>>>0 and returns n/4294967296. Consume samples only in the given order.'
      )
    if (l.pointer)
      add(
        'P=(Px,Py) 为指针映射到逻辑画布的位置，初始值 (340,146)。',
        'Map the pointer to logical coordinates P=(Px,Py), initially (340,146).'
      )
    switch (l.id) {
      case 'mesh':
      case 'mist':
      case 'glass': {
        const r1 = l.id === 'glass' ? 300 : v,
          r2 = l.id === 'glass' ? 280 : v
        add(
          '按下列顺序叠加两个圆形径向渐变。每个渐变只用两个色标，0 处为指定色且完全不透明，1 处为同一 RGB 且完全透明。用对应外接正方形填充，不加额外衰减。',
          'Overlay the two circular radial gradients in the order below. Use only two stops per gradient, fully opaque at 0 and transparent with the same RGB at 1. Fill its bounding square with no additional attenuation.'
        )
        lines.push(
          b + '  (x,y)=(160+98·sin(0.5t), 114+69·cos(0.5t)), r=' + r1 + ' px',
          c + '  (x,y)=(470+60·cos(0.6t), 190+109·sin(0.45t)), r=' + r2 + ' px'
        )
        if (l.id === 'glass')
          add(
            '三枚圆片 i=0,1,2，圆心 (130+170i,145+54sin(i+t))，半径 ' +
              v +
              '，填充 #ffffff22，描边 #ffffff88 宽 2，以圆心加 (−0.5r,−0.5r) 为中心，画半径 0.32r 的径向光，从 #ffffffaa 线性渐隐到 #ffffff00。',
            'Add discs i=0,1,2 at (130+170i,145+54sin(i+t)), radius ' +
              v +
              ', fill #ffffff22, 2 px rim #ffffff88 and a radial glow of radius 0.32r offset by (−0.5r,−0.5r), fading linearly from #ffffffaa to #ffffff00.'
          )
        break
      }
      case 'paper':
        rng()
        if (base) {
          add(
            '先在 (391,127) 画半径 78 的实心圆 ' +
              b +
              '。依次绘四层山脊 k=0..3，每层 x 从 0 到 600 含两端，步长 1。每个 x 用一次 U()，路径下沿闭合到底部，随后继续使用同一个随机序列。',
            'Draw a solid ' +
              b +
              ' disc of radius 78 at (391,127). Draw ridges k=0..3 in order. For each integer x from 0 through 600 consume one U(). Close each ridge to the bottom. Continue the same random sequence.'
          )
          lines.push(
            'y=160+46k+41cos(x/96+1.6k)+11sin(x/37+k)+4U()',
            [b + '93', b, c + 'b0', c].join(' / ')
          )
        }
        add(
          '密度 ' +
            v +
            ' 对应 ' +
            v +
            ' × 210 = ' +
            v * 210 +
            ' 根独立短直线，i 从 0 开始。每根只取 5 个 U()，依次为 x、y、角度、长度、线宽。',
          'Density ' +
            v +
            ' maps to ' +
            v +
            ' × 210 = ' +
            v * 210 +
            ' independent short straight strokes, starting at i=0. Consume exactly five U() samples per stroke in order for x, y, angle, length and width.'
        )
        lines.push(
          'x=600·U(), y=330·U(), θ=π·U(), L=9·U(), lineWidth=1.6·U()',
          '(x,y) → (x+L·cos(θ), y+L·sin(θ)), lineCap="butt", strokeStyle=[' +
            [a + '80', c + '52', b + '55'].join(', ') +
            '][i%3]'
        )
        add(
          '每根单独 beginPath 和 stroke。八位色最后两位是笔画内置透明度。固定噪点感全部来自这些短线，不另画散点、曲线或随机底图。缓存此位图。',
          'Use a separate beginPath and stroke per line. The last byte of each eight-digit color is intrinsic stroke alpha. These lines alone supply the fixed grain. Do not add dots, curves or random artwork. Cache the bitmap.'
        )
        break
      case 'plain':
        add('对填充色应用 brightness(' + v + '%)。', 'Apply brightness(' + v + '%) to the fill.')
        break
      case 'grain':
        rng()
        add(
          '按行从左到右遍历每个像素。先取 U()<0.5 时用 ' +
            b +
            '，否则用 ' +
            c +
            '。再取一次 U()，alpha 字节为 U()×' +
            v +
            '×2，使用 Uint8ClampedArray。叠加后缓存。',
          'Scan pixels in row-major order. Choose ' +
            b +
            ' if U()<0.5, otherwise ' +
            c +
            '. Set the alpha byte to the next U()×' +
            v +
            '×2 using Uint8ClampedArray. Cache the result.'
        )
        break
      case 'contour':
        lines.push(
          'f=41sin(x/82+1.8sin(y/78))+36cos(y/66+x/93)+18sin(y/44−x/57)',
          'v=' + v + ', n=Math.round(f/v), d=abs(f−n·v)'
        )
        add(
          '逐像素取整数坐标。d<1.5 时用 ' +
            b +
            '，透明度为 clamp((n%5===0 ? 1.55 : 1)−d,0,1)。其余像素保持原样。',
          'Sample integer pixel coordinates. For d<1.5 use ' +
            b +
            ' with alpha clamp((n%5===0 ? 1.55 : 1)−d,0,1). Keep other pixels unchanged.'
        )
        break
      case 'bayer':
        lines.push(
          'M=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5], v=' + v,
          'u=(x−300)/140, w=(y−165)/140, d=u²+w²',
          'Y=d>1 ? 0.09+0.85y/330 : 0.28+0.46√(1−d)−0.47u−0.38w'
        )
        add(
          '从 (0,0) 按 v 步进。仅当 16Y>M[(x/v)%4+4((y/v)%4)]+0.5 时，在 (x,y) 画 v×v 的 ' +
            b +
            ' 方块。',
          'Step by v from (0,0). Draw a ' +
            b +
            ' square of side v at (x,y) only if 16Y>M[(x/v)%4+4((y/v)%4)]+0.5.'
        )
        break
      case 'path':
        lines.push('v=' + v + ' ms, f=min(1,1.24·((1000t)%v)/v)')
        add(
          '使用本层给出的 d 和 getTotalLength() 得到 L。圆头、线宽 6，先以 ' +
            b +
            '44 描全路径，再以 ' +
            b +
            ' 设虚线 [L,L]、偏移 L(1−f)。在 getPointAtLength(Lf) 处画半径 36 的 ' +
            c +
            ' 径向渐隐光和同色半径 9 的实心圆。',
          'Measure the given path d with getTotalLength() as L. Use round caps and width 6. Stroke the full path with ' +
            b +
            '44, then ' +
            b +
            ' with dash [L,L] and offset L(1−f). Add a ' +
            c +
            ' glow fading to zero at radius 36 and a solid disc of radius 9 at getPointAtLength(Lf).'
        )
        break
      case 'reed':
        if (!project)
          add(
            '源图 300×330，底色 ' +
              a +
              '，两实心圆 (90,121,r=90) ' +
              b +
              ' 和 (241,225,r=143) ' +
              c +
              '。白字 ORBIT，900 72px Arial，基线 (31,181)。左半 blur(7px)，右半按下式重采样。x=299 处画宽 2 的白竖线。在 (96,268)、(396,268) 画 108×42 的 #111827bb 底板，分别以白色 22px 粗体居中标注磨砂和长虹，基线 y=297。',
            'Make a 300×330 source with base ' +
              a +
              ', discs (90,121,r=90) ' +
              b +
              ' and (241,225,r=143) ' +
              c +
              ', and white ORBIT in 900 72px Arial at baseline (31,181). Blur the left copy by 7px. Resample the right copy as below. Draw a 2px white divider at x=299. Add 108×42 rectangles in #111827bb at (96,268) and (396,268). Center the labels Frosted and Reeded in bold white 22px type with baseline y=297.'
          )
        lines.push('v=' + v + ', φ=2πx/v, srcX=clamp(x+0.28v·sin(φ),0,W−1)')
        add(
          'W 为源图宽，按 x 逐列采样宽度 1 的竖条，保留 srcX 小数部分，再叠白色高光，alpha=0.26·((1+cos(φ))/2)^5。',
          'For source width W, sample a one-pixel strip per x without rounding srcX. Overlay white at alpha=0.26·((1+cos(φ))/2)^5.'
        )
        break
      case 'mask':
        lines.push('p=' + v + '/100, h=40+97(1+cos(x/37+sin(x/80)))')
        add(
          '从 x=0 起每隔 16 在 y=(330−h)/2 画宽 9、高 h 的矩形。整幅水平线性渐变 ' +
            b +
            ' 在位置 [0,p,1−p,1] 的透明度为 [0,1,1,0]。',
          'Step by 16 from x=0. Draw a 9×h rectangle at y=(330−h)/2. Use a full-width linear gradient of ' +
            b +
            ' with opacities [0,1,1,0] at [0,p,1−p,1].'
        )
        break
      case 'done':
        add(
          '用 ' +
            b +
            '、圆头、宽 10，以 (300,135) 为心、半径 66 从 5t 画 4.6 弧度。到 ' +
            v +
            ' ms 画整圆与勾 (269,135)→(291,157)→(333,114)，停止。文字在 (300,261) 居中，粗体 28，加载中… 变为 已完成。',
          'Use ' +
            b +
            ' with round caps and width 10. Start an arc at 5t with sweep 4.6, center (300,135) and radius 66. At ' +
            v +
            ' ms draw the full ring and check mark (269,135)→(291,157)→(333,114), then stop. Center bold 28px text at (300,261), switching from Loading… to Done.'
        )
        break
      case 'ink':
        add(
          '层内用 screen，光团从中心色线性渐隐到同 RGB 透明。i=0..51，f=i/52，半径 ' +
            v +
            '(0.35+f)。前 24 团用 ' +
            b +
            '28，其余用 ' +
            c +
            '28。',
          'Within this layer use screen blending. Fade each glow linearly to the same RGB at zero alpha. For i=0..51 set f=i/52, radius ' +
            v +
            '(0.35+f), color ' +
            b +
            '28 for the first 24 or ' +
            c +
            '28 otherwise.'
        )
        add(
          '启用时 (u,X,Y)=(t,Px−175f+60sin(5f+t),Py)，待机时 (1.4,80+430f,165)。中心 (X,Y+72sin(8f+u)+30cos(15f−u))。',
          'When active use (u,X,Y)=(t,Px−175f+60sin(5f+t),Py). In standby use (1.4,80+430f,165). Center each glow at (X,Y+72sin(8f+u)+30cos(15f−u)).'
        )
        add(
          '保留最近 28 个指针点。点 (x,y) 的年龄 s 在 0 到 2 秒内时，绘制 ' +
            b +
            ' 光团，中心 (x+25sin(4s),y−44s)，半径 ' +
            v +
            '(s+0.25)，透明度 0.45(1−s/2)。',
          'Keep 28 recent pointer samples. For age s in [0,2) seconds draw a ' +
            b +
            ' glow at (x+25sin(4s),y−44s) with radius ' +
            v +
            '(s+0.25) and alpha 0.45(1−s/2).'
        )
        break
      case 'particles':
        rng()
        add(
          '每帧重置种子。按 i=0..' +
            (v - 1) +
            ' 顺序取 Q=(600U()+12sin(t+i),330U()+15cos(t+i))，移动至 Q+(P−Q)·0.56exp(−|P−Q|/170)。',
          'Reseed every frame. For i=0..' +
            (v - 1) +
            ' in order sample Q=(600U()+12sin(t+i),330U()+15cos(t+i)) and move to Q+(P−Q)·0.56exp(−|P−Q|/170).'
        )
        add(
          '连接距离 d<78 的所有前序点，线宽 1.5、透明度 1−d/78。恢复不透明后画半径 1+3U() 的圆。统一颜色 ' +
            b +
            '。',
          'Connect to earlier points at distance d<78 with width 1.5 and opacity 1−d/78. Restore full opacity and draw a disc of radius 1+3U(). Use ' +
            b +
            ' throughout.'
        )
        break
      case 'lens':
        add(
          '从原点开始，网格间距 32，画半径 11 的圆，(x+y)%64 为 0 时取 ' +
            c +
            '，否则取 ' +
            b +
            '。复制画布，在指针 P 周围半径 106 内以 P 为中心缩放至 ' +
            v +
            '%，描边 #ffffffbb、宽 6。',
          'Draw radius-11 dots from the origin every 32 pixels. Use ' +
            c +
            ' when (x+y)%64 is zero and ' +
            b +
            ' otherwise. Copy the bitmap. Clip to a radius of 106 about P and scale the copy about P to ' +
            v +
            '%. Stroke the rim in #ffffffbb at width 6.'
        )
        break
      case 'vignette':
        add(
          '以 (300,165) 为心、半径 345，径向渐变色 ' +
            b +
            ' 在 ' +
            v +
            '% 处完全透明，100% 处完全不透明。',
          'Use a radial gradient centered at (300,165) with radius 345, color ' +
            b +
            ' transparent at ' +
            v +
            '% and opaque at 100%.'
        )
        break
      case 'weave':
        add(
          '平移到 (300,165)，旋转 0.74 弧度。v=' +
            v +
            '，遍历整数 i,j∈[−80,80]，仅保留 |iv| 和 |jv| 均≤370 的点。',
          'Translate to (300,165) and rotate by 0.74 radians. With v=' +
            v +
            ', loop over integer i,j∈[−80,80] keeping |iv| and |jv| ≤370.'
        )
        add(
          '在 (iv,jv) 画矩形。(i+j+160)%4<2 时尺寸 0.85v×v、颜色 ' +
            b +
            '，否则 v×0.85v、颜色 ' +
            b +
            '99。',
          'Draw at (iv,jv). If (i+j+160)%4<2 use size 0.85v×v in ' +
            b +
            ', otherwise v×0.85v in ' +
            b +
            '99.'
        )
        break
      case 'aurora':
        add(
          '在 (450,85) 画 ' +
            b +
            '74 径向光，半径 330 处渐隐为透明。层内改用 lighter，k=0,1 分别取 ' +
            b +
            ' 和 ' +
            c +
            '，每种颜色画 78 条折线，宽 5，x 从 0 到 600 步长 3。',
          'Add a ' +
            b +
            '74 radial glow at (450,85) fading to transparent at radius 330. Use lighter inside this layer. For k=0,1 use ' +
            b +
            ' and ' +
            c +
            ' respectively. Draw 78 polylines per color at width 5, stepping x by 3 from 0 through 600.'
        )
        lines.push(
          'i=0..77, f=i/78, α=0.24(1−f)², y=242+72k−0.27x+' +
            v +
            'sin(x/119+0.45t+0.8k+0.7f)+27sin(x/73+0.34t)−2.5i'
        )
        break
      case 'dots':
        add(
          'v=' + v + '。从原点步进 v，x<600，y<370。每个点画 ' + b + ' 圆。',
          'Use v=' +
            v +
            '. Step by v from the origin while x<600 and y<370. Draw each disc in ' +
            b +
            '.'
        )
        lines.push('f=sin(x/90+y/65+t), (X,Y)=(x,y+30f), r=v(0.25+0.16f)')
        break
      case 'waves':
        add(
          'v=' + v + '，i=0..v−1。每条线以 ' + b + ' 绘制，宽 1.6，x 从 0 到 600 步长 3。',
          'v=' +
            v +
            ', i=0..v−1. Stroke polylines in ' +
            b +
            ' at width 1.6. Step x by 3 from 0 through 600.'
        )
        lines.push('y=165+85sin(x/100+0.5t+0.06i)+(i−v/2)·130/v')
        break
      case 'spot':
        add(
          '以 P 为心，半径 ' + v + '，从 ' + b + ' 径向线性渐隐到同 RGB 全透明。',
          'Center a radius-' +
            v +
            ' radial gradient on P, fading linearly from ' +
            b +
            ' to the same RGB with zero alpha.'
        )
        break
      case 'parallax':
        rng()
        add(
          '每次重绘重置种子。i=1..6，半径 14i，奇数圆用 ' +
            b +
            'd0，偶数圆用 ' +
            c +
            'd0，位移 v=' +
            v +
            '。',
          'Reset the seed per redraw. For i=1..6 use radius 14i, odd discs ' +
            b +
            'd0 and even discs ' +
            c +
            'd0 with shift v=' +
            v +
            '.'
        )
        lines.push('x=20+530U()+(Px/300−1)iv/4, y=35+260U()+(Py/165−1)iv/4')
        break
    }
    out.push(...lines)
  }
  return out
}

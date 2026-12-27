'use strict'
let english = new URLSearchParams(location.search).get('lang') === 'en'
const tr = (zh, en) => (english ? en : zh)
const displayName = (e) => tr(e.cn, e.en)
const pageTemplate = [...document.body.children]
  .filter((x) => x.tagName !== 'SCRIPT')
  .map((x) => x.cloneNode(true))
const originalTitle = document.title
function localizeHeader() {
  document.title = originalTitle
  document.documentElement.lang = tr('zh-CN', 'en')
  const switcher = document.getElementById('language')
  switcher.href = tr('?lang=en', '?lang=zh')
  switcher.textContent = tr('English', '中文')
  switcher.lang = tr('en', 'zh-CN')
  if (english) {
    const nav = document.getElementById('other')
    nav.href += '?lang=en'
    const main = !!document.getElementById('library')
    document.title = (main ? '' : 'A/B backgrounds · ') + 'Liuli · Web Effects & Prompt Studio'
    document.querySelector('#brand b').textContent = 'Liuli'
    document.getElementById('product').textContent = main ? 'Web Effects & Prompt Studio' : 'A/B backgrounds'
    nav.textContent = main ? 'A/B ↗' : 'Studio ↗'
    document.getElementById('close').textContent = 'Close'
    document.querySelector('#fallback label').firstChild.textContent = 'Select and copy this prompt'
    if (main) {
      const search = document.getElementById('search')
      search.placeholder = 'Search in English or Chinese, e.g. Glass'
      search.setAttribute('aria-label', 'Search references')
      const group = document.getElementById('group')
      group.setAttribute('aria-label', 'Category')
      group.options[0].textContent = 'All'
      document.querySelector('.check').lastChild.textContent = 'Demos only'
      document.querySelector('.mobile').firstChild.textContent = 'Canvas '
      document.querySelector('#library h2').textContent = 'Library'
      document.getElementById('clear').textContent = 'Clear filters'
    } else {
      document.querySelector('main h2').textContent = 'Compare backgrounds'
      document.getElementById('sync').textContent = 'Replay both'
      document.getElementById('match').textContent = 'Copy A to B'
    }
  }
}
const groups = {
  可调纹理: 'Textures',
  程序化背景: 'Procedural backgrounds',
  界面状态: 'UI states',
  玻璃与光学: 'Glass & optics',
  边缘遮罩: 'Edge masks',
  指针粒子: 'Pointer & particles',
  视觉风格: 'Visual styles',
  光影材质: 'Light & surfaces',
  基础动效: 'Motion',
  指针与触控: 'Pointer & touch',
  滚动与导航: 'Scroll & navigation',
  字体与文字: 'Typography',
  页面布局: 'Layout',
  操作与反馈: 'Interaction & feedback',
}
const effectText = {
  paper: [
    'Density',
    'Scatter fine, fixed light and dark strokes over a sunset landscape. Keep the paper texture still.',
  ],
  contour: [
    'Interval',
    'Sample three overlapping wave fields at equal intervals. Thicken every fifth contour.',
  ],
  bayer: ['Pixel size', 'Map sphere shading to two colors with a 4×4 Bayer threshold matrix.'],
  path: [
    'Cycle (ms)',
    'Animate the dash offset of a Bézier path. Track the tip with a glowing dot and pause briefly before looping.',
  ],
  reed: [
    'Pitch (px)',
    'Use the same ORBIT poster twice. Blur the left half and refract the right in vertical bands with highlights.',
  ],
  mask: [
    'Fade width (%)',
    'Fade both edges of a striped pattern to transparent while keeping the center sharp.',
  ],
  done: ['Wait (ms)', 'Turn a spinning arc into a ring and check mark. Change the label and stop.'],
  ink: [
    'Spread',
    'Move or tap to release soft trails of ink. This is a visual approximation. Enable it on the large canvas.',
  ],
  particles: [
    'Particles',
    'Attract particles to the pointer. Connect neighbors within 78 units and fade lines with distance.',
  ],
  lens: ['Zoom (%)', 'Move or tap a circular lens to magnify the dot grid. Keep a bright rim.'],
  vignette: ['Clear radius (%)', 'Darken the edges gradually to draw attention to the center.'],
  weave: ['Band width', 'Cross diagonal bands and reverse the weave every two cells.'],
  mesh: ['Radius', 'Drift two radial gradients over a solid base with soft edges.'],
  mist: ['Radius', 'Drift two subtle glows over a pale surface.'],
  aurora: ['Amplitude', 'Blend diagonal sine waves additively into luminous ribbons.'],
  grain: ['Intensity', 'Generate light and dark pixel grain using a fixed random seed.'],
  dots: ['Spacing', 'Vary dot size and vertical offset with a sine wave.'],
  waves: ['Lines', 'Move parallel curves with staggered phases.'],
  spot: ['Radius', 'Center a fading glow at the pointer or tap position.'],
  glass: [
    'Disc radius',
    'Suggest glass with floating translucent discs, rim reflections and highlights.',
  ],
  parallax: ['Shift', 'Move discs with the pointer. Shift nearby discs farther than distant ones.'],
  plain: ['Brightness (%)', 'Fill the canvas with one flat color for a motionless baseline.'],
}

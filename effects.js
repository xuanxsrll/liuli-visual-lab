'use strict'
// Effect definitions also supply the reproducible parameters in the prompts.
function createEffects() {
  const effects = {}
  function define(id, group, title, desc, colors, param, min, max, value, flags = '') {
    const [cn, en] = title.split('|')
    if (english) {
      ;[param, desc] = effectText[id]
      group = groups[group]
    }
    effects[id] = {
      id,
      group,
      cn,
      en,
      desc,
      colors: colors.split(' ').map((c) => '#' + c),
      param,
      min,
      max,
      value,
      overlay: flags.includes('+'),
      motion: flags.includes('~'),
      pointer: flags.includes('*'),
    }
  }
  define(
    'paper',
    '可调纹理',
    '纸纤维|Paper Fibers',
    '在日落山景上铺短纤维与固定噪点，明暗交错，纹理不闪烁。',
    'f6e1ba e96638 86382d',
    '纤维密度',
    5,
    100,
    68,
    '+'
  )
  define(
    'contour',
    '程序化背景',
    '等高线|Contour Lines',
    '对三组叠加波场做等值采样，主线加粗，形成地形纹路。',
    '073f3a 97f7cb',
    '等值间隔',
    4,
    24,
    10,
    '+'
  )
  define(
    'bayer',
    '可调纹理',
    'Bayer 抖色|Bayer Dithering',
    '用 4×4 Bayer 阈值矩阵将球体明暗量化为两色像素。',
    '233caf fcf4d8',
    '像素边长',
    2,
    12,
    4
  )
  define(
    'path',
    '界面状态',
    'SVG 路径描边|SVG Path Drawing',
    '沿 SVG 贝塞尔曲线改变虚线偏移，亮点跟随笔尖，终点停留后循环。',
    '291833 ff8667 ffd494',
    '周期 ms',
    900,
    6000,
    3300,
    '+~'
  )
  define(
    'reed',
    '玻璃与光学',
    '长虹玻璃|Reeded Glass',
    '同一张 ORBIT 海报，左侧磨砂模糊，右侧按竖条正弦位移并加高光。',
    'f6b54e f24e37 163589',
    '棱距 px',
    6,
    54,
    23
  )
  define(
    'mask',
    '边缘遮罩',
    '柔边遮罩|Feather Mask',
    '用水平透明度蒙版让两侧条纹渐隐，保留清晰中心。',
    'ecf0fa 4b4de4',
    '渐隐宽度 %',
    3,
    50,
    32,
    '+'
  )
  define(
    'done',
    '界面状态',
    '加载 → 完成|Loading to Success',
    '旋转圆弧过渡为圆环与勾号，文字同步切换，完成后停止。',
    '0d3330 90f7bb',
    '等待 ms',
    300,
    4000,
    1400,
    '+~'
  )
  define(
    'ink',
    '指针粒子',
    '流体墨水（近似）|Fluid Ink Approximation',
    '移动或点按注入柔光墨团，沿弯曲轨迹扩散消退。仅大画布手动启用，非流体求解。',
    '15112c c13bca 30cdec',
    '扩散半径',
    30,
    180,
    110,
    '~*'
  )
  define(
    'particles',
    '指针粒子',
    '引力星群|Particle Network',
    '移动或点按吸引粒子，连接距离小于 78 的邻点，距离越远线越淡。',
    '101e45 87e0ff',
    '粒子数量',
    15,
    100,
    65,
    '+~*'
  )
  define(
    'lens',
    '玻璃与光学',
    '球面透镜|Optical Lens',
    '移动或点按圆形透镜，放大下方彩色网格，边缘保留反光。',
    'dbeddb f05a31 1f318f',
    '倍率 %',
    110,
    300,
    180,
    '*'
  )
  define(
    'vignette',
    '边缘遮罩',
    '径向暗角|Radial Vignette',
    '由中心向边缘增加遮色强度，聚焦主体。',
    'ffa96f 411346',
    '透明半径 %',
    5,
    80,
    27,
    '+'
  )
  define(
    'weave',
    '可调纹理',
    '斜纹编织|Twill Pattern',
    '交错绘制两组斜向经纬带，每隔两格交换上下层。',
    'ffe8ac 285849',
    '织带宽度',
    5,
    38,
    19,
    '+'
  )
  define(
    'mesh',
    '程序化背景',
    '网格渐变|Mesh Gradient',
    '两团径向渐变在底色上缓慢漂移，边缘平滑衰减。',
    '572594 ff654a f5c763',
    '半径',
    150,
    520,
    370,
    '~'
  )
  define(
    'mist',
    '程序化背景',
    '清透微光|Soft Glow',
    '浅底上叠两团低幅柔光，缓慢移动。',
    'dbedee 87d8cc fffce3',
    '半径',
    150,
    520,
    320,
    '~'
  )
  define(
    'aurora',
    '程序化背景',
    '极光渐变|Aurora Gradient',
    '多条正弦光带沿斜向起伏，以叠亮混合形成发光边缘。',
    '071738 3066fc 32e5c1',
    '起伏幅度',
    10,
    130,
    74,
    '~'
  )
  define(
    'grain',
    '可调纹理',
    '胶片颗粒|Film Grain',
    '用固定随机种子生成像素级明暗颗粒。',
    'df946a 30152c fff5cf',
    '颗粒强度',
    5,
    100,
    36,
    '+'
  )
  define(
    'dots',
    '程序化背景',
    '点阵流波|Dot Wave',
    '正弦波同步控制点阵纵向偏移与半径。',
    '1d2456 86e6ff',
    '间距',
    8,
    32,
    16,
    '+~'
  )
  define(
    'waves',
    '程序化背景',
    '层叠流线|Layered Waves',
    '平行曲线依次错相，缓慢漂移。',
    '163955 79e6df',
    '线数',
    5,
    55,
    30,
    '+~'
  )
  define(
    'spot',
    '指针粒子',
    '跟随光斑|Spotlight Effect',
    '随指针或点按定位渐隐光斑。',
    '281951 f673bb',
    '半径',
    40,
    350,
    195,
    '+*'
  )
  define(
    'glass',
    '玻璃与光学',
    '液态玻璃感|Liquid Glass',
    '以浮动透明圆片、边缘反射和高光近似玻璃。',
    '4066bd 93dfef f7d5ff',
    '圆片半径',
    35,
    145,
    90,
    '~'
  )
  define(
    'parallax',
    '指针粒子',
    '视差漂浮|Floating Parallax',
    '按指针或点按位置分层偏移圆片，越近偏移越大。',
    'c0e2ed 29486f f78954',
    '位移',
    5,
    85,
    50,
    '+*'
  )
  define(
    'plain',
    '程序化背景',
    '静态基线|Static Baseline',
    '整面填充纯色，作为无动态的对照。',
    '285367',
    '亮度 %',
    30,
    160,
    100
  )

  return effects
}
const W = 600,
  H = 330,
  TAU = Math.PI * 2
function buffer() {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  return c
}
function seed() {
  let n = 531
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
}
const pathData =
  'M40 226 C92 32 287 36 210 172 S75 316 158 189 S428 -9 378 130 S225 297 304 177 S560 60 548 182 Q540 260 459 244'
const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path')
svgPath.setAttribute('d', pathData)
const lengthSVG = svgPath.getTotalLength()
const curve = new Path2D(pathData)
function draw(ctx, layer, t, base, p) {
  const {
    id,
    colors: [a, b, c],
    value: v,
  } = layer
  const { sin, cos, PI } = Math,
    rand = seed()
  function fill(color, x = 0, y = 0, w = W, h = H) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function disc(x, y, r, col) {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    ctx.fill()
  }
  function glow(x, y, r, col) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col)
    g.addColorStop(1, col.slice(0, 7) + '00')
    fill(g, x - r, y - r, 2 * r, 2 * r)
  }
  function line(col, width = 1) {
    ctx.strokeStyle = col
    ctx.lineWidth = width
    ctx.stroke()
  }
  function wave(fn, col, width) {
    ctx.beginPath()
    for (let x = 0; x <= W; x += 3) ctx.lineTo(x, fn(x))
    line(col, width)
  }
  if (base || !layer.overlay) fill(a)
  switch (id) {
    case 'plain':
      ctx.filter = 'brightness(' + v + '%)'
      fill(a)
      break
    case 'paper':
      if (base) {
        disc(391, 127, 78, b)
        for (let k = 0; k < 4; k++) {
          ctx.beginPath()
          for (let x = 0; x <= W; x++)
            ctx.lineTo(x, 160 + k * 46 + 41 * cos(x / 96 + k * 1.6) + 11 * sin(x / 37 + k) + 4 * rand())
          ctx.lineTo(W, H)
          ctx.lineTo(0, H)
          ctx.fillStyle = [b + '93', b, c + 'b0', c][k]
          ctx.fill()
        }
      }
      for (let i = 0; i < v * 210; i++) {
        const x = W * rand(),
          y = H * rand(),
          angle = rand() * PI,
          r = rand() * 9
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + r * cos(angle), y + r * sin(angle))
        line([a + '80', c + '52', b + '55'][i % 3], rand() * 1.6)
      }
      break
    case 'grain': {
      const img = ctx.createImageData(W, H),
        data = img.data
      const palette = [b, c].map((col) => col.match(/\w\w/g).map((h) => parseInt(h, 16)))
      for (let i = 0; i < data.length; i += 4) {
        data.set(palette[rand() < 0.5 ? 0 : 1], i)
        data[i + 3] = rand() * v * 2
      }
      const tmp = buffer()
      tmp.getContext('2d').putImageData(img, 0, 0)
      ctx.drawImage(tmp, 0, 0)
      break
    }
    case 'contour': {
      const img = ctx.createImageData(W, H),
        rgb = b.match(/\w\w/g).map((h) => parseInt(h, 16))
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const f =
            41 * sin(x / 82 + 1.8 * sin(y / 78)) + 36 * cos(y / 66 + x / 93) + 18 * sin(y / 44 - x / 57)
          const n = Math.round(f / v),
            dist = Math.abs(f - n * v)
          if (dist < 1.5) {
            const i = (y * W + x) * 4
            img.data.set(rgb, i)
            img.data[i + 3] = 255 * ((n % 5 === 0 ? 1.55 : 1) - dist)
          }
        }
      const tmp = buffer()
      tmp.getContext('2d').putImageData(img, 0, 0)
      ctx.drawImage(tmp, 0, 0)
      break
    }
    case 'bayer': {
      const matrix = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
      for (let y = 0; y < H; y += v)
        for (let x = 0; x < W; x += v) {
          const u = (x - 300) / 140,
            w = (y - 165) / 140,
            d = u * u + w * w
          const light =
            d > 1 ? 0.09 + (0.85 * y) / H : 0.28 + Math.sqrt(1 - d) * 0.46 - 0.47 * u - 0.38 * w
          if (light * 16 > matrix[((x / v) % 4) + 4 * ((y / v) % 4)] + 0.5) fill(b, x, y, v, v)
        }
      break
    }
    case 'path': {
      const f = Math.min(1, (((t * 1000) % v) / v) * 1.24),
        pos = svgPath.getPointAtLength(lengthSVG * f)
      ctx.lineCap = 'round'
      ctx.strokeStyle = b + '44'
      ctx.lineWidth = 6
      ctx.stroke(curve)
      ctx.setLineDash([lengthSVG, lengthSVG])
      ctx.lineDashOffset = lengthSVG * (1 - f)
      ctx.strokeStyle = b
      ctx.stroke(curve)
      glow(pos.x, pos.y, 36, c)
      disc(pos.x, pos.y, 9, c)
      break
    }
    case 'reed': {
      const tmp = buffer(),
        o = tmp.getContext('2d')
      o.fillStyle = a
      o.fillRect(0, 0, 300, H)
      o.fillStyle = b
      o.beginPath()
      o.arc(90, 121, 90, 0, TAU)
      o.fill()
      o.fillStyle = c
      o.beginPath()
      o.arc(241, 225, 143, 0, TAU)
      o.fill()
      o.fillStyle = '#fff'
      o.font = '900 72px Arial'
      o.fillText('ORBIT', 31, 181)
      ctx.save()
      ctx.filter = 'blur(7px)'
      ctx.drawImage(tmp, 0, 0)
      ctx.restore()
      for (let x = 0; x < 300; x++) {
        const phase = (TAU * x) / v,
          src = Math.min(299, Math.max(0, x + v * 0.28 * sin(phase)))
        ctx.drawImage(tmp, src, 0, 1, H, 300 + x, 0, 1, H)
        ctx.globalAlpha = 0.26 * Math.pow((1 + cos(phase)) / 2, 5)
        fill('#fff', 300 + x, 0, 1, H)
        ctx.globalAlpha = 1
      }
      fill('#fff', 299, 0, 2, H)
      ctx.font = 'bold 22px sans-serif'
      ctx.textAlign = 'center'
      for (let i = 0; i < 2; i++) {
        fill('#111827bb', 96 + i * 300, 268, 108, 42)
        ctx.fillStyle = '#fff'
        ctx.fillText(i ? tr('长虹', 'Reeded') : tr('磨砂', 'Frosted'), 150 + i * 300, 297)
      }
      break
    }
    case 'mask': {
      const g = ctx.createLinearGradient(0, 0, W, 0)
      g.addColorStop(0, b + '00')
      g.addColorStop(v / 100, b)
      g.addColorStop(1 - v / 100, b)
      g.addColorStop(1, b + '00')
      for (let x = 0; x < W; x += 16) {
        const h = 40 + 97 * (1 + cos(x / 37 + sin(x / 80)))
        fill(g, x, (H - h) / 2, 9, h)
      }
      break
    }
    case 'done': {
      const done = t * 1000 >= v
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(300, 135, 66, t * 5, t * 5 + (done ? TAU : 4.6))
      line(b, 10)
      if (done) {
        ctx.beginPath()
        ctx.moveTo(269, 135)
        ctx.lineTo(291, 157)
        ctx.lineTo(333, 114)
        line(b, 10)
      }
      ctx.fillStyle = b
      ctx.font = 'bold 28px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(done ? tr('已完成', 'Done') : tr('加载中…', 'Loading…'), 300, 261)
      break
    }
    case 'ink': {
      ctx.globalCompositeOperation = 'screen'
      for (let i = 0; i < 52; i++) {
        const f = i / 52,
          u = p.active ? t : 1.4
        const x = p.active ? p.x - 175 * f + 60 * sin(5 * f + u) : 80 + 430 * f
        const y = (p.active ? p.y : 165) + 72 * sin(8 * f + u) + 30 * cos(15 * f - u)
        glow(x, y, v * (0.35 + f), (i < 24 ? b : c) + '28')
      }
      for (const dot of p.trail) {
        const age = t - dot.t
        if (age >= 0 && age < 2) {
          ctx.globalAlpha = 0.45 * (1 - age / 2)
          glow(dot.x + 25 * sin(age * 4), dot.y - age * 44, v * (age + 0.25), b)
        }
      }
      break
    }
    case 'particles': {
      const dots = []
      for (let i = 0; i < v; i++) {
        let x = W * rand() + 12 * sin(t + i),
          y = H * rand() + 15 * cos(t + i)
        const pull = 0.56 * Math.exp(-Math.hypot(x - p.x, y - p.y) / 170)
        x += (p.x - x) * pull
        y += (p.y - y) * pull
        for (const q of dots) {
          const d = Math.hypot(q.x - x, q.y - y)
          if (d < 78) {
            ctx.globalAlpha = 1 - d / 78
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(q.x, q.y)
            line(b, 1.5)
          }
        }
        ctx.globalAlpha = 1
        disc(x, y, rand() * 3 + 1, b)
        dots.push({ x, y })
      }
      break
    }
    case 'lens': {
      for (let x = 0; x < W; x += 32)
        for (let y = 0; y < H; y += 32) disc(x, y, 11, (x + y) % 64 ? b : c)
      const tmp = buffer()
      tmp.getContext('2d').drawImage(ctx.canvas, 0, 0)
      ctx.beginPath()
      ctx.arc(p.x, p.y, 106, 0, TAU)
      ctx.clip()
      ctx.translate(p.x, p.y)
      ctx.scale(v / 100, v / 100)
      ctx.drawImage(tmp, -p.x, -p.y)
      line('#ffffffbb', 6)
      break
    }
    case 'vignette': {
      const g = ctx.createRadialGradient(300, 165, 0, 300, 165, 345)
      g.addColorStop(v / 100, b + '00')
      g.addColorStop(1, b)
      fill(g)
      break
    }
    case 'weave':
      ctx.translate(300, 165)
      ctx.rotate(0.74)
      for (let i = -80; i <= 80; i++)
        for (let j = -80; j <= 80; j++) {
          if (Math.abs(i * v) > 370 || Math.abs(j * v) > 370) continue
          if ((i + j + 160) % 4 < 2) fill(b, i * v, j * v, v * 0.85, v)
          else fill(b + '99', i * v, j * v, v, v * 0.85)
        }
      break
    case 'mesh':
    case 'mist':
    case 'glass':
      glow(160 + 98 * sin(t * 0.5), 114 + 69 * cos(t * 0.5), id === 'glass' ? 300 : v, b)
      glow(470 + 60 * cos(t * 0.6), 190 + 109 * sin(t * 0.45), id === 'glass' ? 280 : v, c)
      if (id === 'glass')
        for (let i = 0; i < 3; i++) {
          const x = 130 + i * 170,
            y = 145 + 54 * sin(i + t)
          disc(x, y, v, '#ffffff22')
          line('#ffffff88', 2)
          glow(x - v * 0.5, y - v * 0.5, v * 0.32, '#ffffffaa')
        }
      break
    case 'aurora':
      glow(450, 85, 330, b + '74')
      ctx.globalCompositeOperation = 'lighter'
      for (let k = 0; k < 2; k++)
        for (let i = 0; i < 78; i++) {
          const f = i / 78
          ctx.globalAlpha = (1 - f) ** 2 * 0.24
          wave(
            (x) =>
              242 +
              k * 72 -
              x * 0.27 +
              v * sin(x / 119 + t * 0.45 + k * 0.8 + f * 0.7) +
              27 * sin(x / 73 + t * 0.34) -
              i * 2.5,
            k ? c : b,
            5
          )
        }
      break
    case 'dots':
      for (let x = 0; x < W; x += v)
        for (let y = 0; y < H + 40; y += v) {
          const f = sin(x / 90 + y / 65 + t)
          disc(x, y + 30 * f, v * (0.25 + 0.16 * f), b)
        }
      break
    case 'waves':
      for (let i = 0; i < v; i++)
        wave((x) => 165 + sin(x / 100 + t * 0.5 + i * 0.06) * 85 + ((i - v / 2) * 130) / v, b, 1.6)
      break
    case 'spot':
      glow(p.x, p.y, v, b)
      break
    case 'parallax':
      for (let i = 1; i <= 6; i++)
        disc(
          20 + rand() * 530 + ((p.x / 300 - 1) * i * v) / 4,
          35 + rand() * 260 + ((p.y / 165 - 1) * i * v) / 4,
          14 * i,
          (i % 2 ? b : c) + 'd0'
        )
  }
}

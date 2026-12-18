'use strict'
function start(saved = {}) {
  localizeHeader()
  const effects = createEffects()
  const entries = references.map(([group, en, cn, zh, description, demo]) => ({
    group: tr(group, groups[group]),
    en,
    cn,
    desc: tr(zh, description),
    demo,
  }))
  const studios = {}
  let disposeLibrary = () => ({})
  const $ = (id) => document.getElementById(id)
  $('language').onclick = (event) => {
    event.preventDefault()
    const scroll = window.scrollY
    const state = disposeLibrary()
    for (const [key, save] of Object.entries(studios)) state[key] = save()
    clearTimeout(timer)
    english = !english
    document.body.replaceChildren(...pageTemplate.map((x) => x.cloneNode(true)))
    start(state)
    window.scrollTo(0, scroll)
  }
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const icons = {
    search: 'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    compare: 'M10 4H3v16h7z M14 4h7v16h-7z',
    copy: 'M9 9h11v12H9z M15 6V3H4v12h2',
    layers: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
    add: 'M12 5v14 M5 12h14',
    remove: 'M6 6l12 12M6 18L18 6',
    pause: 'M8 5v14M16 5v14',
    play: 'M7 4l12 8-12 8z',
    replay: 'M4 11a8 8 0 1 1 2 7 M4 4v7h7',
    up: 'M6 15l6-6 6 6',
    down: 'M6 9l6 6 6-6',
  }
  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      icons[name] +
      '"/></svg>'
    )
  }
  document
    .querySelectorAll('[data-icon]')
    .forEach((el) => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)))
  function elem(tag, cls = '', text = '') {
    const el = document.createElement(tag)
    el.className = cls
    el.textContent = text
    return el
  }
  function btn(title, fn, name = '', compact = false) {
    const b = elem('button', '', compact ? '' : title)
    b.title = title
    b.setAttribute('aria-label', title)
    b.onclick = fn
    if (name) b.insertAdjacentHTML('afterbegin', icon(name))
    return b
  }
  let timer
  function notify(s) {
    clearTimeout(timer)
    $('toast').textContent = s
    timer = setTimeout(() => ($('toast').textContent = ''), 2100)
  }
  $('close').onclick = () => ($('fallback').hidden = true)
  async function copy(text) {
    $('fallback').hidden = true
    try {
      await navigator.clipboard.writeText(text)
      notify(tr('已复制提示词', 'Prompt copied'))
    } catch {
      $('fallback').hidden = false
      const area = $('fallback').querySelector('textarea')
      area.value = text
      area.focus()
      area.select()
    }
  }
  // Keep the original names, including aliases for a shared background.
  const catalog = []
  for (const fx of Object.values(effects)) {
    const old = entries.find((e) => e.en === fx.en)
    catalog.push({ ...old, ...fx })
  }
  for (const e of entries) {
    if (catalog.some((x) => x.en === e.en)) continue
    catalog.push(e.demo.startsWith('@') ? { ...effects[e.demo.slice(1)], ...e } : e)
  }
  function layer(entry, opacity = 100) {
    return { ...entry, hue: 0, opacity, colors: entry.colors?.slice(), cache: null }
  }
  function promptFor(list, title, ink = false) {
    if (english) {
      let first = true
      const lines = list.map((l, i) => {
        const fx = effects[l.id]
        const prefix = i + 1 + '. ' + l.en + '. ' + l.desc + ' '
        if (!fx)
          return (
            prefix +
            'Place as a separate module below the canvas, in list order. Use #DCE9E6 and #14312C as surface and text defaults. Provide touch and keyboard input and 240ms ease-out transitions where applicable.'
          )
        const base = first || l.backdrop || !fx.overlay
        first = false
        return (
          prefix +
          (base ? 'Full background. ' : 'Transparent overlay. Omit the base color and illustration. ') +
          'Palette in base, primary, accent order: ' +
          l.colors.join(' / ') +
          '. Apply hue-rotate(' +
          l.hue +
          'deg) with ' +
          l.opacity +
          '% opacity. ' +
          l.param +
          ' = ' +
          l.value +
          '. ' +
          (l.desc === fx.desc ? '' : fx.desc) +
          (l.id === 'ink' ? (ink ? ' Ink enabled.' : ' Start with ink disabled.') : '') +
          (l.id === 'path' ? ' Path d="' + pathData + '".' : '')
        )
      })
      return [
        'Build an offline responsive HTML/CSS/JS demo with fictional content and no external dependencies.',
        'Use a 600×330 canvas on #101928. Composite backgrounds bottom to top with source-over. Apply hue and opacity per layer. Keep interface modules outside the bitmap.',
        ...lines,
        title
          ? 'Set ' +
            JSON.stringify(title) +
            ' in bold white at bottom left over a dark fade. Leave the subject visible.'
          : 'Leave the canvas uncaptioned.',
        'Keep focus visible and maintain contrast. Include pause, replay and reset. Start paused for reduced motion. Support tap as well as pointer input.',
      ].join('\n')
    }
    let first = true
    const lines = list.map((l, i) => {
      const fx = effects[l.id]
      let rule =
        '作为独立界面模块呈现在画布下方，按列表先后排列。默认表面 #DCE9E6、正文 #14312C，形状与配色按词条需要调整。交互提供触控和键盘入口，常规过渡 240ms ease-out。'
      if (fx) {
        const isBase = first || l.backdrop || !fx.overlay
        rule =
          (isBase ? '完整背景' : '透明叠层') +
          '，原色按底色、主色、辅色顺序取 ' +
          l.colors.join(' / ') +
          '，整层 hue-rotate(' +
          l.hue +
          'deg)，不透明度 ' +
          l.opacity +
          '%，' +
          l.param +
          ' = ' +
          l.value +
          '。' +
          (!isBase ? '省略底色与示意底图。' : '') +
          (fx.desc === l.desc ? '' : fx.desc)
        if (l.id === 'ink') rule += ink ? '当前已启用。' : '当前静态待机。'
        if (l.id === 'path') rule += '路径 d="' + pathData + '"。'
        first = false
      }
      return i + 1 + '. ' + l.cn + ' / ' + l.en + '。' + l.desc + rule
    })
    return [
      '请制作一个可离线运行的响应式原生 HTML/CSS/JS 网页视觉示例，使用虚构内容，不依赖外部资源。',
      '画布坐标 600×330，底板 #101928。按下列序号从底向上使用 source-over 合成背景，各层独立处理色相与透明度。界面模块不参与像素叠加。',
      ...lines,
      title
        ? '顶层左下角用白色粗体显示 ' + JSON.stringify(title) + '，加暗色渐隐衬底，勿遮住关键主体。'
        : '画布不额外叠加标题。',
      '保留文字对比度与键盘焦点，提供暂停、重播和重置。系统要求减少动态时默认静止。指针交互兼容触屏点按。',
    ].join('\n')
  }
  function renderer(canvas, small = false) {
    const ctx = canvas.getContext('2d'),
      point = { x: 340, y: 146, trail: [], active: false }
    let list = [],
      elapsed = 0,
      last = 0,
      paused = reduced,
      visible = false,
      frame = 0
    const observer = new IntersectionObserver((items) => {
      visible = items[0].isIntersecting
      if (visible) {
        last = 0
        paint()
      } else cancelAnimationFrame(frame)
    })
    observer.observe(canvas)
    function paint() {
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, W, H)
      let moving = false
      list.forEach((l, i) => {
        const fx = effects[l.id],
          ink = l.id === 'ink',
          dynamic = fx.motion && (!ink || point.active)
        const time = ink && !point.active ? 0 : elapsed
        const base = i === 0 || l.backdrop
        const key = [
          base,
          l.colors,
          l.value,
          fx.pointer && point.x,
          fx.pointer && point.y,
          dynamic && time,
          ink && point.active,
        ].join()
        if (!l.cache || l.key !== key) {
          l.cache ??= buffer()
          const g = l.cache.getContext('2d')
          g.clearRect(0, 0, W, H)
          g.save()
          draw(g, l, time, base, point)
          g.restore()
          l.key = key
        }
        ctx.globalAlpha = l.opacity / 100
        ctx.filter = l.hue ? 'hue-rotate(' + l.hue + 'deg)' : 'none'
        ctx.drawImage(l.cache, 0, 0)
        if (dynamic && (l.id !== 'done' || time * 1000 < l.value)) moving = true
      })
      if (moving && !paused && visible) frame = requestAnimationFrame(tick)
    }
    function tick(now) {
      if (!last) last = now
      if (now - last < 1000 / (small ? 20 : 30)) {
        frame = requestAnimationFrame(tick)
        return
      }
      elapsed += Math.min(100, now - last) / 1000
      last = now
      paint()
    }
    function pointer(e) {
      if (!list.some((l) => effects[l.id].pointer && (l.id !== 'ink' || point.active))) return
      const box = canvas.getBoundingClientRect()
      point.x = ((e.clientX - box.left) * W) / box.width
      point.y = ((e.clientY - box.top) * H) / box.height
      if (point.active && !paused) {
        point.trail.push({ x: point.x, y: point.y, t: elapsed })
        if (point.trail.length > 28) point.trail.shift()
      }
      paint()
    }
    canvas.onpointermove = canvas.onpointerdown = pointer
    return {
      set(layers) {
        list = layers.filter((l) => l.id)
        if (!list.some((l) => l.id === 'ink')) point.active = false
        last = 0
        if (!small || visible) paint()
      },
      paint,
      point,
      get paused() {
        return paused
      },
      pause(value) {
        paused = value
        last = 0
        paint()
      },
      replay() {
        elapsed = 0
        point.trail = []
        last = 0
        paused = false
        paint()
      },
      reset() {
        point.active = false
        point.x = 340
        point.y = 146
        point.trail = []
        elapsed = 0
        last = 0
        paused = reduced
        paint()
      },
      destroy() {
        observer.disconnect()
        cancelAnimationFrame(frame)
      },
    }
  }
  function slider(box, label, min, max, value, change, suffix = '') {
    const row = elem('label', 'slider', label),
      input = elem('input'),
      out = elem('output')
    Object.assign(input, { type: 'range', min, max, value })
    out.value = value + suffix
    input.oninput = () => {
      out.value = input.value + suffix
      change(+input.value)
    }
    row.append(input, out)
    box.append(row)
  }
  function edit(box, l, paint, optional, refresh) {
    if (optional) {
      const toggle = elem('label', 'include', tr('显示该层底图', 'Include base artwork'))
      const checkbox = elem('input')
      checkbox.type = 'checkbox'
      checkbox.checked = !!l.backdrop
      checkbox.onchange = () => {
        l.backdrop = checkbox.checked
        refresh()
      }
      toggle.prepend(checkbox)
      box.append(toggle)
    }
    const colors = elem('div', 'colors')
    l.colors.forEach((value, i) => {
      if (optional && !l.backdrop && i === 0 && l.id !== 'paper') return
      const cell = elem('div', 'color'),
        swatch = elem('input'),
        hex = elem('input')
      swatch.type = 'color'
      hex.maxLength = 7
      hex.spellcheck = false
      swatch.setAttribute('aria-label', displayName(l) + tr(' 选色 ', ' color ') + (i + 1))
      hex.setAttribute('aria-label', displayName(l) + ' HEX ' + (i + 1))
      swatch.value = hex.value = value
      swatch.oninput = () => {
        hex.value = l.colors[i] = swatch.value
        hex.removeAttribute('aria-invalid')
        paint()
      }
      hex.oninput = () => {
        const s = hex.value.trim()
        if (!/^#?[a-f\d]{6}$/i.test(s)) {
          hex.setAttribute('aria-invalid', 'true')
          return
        }
        hex.removeAttribute('aria-invalid')
        swatch.value = l.colors[i] = '#' + s.replace('#', '')
        paint()
      }
      hex.onblur = () => {
        hex.value = l.colors[i]
        hex.removeAttribute('aria-invalid')
      }
      cell.append(swatch, hex)
      colors.append(cell)
    })
    box.append(colors)
    slider(
      box,
      tr('色相', 'Hue'),
      -180,
      180,
      l.hue,
      (v) => {
        l.hue = v
        paint()
      },
      '°'
    )
    slider(box, l.param, l.min, l.max, l.value, (v) => {
      l.value = v
      paint()
    })
    slider(
      box,
      tr('不透明度', 'Opacity'),
      0,
      100,
      l.opacity,
      (v) => {
        l.opacity = v
        paint()
      },
      '%'
    )
  }
  function studio(root, side = '') {
    let list = [],
      selected,
      cleanup = []
    root.innerHTML =
      '<div class="head">' +
      icon('layers') +
      '<h2>' +
      (side ? tr('背景 ', 'Background ') + side : tr('组合画布', 'Canvas')) +
      '</h2></div><div class="preview"><div class="art"></div></div><div class="controls"></div><div class="layers"></div><div class="modules"></div>'
    const get = (cls) => root.querySelector('.' + cls)
    const head = get('head'),
      preview = get('preview'),
      art = get('art'),
      controls = get('controls'),
      layers = get('layers')
    const canvas = buffer(),
      view = renderer(canvas),
      title = elem('input'),
      label = elem('label', 'title', tr('预览文字', 'Caption'))
    canvas.setAttribute('aria-label', tr('效果预览', 'Preview'))
    preview.prepend(canvas)
    title.maxLength = 36
    title.placeholder = tr('留空隐藏', 'Leave blank to hide')
    title.oninput = () => {
      art.textContent = title.value
    }
    label.append(title)
    controls.before(label)
    const pause = btn(tr('暂停', 'Pause'), () => {
      view.pause(!view.paused)
      update()
    })
    const replay = () => {
      view.replay()
      update()
    }
    const ink = btn(tr('启用墨水', 'Enable ink'), () => {
      view.point.active = !view.point.active
      view.point.trail = []
      replay()
    })
    controls.append(
      pause,
      btn(tr('重播', 'Replay'), replay, 'replay'),
      btn(tr('重置', 'Reset'), reset),
      ink
    )
    function update() {
      const name = view.paused ? tr('播放', 'Play') : tr('暂停', 'Pause')
      pause.innerHTML = icon(view.paused ? 'play' : 'pause') + name
      pause.title = name
      pause.setAttribute('aria-label', name)
      ink.hidden = !list.some((l) => l.id === 'ink')
      ink.textContent = view.point.active ? tr('停用墨水', 'Disable ink') : tr('启用墨水', 'Enable ink')
      ink.setAttribute('aria-label', ink.textContent)
    }
    const copyAll = btn(
      side ? tr('复制提示词', 'Copy prompt') : tr('复制组合提示词', 'Copy composition'),
      () => copy(promptFor(list, title.value, view.point.active)),
      'copy'
    )
    copyAll.className = 'primary'
    head.append(copyAll)
    const choose = elem('select')
    if (!side) {
      const back = btn(tr('返回参考库 ↑', 'Back to library ↑'), () =>
        lastCard?.isConnected
          ? lastCard.scrollIntoView({ block: 'center' })
          : $('library').scrollIntoView()
      )
      back.className = 'mobile back'
      root.prepend(back)
    }
    if (side) {
      choose.setAttribute('aria-label', tr('选择背景 ', 'Choose background ') + side)
      for (const fx of Object.values(effects))
        choose.add(new Option(displayName(fx) + ' · ' + tr(fx.en, fx.cn), fx.id))
      choose.onchange = () => {
        list = [layer(effects[choose.value])]
        selected = list[0]
        view.reset()
        render()
      }
      head.after(choose)
    }
    function reset() {
      list = side
        ? [layer(effects[side === 'A' ? 'reed' : 'aurora'])]
        : [layer(effects.aurora), layer(effects.grain, 48)]
      selected = list[0]
      title.value = side ? '' : tr('浮光之间', 'Drifting light')
      title.oninput()
      view.reset()
      render()
    }
    function render() {
      view.set(list)
      update()
      copyAll.disabled = !list.length
      if (side) choose.value = list[0].id
      else $('n').textContent = list.length
      cleanup.forEach((fn) => fn())
      cleanup = []
      const modules = get('modules')
      modules.replaceChildren()
      const top = elem(
        'div',
        'layerTop',
        side
          ? tr('参数调节', 'Parameters')
          : tr('图层 · ', 'Layers · ') + list.length + tr('   /   从底到顶', '   /   bottom to top')
      )
      if (!side && list.length)
        top.append(
          btn(tr('清空', 'Clear'), () => {
            list = []
            selected = null
            view.reset()
            render()
          })
        )
      layers.replaceChildren(top)
      if (!list.length)
        layers.append(
          elem('p', 'empty', tr('拖入词条或点「加入」开始组合', 'Drag a card here or select Add.'))
        )
      list.forEach((l, i) => {
        const box = elem('div', 'layer' + (l === selected ? ' active' : '')),
          row = elem('div', 'row')
        const name = btn(displayName(l), () => {
          selected = selected === l ? null : l
          render()
        })
        name.className = 'name'
        name.setAttribute('aria-expanded', l === selected)
        const dot = elem('i')
        if (l.id)
          dot.style.background =
            l.colors.length === 1 ? l.colors[0] : 'linear-gradient(135deg,' + l.colors + ')'
        name.prepend(dot)
        row.append(name)
        const single = btn(
          tr('复制当前词条', 'Copy layer prompt'),
          () => copy(promptFor([l], title.value, view.point.active)),
          'copy',
          true
        )
        row.append(single)
        if (!side) {
          for (const d of [-1, 1]) {
            const move = btn(
              d < 0 ? tr('向前', 'Move earlier') : tr('向后', 'Move later'),
              () => {
                list.splice(i, 1)
                list.splice(i + d, 0, l)
                render()
              },
              d < 0 ? 'up' : 'down',
              true
            )
            move.disabled = !list[i + d]
            row.append(move)
          }
          row.append(
            btn(
              tr('移除', 'Remove ') + displayName(l),
              () => {
                list.splice(i, 1)
                if (selected === l) selected = list.at(-1)
                render()
              },
              'remove',
              true
            )
          )
        }
        box.append(row)
        layers.append(box)
        if (l === selected) {
          if (l.id)
            edit(
              box,
              l,
              () => {
                view.paint()
                dot.style.background =
                  l.colors.length === 1 ? l.colors[0] : 'linear-gradient(135deg,' + l.colors + ')'
              },
              effects[l.id].overlay && list.slice(0, i).some((x) => x.id),
              render
            )
          else box.append(elem('p', '', l.desc + tr('  ·  独立模块', ' · Separate module')))
        }
        if (!l.id && l.demo) {
          const host = elem('div')
          modules.append(elem('h3', '', displayName(l)), host)
          cleanup.push(mountSample(host, l))
        }
      })
    }
    let lastCard
    function add(e, card) {
      lastCard = card
      const fx = effects[e.id],
        hasBase = list.some((l) => l.id)
      selected = layer(e, fx && !fx.overlay && hasBase ? 80 : 100)
      list.push(selected)
      if ((e.id === 'done' || e.id === 'path') && !view.paused) view.replay()
      render()
      notify(tr('已加入 · ', 'Added · ') + displayName(e))
      if (matchMedia('(max-width: 850px)').matches) root.scrollIntoView()
      else root.scrollTop = 0
    }
    root.ondragover = (e) => {
      e.preventDefault()
      root.classList.add('over')
    }
    root.ondragleave = (e) => {
      if (!root.contains(e.relatedTarget)) root.classList.remove('over')
    }
    root.ondrop = (e) => {
      e.preventDefault()
      root.classList.remove('over')
      const index = e.dataTransfer.getData('application/x-visual-lab')
      const item = /^\d+$/.test(index) ? catalog[index] : null
      if (item && !side) add(item)
    }
    const previous = saved[root.id]
    if (previous) {
      list = previous.items.map(({ en, colors, value, hue, opacity, backdrop }) => {
        const entry = catalog.find((e) => e.en === en)
        return { ...layer(entry), colors, value, hue, opacity, backdrop }
      })
      selected = list[previous.index]
      title.value = previous.defaultCaption ? tr('浮光之间', 'Drifting light') : previous.caption
      title.oninput()
      view.point.active = previous.ink
      view.pause(previous.paused)
      render()
      root.scrollTop = previous.scroll
    } else reset()
    studios[root.id] = () => {
      view.destroy()
      cleanup.forEach((fn) => fn())
      return {
        items: list,
        index: list.indexOf(selected),
        caption: title.value,
        defaultCaption: !side && title.value === tr('浮光之间', 'Drifting light'),
        ink: view.point.active,
        paused: view.paused,
        scroll: root.scrollTop,
      }
    }
    return {
      add,
      replay,
      read: () => ({ item: list[0], text: title.value }),
      match: ({ item, text }) => {
        selected = { ...item, colors: item.colors.slice(), cache: null }
        list = [selected]
        title.value = text
        title.oninput()
        view.reset()
        render()
      },
    }
  }
  if ($('a')) {
    const a = studio($('a'), 'A'),
      b = studio($('b'), 'B')
    $('sync').onclick = () => {
      a.replay()
      b.replay()
    }
    $('match').onclick = () => {
      b.match(a.read())
      $('sync').click()
    }
  } else {
    const work = studio($('studio'))
    const search = $('search'),
      group = $('group'),
      only = $('only'),
      results = $('results')
    for (const g of new Set(catalog.map((e) => e.group))) group.add(new Option(g, g))
    let cleanup = []
    function render() {
      cleanup.forEach((fn) => fn())
      cleanup = []
      const words = search.value.toLowerCase().trim().split(/\s+/)
      results.replaceChildren()
      catalog.forEach((e, index) => {
        if ((group.value && e.group !== group.value) || (only.checked && !e.id && !e.demo)) return
        if (!words.every((w) => [e.cn, e.en, e.group, e.desc].join(' ').toLowerCase().includes(w)))
          return
        const item = layer(e),
          card = elem('article'),
          caption = elem('div', 'caption'),
          foot = elem('div', 'foot')
        card.draggable = true
        card.ondragstart = (ev) => {
          if (ev.target === card) {
            ev.dataTransfer.setData('application/x-visual-lab', String(index))
            ev.dataTransfer.setData('text/plain', displayName(e))
          }
        }
        const add = btn(tr('加入', 'Add'), () => work.add(item, card), 'add')
        add.setAttribute('aria-label', tr('加入', 'Add ') + displayName(e))
        const names = elem('div')
        names.append(elem('h3', '', displayName(e)), elem('small', '', tr(e.en, e.cn)))
        caption.append(names, add)
        card.append(caption)
        if (e.id) {
          const sample = elem('div', 'sample'),
            canvas = buffer(),
            view = renderer(canvas, true)
          canvas.setAttribute('aria-label', displayName(e) + tr('小样', ' sample'))
          sample.append(canvas)
          card.append(sample)
          if (e.id === 'ink') sample.append(elem('span', 'badge', tr('静态示意', 'Static preview')))
          else if (effects[e.id].motion) {
            const stop = btn(
              tr('暂停小样', 'Pause sample'),
              () => {
                view.pause(!view.paused)
                updateButton()
              },
              'pause',
              true
            )
            function updateButton() {
              stop.title = view.paused ? tr('播放小样', 'Play sample') : tr('暂停小样', 'Pause sample')
              stop.setAttribute('aria-label', stop.title)
              stop.innerHTML = icon(view.paused ? 'play' : 'pause')
            }
            updateButton()
            if (e.id !== 'done') sample.append(stop)
            sample.append(
              btn(
                tr('重播小样', 'Replay sample'),
                () => {
                  view.replay()
                  updateButton()
                },
                'replay',
                true
              )
            )
          }
          view.set([item])
          cleanup.push(() => view.destroy())
          const control = elem('details'),
            summary = elem('summary', '', tr('调节', 'Adjust'))
          control.append(summary)
          control.ontoggle = () => {
            if (control.open && control.children.length === 1)
              slider(control, item.param, item.min, item.max, item.value, (v) => {
                item.value = v
                view.paint()
                if (e.id === 'done' && !view.paused) view.replay()
              })
          }
          foot.append(control)
        } else if (e.demo) {
          const host = elem('div', 'legacy')
          card.append(host)
          cleanup.push(mountSample(host, e))
        }
        const desc = elem('p', '', e.desc)
        card.append(desc, foot)
        foot.prepend(elem('span', 'tag', e.id ? e.group : e.demo ? e.group : tr('仅词条', 'Definition')))
        foot.append(btn(tr('复制', 'Copy'), () => copy(promptFor([item], '')), 'copy'))
        results.append(card)
      })
      $('total').textContent = results.childElementCount + ' / ' + catalog.length + tr(' 项', ' items')
      $('clear').hidden = !search.value && !group.value && !only.checked
      if (!results.childElementCount)
        results.append(
          elem(
            'p',
            'empty',
            tr(
              '未找到词条，试试其他关键词或清除筛选。',
              'No matches. Try another keyword or clear the filters.'
            )
          )
        )
    }
    function filter() {
      render()
      window.scrollTo(0, 0)
    }
    search.oninput = group.onchange = only.onchange = filter
    $('clear').onclick = () => {
      search.value = group.value = ''
      only.checked = false
      filter()
    }
    search.value = saved.search || ''
    only.checked = !!saved.only
    group.selectedIndex = saved.category || 0
    disposeLibrary = () => {
      cleanup.forEach((fn) => fn())
      return { search: search.value, only: only.checked, category: group.selectedIndex }
    }
    render()
  }
}
start()

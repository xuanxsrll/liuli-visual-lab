// Inline adaptation of Dot's catalog samples. See README.md.
function mountSample(host, e) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const root = host.attachShadow({ mode: 'open' })
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'samples.css'
  root.append(link)
  const button = (s, fn, cls = '') => {
    let b = document.createElement('button')
    b.type = 'button'
    b.textContent = s
    b.className = cls
    if (fn) b.onclick = fn
    return b
  }
  const el = (tag, cls, text) => {
    const e = document.createElement(tag)
    e.className = cls
    if (text) e.textContent = text
    return e
  }
  const d = e.demo,
    s = el('div', 'stage')
  root.append(s)
  const stack = el('div', 'stack'),
    pane = el('div', 'surface'),
    timers = new Set(),
    anims = new Set()
  const delay = (f, ms) => {
    const n = setTimeout(() => {
      timers.delete(n)
      f()
    }, ms)
    timers.add(n)
    return n
  }
  const cancel = () => {
    timers.forEach(clearTimeout)
    anims.forEach((a) => a.cancel())
  }
  const animate = (node, frames, time = 480, options = {}) => {
    if (reduce.matches) return
    const a = node.animate(frames, { duration: time, easing: 'ease-out', ...options })
    anims.add(a)
    a.onfinish = () => anims.delete(a)
    a.oncancel = () => anims.delete(a)
  }
  const input = (ph) => {
    const x = el('input', '')
    x.type = 'text'
    x.placeholder = ph
    x.setAttribute('aria-label', ph)
    return x
  }
  const live = (msg = '') => {
    const x = el('div', 'result', msg)
    x.setAttribute('role', 'status')
    return x
  }
  if (
    'glass neumorph clay brutal halftone duotone editorial mono swiss glow inner layer ambient border shine chroma flat'
      .split(' ')
      .includes(d)
  ) {
    s.append(el('div', 'plate ' + d, tr('样式样本 Aa', 'Sample Aa')))
    return cancel
  }
  if ('bento split asym hero masonry responsive'.split(' ').includes(d)) {
    const grid = el('div', 'layout ' + d)
    ;[
      tr('主区域', 'Main'),
      tr('说明', 'Info'),
      tr('操作', 'Actions'),
      tr('记录', 'History'),
      tr('帮助', 'Help'),
      tr('更多', 'More'),
    ].forEach((x) => grid.append(el('span', '', x)))
    if (d === 'responsive') {
      const l = el('label', '', tr('可用宽度 ', 'Available width ')),
        r = el('input', '')
      Object.assign(r, { type: 'range', min: 35, max: 100, value: 100 })
      r.oninput = () => grid.style.setProperty('--width', r.value + '%')
      l.append(r)
      stack.append(l, grid)
      s.append(stack)
    } else s.append(grid)
    return cancel
  }
  if ('spring ease reduced stagger fade slide scale morph shared flip'.split(' ').includes(d)) {
    const track = el('div', 'track ' + d),
      ball = el('strong', '', '●'),
      chips = el('div', 'chips')
    let go = false
    track.append(ball)
    ;[tr('任务', 'Tasks'), tr('进度', 'Progress'), tr('记录', 'History')].forEach((x) =>
      chips.append(el('span', '', x))
    )
    const target = ['spring', 'ease', 'reduced'].includes(d)
      ? track
      : d === 'stagger' || d === 'flip'
      ? chips
      : el('div', 'plate demo-stack-transition', tr('示例卡片', 'Sample card'))
    const play = button(tr('重播 / 切换', 'Replay / toggle'), () => {
      go = !go
      if (target === track) {
        track.style.setProperty('--dest', Math.max(0, track.clientWidth - 48) + 'px')
        track.classList.toggle('go')
        return
      }
      if (d === 'stagger') {
        ;[...chips.children].forEach((x, i) =>
          animate(
            x,
            [
              { transform: 'translateY(14px)', opacity: 0 },
              { transform: 'none', opacity: 1 },
            ],
            380,
            { delay: i * 100 }
          )
        )
        return
      }
      if (d === 'flip') {
        const old = new Map([...chips.children].map((x) => [x, x.getBoundingClientRect().left]))
        chips.append(chips.firstElementChild)
        for (const x of chips.children) {
          animate(x, [
            { transform: 'translateX(' + (old.get(x) - x.getBoundingClientRect().left) + 'px)' },
            { transform: 'none' },
          ])
        }
        return
      }
      if (d === 'shared') {
        const old = target.getBoundingClientRect()
        target.style.width = go ? '100%' : '56%'
        target.style.minHeight = go ? '120px' : '76px'
        target.textContent = go ? tr('示例卡片 · 详情', 'Card details') : tr('示例卡片', 'Sample card')
        const next = target.getBoundingClientRect()
        animate(target, [
          {
            transformOrigin: 'top left',
            transform: 'scale(' + old.width / next.width + ',' + old.height / next.height + ')',
          },
          { transform: 'none' },
        ])
        return
      }
      if (d === 'morph') {
        target.style.borderRadius = go ? '60px 10px 60px 10px' : '12px'
        return
      }
      const start = {
        fade: { opacity: 0 },
        slide: { transform: 'translateX(-36px)', opacity: 0.2 },
        scale: { transform: 'scale(.55)', opacity: 0.4 },
      }[d]
      animate(target, [start, { opacity: 1, transform: 'none' }])
    })
    if (d === 'shared') target.style.width = '56%'
    stack.append(target, play)
    s.append(stack)
    return cancel
  }
  if ('magnet tilt reveal lift trail cursor zoom ripple focus touch'.split(' ').includes(d)) {
    const field = el('div', 'pointer ' + d),
      b = button(
        d === 'touch' ? '＋' : d === 'focus' ? tr('按 Tab 聚焦', 'Press Tab') : tr('试着操作', 'Try me')
      )
    field.append(b)
    const tip = el('span', 'hint', tr('悬停或聚焦时出现', 'Shown on hover or focus'))
    if (d === 'reveal') field.append(tip)
    const place = (ev) => {
      const r = field.getBoundingClientRect()
      return [ev.clientX - r.left, ev.clientY - r.top, r]
    }
    const effect = (x, y, kind) => {
      const dot = el('i', '')
      dot.style.left = x + 'px'
      dot.style.top = y + 'px'
      field.append(dot)
      if (kind === 'zoom') {
        field.querySelectorAll('i').forEach((n) => {
          if (n !== dot) n.remove()
        })
        dot.style.transform = 'translate(-50%,-50%)'
        return
      }
      animate(
        dot,
        [
          { transform: 'translate(-50%,-50%) scale(1)', opacity: 0.8 },
          { transform: 'translate(-50%,-50%) scale(' + (kind === 'ripple' ? 13 : 2) + ')', opacity: 0 },
        ],
        430
      )
      delay(() => dot.remove(), 435)
    }
    let prev = 0
    field.onpointermove = (ev) => {
      if (reduce.matches) return
      const [x, y, r] = place(ev),
        dx = x / r.width - 0.5,
        dy = y / r.height - 0.5
      if (d === 'magnet') b.style.transform = 'translate(' + dx * 38 + 'px,' + dy * 22 + 'px)'
      if (d === 'tilt')
        b.style.transform = 'perspective(240px) rotateX(' + -dy * 40 + 'deg) rotateY(' + dx * 50 + 'deg)'
      if (d === 'zoom') effect(x, y, d)
      if (d === 'trail' && performance.now() - prev > 38) {
        prev = performance.now()
        effect(x, y, d)
      }
    }
    field.onpointerleave = () => {
      b.style.transform = ''
      field.querySelectorAll('i').forEach((n) => n.remove())
    }
    if (d === 'ripple')
      field.onclick = (ev) => {
        if (reduce.matches) return
        const [x, y, r] = place(ev)
        effect(ev.detail ? x : r.width / 2, ev.detail ? y : r.height / 2, d)
      }
    if (d === 'touch') b.style.minWidth = '56px'
    if (d === 'focus')
      stack.append(
        el(
          'p',
          'hint',
          tr('用 Tab 切到按钮，观察清晰的焦点轮廓。', 'Press Tab to see the focus outline.')
        )
      )
    stack.append(field)
    s.append(stack)
    return cancel
  }
  if ('parallax scrollreveal snap scrollmotion sticky progress story'.split(' ').includes(d)) {
    const box = el('div', 'scrollbox ' + d)
    box.tabIndex = 0
    box.setAttribute(
      'aria-label',
      d === 'snap'
        ? tr('横向滚动示例', 'Horizontal scroll demo')
        : tr('纵向滚动示例', 'Vertical scroll demo')
    )
    const pin = d === 'progress' ? el('progress', '') : el('div', 'pin', tr('向下滚动', 'Scroll down'))
    if (d === 'progress') {
      pin.max = 1
      pin.value = 0
      box.append(pin)
    }
    if (['sticky', 'story', 'parallax', 'scrollmotion'].includes(d)) box.append(pin)
    ;[
      tr('第一屏 · 概览', '01 Overview'),
      tr('第二屏 · 过程', '02 Process'),
      tr('第三屏 · 结果', '03 Results'),
      tr('第四屏 · 总结', '04 Summary'),
    ].forEach((x) => box.append(el('div', 'page', x)))
    box.onscroll = () => {
      const p = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight)
      if (d === 'progress') pin.value = p
      if (d === 'scrollmotion') pin.style.background = 'hsl(' + (159 + p * 90) + ' 62% 27%)'
      if (d === 'story')
        pin.textContent =
          p < 0.34
            ? tr('阅读：概览', 'Reading overview')
            : p < 0.67
            ? tr('阅读：过程', 'Reading process')
            : tr('阅读：结果', 'Reading results')
      if (d === 'parallax' && !reduce.matches)
        [...box.querySelectorAll('.page')].forEach(
          (x, i) => (x.style.backgroundPositionY = box.scrollTop * (0.15 + i * 0.12) + 'px')
        )
    }
    if (d === 'parallax')
      box
        .querySelectorAll('.page')
        .forEach(
          (x) =>
            (x.style.backgroundImage =
              'repeating-linear-gradient(140deg,#4ba98a30 0 9px,transparent 9px 22px)')
        )
    let io
    if (d === 'scrollreveal') {
      io = new IntersectionObserver(
        (xs) =>
          xs.forEach((x) => {
            if (x.isIntersecting)
              animate(x.target, [
                { opacity: 0.18, transform: 'translateY(12px)' },
                { opacity: 1, transform: 'none' },
              ])
          }),
        { root: box }
      )
      box.querySelectorAll('.page').forEach((x) => io.observe(x))
    }
    stack.append(
      el(
        'p',
        'hint',
        d === 'snap'
          ? tr('横向滑动或使用滚动条。', 'Swipe sideways or use the scrollbar.')
          : tr('在示例框内滚动。', 'Scroll inside the sample.')
      ),
      box
    )
    s.append(stack)
    return () => {
      cancel()
      io?.disconnect()
    }
  }
  if (
    'kinetic type scramble gradienttext textreveal marquee count stroke glitch fluid balance'
      .split(' ')
      .includes(d)
  ) {
    const p = el('div', 'typeplate ' + d),
      line = el('span', '', tr('Motion / 设计', 'Motion / Design')),
      control = button(tr('播放文字效果', 'Play animation'), play)
    p.append(line)
    let timer
    function play() {
      if (timer) clearTimeout(timer)
      anims.forEach((a) => a.cancel())
      if (reduce.matches) {
        line.textContent = tr('Motion / 设计', 'Motion / Design')
        return
      }
      if (d === 'marquee') {
        p.dataset.paused = p.dataset.paused === 'true' ? 'false' : 'true'
        control.textContent =
          p.dataset.paused === 'true'
            ? tr('播放跑马灯', 'Play marquee')
            : tr('暂停跑马灯', 'Pause marquee')
        return
      }
      if (['type', 'scramble', 'count'].includes(d)) {
        let i = 0,
          txt = tr('Motion / 设计', 'Motion / Design')
        const step = () => {
          i++
          line.textContent =
            d === 'type'
              ? txt.slice(0, i)
              : d === 'count'
              ? Math.round((i * 100) / 12) + '%'
              : txt.slice(0, i) + '#%§&'.slice(0, Math.max(0, Math.min(4, txt.length - i)))
          if (i < (d === 'count' ? 12 : txt.length)) timer = delay(step, 66)
        }
        step()
        return
      }
      const frames =
        d === 'glitch'
          ? [
              { transform: 'translateX(-4px)', textShadow: '2px 0 #e04c78' },
              { transform: 'translateX(4px)' },
              { transform: 'none', textShadow: 'none' },
            ]
          : d === 'textreveal'
          ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }]
          : [{ transform: 'translateY(15px) rotate(-5deg)' }, { transform: 'none' }]
      animate(line, frames, 530)
    }
    if (d === 'marquee') {
      p.dataset.paused = 'true'
      control.textContent = tr('播放跑马灯', 'Play marquee')
    }
    if (d === 'balance')
      line.textContent = tr('把风格词变成看得见的效果', 'See design concepts in motion')
    stack.append(p)
    if (!['gradienttext', 'stroke', 'balance', 'fluid'].includes(d)) stack.append(control)
    s.append(stack)
    return cancel
  }
  const out = live()
  const add = (...nodes) => {
    stack.append(...nodes)
    s.append(stack)
  }
  if (d === 'segment') {
    const options = el('div', 'chips')
    for (const label of [tr('日', 'Day'), tr('周', 'Week'), tr('月', 'Month')]) {
      const option = button(label, () => {
        for (const x of options.children) x.setAttribute('aria-pressed', String(x === option))
        out.textContent = tr('当前视图 · ', 'Current view · ') + label
      })
      options.append(option)
    }
    add(options, out)
    options.firstChild.click()
    return cancel
  }
  if (['sheet', 'drawer', 'lightbox', 'fab', 'confirm'].includes(d)) {
    const surface = el('div', 'surface overlay ' + d),
      open = button(d === 'fab' ? tr('＋ 新建', '+ New') : tr('打开示例', 'Open demo'), () => {
        surface.hidden = false
        close.focus()
      })
    const close = button(tr('取消 / 返回', 'Cancel / back'), () => {
      surface.hidden = true
      open.focus()
    })
    surface.hidden = true
    surface.append(
      el(
        'p',
        '',
        d === 'confirm'
          ? tr('删除演示条目？此处只操作虚构数据。', 'Delete the fictional demo item?')
          : d === 'lightbox'
          ? tr('静态图片预览区', 'Image preview')
          : tr('浮层操作区', 'Overlay controls')
      ),
      close
    )
    if (d === 'confirm')
      surface.append(
        button(tr('删除', 'Delete'), () => {
          surface.hidden = true
          out.textContent = tr('已删除演示条目', 'Demo item deleted')
          open.focus()
        })
      )
    add(open, out)
    s.append(surface)
    return cancel
  }
  if (d === 'skip') {
    const a = el('a', 'jump', tr('跳到正文', 'Skip to content'))
    a.href = '#example-body'
    const target = el('p', 'surface', tr('已经到达正文示例', 'Main content reached'))
    target.id = 'example-body'
    target.tabIndex = -1
    a.onclick = (ev) => {
      ev.preventDefault()
      target.focus()
    }
    add(a, button(tr('示例导航项', 'Sample navigation')), target)
    return cancel
  }
  if (d === 'master') {
    add(
      ...[tr('项目概览', 'Overview'), tr('活动历史', 'Activity'), tr('账户设置', 'Settings')].map((x) =>
        button(x, () => {
          out.textContent = tr('正在查看：', 'Viewing: ') + x
        })
      ),
      out
    )
    return cancel
  }
  if (d === 'empty') {
    add(
      el('p', 'surface', tr('暂无任务。', 'No tasks yet.')),
      button(tr('创建演示任务', 'Add sample task'), () => {
        out.textContent = tr('已添加一个演示任务', 'Sample task created')
      }),
      out
    )
    return cancel
  }
  if (d === 'details') {
    const de = el('details', 'surface'),
      sum = el('summary', '', tr('查看高级设置', 'Advanced settings'))
    de.append(sum, el('p', '', tr('高级设置只在需要时展开。', 'Reveal advanced settings on demand.')))
    add(de)
    return cancel
  }
  if (d === 'undo') {
    let removed = false
    const row = el('div', 'surface', tr('演示条目', 'Demo item'))
    const undo = button(tr('撤销', 'Undo'), () => {
      removed = false
      row.hidden = false
      undo.hidden = true
      out.textContent = tr('已恢复', 'Restored')
      del.focus()
    })
    undo.hidden = true
    const del = button(tr('移除条目', 'Remove item'), () => {
      if (removed) return
      removed = true
      row.hidden = true
      undo.hidden = false
      out.textContent = tr('已移除，可撤销', 'Removed. Undo available.')
    })
    add(row, del, undo, out)
    return cancel
  }
  if (d === 'inline') {
    const f = el('form', 'stack'),
      x = input(tr('修改名称', 'Rename'))
    let value = tr('山间漫步', 'Mountain walk')
    out.textContent = value
    x.value = value
    f.hidden = true
    const edit = button(tr('编辑', 'Edit'), () => {
      f.hidden = false
      x.value = value
      x.focus()
    })
    const save = button(tr('保存', 'Save'), () => f.requestSubmit())
    const back = button(tr('取消', 'Cancel'), () => {
      f.hidden = true
      edit.focus()
    })
    f.onsubmit = (ev) => {
      ev.preventDefault()
      if (!x.value.trim()) return
      value = x.value.trim()
      out.textContent = value
      f.hidden = true
      edit.focus()
    }
    f.append(x, save, back)
    add(out, edit, f)
    return cancel
  }
  if (['command', 'autocomplete', 'debounce', 'resultcount', 'validation', 'password'].includes(d)) {
    const x = input(
        d === 'password'
          ? tr('只输入虚构示例', 'Fictional values only')
          : d === 'validation'
          ? tr('输入一个昵称', 'Enter a nickname')
          : tr('输入：设计、设置或帮助', 'Try Design, Settings or Help')
      ),
      options = el('div', 'chips')
    let t
    if (d === 'password') {
      x.type = 'password'
      add(
        x,
        button(tr('显示 / 隐藏', 'Show / hide'), () => {
          x.type = x.type === 'password' ? 'text' : 'password'
        })
      )
      return cancel
    }
    let update = () => {
      const q = x.value.trim()
      if (d === 'validation') {
        out.textContent =
          q.length >= 2
            ? tr('长度有效', 'Length accepted')
            : tr('至少需要两个字符', 'Use at least two characters')
        return
      }
      const list = [
        tr('设计计划', 'Design plan'),
        tr('背景设置', 'Background settings'),
        tr('帮助中心', 'Help center'),
      ].filter((n) => n.toLowerCase().includes(q.toLowerCase()))
      options.replaceChildren(
        ...list.map((n) =>
          button(n, () => {
            out.textContent = tr('已选择：', 'Selected: ') + n
            x.value = n
            options.replaceChildren()
          })
        )
      )
      out.textContent = tr('找到 ', 'Found ') + list.length + tr(' 项', ' items')
    }
    x.oninput = () => {
      if (d === 'debounce') {
        clearTimeout(t)
        out.textContent = tr('等待输入结束…', 'Waiting for input…')
        t = delay(update, 350)
      } else update()
    }
    if (d === 'command')
      s.onkeydown = (ev) => {
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
          ev.preventDefault()
          x.focus()
        }
      }
    add(x, options, out)
    update()
    return cancel
  }
  if (d === 'drag') {
    const item = el('div', 'dragitem', tr('可拖动卡片', 'Drag this card')),
      target = el('div', 'dragitem', tr('目标区域', 'Drop here'))
    item.draggable = true
    item.ondragstart = (ev) => ev.dataTransfer.setData('text/plain', 'demo')
    target.ondragover = (ev) => ev.preventDefault()
    function move() {
      target.append(item)
      out.textContent = tr('卡片已移动', 'Card moved')
    }
    target.ondrop = (ev) => {
      ev.preventDefault()
      if (ev.dataTransfer.getData('text/plain') === 'demo') move()
    }
    add(item, target, button(tr('用按钮移动', 'Move with button'), move), out)
    return cancel
  }
  if (d === 'long' || d === 'swipe') {
    const b = button(
      d === 'long' ? tr('长按此处', 'Press and hold') : tr('在此区域向左滑', 'Swipe left here')
    )
    let x, t
    const reveal = () => (out.textContent = tr('已显示操作：保存到示例', 'Action revealed: Save'))
    b.onpointerdown = (ev) => {
      x = ev.clientX
      if (d === 'long') t = delay(reveal, 550)
    }
    b.onpointerup = (ev) => {
      clearTimeout(t)
      if (d === 'swipe' && ev.clientX - x < -30) reveal()
    }
    b.onpointercancel = () => clearTimeout(t)
    b.style.touchAction = 'pan-y'
    add(b, button(tr('直接显示操作', 'Show action'), reveal), out)
    return cancel
  }
  if (d === 'retry') {
    let failed = true
    const b = button(tr('加载示例', 'Load sample'), () => {
      out.textContent = failed
        ? tr('模拟加载失败，请重试。', 'Simulated failure. Try again.')
        : tr('已恢复：示例加载成功。', 'Sample loaded successfully.')
      b.textContent = failed ? tr('重试', 'Retry') : tr('重新加载', 'Reload')
      failed = !failed
    })
    add(b, out)
    return cancel
  }
  if (d === 'optimistic') {
    let pending = false
    const fail = el('input', '')
    fail.type = 'checkbox'
    const label = el('label', 'check', tr('模拟失败', 'Simulate failure'))
    label.prepend(fail)
    add(
      label,
      button(tr('收藏示例', 'Save favorite'), () => {
        if (pending) return
        pending = true
        const bad = fail.checked
        out.textContent = tr('已收藏 · 同步中', 'Saved · Syncing')
        delay(() => {
          pending = false
          out.textContent = bad
            ? tr('同步失败，已恢复为未收藏', 'Sync failed. Reverted.')
            : tr('已收藏 · 同步成功', 'Saved and synced')
        }, 720)
      }),
      out
    )
    return cancel
  }
  if (d === 'skeleton' || d === 'loading') {
    add(
      button(tr('开始模拟加载', 'Simulate loading'), () => {
        out.classList.add('skeleton')
        out.textContent = d === 'skeleton' ? '▰▰▰   ▰▰▰▰' : tr('正在处理…', 'Working…')
        delay(() => {
          out.classList.remove('skeleton')
          out.textContent = tr('加载完成：显示示例内容', 'Loaded sample content')
        }, 850)
      }),
      out
    )
    return cancel
  }
  if (d === 'toast') {
    add(
      button(tr('显示提示', 'Show toast'), () => {
        out.textContent = tr('已保存示例', 'Sample saved')
        delay(() => (out.textContent = ''), 2400)
      }),
      out
    )
    return cancel
  }
  add(
    button(d === 'state' ? tr('切换状态', 'Toggle state') : tr('切换示例', 'Toggle sample'), () => {
      out.textContent =
        out.textContent === tr('已启用', 'Enabled') ? tr('未启用', 'Disabled') : tr('已启用', 'Enabled')
    }),
    out
  )
  return cancel
}

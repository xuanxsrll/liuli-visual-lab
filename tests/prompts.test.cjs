// Run with node --test tests/prompts.test.cjs. No packages or browser required.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')
const vm = require('node:vm')
const read = (name) => readFileSync(join(__dirname, '..', name), 'utf8').replaceAll('\r\n', '\n')

// Use the real localized definitions. No rasterization is needed for text exports.
function setup(en) {
  const context = vm.createContext({
    URLSearchParams,
    location: { search: en ? '?lang=en' : '' },
    document: {
      body: { children: [] },
      createElementNS: () => ({ setAttribute() {}, getTotalLength: () => 0 }),
    },
    Path2D: class {},
  })
  for (const file of ['language.js', 'effects.js', 'prompts.js'])
    vm.runInContext(read(file), context, { filename: file })
  const effects = context.createEffects()
  const path = vm.runInContext('pathData', context)
  const layer = (id, custom = {}) => ({ ...effects[id], hue: 0, opacity: 100, ...custom })
  const prompt = (items, options = {}) =>
    context.buildPrompt(items, { en, path, mode: 'standalone', ...options })
  return { prompt, layer, effects }
}
for (const en of [false, true]) {
  const { layer, prompt, effects } = setup(en)
  const lang = en ? 'en' : 'zh'
  test(lang + ' · all backgrounds in both modes', () => {
    assert.equal(Object.keys(effects).length, 22)
    for (const id of Object.keys(effects)) {
      const current = layer(id)
      for (const mode of ['standalone', 'project']) {
        const text = prompt([current], { mode })
        assert.ok(text.includes(current.en), id)
        assert.ok(text.includes(current.min + '–' + current.max), id)
        assert.equal(text.includes('600×330'), mode === 'standalone', id)
        assert.equal(text.includes('prefers-reduced-motion'), current.motion, id)
        assert.equal(text.includes(en ? 'tap' : '触屏点按'), current.pointer, id)
        assert.doesNotMatch(text, /undefined|NaN|hue-rotate|opacity 100%|不透明度 100%/)
        if (en) assert.doesNotMatch(text, /\p{Script=Han}/u)
      }
    }
  })
  test(lang + ' · project recipe matches the published example', () => {
    const text = prompt([layer('mesh'), layer('paper', { opacity: 35 })], { mode: 'project' })
    assert.match(text, /35%/)
    assert.match(text, /370 px/)
    assert.doesNotMatch(text, /日落|sunset|600×330/)
    assert.ok(text.indexOf('Mesh Gradient') < text.indexOf('Paper Fibers'))
    assert.ok(read(en ? 'README.en.md' : 'README.md').includes(text))
  })
  test(lang + ' · a single transparent layer stays transparent', () => {
    const paper = layer('paper', { hue: -33, opacity: 0 })
    const text = prompt([paper], { overlayOnly: true })
    assert.doesNotMatch(text, /#101928|日落|sunset|replay|重播/)
    assert.ok(text.includes('hue-rotate(-33deg)'))
    assert.ok(text.includes(en ? 'opacity 0%' : '不透明度 0%'))
    assert.match(prompt([layer('mesh'), { ...paper, backdrop: true }]), /日落|sunset/)
    const grain = layer('grain')
    assert.ok(!prompt([grain], { overlayOnly: true }).includes(grain.colors[0]))
  })
  test(lang + ' · independent UI modules and static artwork', () => {
    const ui = { en: 'Menu', cn: '菜单', desc: 'Menu' }
    assert.doesNotMatch(prompt([ui]), /source-over|600×330|#101928|replay|重播/)
    const mixed = prompt([ui, layer('paper')], { caption: 'A "quoted" title' })
    assert.match(mixed, /日落|sunset/)
    assert.ok(mixed.includes(JSON.stringify('A "quoted" title')))
    assert.doesNotMatch(mixed, /replay|重播/)
  })
  test(lang + ' · templates reflect the selected use case and state', () => {
    assert.match(prompt([layer('path')]), /d="M40 226/)
    assert.match(prompt([layer('reed')]), /ORBIT/)
    assert.doesNotMatch(prompt([layer('reed')], { mode: 'project' }), /ORBIT/)
    assert.notEqual(prompt([layer('ink')]), prompt([layer('ink')], { ink: true }))
  })
}

for (const en of [false, true]) {
  const { layer, prompt, effects } = setup(en)
  const label = en ? 'en' : 'zh'
  test(label + ' · algorithm details append to the standard export for all 22 effects', () => {
    for (const id of Object.keys(effects)) {
      for (const mode of ['project', 'standalone']) {
        const layers = [layer(id)]
        const compact = prompt(layers, { mode })
        const full = prompt(layers, { mode, algorithm: true })
        assert.ok(full.startsWith(compact + '\n'), id)
        const spec = full.slice(compact.length)
        assert.ok(spec.includes('1. ' + layers[0].en + ' · '), id)
        assert.ok(spec.trim().split('\n').at(-1).indexOf(' · ') < 0, id)
        assert.doesNotMatch(full, /undefined|NaN|\[object Object\]/)
        if (en) assert.doesNotMatch(full, /\p{Script=Han}/u)
      }
    }
    const module = [{ cn: '菜单', en: 'Menu', desc: 'Menu' }]
    assert.equal(prompt(module), prompt(module, { algorithm: true }))
  })
  test(label + ' · transparent paper keeps its own random stream and frame geometry', () => {
    const items = [layer('mesh'), layer('paper', { opacity: 35 })]
    const detail = prompt(items, { algorithm: true, mode: 'project' })
    for (const token of [
      '14280',
      'n=531',
      'Math.imul(n,1664525)',
      '1013904223',
      '4294967296',
      '160+98·sin(0.5t)',
      '109·sin(0.45t)',
      'drawImage',
      '35%',
      'L=9·U()',
      '1.6·U()',
      '#f6e1ba80',
      '#86382d52',
      '#e9663855',
    ])
      assert.ok(detail.includes(token), token)
    assert.doesNotMatch(detail, /sunset|日落|391,127/)
    const standalone = prompt(items, { algorithm: true })
    assert.equal(
      standalone.slice(prompt(items).length),
      detail.slice(prompt(items, { mode: 'project' }).length)
    )
    assert.match(prompt([layer('paper')], { algorithm: true }), /391,127/)
    assert.doesNotMatch(prompt([layer('paper')], { algorithm: true, overlayOnly: true }), /391,127/)
  })
  test(label + ' · edited colors, density, radius and layer order reach the equations', () => {
    const layers = [
      layer('mesh', { value: 226 }),
      layer('paper', { value: 31, opacity: 17, colors: ['#0A1B2C', '#AA00BB', '#32EDAB'] }),
    ]
    const detail = prompt(layers, { algorithm: true })
    for (const token of ['r=226 px', '17%', '6510', '#0A1B2C80', '#32EDAB52', '#AA00BB55'])
      assert.ok(detail.includes(token), token)
    assert.ok(detail.includes('2. Paper Fibers · '))
    const reordered = prompt(layers.reverse(), { algorithm: true })
    assert.ok(reordered.includes('1. Paper Fibers · '))
    assert.ok(reordered.includes('391,127'))
  })
}

# <img src="brand/liuli.png" width="40" height="40" alt="" /> Liuli · Web Effects & Prompt Studio

**[Live demo](https://xuanxsrll.github.io/liuli-visual-lab/?lang=en)** · [A/B comparison](https://xuanxsrll.github.io/liuli-visual-lab/compare.html?lang=en) · [Offline ZIP](https://github.com/xuanxsrll/liuli-visual-lab/releases/latest/download/liuli-visual-lab.zip) · [中文](README.md) · [Code under MIT](LICENSE) · [Logo terms](brand/NOTICE.md)

Find the right words for a web effect you can picture. Try an effect, tune the colors and layer textures, then copy a prompt with the exact settings and drawing order for your coding assistant.

**133 bilingual entries · 124 with demos · 22 adjustable effects**. Plain HTML, CSS and JavaScript. No installation, build step or API key.

[![English library, canvas, layer editor and prompt destination switch](docs/en.png)](https://xuanxsrll.github.io/liuli-visual-lab/?lang=en)

## From preview to prompt

1. **Find an effect.** Search for “Reeded Glass” or “长虹玻璃” and try the sample on the card.
2. **Compose the background.** Select **Add** or drag a card onto the canvas. Adjust HEX colors, hue, opacity and layer order.
3. **Choose a destination and copy.** Select a mode in the header and click **Copy composition**. Individual cards and layers use the same mode.

| Goal | Mode | What the prompt asks your assistant to do |
| --- | --- | --- |
| Try an idea in a fresh chat | **Standalone** (default) | Build a single offline HTML file that scales to its container. Include playback controls for animated backgrounds only. |
| Apply a texture to an existing card or hero | **Existing project** | Follow the current stack and styling conventions, adapt to container size and device pixel ratio, and keep content and interactions intact. Name the target component when pasting. |

## Export rendering algorithms

For a closer match, select **Include math** in the header. This works in both prompt modes and in the A/B view. Expand **Preview prompt** below the canvas to check the output, then select **Save TXT** to keep a copy. [View the controls](docs/algorithm.png)

The 22 adjustable effects include formulas, sampling order and compositing rules based on your settings. For example, at density 68 the Paper Fibers prompt specifies 14,280 short straight strokes generated from seed 531. In the cover below, the strokes go on a transparent layer that is composited once at 35% opacity. UI-only entries keep their short descriptions.

## Make a textured cover

[Open the paper preset](https://xuanxsrll.github.io/liuli-visual-lab/?example=paper&mode=project&lang=en#studio). Lower the opacity of Paper Fibers to 0%, then bring it back to 35% to see the texture over the gradient.

[![Paper Fibers at 35% opacity over Mesh Gradient, with the fiber layer’s base artwork turned off](docs/paper.png)](https://xuanxsrll.github.io/liuli-visual-lab/?example=paper&mode=project&lang=en#studio)

To recreate it, clear the canvas and caption. Add **Mesh Gradient**, then **Paper Fibers**. Leave **Include base artwork** off and set the fiber opacity to **35%**. Select **Existing project** and leave **Include math** off to copy the standard prompt below.

```text
Apply these effects to the target component using the existing stack and styling conventions. Preserve content, semantics and behavior. Do not create a demo page or add external assets or effects libraries.
Base surface #101928. Composite layers bottom to top with source-over. Render text and controls separately.
1. Mesh Gradient. Drift two radial gradients over a solid base with soft edges. Full background · base #572594 / primary #ff654a / accent #f5c763, radius 370 px (range 150–520 px). Scale with the container, using about 61.7% of its width.
2. Paper Fibers. Overlay short light and dark fibers with fixed noise. Keep the texture still and flicker-free. Transparent overlay without base artwork · #f6e1ba / #e96638 / #86382d, opacity 35%, density 68 (range 5–100).
Redraw for container size and device pixel ratio (DPR). Keep the background from intercepting foreground input.
Cache static layers and redraw them only when dimensions or parameters change.
Use existing motion controls. Start still under prefers-reduced-motion and pause when off screen.
Keep text readable and keyboard focus visible.
```

## Compare reeded glass at two pitches

[Compare 14 px with 34 px](https://xuanxsrll.github.io/liuli-visual-lab/compare.html?example=reed&lang=en). Both sides use the same fictional ORBIT poster. Only the pitch changes. Use **Copy A to B** to start from identical settings, then adjust one parameter on B. Use **Replay both** for motion comparisons.

## Run offline

[Download the ZIP](https://github.com/xuanxsrll/liuli-visual-lab/releases/latest/download/liuli-visual-lab.zip), extract the entire folder and open `index.html` in a recent version of Edge or Chrome. Select **English** in the header. Open `compare.html` for A/B previews. The lab generates prompts in your browser. It makes no AI requests and does not upload your edits.

<details>
<summary>Controls and limitations</summary>

- Switching languages preserves your prompt mode, **Include math** choice, layer settings and custom caption. Card samples restart. Separate search terms with spaces.
- On narrow screens, tap **Add** and then **Back to library** to return to the card. Layers run from bottom to top. Use the arrows to reorder or × to remove. Interface modules appear below the canvas.
- Copying a layer preserves transparency within the composition. Copying a card uses its independent preview. The prompt omits zero hue rotation and default 100% opacity.
- If clipboard access is blocked, use Ctrl+C, ⌘C or a long press to copy the selected text. Copy your prompt before refreshing or closing the page. Edits are temporary.
- Some entries share a sample. Nine are definitions only. Fluid Ink approximates ink with soft glows and fading trails. The card stays still. Enable the effect manually on the large canvas. The canvas starts paused for reduced motion.

</details>

<details>
<summary>Development and tests</summary>

Edit the source directly. See `effects.js` for rendering, `catalog.js` and `samples.js` for entries and demos, `app.js` and `language.js` for the bilingual interface, and `prompts.js` for prompt generation.

Developers can run `node --test tests/prompts.test.cjs` to check both modes, rendering instructions, parameter handling and the README examples. Using the lab itself requires no Node.js installation.

</details>

[Effects and references](docs/references.md) · [Report an issue or suggest an improvement](https://github.com/xuanxsrll/liuli-visual-lab/issues)

The code is available under the [MIT License](LICENSE). The Liuli logo is reserved and excluded from that license. [Replace the logo](brand/NOTICE.md) when distributing your own version. External references retain their respective licenses.

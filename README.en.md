# Liuli’s Visual Lab · 琉璃的视觉参考台

[中文说明](README.md) · **English** · [Download the offline ZIP](https://github.com/xuanxsrll/liuli-visual-lab/releases/latest/download/liuli-visual-lab.zip) · [MIT](LICENSE)

Explore web design effects offline. Search in English or Chinese, try a live sample, layer colors and textures, then copy a self-contained prompt describing your composition.

**133 entries · 124 with demos · 22 adjustable effects**. Some entries share a sample. Nine entries are definitions only.

![English interface with the visual library on the left and the layer editor on the right](docs/en.png)

## Quick start

1. Download and **extract the entire ZIP**. Open **index.html** in a recent version of Edge or Chrome. To get the source, choose **Code → Download ZIP** on GitHub. No installation, build, server or account is required.
2. Select **English** in the header. Switch back with **中文**. Search by either language or combine keywords with spaces. Try “Paper Fibers” or “纸纤维”.
3. Choose **Adjust** on a card, then **Add** or drag it onto the canvas. On narrow screens, tap **Add** and return with **Back to library**.
4. Expand a layer. Pick colors or enter six-digit HEX values. Tune hue, opacity and the effect parameter. Layers run from bottom to top. Use the arrows to reorder them or × to remove one. Some textures include optional base artwork. Interface samples appear below the canvas.
5. Type a caption or leave it blank. **Copy composition** exports the descriptions, palette, settings and order in the selected language. A card or layer can also be copied separately. If clipboard access is unavailable, press Ctrl+C or ⌘C, or long-press the selected text.

### Two experiments

- **Make a textured cover.** Clear the layers. Add Mesh Gradient and then Paper Fibers. Leave the fiber layer’s base artwork off, reduce its opacity to 35% and add a caption. Reset restores the original example.
- **Compare one variable.** Open **compare.html** and select English. Set A to Reeded Glass, choose **Copy A to B**, then change only the pitch in B. Frosted and reeded glass share the same fictional ORBIT poster. Use **Replay both** to compare animations.

## Behavior and limitations

- Language changes retain the composition, colors, parameters and custom captions. Samples restart. Refreshing or closing the page clears edits, so copy the prompt first.
- Fluid Ink uses soft glows and fading trails to approximate ink. The card stays still. Select **Enable ink** on the large canvas to animate it. The canvas starts paused when the system requests reduced motion.
- The app generates prompts locally. It makes no AI requests and uploads nothing. Paste a prompt into another tool if desired. Use fictional data in the samples.
- [Effects and references](docs/references.md) · [Report an issue or suggest an improvement](https://github.com/xuanxsrll/liuli-visual-lab/issues)

## Development and license

Edit the HTML, CSS and JavaScript directly. See `effects.js` for rendering, `catalog.js` and `samples.js` for entries and demos, and `app.js` and `language.js` for the interface and localization. Test both pages offline, including language switching, narrow screens and prompt copying.

Released under the [MIT License](LICENSE). The catalog and some inline demos were adapted from an earlier Dot version with the project owner’s permission. External references retain their respective licenses.

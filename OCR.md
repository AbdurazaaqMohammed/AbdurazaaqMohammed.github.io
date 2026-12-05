# Image to Text

Open `ocr.html` from GitHub Pages or a static HTTP server. No build step or server-side OCR is required. Images are processed in a Tesseract.js worker on the device. The hosted page downloads Tesseract.js 6.0.1, Tesseract.js-core 6.0.0 and the selected language model on demand.

For offline use, choose a language and use **Download offline copy** while connected. The generated HTML contains the app, CSS, library, worker, WASM core and compressed language model. English is approximately 20 MB. Browser **Save as** does not reliably capture workers and models. The offline copy supports the selected language; download another copy for another language. It does not include any selected image or extracted text.

You can choose, drop, or paste an image, or load one from a URL. URL hosts must allow cross-origin access (CORS). If a host blocks access, download the image and choose the file. The page supports PNG/JPEG/WebP/BMP/GIF images up to 25 MB and 40 megapixels. You can edit, copy, or download the extracted text. Handwriting and complex layouts may need correction.

Shared stars pages use the Appearance picker provided by `script.js`, with preferences saved under `site-theme`. Existing editor/transcriber controls remain in place. The shared renderer observes their body classes and canvas visibility, cancels animation when hidden, and pauses in background tabs. Wordle and Block Blast already manage their own star renderer lifecycle.

Verification performed:
- `node --check ocr.js` and `node --check script.js` passed.
- `git diff --check` passed.
- Browser recognition of a generated PNG returned “Local OCR reads this image.” at 95% estimated confidence.
- Browser verified homepage navigation, saved Light appearance and hidden OCR canvas in Light mode.
- 390 px viewport used one workspace column without horizontal overflow.
- Generated offline HTML inspected: three inline scripts, one inline stylesheet, no external script/style nodes; embedded library and app initialized.

Remaining verification: recognition from an actual saved `file:` HTML document has not been confirmed. The available browser automation cannot navigate to `file:` URLs. An iframe-based test initialized the offline app but did not complete image input/recognition. Do not treat packaging inspection as proof of full offline execution. Visual screenshot was captured, but this session's model could not inspect image input.

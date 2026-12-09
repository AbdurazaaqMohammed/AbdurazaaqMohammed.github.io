'use strict';
(() => {
	const $ = id => document.getElementById(id);
	const urls = {
		library: 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js',
		worker: 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',
		core: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0/tesseract-core-lstm.wasm.js',
		language: code => `https://tessdata.projectnaptha.com/4.0.0/${code}.traineddata.gz`
	};
	let image, imageURL, imageName, worker, workerLoading, fetchController, busy = false, generation = 0;
	const maxImageBytes = 25 * 1024 * 1024;
	const imageTypes = /^(image\/(png|jpeg|webp|bmp|gif))$/i;
	const embedded = window.OCR_OFFLINE;
	if (embedded) {
		for (const option of [...$('language').options]) if (option.value !== embedded.language) option.remove();
		$('offline').hidden = true;
		$('offline-status').textContent = 'Complete offline copy. No connection required.';
	}
	function message(text) { $('status').textContent = text; }
	function updateOutput() {
		const text = $('output').value;
		$('count').textContent = `${text.trim() ? text.trim().split(/\s+/u).length : 0} words`;
		$('copy').disabled = $('save').disabled = !text;
	}
	function setBusy(value) {
		busy = value;
		for (const id of ['file', 'image-url', 'load-url', 'language', 'layout', 'clear']) $(id).disabled = value || (id === 'clear' && !image);
		$('extract').disabled = value || !image;
		$('cancel').hidden = !value;
		$('progress').hidden = !value;
		$('source-title').closest('section').setAttribute('aria-busy', String(value));
	}
	async function showImage(file, name, token) {
		const type = file.type.split(';')[0].trim();
		if (!imageTypes.test(type)) throw new Error('Choose a PNG, JPG, WebP, BMP or GIF image.');
		if (file.size > maxImageBytes) throw new Error('This image is larger than 25 MB. Resize it and try again.');
		const url = URL.createObjectURL(file);
		try {
			const test = new Image();
			await new Promise((resolve, reject) => {
				test.onload = resolve; test.onerror = () => reject(new Error('Image decoding failed'));
				test.src = url;
				if (test.complete && test.naturalWidth) resolve();
			});
			if (test.naturalWidth * test.naturalHeight > 40000000) throw new Error('Image is too large. Resize it to under 40 megapixels.');
			if (token !== generation) return false;
			if (imageURL) URL.revokeObjectURL(imageURL);
			image = file; imageName = name; imageURL = url; $('preview').src = url;
			$('preview').hidden = false; $('empty').hidden = true;
			$('file-meta').textContent = `${name} · ${test.naturalWidth} × ${test.naturalHeight} · ${(file.size / 1024 / 1024).toFixed(1)} MB`;
			$('output').value = ''; updateOutput(); $('quality').textContent = 'You can edit, copy, or save the text here.';
			return true;
		} catch (error) { URL.revokeObjectURL(url); throw error; }
	}
	async function selectImage(file) {
		if (busy || !file) return;
		const token = ++generation;
		try {
			if (await showImage(file, file.name || 'Pasted image', token)) message('Image ready.');
		} catch (error) { if (token === generation) message(error.message.includes('megapixels') ? error.message : error.message.includes('25 MB') || error.message.startsWith('Choose') ? error.message : 'This image could not be opened. Try another file.'); }
		finally { if (token === generation) setBusy(false); }
	}
	async function readImage(response) {
		const length = Number(response.headers.get('content-length'));
		if (Number.isFinite(length) && length > maxImageBytes) throw new Error('This image is larger than 25 MB. Resize it and try again.');
		if (!response.body?.getReader) {
			const file = await response.blob();
			if (file.size > maxImageBytes) throw new Error('This image is larger than 25 MB. Resize it and try again.');
			return file;
		}
		const reader = response.body.getReader(), chunks = [];
		let size = 0;
		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				size += value.byteLength;
				if (size > maxImageBytes) { await reader.cancel(); throw new Error('This image is larger than 25 MB. Resize it and try again.'); }
				chunks.push(value);
			}
		} finally { reader.releaseLock(); }
		return new Blob(chunks, { type: response.headers.get('content-type') || '' });
	}
	async function loadImageURL() {
		if (busy) return;
		let url;
		try { url = new URL($('image-url').value.trim()); }
		catch { return message('Enter a full image URL.'); }
		if (!['http:', 'https:'].includes(url.protocol)) return message('Use an HTTP or HTTPS image URL.');
		const token = ++generation, controller = new AbortController();
		fetchController = controller; setBusy(true); $('progress').hidden = true; message('Downloading image…');
		try {
			const response = await fetch(url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal });
			if (!response.ok) throw new Error(`The image server returned ${response.status}.`);
			const type = (response.headers.get('content-type') || '').split(';')[0].trim();
			if (!imageTypes.test(type)) throw new Error('The URL must point to a PNG, JPG, WebP, BMP or GIF image.');
			const file = await readImage(response);
			if (token !== generation) return;
			if (!await showImage(file, url.pathname.split('/').pop() || url.hostname, token)) return;
			message('Image ready.');
		} catch (error) {
			if (token !== generation) return;
			if (error.name === 'AbortError') message('Download cancelled.');
			else if (error.message.includes('25 MB') || error.message.includes('megapixels') || error.message.startsWith('The URL') || error.message.startsWith('The image server')) message(error.message);
			else if (error.message === 'Image decoding failed') message('The URL did not return a valid image.');
			else message('Could not load this image. Download it and choose the file, or use a URL whose host allows cross-origin requests (CORS).');
		} finally {
			if (fetchController === controller) fetchController = null;
			if (token === generation) setBusy(false);
		}
	}
	$('file').addEventListener('change', event => { selectImage(event.target.files[0]); event.target.value = ''; });
	$('image-url-form').addEventListener('submit', event => { event.preventDefault(); loadImageURL(); });
	for (const type of ['dragenter', 'dragover']) $('drop').addEventListener(type, event => { event.preventDefault(); $('drop').classList.add('dragover'); });
	for (const type of ['dragleave', 'drop']) $('drop').addEventListener(type, event => { event.preventDefault(); $('drop').classList.remove('dragover'); if (type === 'drop') selectImage(event.dataTransfer.files[0]); });
	document.addEventListener('paste', event => {
		const file = [...(event.clipboardData?.items || [])].find(item => item.type.startsWith('image/'))?.getAsFile();
		if (file && !busy) { event.preventDefault(); selectImage(file); }
	});
	$('clear').addEventListener('click', () => {
		if (imageURL) URL.revokeObjectURL(imageURL); imageURL = null; image = null; imageName = null;
		$('preview').removeAttribute('src'); $('preview').hidden = true; $('empty').hidden = false;
		$('output').value = ''; updateOutput(); $('file-meta').textContent = 'No image selected'; $('image-url').value = ''; setBusy(false); message('Choose an image to get started.');
	});
	function loadLibrary() {
		if (window.Tesseract) return Promise.resolve();
		return new Promise((resolve, reject) => {
			const script = document.createElement('script'); script.src = urls.library;
			script.onload = resolve; script.onerror = () => { script.remove(); reject(new Error('Could not download the OCR engine. Check your connection, or use a complete offline copy.')); };
			document.head.append(script);
		});
	}
	const blobURLs = [];
	function blobURL(bytes, type) { const url = URL.createObjectURL(new Blob([bytes], { type })); blobURLs.push(url); return url; }
	function decode64(text) { return Uint8Array.from(atob(text), ch => ch.charCodeAt(0)); }
	async function getWorker(token) {
		await loadLibrary();
		if (token !== generation) throw new Error('Cancelled');
		if (!worker) {
			const options = { logger: info => {
				if (token !== generation || !busy) return;
				message(info.status === 'recognizing text' ? 'Reading your image…' : 'Preparing the OCR engine…');
				$('progress').value = info.progress || 0;
			}, errorHandler: () => {} };
			let langs = $('language').value;
			if (embedded) {
				// A .js suffix tells Tesseract to use this exact core, whose WASM is embedded.
				options.corePath = blobURL(decode64(embedded.core), 'application/javascript') + '#core.js';
				const modelURL = blobURL(decode64(embedded.model), 'application/gzip');
				const workerSource = `const originalFetch = self.fetch.bind(self); self.fetch = (input, init) => originalFetch(String(input).includes('.traineddata') ? ${JSON.stringify(modelURL)} : input, init);\n` + new TextDecoder().decode(decode64(embedded.worker));
				options.workerPath = blobURL(workerSource, 'application/javascript');
				options.workerBlobURL = false;
				options.cacheMethod = 'none';
				options.langPath = 'https://offline.invalid';
				langs = embedded.language;
			} else {
				options.workerPath = urls.worker; options.corePath = urls.core;
				options.langPath = 'https://tessdata.projectnaptha.com/4.0.0';
			}
			const pending = Tesseract.createWorker(langs, 1, options);
			workerLoading = pending;
			const loaded = await pending;
			if (token !== generation) { await loaded.terminate(); throw new Error('Cancelled'); }
			worker = loaded;
		}
		return worker;
	}
	async function releaseWorker() {
		const old = worker; worker = null;
		if (old) await old.terminate();
		for (const url of blobURLs.splice(0)) URL.revokeObjectURL(url);
	}
	$('extract').addEventListener('click', async () => {
		if (!image || busy) return;
		const token = ++generation; setBusy(true); $('progress').value = 0; message('Preparing the OCR engine…');
		try {
			const engine = await getWorker(token);
			await engine.setParameters({ tessedit_pageseg_mode: $('layout').value });
			const { data } = await engine.recognize(image);
			if (token !== generation) return;
			$('output').value = data.text; updateOutput();
			$('quality').textContent = data.text.trim() ? `Estimated confidence: ${Math.round(data.confidence)}%. Check the result for mistakes.` : 'No readable text found. Try a sharper image or another layout.';
			message(data.text.trim() ? 'Done. Your text is ready to edit.' : 'No text found. Try another image, language or layout.');
		} catch (error) {
			if (token === generation) message(`Could not read the image. ${error.message || String(error)} Try again or download an offline copy while connected.`);
		} finally {
			if (token === generation) { await releaseWorker(); setBusy(false); }
		}
	});
	$('cancel').addEventListener('click', async () => {
		++generation; fetchController?.abort(); fetchController = null; await releaseWorker(); setBusy(false); message('Cancelled. You can try again.');
	});
	$('output').addEventListener('input', updateOutput);
	$('copy').addEventListener('click', async () => {
		try { await navigator.clipboard.writeText($('output').value); message('Text copied.'); }
		catch { $('output').focus(); $('output').select(); message('Text selected. Press Ctrl+C (or ⌘C) to copy.'); }
	});
	function download(blob, name) {
		const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 30000);
	}
	$('save').addEventListener('click', () => download(new Blob([$('output').value], { type: 'text/plain;charset=utf-8' }), `${(imageName || 'extracted-text').replace(/\.[^.]+$/, '')}.txt`));
	async function fetchBytes(url) {
		const response = await fetch(url); if (!response.ok) throw new Error(`Download failed (${response.status}).`); return new Uint8Array(await response.arrayBuffer());
	}
	function encode64(bytes) { let str = ''; for (let i = 0; i < bytes.length; i += 32768) str += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(str); }
	$('offline').addEventListener('click', async () => {
		$('offline').disabled = true; $('offline-status').textContent = 'Bundling engine and language data… This can take a minute.';
		try {
			const language = $('language').value;
			const [library, workerCode, core, model, css, app, page, notices] = await Promise.all([
				fetchBytes(urls.library), fetchBytes(urls.worker), fetchBytes(urls.core), fetchBytes(urls.language(language)),
				fetchBytes('ocr.css'), fetchBytes('ocr.js'), fetchBytes('ocr.html'), fetchBytes('ocr-notices.txt')
			]);
			const decode = bytes => new TextDecoder().decode(bytes);
			const escapeScript = text => text.replace(/<\/script/gi, '<\\/script');
			const payload = JSON.stringify({ language, worker: encode64(workerCode), core: encode64(core), model: encode64(model) });
			let html = decode(page).replace('<link rel="stylesheet" href="ocr.css">', () => `<style>${decode(css)}</style>`)
				.replace('<script src="ocr.js" defer></script>', () => `<script>window.OCR_OFFLINE=${payload};<\/script><script>${escapeScript(decode(library))}<\/script>`)
				.replace('<link rel="icon" href="favicon.svg">', '')
				.replace('href="ocr-notices.txt"', () => `href="data:text/plain;base64,${encode64(notices)}"`);
			html = html.replace('</body>', () => `<script>${escapeScript(decode(app))}<\/script></body>`);
			download(new Blob([html], { type: 'text/html;charset=utf-8' }), `image-to-text-offline-${language}.html`);
			$('offline-status').textContent = 'Downloaded. Open the HTML file in a modern browser, even without internet.';
		} catch (error) { $('offline-status').textContent = `Could not build the offline copy. ${error.message} Check your connection and retry.`; }
		finally { $('offline').disabled = false; }
	});
	const canvas = $('ocr-stars'), ctx = canvas.getContext('2d');
	let frame = 0, stars = [];
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	function stopStars() { cancelAnimationFrame(frame); frame = 0; ctx?.clearRect(0, 0, canvas.width, canvas.height); stars = []; }
	function paint() {
		frame = 0; if (document.documentElement.dataset.theme !== 'stars' || document.hidden || !ctx) return;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		for (const star of stars) { if (!reduced.matches) star.y = (star.y + .12) % canvas.height; ctx.fillStyle = `rgba(215,215,255,${star.a})`; ctx.fillRect(star.x, star.y, star.r, star.r); }
		if (!reduced.matches) frame = requestAnimationFrame(paint);
	}
	function startStars() {
		stopStars(); if (document.documentElement.dataset.theme !== 'stars' || document.hidden || !ctx) return;
		canvas.width = innerWidth; canvas.height = innerHeight;
		stars = Array.from({ length: Math.min(140, Math.floor(innerWidth / 9)) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.4 + .4, a: Math.random() * .5 + .15 })); paint();
	}
	function theme(value) { document.documentElement.dataset.theme = value; for (const b of document.querySelectorAll('.theme-switch-btn')) { const on = b.dataset.themeValue === value; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); } try { localStorage.setItem('site-theme', value); } catch {} startStars(); }
	for (const b of document.querySelectorAll('.theme-switch-btn')) b.addEventListener('click', () => theme(b.dataset.themeValue));
	let saved; try { saved = localStorage.getItem('site-theme'); } catch {}
	theme(['stars', 'light', 'dark'].includes(saved) ? saved : 'stars');
	window.addEventListener('resize', startStars); document.addEventListener('visibilitychange', startStars); reduced.addEventListener('change', startStars);
})();

(function () {
	'use strict';
	const scriptBase = new URL('../', document.currentScript.src);
	const favicon = document.querySelector('link[rel="icon"]');
	if (favicon) favicon.href = new URL('favicon.svg', scriptBase).href;
	const routePaths = { overview: 'mpmanager.html' };
	for (const id of Object.keys(MP_PAGES)) {
		if (id !== 'overview') routePaths[id] = 'mpmanager/' + id + '.html';
	}

	function routeUrl(id) {
		return new URL(routePaths[id], scriptBase).href;
	}

	function pageIdFromUrl(url) {
		for (const [id, path] of Object.entries(routePaths)) {
			if (url.pathname === new URL(path, scriptBase).pathname) return id;
		}
		return null;
	}

	const docsContent = document.querySelector('.docs-content');
	const docsMenu = document.querySelector('.docs-menu');
	const tocMenu = document.querySelector('.toc-menu');
	const tocNav = document.querySelector('.toc-nav');
	const compactSidebar = matchMedia('(max-width: 850px)');
	const compactOutline = matchMedia('(max-width: 1199px)');
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = document.getElementById('lightbox-img');
	const lightboxCaption = document.getElementById('lightbox-caption');
	const lightboxPrev = lightbox.querySelector('.lightbox-prev');
	const lightboxNext = lightbox.querySelector('.lightbox-next');
	const lightboxClose = lightbox.querySelector('.lightbox-close');
	let lightboxImages = [];
	let lightboxIndex = 0;
	let lightboxOpener = null;
	let previousOverflow = '';
	let currentId = null;
	let outline = [];
	let scrollFrame = 0;

	// Keep shell links stable when history navigation changes the URL depth.
	for (const link of document.querySelectorAll('.docs-wrapper a[href]')) {
		link.href = new URL(link.getAttribute('href'), location.href).href;
	}

	function groupSidebar() {
		const navigation = document.querySelector('.docs-nav');
		const items = new Map();
		for (const item of navigation.querySelectorAll('li')) {
			const link = item.querySelector('a');
			const id = pageIdFromUrl(new URL(link.href));
			if (id) items.set(id, item);
		}
		navigation.replaceChildren();
		const groups = [
			['Start here', ['overview']],
			['Files and media', ['file-manager', 'network', 'media']],
			['Apps and tools', ['apk-tools', 'editors', 'tools', 'ai-mcp']],
			['Project', ['changelog']]
		];
		for (const [title, ids] of groups) {
			const group = document.createElement('div');
			group.className = 'sidebar-group';
			const label = document.createElement('p');
			label.className = 'sidebar-group-title';
			label.textContent = title;
			const list = document.createElement('ul');
			for (const id of ids) {
				if (items.has(id)) list.append(items.get(id));
			}
			group.append(label, list);
			navigation.append(group);
		}
	}

	function syncMenus() {
		docsMenu.open = !compactSidebar.matches;
		tocMenu.open = !compactOutline.matches;
	}

	function closeMobileMenus() {
		if (compactSidebar.matches) docsMenu.open = false;
		if (compactOutline.matches) tocMenu.open = false;
	}

	function updateSidebar(id) {
		let label = 'Overview';
		for (const link of document.querySelectorAll('.docs-nav a')) {
			const active = pageIdFromUrl(new URL(link.href)) === id;
			link.classList.toggle('active', active);
			if (active) {
				link.setAttribute('aria-current', 'page');
				label = link.textContent;
			} else link.removeAttribute('aria-current');
		}
		for (const element of document.querySelectorAll('.docs-current-page, .docs-page-label')) {
			element.textContent = label;
		}
	}

	function replaceHeading(element, tagName) {
		const heading = document.createElement(tagName);
		heading.innerHTML = element.innerHTML;
		element.replaceWith(heading);
		return heading;
	}

	function prepareHeadings() {
		const title = replaceHeading(docsContent.querySelector('.doc-header h2'), 'h1');
		title.id = 'doc-title';
		title.tabIndex = -1;
		for (const heading of docsContent.querySelectorAll('.doc-section > h3, .changelog-entry > h3')) {
			replaceHeading(heading, 'h2');
		}
		for (const heading of docsContent.querySelectorAll('.feature-card > h3')) {
			const section = heading.closest('.doc-section');
			if (!section.querySelector(':scope > h2')) replaceHeading(heading, 'h2');
		}
		for (const heading of docsContent.querySelectorAll('.topic-row > h4, .changelog-entry > h4')) {
			replaceHeading(heading, 'h3');
		}
	}

	function slug(text) {
		return text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
	}

	function updateActiveOutline() {
		let active = outline[0];
		for (const item of outline) {
			if (item.target.getBoundingClientRect().top <= 100) active = item;
		}
		if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = outline[outline.length - 1];
		for (const item of outline) {
			if (item === active) item.link.setAttribute('aria-current', 'location');
			else item.link.removeAttribute('aria-current');
		}
	}

	function buildOutline() {
		tocNav.replaceChildren();
		outline = [];
		const usedIds = new Set(Array.from(document.querySelectorAll('[id]'), element => element.id));
		for (const heading of docsContent.querySelectorAll('h2, h3')) {
			if (heading.closest('.topic-row')) continue;
			const label = heading.textContent;
			const parent = heading.parentElement;
			let target = heading;
			if (parent.classList.contains('doc-section') && parent.id) target = parent;
			if (!target.id) {
				const release = heading.tagName === 'H3' ? heading.closest('.changelog-entry') : null;
				const prefix = release ? release.querySelector('h2').dataset.headingLabel + '-' : '';
				const base = slug(prefix + label);
				let id = base;
				let count = 2;
				while (usedIds.has(id)) id = base + '-' + count++;
				target.id = id;
				usedIds.add(id);
			}
			heading.dataset.headingLabel = label;
			const anchor = document.createElement('a');
			anchor.className = 'heading-anchor';
			anchor.href = '#' + target.id;
			anchor.setAttribute('aria-label', 'Link to ' + label);
			anchor.textContent = '#';
			heading.append(anchor);
			if (heading.tagName !== 'H2' && !heading.closest('.changelog-entry')) continue;
			const link = document.createElement('a');
			link.href = '#' + target.id;
			link.textContent = label;
			if (heading.tagName === 'H3') link.className = 'toc-subsection';
			tocNav.append(link);
			outline.push({ target, link });
		}
		document.querySelector('.docs-toc').hidden = outline.length < 2;
		updateActiveOutline();
	}

	function updateLightbox() {
		const image = lightboxImages[lightboxIndex];
		lightboxImg.src = image.currentSrc || image.src;
		lightboxImg.alt = image.alt;
		lightboxCaption.textContent = image.alt + (lightboxImages.length > 1 ? ' · ' + (lightboxIndex + 1) + ' / ' + lightboxImages.length : '');
		lightboxPrev.hidden = lightboxImages.length < 2;
		lightboxNext.hidden = lightboxImages.length < 2;
	}

	function openLightbox(images, index) {
		lightboxImages = images;
		lightboxIndex = index;
		lightboxOpener = document.activeElement;
		previousOverflow = document.body.style.overflow;
		updateLightbox();
		lightbox.hidden = false;
		lightbox.setAttribute('aria-hidden', 'false');
		document.body.style.overflow = 'hidden';
		for (const element of document.querySelectorAll('.docs-wrapper, .site-navigation')) element.inert = true;
		lightboxClose.focus();
	}

	function closeLightbox() {
		if (lightbox.hidden) return;
		lightbox.hidden = true;
		lightbox.setAttribute('aria-hidden', 'true');
		document.body.style.overflow = previousOverflow;
		for (const element of document.querySelectorAll('.docs-wrapper, .site-navigation')) element.inert = false;
		if (lightboxOpener && lightboxOpener.isConnected) lightboxOpener.focus({ preventScroll: true });
	}

	function stepLightbox(direction) {
		lightboxIndex = (lightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
		updateLightbox();
	}

	function bindScreenshots() {
		for (const card of docsContent.querySelectorAll('.feature-card')) {
			const screens = card.querySelector('.feature-screens');
			if (!screens) continue;
			const images = Array.from(screens.querySelectorAll('img'));
			if (!images.length) continue;
			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'screens-btn';
			button.setAttribute('aria-haspopup', 'dialog');
			button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg> View screenshots' + (images.length > 1 ? ' (' + images.length + ')' : '');
			button.addEventListener('click', () => openLightbox(images, 0));
			card.insertBefore(button, screens);
		}
		const thumbnails = Array.from(docsContent.querySelectorAll('.screenshot-thumb'));
		const images = thumbnails.map(button => button.querySelector('img'));
		for (let index = 0; index < thumbnails.length; index++) {
			thumbnails[index].setAttribute('aria-haspopup', 'dialog');
			thumbnails[index].addEventListener('click', () => openLightbox(images, index));
		}
	}

	function scrollToHash() {
		if (!location.hash) return false;
		let id;
		try { id = decodeURIComponent(location.hash.slice(1)); } catch { return false; }
		const target = document.getElementById(id);
		if (!target) return false;
		target.scrollIntoView({ behavior: 'instant', block: 'start' });
		return true;
	}

	function render(id, mode) {
		const page = MP_PAGES[id];
		if (!page || id === currentId) return;
		closeLightbox();
		docsContent.innerHTML = page.html(routeUrl);
		prepareHeadings();
		buildOutline();
		bindScreenshots();
		updateSidebar(id);
		document.title = page.title;
		document.body.dataset.page = id;
		currentId = id;
		closeMobileMenus();
		if (mode === 'push') {
			if (!scrollToHash()) window.scrollTo({ top: 0, behavior: 'instant' });
			document.getElementById('doc-title').focus({ preventScroll: true });
		} else if (mode === 'boot' && location.hash) requestAnimationFrame(scrollToHash);
	}

	lightboxPrev.addEventListener('click', () => stepLightbox(-1));
	lightboxNext.addEventListener('click', () => stepLightbox(1));
	lightboxClose.addEventListener('click', closeLightbox);
	lightbox.addEventListener('click', event => {
		if (event.target === lightbox) closeLightbox();
	});

	document.addEventListener('keydown', event => {
		if (!lightbox.hidden) {
			if (event.key === 'Escape') {
				event.preventDefault();
				closeLightbox();
			} else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
				event.preventDefault();
				stepLightbox(event.key === 'ArrowLeft' ? -1 : 1);
			} else if (event.key === 'Tab') {
				const buttons = Array.from(lightbox.querySelectorAll('button:not([hidden])'));
				const first = buttons[0];
				const last = buttons[buttons.length - 1];
				if (event.shiftKey && document.activeElement === first) {
					event.preventDefault();
					last.focus();
				} else if (!event.shiftKey && document.activeElement === last) {
					event.preventDefault();
					first.focus();
				}
			}
			return;
		}
		if (event.key === 'Escape' && compactSidebar.matches && docsMenu.open) {
			docsMenu.open = false;
			docsMenu.querySelector('summary').focus();
		}
	});

	document.addEventListener('click', event => {
		if (compactSidebar.matches && docsMenu.open && !docsMenu.contains(event.target)) docsMenu.open = false;
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const link = event.target.closest('a[href]');
		if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
		const url = new URL(link.href, location.href);
		if (url.origin !== location.origin) return;
		const id = pageIdFromUrl(url);
		if (!id) return;
		closeMobileMenus();
		if (id === currentId && url.hash) return;
		event.preventDefault();
		if (url.href !== location.href) history.pushState({}, '', url.href);
		if (id === currentId) window.scrollTo({ top: 0, behavior: 'instant' });
		else render(id, 'push');
	});

	window.addEventListener('popstate', () => {
		const id = pageIdFromUrl(new URL(location.href));
		if (id && id !== currentId) render(id, 'pop');
		if (location.hash) requestAnimationFrame(scrollToHash);
	});
	window.addEventListener('hashchange', updateActiveOutline);
	window.addEventListener('scroll', () => {
		if (scrollFrame) return;
		scrollFrame = requestAnimationFrame(() => {
			scrollFrame = 0;
			updateActiveOutline();
		});
	}, { passive: true });
	compactSidebar.addEventListener('change', syncMenus);
	compactOutline.addEventListener('change', syncMenus);
	groupSidebar();
	syncMenus();
	render(pageIdFromUrl(new URL(location.href)) || document.body.dataset.page || 'overview', 'boot');
})();

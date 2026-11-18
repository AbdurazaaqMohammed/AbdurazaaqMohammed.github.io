(function () {
	const scriptBase = new URL('../', document.currentScript.src);
	const routePaths = { overview: 'mpmanager.html' };
	for (const id of Object.keys(MP_PAGES)) {
		if (id !== 'overview') routePaths[id] = 'mpmanager/' + id + '.html';
	}

	function routeUrl(id) {
		return new URL(routePaths[id], scriptBase).href;
	}

	function pageIdFromUrl(url) {
		const path = url.pathname.replace(/\.html$/, '');
		if (path.endsWith('/mpmanager')) return 'overview';
		const match = path.match(/\/mpmanager\/([\w-]+)$/);
		return match && MP_PAGES[match[1]] ? match[1] : null;
	}

	const docsContent = document.querySelector('.docs-content');
	const hero = document.querySelector('.hero');
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = document.getElementById('lightbox-img');
	const lightboxCaption = document.getElementById('lightbox-caption');
	const lightboxPrev = lightbox.querySelector('.lightbox-prev');
	const lightboxNext = lightbox.querySelector('.lightbox-next');
	let lightboxImages = [];
	let lightboxIndex = 0;
	let currentId = null;
	let renderToken = 0;

	function updateLightbox() {
		lightboxImg.src = lightboxImages[lightboxIndex].src;
		lightboxImg.alt = lightboxImages[lightboxIndex].alt;
		lightboxCaption.textContent = lightboxImages.length > 1
			? (lightboxIndex + 1) + ' / ' + lightboxImages.length
			: lightboxImages[lightboxIndex].alt;
	}

	function openLightbox(images, index) {
		lightboxImages = images;
		lightboxIndex = index;
		updateLightbox();
		lightbox.classList.add('open');
		lightbox.setAttribute('aria-hidden', 'false');
		document.body.style.overflow = 'hidden';
	}

	function closeLightbox() {
		lightbox.classList.remove('open');
		lightbox.setAttribute('aria-hidden', 'true');
		document.body.style.overflow = '';
	}

	lightboxPrev.addEventListener('click', () => {
		lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
		updateLightbox();
	});

	lightboxNext.addEventListener('click', () => {
		lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
		updateLightbox();
	});

	lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

	lightbox.addEventListener('click', (event) => {
		if (event.target === lightbox) closeLightbox();
	});

	document.addEventListener('keydown', (event) => {
		if (!lightbox.classList.contains('open')) return;
		if (event.key === 'Escape') {
			closeLightbox();
		} else if (event.key === 'ArrowLeft' && lightboxImages.length > 1) {
			lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
			updateLightbox();
		} else if (event.key === 'ArrowRight' && lightboxImages.length > 1) {
			lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
			updateLightbox();
		}
	});

	function bindContent() {
		for (const card of docsContent.querySelectorAll('.feature-card')) {
			const screens = card.querySelector('.feature-screens');
			if (!screens) continue;
			const images = Array.from(screens.querySelectorAll('img'));
			if (!images.length) continue;
			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'screens-btn';
			button.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg> View screenshots' + (images.length > 1 ? ' (' + images.length + ')' : '');
			button.addEventListener('click', () => openLightbox(images, 0));
			card.insertBefore(button, screens);
		}
	}

	function bindHero() {
		const heroScreens = document.querySelector('.hero-screens');
		if (!heroScreens) return;
		const heroImages = Array.from(heroScreens.querySelectorAll('img'));
		for (let i = 0; i < heroImages.length; i++) {
			const img = heroImages[i];
			img.style.cursor = 'zoom-in';
			img.addEventListener('click', () => openLightbox(heroImages, i));
		}
	}

	function initStarCount() {
		const starElement = document.querySelector('[data-repo="MP-Manager"]');
		if (!starElement) return;
		fetch('https://api.github.com/repos/AbdurazaaqMohammed/MP-Manager')
			.then((response) => response.json())
			.then((data) => {
				starElement.textContent = '\u2605 ' + data.stargazers_count;
			})
			.catch(() => {
				starElement.textContent = '';
			});
	}

	function updateSidebar(id) {
		for (const link of document.querySelectorAll('.docs-sidebar a')) {
			const linkId = pageIdFromUrl(new URL(link.href, location.href));
			const active = linkId === id;
			link.classList.toggle('active', active);
			if (active) link.setAttribute('aria-current', 'page');
			else link.removeAttribute('aria-current');
		}
	}

	function render(id, mode) {
		const page = MP_PAGES[id];
		if (!page || id === currentId) return;
		const token = ++renderToken;
		if (hero) hero.style.display = id === 'overview' ? '' : 'none';
		updateSidebar(id);
		document.title = page.title;
		if (mode === 'boot') {
			docsContent.innerHTML = page.html(routeUrl);
			bindContent();
			initStarCount();
			currentId = id;
			return;
		}
		docsContent.classList.add('content-fade-out');
		setTimeout(() => {
			if (token !== renderToken) return;
			docsContent.innerHTML = page.html(routeUrl);
			if (mode === 'push') {
				history.pushState({}, '', routeUrl(id));
				document.documentElement.style.scrollBehavior = 'auto';
				window.scrollTo(0, 0);
				document.documentElement.style.scrollBehavior = '';
			}
			docsContent.classList.remove('content-fade-out');
			bindContent();
			initStarCount();
			currentId = id;
		}, 120);
	}

	document.addEventListener('click', (event) => {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const link = event.target.closest('a');
		if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
		const url = new URL(link.href, location.href);
		if (url.origin !== location.origin) return;
		const id = pageIdFromUrl(url);
		if (!id || id === currentId) return;
		event.preventDefault();
		if (event.detail > 0) link.blur();
		render(id, 'push');
	});

	window.addEventListener('popstate', () => {
		const id = pageIdFromUrl(new URL(location.href));
		if (id && id !== currentId) render(id, 'pop');
	});

	const bootId = document.body.dataset.page || pageIdFromUrl(new URL(location.href)) || 'overview';
	if (hero) hero.style.display = bootId === 'overview' ? '' : 'none';
	bindHero();
	render(bootId, 'boot');
})();

/* Shared primary navigation. Resolve links from this file so nested pages work too. */
(function () {
	'use strict';
	const source = document.currentScript;
	const root = new URL('.', source ? source.src : document.baseURI);
	const url = path => new URL(path, root).href;
	const chevron = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	const tools = [
		['texteditor.html', 'Text Editor', 'Write, compare, and format text'],
		['ocr.html', 'Image to Text', 'Extract text from images'],
		['transcriber.html', 'Transcriber', 'Transcribe and summarize audio'],
		['materialaudioplayer.html', 'Audio Player', 'Play audio and manage playlists'],
		['imgviewer.html', 'Image Viewer', 'View images from links'],
		['tapcounter.html', 'Tap Counter', 'Count taps with custom controls']
	];
	const games = [
		['bookworm.html', 'Bookworm', 'Connect letters to make words'],
		['blockblast.html', 'Block Blast', 'Place blocks and clear lines'],
		['wordle.html', 'Wordle', 'Find the hidden word']
	];
	const menuLinks = entries => entries.map(([path, title, description]) => `<a class="site-nav-entry" href="${url(path)}"><strong>${title}</strong><span>${description}</span></a>`).join('');

	function mount() {
		if (document.querySelector('.site-navigation')) return;
		const picker = document.querySelector('.site-theme-picker, .tf-theme-bar, .tr-theme-bar, .theme-slider-container, .topbar > .theme-switcher, .top-bar > .theme-switcher');
		for (const oldNav of document.querySelectorAll('nav')) {
			const portfolioNav = !oldNav.hasAttribute('aria-label') && (oldNav.parentElement === document.body || oldNav.parentElement.classList.contains('content-wrapper'));
			if (oldNav.id === 'main-nav' || oldNav.hasAttribute('data-site-nav-replace') || portfolioNav) oldNav.remove();
		}

		const navigation = document.createElement('div');
		navigation.className = 'site-navigation';
		navigation.innerHTML = `
			<a class="site-skip-link" href="#site-main-content">Skip to content</a>
			<div class="site-nav-inner">
				<a class="site-nav-brand" href="${url('index.html')}" aria-label="Abdurazaaq Mohammed — home"><span class="site-nav-monogram" aria-hidden="true">am<span>.</span></span><span class="site-nav-name">Abdurazaaq Mohammed<span>Developer &amp; security researcher</span></span></a>
				<button class="site-nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-panel"><span>Menu</span><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
				<nav class="site-nav-panel" id="site-nav-panel" aria-label="Main navigation">
					<div class="site-nav-links">
						<a class="site-nav-link" href="${url('index.html')}">Home</a>
						<a class="site-nav-link" href="${url('index.html#projects')}">Projects</a>
						<details class="site-nav-group"><summary class="site-nav-link" aria-controls="site-tools-menu" aria-expanded="false">Tools ${chevron}</summary><div class="site-nav-dropdown site-nav-tools" id="site-tools-menu"><a class="site-nav-resource" href="${url('tools.html')}">Browse all tools <span aria-hidden="true">→</span></a><p class="site-nav-caption">Browser tools</p><div class="site-nav-entry-grid">${menuLinks(tools)}</div><a class="site-nav-feature" href="${url('mpmanager.html')}"><span><strong>MP Manager</strong><span>File management and APK tools for Android</span></span><span aria-hidden="true">↗</span></a><a class="site-nav-resource" href="${url('android-compatibility.html')}">Android compatibility reference <span aria-hidden="true">→</span></a><a class="site-nav-resource" href="${url('apk-modification.html')}">APK Modification guide <span aria-hidden="true">↗</span></a></div></details>
						<details class="site-nav-group"><summary class="site-nav-link" aria-controls="site-games-menu" aria-expanded="false">Games ${chevron}</summary><div class="site-nav-dropdown site-nav-games" id="site-games-menu"><p class="site-nav-caption">Play in your browser</p>${menuLinks(games)}</div></details>
						<a class="site-nav-link" href="${url('blog.html')}">Blog</a>
						<a class="site-nav-link" href="${url('index.html#contact')}">Contact</a>
					</div>
					<div class="site-nav-theme" data-site-theme-slot></div>
				</nav>
			</div>`;
		document.body.prepend(navigation);
		if (picker) navigation.querySelector('[data-site-theme-slot]').append(picker);

		const main = document.querySelector('main, .tf-main, .game-container, .player-container, .image-viewer, .tap-workspace, .not-found');
		if (main) {
			main.id ||= 'site-main-content';
			if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
			navigation.querySelector('.site-skip-link').href = `#${main.id}`;
		} else navigation.querySelector('.site-skip-link').remove();

		const currentPath = location.pathname.replace(/\/$/, '/index.html');
		for (const link of navigation.querySelectorAll('a[href]')) {
			const destination = new URL(link.href);
			if (destination.pathname === currentPath && !destination.hash) {
				if (!link.classList.contains('site-nav-brand')) link.setAttribute('aria-current', 'page');
				const group = link.closest('.site-nav-group');
				if (group) group.querySelector('summary').classList.add('is-current');
			}
		}

		const toggle = navigation.querySelector('.site-nav-toggle');
		const groups = Array.from(navigation.querySelectorAll('.site-nav-group'));
		const compact = matchMedia('(max-width: 1050px)');
		function closeGroups(except) {
			for (const group of groups) if (group !== except) group.open = false;
		}
		function closePanel(restoreFocus) {
			closeGroups();
			navigation.classList.remove('is-open');
			toggle.setAttribute('aria-expanded', 'false');
			if (restoreFocus) toggle.focus();
		}
		toggle.addEventListener('click', () => {
			const open = navigation.classList.toggle('is-open');
			toggle.setAttribute('aria-expanded', String(open));
			if (!open) closeGroups();
		});
		for (const group of groups) {
			const summary = group.querySelector('summary');
			group.addEventListener('toggle', () => {
				summary.setAttribute('aria-expanded', String(group.open));
			});
			summary.addEventListener('click', () => { if (!group.open) closeGroups(group); });
			summary.addEventListener('keydown', event => {
				if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
				event.preventDefault();
				closeGroups(group);
				group.open = true;
				const links = group.querySelectorAll('.site-nav-dropdown a');
				links[event.key === 'ArrowUp' ? links.length - 1 : 0].focus();
			});
			group.querySelector('.site-nav-dropdown').addEventListener('keydown', event => {
				const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
				if (!keys.includes(event.key)) return;
				event.preventDefault();
				const links = Array.from(group.querySelectorAll('.site-nav-dropdown a'));
				const current = links.indexOf(document.activeElement);
				const next = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
				links[next].focus();
			});
		}
		navigation.addEventListener('keydown', event => {
			// Keep navigation keys out of games' document-level keyboard handlers.
			event.stopPropagation();
			if (event.key !== 'Escape') return;
			const openGroup = groups.find(group => group.open);
			if (openGroup) {
				openGroup.open = false;
				openGroup.querySelector('summary').focus();
			} else closePanel(compact.matches);
			event.preventDefault();
		});
		document.addEventListener('click', event => {
			if (!navigation.contains(event.target)) closePanel(false);
		});
		navigation.addEventListener('focusout', () => requestAnimationFrame(() => {
			if (!navigation.contains(document.activeElement)) closePanel(false);
		}));
		for (const link of navigation.querySelectorAll('a')) link.addEventListener('click', () => closePanel(false));
		compact.addEventListener('change', () => closePanel(false));

		function syncAppearance() {
			const bodyMode = ['light', 'dark', 'black', 'neon'].find(mode => document.body.classList.contains(`${mode}-mode`));
			navigation.dataset.appearance = document.documentElement.dataset.theme || document.body.dataset.siteTheme || bodyMode || 'stars';
		}
		new MutationObserver(syncAppearance).observe(document.body, { attributes: true, attributeFilter: ['class', 'data-site-theme'] });
		new MutationObserver(syncAppearance).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
		syncAppearance();

		function trackHeight(element, property) {
			if (!element) return;
			const update = () => {
				const height = `${Math.ceil(element.getBoundingClientRect().height)}px`;
				if (document.documentElement.style.getPropertyValue(property) === height) return;
				document.documentElement.style.setProperty(property, height);
				document.dispatchEvent(new Event('site-nav-resize'));
			};
			update();
			if (window.ResizeObserver) new ResizeObserver(update).observe(element);
			else window.addEventListener('resize', update);
		}
		trackHeight(navigation, '--site-nav-height');
		trackHeight(document.querySelector('.tf-toolbar'), '--tf-toolbar-height');
		document.documentElement.setAttribute('data-has-site-nav', '');
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
	else mount();
})();

/* Shared theme controls and progressive search for the two resource pages. */
(function () {
	'use strict';

	const themes = ['stars', 'light', 'dark'];
	let savedTheme;
	try { savedTheme = localStorage.getItem('site-theme'); } catch {}
	const currentTheme = themes.includes(savedTheme) ? savedTheme : 'stars';
	document.body.dataset.siteTheme = currentTheme;
	if (window.ThemeSwitcher) {
		const picker = document.createElement('div');
		picker.className = 'site-theme-picker';
		const switcher = window.ThemeSwitcher.create(themes, value => {
			document.body.dataset.siteTheme = value;
			switcher.setActive(value);
			try { localStorage.setItem('site-theme', value); } catch {}
		});
		picker.append(switcher.element);
		switcher.setActive(currentTheme);
		const themeSlot = document.querySelector('[data-site-theme-slot]') || document.querySelector('header') || document.body;
		themeSlot.append(picker);
	}

	const form = document.getElementById('tool-filters');
	if (!form) return;
	const search = document.getElementById('tool-search');
	const count = document.getElementById('tool-count');
	const empty = document.getElementById('tool-empty');
	const categoryButtons = Array.from(form.querySelectorAll('[data-tool-category]'));
	const resetButtons = document.querySelectorAll('[data-tool-reset]');
	const clearButton = form.querySelector('[data-tool-reset]');
	const cards = Array.from(document.querySelectorAll('#tool-list [data-tool-categories]'), element => ({
		element,
		categories: element.dataset.toolCategories.split(/\s+/),
		text: `${element.textContent} ${element.dataset.toolSearch || ''} ${element.dataset.toolCategories}`.toLowerCase().replace(/\s+/g, ' ')
	}));
	let category = 'all';

	function filterTools() {
		const query = search.value.toLowerCase().trim();
		const words = query.split(/\s+/).filter(Boolean);
		let visible = 0;
		for (const card of cards) {
			const categoryMatches = category === 'all' || card.categories.includes(category);
			const queryMatches = words.every(word => card.text.includes(word));
			card.element.hidden = !(categoryMatches && queryMatches);
			if (!card.element.hidden) visible++;
		}
		for (const button of categoryButtons) {
			button.setAttribute('aria-pressed', String(button.dataset.toolCategory === category));
		}
		const filtered = Boolean(query) || category !== 'all';
		count.textContent = filtered ? `${visible} of ${cards.length} browser tools` : `${cards.length} browser tools`;
		clearButton.hidden = !filtered;
		empty.hidden = visible !== 0;
	}

	search.addEventListener('input', filterTools);
	form.addEventListener('submit', event => event.preventDefault());
	for (const button of categoryButtons) {
		button.addEventListener('click', () => {
			category = button.dataset.toolCategory;
			filterTools();
		});
	}
	for (const button of resetButtons) {
		button.addEventListener('click', () => {
			search.value = '';
			category = 'all';
			filterTools();
			search.focus();
		});
	}
	filterTools();
	form.hidden = false;
})();

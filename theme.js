/* Shared theme switcher.
 * Draws the same icon buttons on every page that has a theme control.
 * Exposes window.ThemeSwitcher for pages that manage their own state.
 */
(function () {
	const ICONS = {
		stars: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 6.3L21 10l-5.3 4.2L17 21l-5-3.8L7 21l1.3-6.8L3 10l6.6-1.7z"/></svg>',
		light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
		dark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 15.3A9 9 0 1 1 8.7 3.5a7.2 7.2 0 0 0 11.8 11.8z"/></svg>',
		black: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/></svg>',
		neon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>'
	};

	const TITLES = {
		stars: 'Stars',
		light: 'Light',
		dark: 'Dark',
		black: 'Black',
		neon: 'Neon'
	};

	function iconFor(value) {
		return { value, title: TITLES[value] || value, svg: ICONS[value] || ICONS.dark };
	}

	/* Builds the button row. Returns { element, setActive }. */
	function create(values, onPick, options) {
		const opts = options || {};
		const row = document.createElement('div');
		row.className = opts.className || 'theme-switch-row';
		row.setAttribute('role', 'group');
		row.setAttribute('aria-label', opts.label || 'Theme');
		const buttons = [];
		for (const value of values) {
			const spec = iconFor(value);
			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'theme-switch-btn';
			button.dataset.themeValue = value;
			button.title = spec.title;
			button.setAttribute('aria-label', spec.title);
			button.setAttribute('aria-pressed', 'false');
			button.innerHTML = spec.svg;
			button.addEventListener('click', () => onPick(value));
			buttons.push(button);
			row.append(button);
		}
		return {
			element: row,
			setActive(value) {
				for (const button of buttons) {
					const on = button.dataset.themeValue === value;
					button.classList.toggle('active', on);
					button.setAttribute('aria-pressed', on ? 'true' : 'false');
				}
			}
		};
	}

	window.ThemeSwitcher = { ICONS, TITLES, iconFor, create };
})();

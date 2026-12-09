(function () {
	'use strict';

	const $ = id => document.getElementById(id);
	const THEMES = ['stars', 'light', 'dark', 'black'];
	const FIRE_INTERVAL = 8000;
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const LETTER_VALUES = { A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10 };
	const storage = {
		available: true,
		read(key) {
			try {
				const raw = localStorage.getItem(key);
				if (raw === null) return null;
				if (raw.length > 40000) return undefined;
				try { return JSON.parse(raw); } catch (error) { return undefined; }
			} catch (error) { this.available = false; return null; }
		},
		write(key, value) {
			try { localStorage.setItem(key, JSON.stringify(value)); }
			catch (error) { this.available = false; }
		},
		remove(key) {
			try { localStorage.removeItem(key); }
			catch (error) { this.available = false; }
		}
	};
	const board = $('board');
	const tiles = [];
	let engine;
	let dictionary;
	let selected = [];
	let typedPrefix = null;
	let focusedIndex = 0;
	let hintSelected = false;
	let pointer = null;
	let ignoreClickUntil = 0;
	let toastTimer;
	let busy = false;
	const animations = new Set();
	let motionTimer;
	let endTimer;
	let windowActive = document.hasFocus();
	let clockRunning = false;
	let clockTimer = null;
	let clockRemaining = FIRE_INTERVAL;
	let clockDeadline = 0;
	let best = storage.read('bookworm.best');
	if (!Number.isSafeInteger(best) || best < 0 || best > 1e12) best = 0;

	function announce(message) {
		$('game-status').textContent = message;
	}

	function toast(message) {
		clearTimeout(toastTimer);
		$('toast').textContent = message;
		$('toast').hidden = false;
		toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3000);
	}

	function applyTheme(theme, persist) {
		if (!THEMES.includes(theme)) theme = 'stars';
		document.documentElement.dataset.theme = theme;
		for (const button of document.querySelectorAll('[data-theme-option]')) {
			button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
		}
		document.querySelector('meta[name="theme-color"]').content = { stars: '#0a0e27', light: '#f6f3ec', dark: '#16161d', black: '#000000' }[theme];
		if (persist) {
			storage.write('bookworm.theme', theme);
			updateStorageNote();
		}
	}

	function updateStorageNote() {
		$('save-note').textContent = storage.available ? 'Your progress saves on this device.' : 'Saving is unavailable. Keep this tab open to continue.';
		$('storage-status').textContent = storage.available
			? 'Your current board and best score save in this browser. You can leave and come back to this game.'
			: 'Your browser has blocked saving. You can still play, but this game may be lost when you leave. Allow site storage to keep your progress.';
	}

	function openDialog(id) {
		if (pointer) cancelPointer();
		finishMotion();
		const dialog = $(id);
		if (!dialog.open) dialog.showModal();
		syncClock();
	}

	function closeDialogs() {
		for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
	}

	$('help-button').addEventListener('click', () => openDialog('help-dialog'));
	$('settings-button').addEventListener('click', () => openDialog('settings-dialog'));
	$('retry-button').addEventListener('click', () => window.location.reload());
	for (const button of document.querySelectorAll('[data-close-dialog]')) {
		button.addEventListener('click', () => button.closest('dialog').close());
	}
	for (const dialog of document.querySelectorAll('dialog')) dialog.addEventListener('close', () => syncClock());
	for (const button of document.querySelectorAll('[data-theme-option]')) {
		button.addEventListener('click', () => applyTheme(button.dataset.themeOption, true));
	}
	const savedTheme = storage.read('bookworm.theme');
	applyTheme(THEMES.includes(savedTheme) ? savedTheme : storage.read('wordle.theme'), false);
	updateStorageNote();
	if (window.matchMedia('(orientation: landscape) and (max-height: 650px)').matches) $('history-details').open = false;

	function clockCanRun() {
		return engine && !engine.state.over && !document.hidden && windowActive && !document.querySelector('dialog[open]');
	}

	function renderClock() {
		const left = clockRunning ? Math.max(0, clockDeadline - performance.now()) : clockRemaining;
		const seconds = Math.ceil(left / 1000);
		const over = engine && engine.state.over;
		$('fire-countdown').textContent = over ? 'Game over' : `${clockRunning ? '' : 'Paused · '}${seconds}s`;
		$('fire-clock').classList.toggle('is-paused', !clockRunning);
		$('fire-clock').setAttribute('aria-label', over ? 'Game over' : `Fire ${clockRunning ? 'moves in' : 'paused with'} ${seconds} seconds${clockRunning ? '' : ' remaining'}`);
	}

	function syncClock(reset) {
		if (reset) {
			clearTimeout(clockTimer);
			clockTimer = null;
			clockRunning = false;
			clockRemaining = FIRE_INTERVAL;
		}
		if (!clockCanRun()) {
			if (clockRunning) clockRemaining = Math.max(0, clockDeadline - performance.now());
			clockRunning = false;
			clearTimeout(clockTimer);
			clockTimer = null;
		} else {
			if (!clockRunning) {
				clockDeadline = performance.now() + clockRemaining;
				clockRunning = true;
			}
			if (clockTimer === null) clockTimer = setTimeout(clockStep, Math.min(200, Math.max(0, clockDeadline - performance.now())));
		}
		renderClock();
	}

	function clockStep() {
		clockTimer = null;
		if (!clockCanRun()) { syncClock(); return; }
		if (performance.now() >= clockDeadline) {
			clockRunning = false;
			clockRemaining = FIRE_INTERVAL;
			fireTick();
		}
		syncClock();
	}

	function fireTick() {
		if (pointer) finishPointer();
		finishMotion();
		const before = captureBoard();
		const path = selected.map(index => ({ id: engine.state.board[index].id, letter: engine.state.board[index].letter }));
		const hadFire = engine.state.board.some(tile => tile.fire);
		engine.tick();
		const indices = new Map(engine.state.board.map((tile, index) => [tile.id, index]));
		const next = [];
		let kept = true;
		for (const tile of path) {
			const index = indices.get(tile.id);
			if (index === undefined || engine.state.board[index].letter !== tile.letter || (next.length && !engine.isAdjacent(next[next.length - 1], index))) { kept = false; break; }
			next.push(index);
		}
		selected = kept && !engine.state.over ? next : [];
		if (!selected.length) { typedPrefix = null; hintSelected = false; }
		renderState();
		saveGame();
		const duration = animateBoardChange(before);
		const message = hadFire ? 'Fire moved down one row.' : 'A fire tile appeared at the top.';
		announce(`${message}${path.length ? kept && !engine.state.over ? ' Your selection was kept.' : ' Your selection changed. Choose a new word.' : ''}${engine.state.over ? ' The fire reached the bottom. Game over.' : ''}`);
		if (engine.state.over) scheduleEnd(duration);
	}

	function playAnimation(element, keyframes, options) {
		if (reducedMotion.matches || typeof element.animate !== 'function') return;
		const animation = element.animate(keyframes, options);
		animations.add(animation);
		animation.onfinish = () => { animations.delete(animation); if (element.classList.contains('tile-ghost')) element.remove(); animation.cancel(); };
	}

	function finishMotion() {
		clearTimeout(motionTimer);
		for (const animation of animations) animation.cancel();
		animations.clear();
		const effects = $('board-frame').querySelector('.tile-effects');
		if (effects) effects.remove();
		$('board-frame').classList.remove('is-moving');
		board.setAttribute('aria-busy', 'false');
		const wasBusy = busy;
		busy = false;
		if (wasBusy && engine) {
			$('hint-button').disabled = engine.state.over;
			$('shuffle-button').disabled = engine.state.over;
			renderSelection(false);
		}
	}

	function captureBoard() {
		const positions = new Map();
		for (let index = 0; index < 49; index++) {
			const tile = engine.state.board[index];
			positions.set(tile.id, { index, rect: tiles[index].getBoundingClientRect(), letter: tile.letter, fire: tile.fire, clone: selected.includes(index) ? tiles[index].cloneNode(true) : null });
		}
		return positions;
	}

	function animateBoardChange(before, cleared) {
		if (reducedMotion.matches || typeof board.animate !== 'function') return 0;
		const delay = cleared && cleared.length ? 100 : 0;
		const duration = delay + 230;
		busy = true;
		board.setAttribute('aria-busy', 'true');
		$('board-frame').classList.add('is-moving');
		$('hint-button').disabled = true;
		$('shuffle-button').disabled = true;
		renderSelection(false);
		if (delay) {
			const effects = document.createElement('div');
			effects.className = 'tile-effects';
			effects.setAttribute('aria-hidden', 'true');
			const frame = $('board-frame').getBoundingClientRect();
			for (const id of cleared) {
				const old = before.get(id);
				const ghost = old.clone;
				if (!ghost) continue;
				ghost.className = 'tile tile-ghost is-selected';
				ghost.tabIndex = -1;
				ghost.disabled = true;
				ghost.removeAttribute('data-index');
				ghost.removeAttribute('id');
				Object.assign(ghost.style, { left: `${old.rect.left - frame.left}px`, top: `${old.rect.top - frame.top}px`, width: `${old.rect.width}px`, height: `${old.rect.height}px` });
				effects.append(ghost);
				playAnimation(ghost, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'translateY(-7px) scale(.65)' }], { duration: 100, fill: 'forwards', easing: 'ease-in' });
			}
			$('board-frame').append(effects);
		}
		const newPerColumn = Array(7).fill(0);
		for (let index = 0; index < 49; index++) if (!before.has(engine.state.board[index].id)) newPerColumn[index % 7]++;
		for (let index = 0; index < 49; index++) {
			const data = engine.state.board[index];
			const old = before.get(data.id);
			const rect = tiles[index].getBoundingClientRect();
			if (!old || old.index !== index) {
				const dx = old ? old.rect.left - rect.left : 0;
				const step = tiles[7].offsetTop - tiles[0].offsetTop;
				const dy = old ? old.rect.top - rect.top : -Math.max(1, newPerColumn[index % 7]) * step;
				playAnimation(tiles[index], [{ transform: `translate(${dx}px, ${dy}px)`, opacity: old ? 1 : .2 }, { transform: 'translate(0, 0)', opacity: 1 }], { duration: 230, delay, fill: 'both', easing: 'cubic-bezier(.2,.7,.25,1)' });
			} else if (old.letter !== data.letter || old.fire !== data.fire) {
				playAnimation(tiles[index].children[0], [{ opacity: .25, transform: 'scale(.75)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 200, delay, fill: 'both', easing: 'ease-out' });
			}
		}
		motionTimer = setTimeout(finishMotion, duration);
		return duration;
	}

	function animateSelection(previous) {
		for (const index of selected) {
			if (!previous.includes(index)) playAnimation(tiles[index].children[0], [{ transform: 'scale(.84)' }, { transform: 'scale(1.12)', offset: .55 }, { transform: 'scale(1)' }], { duration: 150, easing: 'ease-out' });
		}
	}

	function scheduleEnd(duration) {
		syncClock();
		clearTimeout(endTimer);
		if (duration) endTimer = setTimeout(() => { if (engine.state.over) endGame(); }, duration);
		else endGame();
	}

	function validSavedState(saved) {
		const plain = value => value !== null && typeof value === 'object' && !Array.isArray(value);
		const integer = (value, max) => Number.isSafeInteger(value) && value >= 0 && value <= max;
		if (!plain(saved) || saved.version !== 1 || !plain(saved.state)) return null;
		const state = saved.state;
		if (!Array.isArray(state.board) || state.board.length !== 49 || !integer(state.score, 1e12) || !integer(state.words, 1e8)) return null;
		if (state.level !== Math.floor(state.score / 1000) + 1 || typeof state.over !== 'boolean') return null;
		if (!Array.isArray(state.history) || state.history.length !== Math.min(state.words, 8)) return null;
		if (state.score < state.words * 3 || state.score > state.words * 1600) return null;
		if (typeof state.bestWord !== 'string' || (state.words === 0 ? state.bestWord !== '' : !dictionary.has(state.bestWord))) return null;
		const ids = new Set();
		const restoredBoard = [];
		for (const tile of state.board) {
			if (!plain(tile) || typeof tile.letter !== 'string' || !/^(?:[A-Z]|QU)$/.test(tile.letter) || typeof tile.fire !== 'boolean' || typeof tile.bonus !== 'boolean') return null;
			if (!Number.isSafeInteger(tile.id) || tile.id <= 0 || tile.id > 1e12 || ids.has(tile.id)) return null;
			ids.add(tile.id);
			restoredBoard.push({ letter: tile.letter, fire: tile.fire, bonus: tile.bonus, id: tile.id });
		}
		if (restoredBoard.slice(42).some(tile => tile.fire) !== state.over) return null;
		const restoredHistory = [];
		let recentPoints = 0;
		for (const entry of state.history) {
			if (!plain(entry) || !dictionary.has(entry.word) || !integer(entry.points, 1600) || entry.points < 3 || entry.word.length > state.bestWord.length) return null;
			recentPoints += entry.points;
			restoredHistory.push({ word: entry.word, points: entry.points });
		}
		if (recentPoints > state.score || (state.words <= 8 && recentPoints !== state.score)) return null;
		return { board: restoredBoard, score: state.score, bestWord: state.bestWord, words: state.words, level: state.level, over: state.over, history: restoredHistory };
	}

	function saveGame() {
		best = Math.max(best, engine.state.score);
		storage.write('bookworm.best', best);
		storage.write('bookworm.save', { version: 1, state: engine.state });
		updateStorageNote();
	}

	function makeBoard() {
		const fragment = document.createDocumentFragment();
		for (let index = 0; index < 49; index++) {
			const tile = document.createElement('button');
			tile.type = 'button';
			tile.className = 'tile';
			tile.dataset.index = index;
			tile.tabIndex = index === 0 ? 0 : -1;
			tile.innerHTML = '<span class="tile-letter" aria-hidden="true"></span><span class="tile-value" aria-hidden="true"></span><span class="tile-flag" aria-hidden="true"></span>';
			fragment.append(tile);
			tiles.push(tile);
		}
		board.append(fragment);
	}

	function tileValue(tile) {
		let value = 0;
		for (const letter of tile.letter) value += LETTER_VALUES[letter];
		return value * (tile.bonus ? 2 : 1);
	}

	function renderBoard() {
		for (let index = 0; index < 49; index++) {
			const data = engine.state.board[index];
			const tile = tiles[index];
			const chosen = selected.includes(index);
			tile.classList.toggle('is-selected', chosen);
			tile.classList.toggle('is-endpoint', chosen && selected[selected.length - 1] === index);
			tile.classList.toggle('is-hint', chosen && hintSelected);
			tile.classList.toggle('is-fire', data.fire);
			tile.classList.toggle('is-fire-warning', data.fire && index >= 28);
			tile.classList.toggle('is-fire-danger', data.fire && index >= 35);
			tile.classList.toggle('is-bonus', data.bonus);
			tile.setAttribute('aria-pressed', String(chosen));
			tile.disabled = engine.state.over;
			tile.tabIndex = index === focusedIndex ? 0 : -1;
			tile.dataset.tileId = data.id;
			tile.children[0].textContent = data.letter;
			tile.children[1].textContent = tileValue(data);
			const flag = tile.children[2];
			if (data.fire) {
				flag.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-fire"/></svg>';
				if (data.bonus) flag.append('2×');
			} else flag.textContent = data.bonus ? '2×' : '';
			const label = `${data.letter}, ${tileValue(data)} ${tileValue(data) === 1 ? 'point' : 'points'}, row ${Math.floor(index / 7) + 1}, column ${index % 7 + 1}${data.fire ? ', fire tile' : ''}${data.bonus ? ', double letter bonus' : ''}`;
			tile.setAttribute('aria-label', label);
			tile.title = label;
		}
		$('board-caption').textContent = engine.state.over ? 'Game over · start a new chapter' : 'Tap, drag, or type a word';
	}

	function drawPath() {
		const bounds = $('board-path').getBoundingClientRect();
		if (!bounds.width || !bounds.height) return;
		const points = [];
		for (const index of selected) {
			const rect = tiles[index].getBoundingClientRect();
			points.push(`${(rect.left + rect.width / 2 - bounds.left) * 700 / bounds.width},${(rect.top + rect.height / 2 - bounds.top) * 700 / bounds.height}`);
		}
		$('path-line').setAttribute('points', points.join(' '));
	}

	function renderSelection(speak) {
		const preview = engine.preview(selected);
		const word = typedPrefix === null ? preview.word : typedPrefix;
		const incomplete = word !== preview.word;
		const valid = preview.valid && !incomplete;
		const output = $('selected-word');
		output.textContent = word ? word.toUpperCase() : 'Make a word';
		output.classList.toggle('is-empty', !word);
		output.classList.toggle('is-long', word.length > 8);
		output.classList.toggle('is-very-long', word.length > 10);
		$('points-preview').textContent = `${valid ? preview.points.toLocaleString() : 0} pts`;
		$('points-preview').classList.toggle('is-valid', valid);
		let message = 'Tap, drag, or type 3–10 letters.';
		if (engine.state.over) message = 'Start a new game to play again.';
		else if (incomplete) message = 'QU is one tile. Type U to finish it.';
		else if (word && !valid) message = word.length < 3 ? `Add ${3 - word.length} more ${word.length === 2 ? 'letter' : 'letters'}.` : preview.reason;
		else if (valid) message = hintSelected ? 'Hint ready. No points spent.' : word.length === 3 ? 'Adds a fire tile. Ready to submit.' : word.length >= 5 ? 'Adds a bonus tile. Ready to submit.' : 'Ready to submit.';
		$('selection-message').textContent = message;
		$('selection-message').classList.toggle('is-warning', valid && word.length === 3);
		$('submit-button').disabled = !valid || busy;
		$('undo-button').disabled = !selected.length || engine.state.over || busy;
		$('clear-button').disabled = !selected.length || engine.state.over || busy;
		drawPath();
		if (speak) announce(word ? `${word.toUpperCase()}. ${valid ? `${preview.points} points. ` : ''}${message}` : 'Selection cleared. Choose a new word.');
	}

	function renderState() {
		best = Math.max(best, engine.state.score);
		$('score').textContent = engine.state.score.toLocaleString();
		$('best-score').textContent = best.toLocaleString();
		$('level').textContent = engine.state.level.toLocaleString();
		$('word-count').textContent = engine.state.words.toLocaleString();
		$('hint-button').disabled = engine.state.over || busy;
		$('shuffle-button').disabled = engine.state.over || busy;
		const history = $('word-history');
		history.replaceChildren();
		for (const entry of engine.state.history) {
			const item = document.createElement('li');
			const word = document.createElement('span');
			const points = document.createElement('span');
			word.textContent = entry.word;
			points.className = 'history-points';
			points.textContent = `+${entry.points.toLocaleString()}`;
			item.append(word, points);
			history.append(item);
		}
		if (!engine.state.history.length) {
			const item = document.createElement('li');
			item.className = 'history-empty';
			item.textContent = 'Your words will appear here.';
			history.append(item);
		}
		$('history-count').textContent = engine.state.history.length ? `Last ${engine.state.history.length}` : 'Last 8';
		renderBoard();
		renderSelection(false);
	}

	function focusTile(index, moveFocus) {
		tiles[focusedIndex].tabIndex = -1;
		focusedIndex = index;
		tiles[index].tabIndex = 0;
		if (moveFocus) tiles[index].focus({ preventScroll: true });
	}

	function selectTile(index, restart = true) {
		if (engine.state.over || busy) return;
		const before = selected.slice();
		typedPrefix = null;
		const previous = selected.indexOf(index);
		if (previous === selected.length - 1 && previous !== -1) { renderSelection(false); return; }
		if (previous !== -1) selected = selected.slice(0, previous + 1);
		else {
			if (selected.length && !engine.isAdjacent(selected[selected.length - 1], index)) {
				if (!restart) return;
				selected = [];
			}
			if (engine.getWord(selected).length + engine.state.board[index].letter.length > 10) {
				announce('This word list accepts up to 10 letters. QU counts as two.');
				return;
			}
			selected.push(index);
		}
		hintSelected = false;
		renderBoard();
		renderSelection(true);
		animateSelection(before);
		return true;
	}

	function activateTile(index) {
		if (selected.length > 1 && selected[selected.length - 1] === index) submitWord();
		else selectTile(index);
	}

	// Search the entire prefix again so a repeated letter can use a different path.
	function findPrefixPath(prefix) {
		if (!prefix) return [];
		const available = {};
		for (const tile of engine.state.board) for (const letter of tile.letter.toLowerCase()) available[letter] = (available[letter] || 0) + 1;
		for (const letter of prefix) { if (!available[letter]) return null; available[letter]--; }
		const path = [];
		const used = new Set();
		const visit = (index, offset) => {
			if (used.has(index)) return false;
			const letters = engine.state.board[index].letter.toLowerCase();
			const remainder = prefix.slice(offset);
			if (!remainder.startsWith(letters) && !(letters === 'qu' && remainder === 'q')) return false;
			path.push(index);
			used.add(index);
			const nextOffset = offset + letters.length;
			if (nextOffset >= prefix.length) return true;
			const row = Math.floor(index / 7);
			const column = index % 7;
			for (let dr = -1; dr <= 1; dr++) {
				for (let dc = -1; dc <= 1; dc++) {
					const nextRow = row + dr;
					const nextColumn = column + dc;
					if ((dr || dc) && nextRow >= 0 && nextRow < 7 && nextColumn >= 0 && nextColumn < 7 && visit(nextRow * 7 + nextColumn, nextOffset)) return true;
				}
			}
			path.pop();
			used.delete(index);
			return false;
		};
		for (let index = 0; index < 49; index++) if (visit(index, 0)) return path.slice();
		return null;
	}

	function typePrefix(prefix) {
		if (prefix.length > 10) { announce('This word list accepts up to 10 letters.'); return; }
		const path = findPrefixPath(prefix);
		if (path === null) { announce(`No connected path spells ${prefix.toUpperCase()}. Try another letter, Backspace, or Clear.`); return; }
		const before = selected;
		selected = path;
		typedPrefix = prefix || null;
		hintSelected = false;
		if (path.length) focusTile(path[path.length - 1], false);
		renderBoard();
		renderSelection(true);
		animateSelection(before);
	}

	function undoSelection() {
		if (busy || engine.state.over) return;
		selected.pop();
		typedPrefix = null;
		hintSelected = false;
		renderBoard();
		renderSelection(true);
	}

	function clearSelection() {
		if (busy) return;
		selected = [];
		typedPrefix = null;
		hintSelected = false;
		renderBoard();
		renderSelection(true);
	}

	function endGame() {
		$('end-score').textContent = engine.state.score.toLocaleString();
		$('end-summary').textContent = `You found ${engine.state.words.toLocaleString()} ${engine.state.words === 1 ? 'word' : 'words'} and reached level ${engine.state.level.toLocaleString()}.`;
		$('end-best').textContent = engine.state.bestWord ? `Longest word: ${engine.state.bestWord.toUpperCase()} · Best score: ${best.toLocaleString()}` : `Best score: ${best.toLocaleString()}`;
		openDialog('end-dialog');
	}

	function submitWord() {
		if (!engine || pointer || engine.state.over || busy) return;
		if (typedPrefix !== null && typedPrefix !== engine.getWord(selected)) { announce('Type U to complete the QU tile before submitting.'); return; }
		finishMotion();
		const before = captureBoard();
		const cleared = selected.map(index => engine.state.board[index].id);
		const result = engine.submit(selected);
		if (!result.valid) { announce(result.reason); toast(result.reason); return; }
		selected = [];
		typedPrefix = null;
		hintSelected = false;
		renderState();
		saveGame();
		const duration = animateBoardChange(before, cleared);
		announce(`${result.word.toUpperCase()} accepted. ${result.points} points. Score ${engine.state.score}.${result.over ? ' The fire reached the bottom. Game over.' : ''}`);
		if (result.over) scheduleEnd(duration);
		else toast(`${result.word.toUpperCase()} +${result.points.toLocaleString()}`);
	}

	function newGame() {
		clearTimeout(endTimer);
		if (pointer) finishPointer();
		finishMotion();
		closeDialogs();
		engine.newGame();
		selected = [];
		typedPrefix = null;
		hintSelected = false;
		focusedIndex = 0;
		renderState();
		saveGame();
		focusTile(0, true);
		syncClock(true);
		announce('New game ready. Tap, drag, or type 3 to 10 letters. Fire moves every 8 seconds.');
	}

	function shuffle() {
		if (busy || engine.state.over) return;
		if (pointer) finishPointer();
		finishMotion();
		const before = captureBoard();
		const result = engine.shuffle();
		selected = [];
		typedPrefix = null;
		hintSelected = false;
		renderState();
		saveGame();
		const duration = animateBoardChange(before);
		const message = 'Letters shuffled. Fire stays in place. The clock keeps running.';
		announce(result.over ? `${message} The fire reached the bottom. Game over.` : message);
		if (result.over) scheduleEnd(duration); else toast(message);
	}

	function finishPointer() {
		if (!pointer) return;
		const id = pointer.id;
		pointer = null;
		ignoreClickUntil = performance.now() + 500;
		if (board.hasPointerCapture(id)) board.releasePointerCapture(id);
	}

	function cancelPointer() {
		if (!pointer) return;
		selected = pointer.previous;
		typedPrefix = pointer.prefix;
		hintSelected = pointer.wasHint;
		finishPointer();
		renderBoard();
		renderSelection(false);
		announce('Drag canceled. Your previous selection is restored.');
	}

	function tileFromTarget(target) {
		const tile = target instanceof Element ? target.closest('.tile[data-index]') : null;
		return tile && board.contains(tile) ? Number(tile.dataset.index) : -1;
	}

	function bindGameControls() {
		board.addEventListener('pointerdown', event => {
			if (!event.isPrimary || event.button !== 0 || pointer || engine.state.over || busy) return;
			const index = tileFromTarget(event.target);
			if (index < 0) return;
			event.preventDefault();
			pointer = { id: event.pointerId, previous: selected.slice(), prefix: typedPrefix, wasHint: hintSelected, start: index, last: index, dragged: false, endpoint: selected.length > 1 && selected[selected.length - 1] === index };
			board.setPointerCapture(event.pointerId);
			focusTile(index, true);
			selectTile(index);
		});
		board.addEventListener('pointermove', event => {
			if (!pointer || event.pointerId !== pointer.id) return;
			const index = tileFromTarget(document.elementFromPoint(event.clientX, event.clientY));
			if (index === pointer.last) return;
			pointer.last = index;
			if (index >= 0) {
				focusTile(index, false);
				if (selectTile(index, false)) pointer.dragged = true;
			}
		});
		board.addEventListener('pointerup', event => {
			if (!pointer || event.pointerId !== pointer.id) return;
			const submit = pointer.dragged || (pointer.endpoint && tileFromTarget(document.elementFromPoint(event.clientX, event.clientY)) === pointer.start);
			finishPointer();
			if (submit) submitWord();
		});
		board.addEventListener('pointercancel', event => { if (pointer && event.pointerId === pointer.id) cancelPointer(); });
		board.addEventListener('lostpointercapture', () => { if (pointer) cancelPointer(); });
		board.addEventListener('click', event => {
			if (event.detail > 0 && (pointer || performance.now() < ignoreClickUntil)) return;
			const index = tileFromTarget(event.target);
			if (index >= 0) { focusTile(index, false); activateTile(index); }
		});
		board.addEventListener('focusin', event => {
			const index = tileFromTarget(event.target);
			if (index >= 0) focusTile(index, false);
		});
		document.addEventListener('keydown', event => {
			if (document.querySelector('dialog[open]') || event.ctrlKey || event.metaKey || event.altKey || pointer) return;
			const target = event.target;
			if (event.isComposing || (target instanceof Element && target.closest('input, textarea, select, [contenteditable], a'))) return;
			const index = tileFromTarget(target);
			const gameButton = target instanceof Element && Boolean(target.closest('#game button'));
			const relevant = index >= 0 || target === document.body || target === board || gameButton;
			if (busy) { if (relevant && (event.key === 'Enter' || event.key === ' ' || event.key === 'Backspace' || /^[a-z]$/i.test(event.key))) event.preventDefault(); return; }
			if (event.key === 'Escape' && selected.length) { event.preventDefault(); clearSelection(); return; }
			if (relevant && !engine.state.over && /^[a-z]$/i.test(event.key)) {
				event.preventDefault();
				if (!event.repeat) typePrefix((typedPrefix === null ? engine.getWord(selected) : typedPrefix) + event.key.toLowerCase());
				return;
			}
			if (relevant && !engine.state.over && event.key === 'Backspace') {
				event.preventDefault();
				typePrefix((typedPrefix === null ? engine.getWord(selected) : typedPrefix).slice(0, -1));
				return;
			}
			if (event.key === 'Enter' && (index >= 0 || target === document.body || target === board || (gameButton && typedPrefix !== null && selected.length))) {
				event.preventDefault();
				if (!event.repeat) submitWord();
				return;
			}
			if (index < 0 || engine.state.over) return;
			if (event.key === ' ' || event.key === 'Spacebar') { event.preventDefault(); if (!event.repeat) activateTile(index); return; }
			let next = index;
			if (event.key === 'ArrowLeft') next = index % 7 > 0 ? index - 1 : index;
			else if (event.key === 'ArrowRight') next = index % 7 < 6 ? index + 1 : index;
			else if (event.key === 'ArrowUp') next = index >= 7 ? index - 7 : index;
			else if (event.key === 'ArrowDown') next = index < 42 ? index + 7 : index;
			else if (event.key === 'Home') next = Math.floor(index / 7) * 7;
			else if (event.key === 'End') next = Math.floor(index / 7) * 7 + 6;
			else return;
			event.preventDefault();
			focusTile(next, true);
		});
		$('submit-button').addEventListener('click', submitWord);
		$('clear-button').addEventListener('click', clearSelection);
		$('undo-button').addEventListener('click', undoSelection);
		$('new-game-button').addEventListener('click', () => {
			if (engine.state.score > 0 && !engine.state.over) openDialog('new-game-dialog');
			else newGame();
		});
		$('confirm-new-game').addEventListener('click', newGame);
		$('play-again-button').addEventListener('click', newGame);
		$('shuffle-button').addEventListener('click', shuffle);
		$('hint-button').addEventListener('click', () => {
			if (busy || engine.state.over) return;
			const path = engine.findWord();
			if (!path.length) { announce('No word found. Shuffle to change the letters. The clock keeps running.'); toast('No word found. Try a shuffle.'); return; }
			selected = path;
			typedPrefix = null;
			hintSelected = true;
			focusTile(path[0], false);
			renderBoard();
			renderSelection(true);
		});
		const resize = () => { finishMotion(); drawPath(); };
		if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe($('board-frame'));
		else window.addEventListener('resize', resize);
		reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) finishMotion(); });
		window.addEventListener('blur', () => { windowActive = false; if (pointer) cancelPointer(); finishMotion(); syncClock(); });
		window.addEventListener('focus', () => { windowActive = true; syncClock(); });
		document.addEventListener('visibilitychange', () => {
			if (document.hidden) { if (pointer) cancelPointer(); finishMotion(); }
			syncClock();
		});
	}

	function showLoadError(title, message) {
		$('error-title').textContent = title;
		$('error-message').textContent = message;
		$('game-error').hidden = false;
		$('game-layout').hidden = true;
		announce(`${title}. ${message}`);
	}

	if (typeof WORDLE_DICTIONARY !== 'string' || WORDLE_DICTIONARY.length < 100) {
		showLoadError('The word list could not load', 'Reload this page to try again. If you opened a downloaded copy, keep wordle-dict.js in the same folder as this page.');
		return;
	}
	if (typeof window.BookwormEngine !== 'function') {
		showLoadError('The game could not load', 'Reload this page to try again. If you opened a downloaded copy, keep bookworm-engine.js in the same folder as this page.');
		return;
	}
	try {
		const words = WORDLE_DICTIONARY.split(/\s+/).filter(word => /^[a-z]{3,10}$/.test(word));
		if (!words.length) throw new Error('The local word list is empty.');
		dictionary = new Set(words);
		engine = new window.BookwormEngine(words);
		const saved = storage.read('bookworm.save');
		const restored = saved ? validSavedState(saved) : null;
		if (restored) engine.state = restored;
		else if (saved !== null) storage.remove('bookworm.save');
		makeBoard();
		bindGameControls();
		renderState();
		saveGame();
		syncClock(true);
		if (engine.state.over) endGame();
		else if (restored) { announce('Game resumed. Your board and score are ready.'); toast('Game resumed.'); }
		else if (saved !== null) { announce('The saved board could not be read. A new game is ready.'); toast('The saved board could not be read. A new game is ready.'); }
		else announce('Game ready. Tap, drag, or type 3 to 10 letters. Fire moves every 8 seconds.');
	} catch (error) {
		console.error('Bookworm could not start.', error);
		showLoadError('The game could not start', 'Reload this page to try again. Check that the game files and local word list are in the same folder.');
	}
})();

/*
 * BookwormEngine: a DOM-free 7 x 7 word game. Pass an array of dictionary
 * words and, optionally, { random: () => number } for repeatable games.
 * Available as window.BookwormEngine or require('./bookworm-engine.js').
 *
 * Public API: state, newGame(), getWord(path), isAdjacent(a, b), preview(path),
 * submit(path), shuffle(), tick(), findWord(). Paths contain row-major tile indices.
 * preview() never changes state. Invalid submissions do not change state.
 * Storage, rendering, and timers belong to the caller.
 * Assigning a validated save to engine.state resets the hint cache and sets
 * the next tile ID above all restored IDs. The dictionary and trie stay valid.
 *
 * Words clear tiles, apply gravity, and refill. Gravity can lower a fire;
 * any fire that reaches the bottom row ends the game. Three spelled letters
 * add one fire to a new top-row tile. Shuffle keeps fires in place.
 * tick() moves fires down one row, bottom to top so each moves once. If no
 * fires remain, it starts one at the top. The caller schedules real-time
 * ticks and pauses them while the page is hidden or a dialog is open.
 *
 * Score: sum Scrabble letter values, double each bonus tile's contribution,
 * then multiply by max(1, spelled length - 2). QU spells two letters and is
 * worth Q + U (11). Words of five or more letters mark one refill as a bonus.
 *
 * Hints search a trie up to ten spelled letters. A cached seed path also
 * supports dictionaries containing only 11–14-letter words. Starting boards
 * contain CAT at indices 0, 1, 2 when available. If a refill or shuffle has no
 * move, seed a dictionary word in nonfire tiles; this can change their letters
 * but preserves tile IDs, bonuses, and fire tiles. An empty dictionary cannot
 * provide a playable board. Dictionary entries accept 3–14 ASCII letters.
 */
(function () {
  'use strict';

  const SIZE = 7;
  const COUNT = SIZE * SIZE;
  const HINT_LIMIT = 10;
  const LETTERS = 'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';
  const VALUES = {
    a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1,
    j: 8, k: 5, l: 1, m: 3, n: 1, o: 1, p: 3, q: 10, r: 1,
    s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10
  };
  const NEIGHBORS = Array.from({ length: COUNT }, () => []);
  for (let index = 0; index < COUNT; index++) {
    const row = Math.floor(index / SIZE);
    const col = index % SIZE;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nextRow = row + dr;
        const nextCol = col + dc;
        if ((dr || dc) && nextRow >= 0 && nextRow < SIZE && nextCol >= 0 && nextCol < SIZE) {
          NEIGHBORS[index].push(nextRow * SIZE + nextCol);
        }
      }
    }
  }

  class BookwormEngine {
    constructor(dictionaryArray, options = {}) {
      this._random = typeof options.random === 'function' ? options.random : Math.random;
      this._dictionary = new Set();
      this._trie = Object.create(null);
      this._seed = '';
      this._nextId = 1;

      for (const entry of Array.isArray(dictionaryArray) ? dictionaryArray : []) {
        if (typeof entry !== 'string') continue;
        const word = entry.toLowerCase();
        if (!/^[a-z]{3,14}$/.test(word) || this._dictionary.has(word)) continue;
        this._dictionary.add(word);
        if (!this._seed || word.length < this._seed.length) this._seed = word;
        if (word.length > HINT_LIMIT) continue;
        let node = this._trie;
        for (const letter of word) {
          if (!node[letter]) node[letter] = Object.create(null);
          node = node[letter];
        }
        node.$ = true;
      }
      for (const word of ['cat', 'dog', 'sun', 'tea', 'one', 'ant', 'red', 'hat', 'rat', 'eat', 'art']) {
        if (this._dictionary.has(word)) {
          this._seed = word;
          break;
        }
      }
      this.newGame();
    }

    get state() {
      return this._state;
    }

    set state(value) {
      this._state = value;
      this._hintPath = [];
      this._nextId = 1;
      for (const tile of value.board) this._nextId = Math.max(this._nextId, tile.id + 1);
    }

    newGame() {
      this.state = {
        board: Array.from({ length: COUNT }, () => this._newTile()),
        score: 0,
        bestWord: '',
        words: 0,
        level: 1,
        over: false,
        history: []
      };
      this._seedWord();
      return this.state;
    }

    getWord(path) {
      if (!Array.isArray(path)) return '';
      let word = '';
      for (const index of path) {
        if (!this._isIndex(index)) return '';
        word += this.state.board[index].letter.toLowerCase();
      }
      return word;
    }

    isAdjacent(a, b) {
      return this._isIndex(a) && this._isIndex(b) && a !== b &&
        Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE)) <= 1 &&
        Math.abs(a % SIZE - b % SIZE) <= 1;
    }

    preview(path) {
      const word = this.getWord(path);
      const invalid = reason => ({ valid: false, word, points: 0, reason });
      if (this.state.over) return invalid('The game is over. Start a new game.');
      if (!Array.isArray(path) || !path.length) return invalid('Choose adjacent tiles.');
      const seen = new Set();
      for (let i = 0; i < path.length; i++) {
        const index = path[i];
        if (!this._isIndex(index)) return invalid('Choose tiles on the board.');
        if (seen.has(index)) return invalid('Use each tile once.');
        if (i && !this.isAdjacent(path[i - 1], index)) return invalid('Connect neighboring tiles.');
        seen.add(index);
      }
      if (word.length < 3) return invalid('Use at least three letters.');
      if (!this._dictionary.has(word)) return invalid('That word is not in the dictionary.');
      let points = 0;
      for (const index of path) {
        const tile = this.state.board[index];
        let value = 0;
        for (const letter of tile.letter.toLowerCase()) value += VALUES[letter];
        points += value * (tile.bonus ? 2 : 1);
      }
      return { valid: true, word, points: points * Math.max(1, word.length - 2), reason: '' };
    }

    submit(path) {
      const result = this.preview(path);
      if (!result.valid) return { ...result, over: this.state.over };

      const refills = this._collapse(path);
      const state = this.state;
      state.score += result.points;
      state.words++;
      state.level = Math.floor(state.score / 1000) + 1;
      if (result.word.length > state.bestWord.length) state.bestWord = result.word;
      state.history.unshift({ word: result.word, points: result.points });
      state.history.length = Math.min(state.history.length, 8);

      if (state.board.slice(COUNT - SIZE).some(tile => tile.fire)) state.over = true;
      if (result.word.length === 3) {
        const top = state.board.slice(0, SIZE).filter(tile => refills.has(tile.id));
        top[this._randomIndex(top.length)].fire = true;
      } else if (result.word.length >= 5) {
        const fresh = state.board.filter(tile => refills.has(tile.id));
        fresh[this._randomIndex(fresh.length)].bonus = true;
      }
      this._ensurePlayable();
      return { ...result, over: state.over };
    }

    shuffle() {
      if (this.state.over) return { over: true };
      const tiles = this.state.board.filter(tile => !tile.fire);
      for (let i = tiles.length - 1; i > 0; i--) {
        const other = tiles[this._randomIndex(i + 1)];
        const tile = tiles[i];
        [tile.letter, other.letter] = [other.letter, tile.letter];
        [tile.bonus, other.bonus] = [other.bonus, tile.bonus];
      }
      this._ensurePlayable();
      return { over: this.state.over };
    }

    tick() {
      if (this.state.over) return { over: true };
      this._advanceFires();
      if (!this.state.over && !this.state.board.some(tile => tile.fire)) {
        this.state.board[this._randomIndex(SIZE)].fire = true;
      }
      this._ensurePlayable();
      return { over: this.state.over };
    }

    findWord() {
      if (this.state.over) return [];
      if (this._hintPath.length && this.preview(this._hintPath).valid) return this._hintPath.slice();
      const path = [];
      const visited = new Uint8Array(COUNT);
      const visit = (index, node, length) => {
        if (visited[index]) return null;
        const letters = this.state.board[index].letter.toLowerCase();
        if (length + letters.length > HINT_LIMIT) return null;
        for (const letter of letters) {
          node = node[letter];
          if (!node) return null;
        }
        path.push(index);
        visited[index] = 1;
        if (node.$) return path.slice();
        for (const next of NEIGHBORS[index]) {
          const result = visit(next, node, length + letters.length);
          if (result) return result;
        }
        visited[index] = 0;
        path.pop();
        return null;
      };
      for (let index = 0; index < COUNT; index++) {
        const result = visit(index, this._trie, 0);
        if (result) {
          this._hintPath = result;
          return result.slice();
        }
      }
      return [];
    }

    _isIndex(index) {
      return Number.isInteger(index) && index >= 0 && index < COUNT;
    }

    _randomIndex(length) {
      return Math.min(length - 1, Math.max(0, Math.floor(this._random() * length) || 0));
    }

    _newTile() {
      const letter = LETTERS[this._randomIndex(LETTERS.length)];
      return { letter: letter === 'Q' ? 'QU' : letter, fire: false, bonus: false, id: this._nextId++ };
    }

    _collapse(path) {
      const removed = new Set(path);
      const refills = new Set();
      const board = this.state.board;
      for (let col = 0; col < SIZE; col++) {
        let write = COUNT - SIZE + col;
        for (let read = write; read >= 0; read -= SIZE) {
          if (!removed.has(read)) {
            board[write] = board[read];
            write -= SIZE;
          }
        }
        for (; write >= 0; write -= SIZE) {
          const tile = this._newTile();
          board[write] = tile;
          refills.add(tile.id);
        }
      }
      return refills;
    }

    _advanceFires() {
      const board = this.state.board;
      // Gravity can already have carried a fire into the bottom row.
      if (board.slice(COUNT - SIZE).some(tile => tile.fire)) {
        this.state.over = true;
        return;
      }
      for (let index = COUNT - SIZE - 1; index >= 0; index--) {
        if (!board[index].fire) continue;
        [board[index], board[index + SIZE]] = [board[index + SIZE], board[index]];
        if (index + SIZE >= COUNT - SIZE) this.state.over = true;
      }
    }

    _ensurePlayable() {
      if (!this.state.over && !this.findWord().length) this._seedWord();
    }

    _seedWord() {
      if (!this._seed) return;
      const letters = this._seed.match(/qu|[a-z]/g);
      const path = [];
      const used = new Uint8Array(COUNT);
      const visit = index => {
        if (used[index] || this.state.board[index].fire) return false;
        used[index] = 1;
        path.push(index);
        if (path.length === letters.length) return true;
        for (const next of NEIGHBORS[index]) {
          if (visit(next)) return true;
        }
        used[index] = 0;
        path.pop();
        return false;
      };
      for (let index = 0; index < COUNT; index++) {
        if (!visit(index)) continue;
        for (let i = 0; i < path.length; i++) this.state.board[path[i]].letter = letters[i].toUpperCase();
        this._hintPath = path;
        return;
      }
    }
  }

  if (typeof module === 'object' && module.exports) module.exports = BookwormEngine;
  if (typeof window !== 'undefined') window.BookwormEngine = BookwormEngine;
})();

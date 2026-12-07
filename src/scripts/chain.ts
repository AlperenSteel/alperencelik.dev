import { sha256 } from './sha256';

export const DIFFICULTY = '000';

export interface Block {
  i: number;
  prev: string;
  t: number;
  n: string;
  m: string;
  nonce: number;
  hash: string;
  c?: string;
  redacted?: boolean;
}

type Draft = Omit<Block, 'nonce' | 'hash'>;

export const contentHash = (b: Pick<Block, 'n' | 'm' | 'c' | 'redacted'>) =>
  b.redacted && b.c ? Promise.resolve(b.c) : sha256(`${b.n}\n${b.m}`);

const header = (b: Pick<Block, 'i' | 'prev' | 't'>, c: string, nonce: number) => `${b.i}|${b.prev}|${b.t}|${c}|${nonce}`;

export async function mine(draft: Draft, onProgress?: (nonce: number, hash: string) => void): Promise<Block> {
  const c = await contentHash(draft);
  let last = 0;
  for (let nonce = 0; ; nonce++) {
    const hash = await sha256(header(draft, c, nonce));
    if (hash.startsWith(DIFFICULTY)) return { ...draft, nonce, hash };
    const now = performance.now();
    if (onProgress && now - last > 45) {
      onProgress(nonce, hash);
      last = now;
      await new Promise(requestAnimationFrame);
    }
  }
}

export async function verifyBlock(chain: Block[], i: number): Promise<boolean> {
  const b = chain[i];
  const hash = await sha256(header(b, await contentHash(b), b.nonce));
  const linked = i === 0 ? /^0{64}$/.test(b.prev) : b.prev === chain[i - 1].hash && b.i === chain[i - 1].i + 1;
  return hash === b.hash && hash.startsWith(DIFFICULTY) && linked;
}

export class ConflictError extends Error {}
export class RejectedError extends Error {}
export class RateLimitedError extends Error {}

interface Store {
  load(): Promise<Block[]>;
  append(b: Block): Promise<Block>;
}

const GENESIS: Draft = { i: 0, prev: '0'.repeat(64), t: Date.parse('2026-12-01T09:00:00Z'), n: 'Yusuf Alperen Çelik', m: 'genesis' };

class LocalStore implements Store {
  private key = 'chain:v2';
  private read(): Block[] {
    try {
      const v = JSON.parse(localStorage.getItem(this.key) ?? '[]');
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }
  async load() {
    let chain = this.read();
    if (!chain.length) {
      chain = [await mine(GENESIS)];
      localStorage.setItem(this.key, JSON.stringify(chain));
    }
    return chain;
  }
  async append(b: Block) {
    const chain = await this.load();
    if (b.prev !== chain[chain.length - 1].hash) throw new ConflictError();
    chain.push(b);
    localStorage.setItem(this.key, JSON.stringify(chain));
    return b;
  }
}

class ApiStore implements Store {
  private base: string;
  constructor(base: string) {
    this.base = base;
  }
  async load() {
    const r = await fetch(`${this.base}/chain`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(60_000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as Block[];
  }
  async append(b: Block) {
    const { i, prev, t, n, m, nonce, hash } = b;
    const r = await fetch(`${this.base}/chain/blocks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ i, prev, t, n, m, nonce, hash }),
    });
    if (r.status === 409) throw new ConflictError();
    if (r.status === 422) throw new RejectedError();
    if (r.status === 429) throw new RateLimitedError();
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as Block;
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const short = (h: string) => `${h.slice(0, 8)}…${h.slice(-6)}`;
const MINE_KEY = 'chain:mine';

export function initChain() {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
  const form = $<HTMLFormElement>('chainForm');
  const list = $('chainList');
  if (!form || !list) return;

  const ui: Record<string, string> = JSON.parse($('chain-ui')!.textContent!);
  const tx = (k: string, n?: number) => ui[k].replace('{n}', String(n ?? ''));
  const lang = document.documentElement.lang;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const api = import.meta.env.PUBLIC_CHAIN_API?.replace(/\/$/, '');
  const store: Store = api ? new ApiStore(api) : new LocalStore();

  const msg = $<HTMLInputElement>('cMsg')!;
  const name = $<HTMLInputElement>('cName')!;
  const btn = $<HTMLButtonElement>('mineBtn')!;
  const miner = $('miner')!;
  const state = $('mState')!;
  const nonceEl = $('mNonce')!;
  const hashEl = $('mHash')!;
  const count = $('chainCount')!;

  let chain: Block[] = [];
  let busy = false;
  const mineSet = new Set<string>(JSON.parse(localStorage.getItem(MINE_KEY) ?? '[]'));
  const date = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'short' });

  function setState(kind: 'idle' | 'mining' | 'found' | 'error' | 'valid' | 'invalid', text?: string) {
    miner.classList.toggle('found', kind === 'found' || kind === 'valid');
    const icon = (id: string) => `<svg width="16" height="16" aria-hidden="true"><use href="#${id}"/></svg>`;
    state.innerHTML =
      kind === 'mining'
        ? `<span class="spin" aria-hidden="true"></span>${esc(ui.mining)}`
        : kind === 'found'
          ? icon('i-check') + esc(ui.found)
          : kind === 'valid'
            ? icon('i-shield') + esc(text!)
            : kind === 'error' || kind === 'invalid'
              ? `<span class="err">${esc(text!)}</span>`
              : esc(ui.idle);
  }

  function blockHTML(b: Block, isNew: boolean) {
    const genesis = b.i === 0;
    const text = genesis ? ui.genesis : b.redacted ? ui.redacted : b.m;
    return `<div class="blk-g${isNew ? ' new' : ''}">${genesis ? '' : '<span class="link" aria-hidden="true"><i></i><i></i></span>'}
      <article class="blk${genesis ? ' genesis' : ''}${mineSet.has(b.hash) ? ' mine' : ''}">
        <div class="top"><span class="idx num">#${b.i}${genesis ? ' Genesis' : ''}</span><span>${date.format(b.t)} <span class="ok" aria-hidden="true">✓</span></span></div>
        <p class="msg">${esc(text)}</p><div class="by">${esc(b.n || ui.anon)}</div>
        <div class="hashes"><span>hash</span><span><span class="z">${b.hash.slice(0, 3)}</span>${short(b.hash).slice(3)}</span><span>${esc(ui.prev)}</span><span>${short(b.prev)}</span></div>
      </article></div>`;
  }

  function render(animateLast = false) {
    list!.innerHTML = chain.map((b, i) => blockHTML(b, animateLast && i === chain.length - 1)).join('');
    count.textContent = tx('count', chain.length);
  }

  const lock = (on: boolean) => {
    busy = on;
    [msg, name, btn].forEach((el) => (el.disabled = on));
  };

  function showWaking() {
    list!.innerHTML = `<div class="waking" role="status"><span class="spin" aria-hidden="true"></span><div><b>${esc(ui.waking)}</b><p>${esc(ui.wakingNote)}</p></div></div>`;
  }

  async function load() {
    lock(true);
    const waking = api ? setTimeout(showWaking, 1200) : 0;
    const deadline = Date.now() + 120_000;
    try {
      for (;;) {
        try {
          chain = await store.load();
          break;
        } catch (err) {
          if (!api || Date.now() > deadline) throw err;
          showWaking();
          await new Promise((r) => setTimeout(r, 4000));
        }
      }
      render();
    } catch {
      list!.innerHTML = '';
      setState('error', ui.netErr);
    } finally {
      clearTimeout(waking);
      lock(false);
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy || !chain.length) return;
    const m = msg.value.trim();
    if (!m) {
      setState('error', ui.empty);
      msg.focus();
      return;
    }
    lock(true);
    setState('mining');
    const started = performance.now();
    try {
      for (let attempt = 0; ; attempt++) {
        const tip = chain[chain.length - 1];
        const block = await mine({ i: tip.i + 1, prev: tip.hash, t: Date.now(), n: name.value.trim(), m }, (nonce, h) => {
          nonceEl.textContent = nonce.toLocaleString(lang);
          hashEl.textContent = short(h);
        });
        await new Promise((r) => setTimeout(r, reduce ? 0 : Math.max(0, 1100 - (performance.now() - started))));
        nonceEl.textContent = block.nonce.toLocaleString(lang);
        hashEl.textContent = short(block.hash);
        try {
          const saved = await store.append(block);
          chain.push(saved);
          mineSet.add(saved.hash);
          localStorage.setItem(MINE_KEY, JSON.stringify([...mineSet]));
          break;
        } catch (err) {
          if (!(err instanceof ConflictError) || attempt >= 2) throw err;
          setState('error', ui.conflict);
          chain = await store.load();
          render();
          await new Promise((r) => setTimeout(r, reduce ? 0 : 900));
          setState('mining');
        }
      }
      setState('found');
      render(true);
      list!.scrollTo({ left: list!.scrollWidth, behavior: reduce ? 'auto' : 'smooth' });
      msg.value = '';
    } catch (err) {
      setState('error', err instanceof RejectedError ? ui.rejected : err instanceof RateLimitedError ? ui.rateLimited : ui.netErr);
    } finally {
      lock(false);
    }
  });

  $('verifyBtn')?.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    const els = [...list.querySelectorAll<HTMLElement>('.blk')];
    const links = els.map((el) => el.parentElement!.querySelector<HTMLElement>('.link'));
    els.forEach((el) => el.classList.remove('verified', 'bad'));
    links.forEach((l) => l?.classList.remove('on', 'bad'));
    const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    let bad = -1;
    for (let i = 0; i < chain.length; i++) {
      const ok = await verifyBlock(chain, i);
      list.scrollTo({ left: (els[i].parentElement as HTMLElement).offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
      if (links[i]) {
        links[i]!.classList.add(ok ? 'on' : 'bad');
        await wait(340);
      }
      if (!ok) {
        els[i].classList.add('bad');
        bad = i;
        break;
      }
      els[i].classList.add('verified');
      await wait(180);
    }
    if (bad < 0) setState('valid', tx('valid', chain.length));
    else setState('invalid', tx('invalid', bad));
    busy = false;
  });

  let drag: { x: number; left: number; id: number } | null = null;
  list.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || list.scrollWidth <= list.clientWidth) return;
    drag = { x: e.clientX, left: list.scrollLeft, id: e.pointerId };
  });
  list.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!list.classList.contains('dragging')) {
      if (Math.abs(dx) < 4) return;
      list.classList.add('dragging');
      list.setPointerCapture(drag.id);
    }
    list.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    drag = null;
    list.classList.remove('dragging');
  };
  list.addEventListener('pointerup', endDrag);
  list.addEventListener('pointercancel', endDrag);

  list.addEventListener('pointerover', (e) => {
    list.querySelectorAll('.link.hot').forEach((l) => l.classList.remove('hot'));
    (e.target as HTMLElement).closest('.blk-g')?.querySelector('.link')?.classList.add('hot');
  });
  list.addEventListener('pointerleave', () => list.querySelectorAll('.link.hot').forEach((l) => l.classList.remove('hot')));

  load();
}

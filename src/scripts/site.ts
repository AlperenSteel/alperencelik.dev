const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang = root.lang;
const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

byId('themeBtn')?.addEventListener('click', (e) => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  };
  if (!document.startViewTransition || reduce) return apply();
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theme-vt');
  const vt = document.startViewTransition(apply);
  vt.updateCallbackDone.catch(apply);
  vt.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
  vt.finished.catch(() => {}).finally(() => root.classList.remove('theme-vt'));
});

const seg = byId('seg');
seg?.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-l]');
  if (!a || a.dataset.l === seg.dataset.lang || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  seg.dataset.lang = a.dataset.l;
  const go = () => (location.href = a.pathname + location.hash);
  reduce ? go() : setTimeout(go, 160);
});

const nav = byId('nav');
const onScroll = () => nav?.classList.toggle('scrolled', scrollY > 12);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const ind = byId('ind');
const linksBox = byId('links');
if (ind && linksBox) {
  const links = [...linksBox.querySelectorAll<HTMLAnchorElement>('a')];
  const move = (a?: HTMLAnchorElement | null) => {
    a ??= linksBox.querySelector<HTMLAnchorElement>('a.on');
    if (!a) return void (ind.style.opacity = '0');
    ind.style.opacity = '1';
    ind.style.width = `${a.offsetWidth}px`;
    ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  links.forEach((a) => a.addEventListener('mouseenter', () => move(a)));
  linksBox.addEventListener('mouseleave', () => move());
  const setActive = (id: string | null) => {
    links.forEach((a) => a.classList.toggle('on', a.hash === `#${id}`));
    move();
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.classList.contains('hero') ? null : en.target.id)),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('.hero, main .sec[id]').forEach((s) => io.observe(s));
  addEventListener('resize', () => move());
}

const plist = byId('plist');
const pv = byId('preview');
if (plist) {
  plist.addEventListener('click', (e) => {
    const row = (e.target as HTMLElement).closest<HTMLButtonElement>('.p-row');
    if (!row) return;
    const open = row.parentElement!.classList.toggle('open');
    row.setAttribute('aria-expanded', String(open));
    if (open) pv?.classList.remove('show');
  });

  if (pv && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = 0, my = 0, px = 0, py = 0, raf = 0;
    const loop = () => {
      const k = reduce ? 1 : 0.16;
      px += (mx - px) * k;
      py += (my - py) * k;
      const tilt = Math.max(-6, Math.min(6, (mx - px) * 0.08));
      pv.style.transform = `translate(${px + 28}px, ${py - 104}px) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    plist.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      const li = (e.target as HTMLElement).closest<HTMLElement>('.p');
      if (!li || li.classList.contains('open')) return pv.classList.remove('show');
      if (!pv.classList.contains('show')) {
        px = mx;
        py = my;
      }
      pv.classList.add('show');
      pv.querySelectorAll<SVGElement>('svg').forEach((s) => s.classList.toggle('cur', s.dataset.k === li.dataset.art));
      if (!raf) loop();
    });
    plist.addEventListener('pointerleave', () => {
      pv.classList.remove('show');
      cancelAnimationFrame(raf);
      raf = 0;
    });
  }
}

document.querySelectorAll<HTMLButtonElement>('.copy').forEach((b) => {
  let timer = 0;
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
    } catch {
      location.href = `mailto:${b.dataset.copy}`;
      return;
    }
    const status = b.querySelector<HTMLElement>('[data-copy-status]');
    if (status) status.textContent = status.dataset.done!;
    b.classList.add('copied');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      b.classList.remove('copied');
      if (status) status.textContent = '';
    }, 1800);
  });
});

const clock = byId('clock');
if (clock) {
  const fmt = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
  const tick = () => {
    const now = new Date();
    clock.textContent = fmt.format(now);
    clock.setAttribute('datetime', now.toISOString());
  };
  tick();
  setInterval(tick, 15000);
}

const KEYS: Record<string, [string, number]> = {
  a: ['Do', 261.63], s: ['Re', 293.66], d: ['Mi', 329.63], f: ['Fa', 349.23],
  g: ['Sol', 392], h: ['La', 440], j: ['Si', 493.88], k: ['Do', 523.25],
};
const EN_NOTE: Record<string, string> = { Do: 'C', Re: 'D', Mi: 'E', Fa: 'F', Sol: 'G', La: 'A', Si: 'B' };
const toast = byId('toast');
let audio: AudioContext | undefined;
let toastTimer = 0;
addEventListener('keydown', (e) => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = (document.activeElement as HTMLElement | null)?.tagName ?? '';
  if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
  const key = KEYS[e.key.toLowerCase()];
  if (!key) return;
  audio ??= new AudioContext();
  const o = audio.createOscillator();
  const g = audio.createGain();
  const t0 = audio.currentTime;
  o.type = 'triangle';
  o.frequency.value = key[1];
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(0.22, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.2);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(t0 + 1.25);
  if (toast) {
    toast.textContent = `♪ ${lang === 'en' ? EN_NOTE[key[0]] : key[0]}`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 900);
  }
});

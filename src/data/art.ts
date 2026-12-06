const grid = (ys: number[], xs: number[]) =>
  `<g stroke="var(--line)" stroke-width="1">${ys.map((y) => `<path d="M0 ${y}H300"/>`).join('')}${xs
    .map((x) => `<path d="M${x} 0V200"/>`)
    .join('')}</g>`;

const BG = '<rect width="300" height="200" fill="var(--soft)"/>';
const FONT = `font-family="'Geist Variable', Geist, sans-serif"`;

const cryptleTiles = ['BLOCK', 'CHAIN', 'TOKEN']
  .map((w, r) =>
    [...w]
      .map((c, i) => {
        const hit = r === 0 || (r === 1 && i < 2) || (r === 2 && i === 1);
        const x = 58 + i * 38;
        const y = 36 + r * 44;
        const fill = r === 0 ? 'var(--accent)' : hit ? 'var(--accent-soft)' : 'var(--surface-2)';
        return `<rect x="${x}" y="${y}" width="32" height="36" rx="6" fill="${fill}" stroke="${r === 0 ? 'none' : 'var(--line)'}"/><text x="${x + 16}" y="${y + 24}" fill="${r === 0 ? 'var(--on-accent)' : 'var(--ink)'}" opacity="${r === 2 && !hit ? 0.35 : 1}">${c}</text>`;
      })
      .join(''),
  )
  .join('');

const pianoKeys =
  [0, 1, 2, 3, 4, 5, 6]
    .map((i) => `<rect x="${44 + i * 31}" y="78" width="28" height="92" rx="4" fill="${i === 2 ? 'var(--accent)' : 'var(--surface-2)'}" stroke="var(--ink)" stroke-width="1.5"/>`)
    .join('') +
  [0, 1, 3, 4, 5].map((i) => `<rect x="${64 + i * 31}" y="78" width="18" height="54" rx="3" fill="var(--ink)"/>`).join('');

export const ART: Record<string, string> = {
  wander: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}${grid([40, 80, 120, 160], [50, 100, 150, 200, 250])}<path d="M46 150 C90 150 90 70 140 80 S190 150 230 110 S250 50 262 44" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="46" cy="150" r="7" fill="var(--ink)"/><circle cx="140" cy="80" r="5" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><circle cx="230" cy="110" r="5" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><path d="M262 22c-8 0-13 6-13 13 0 9 13 21 13 21s13-12 13-21c0-7-5-13-13-13z" fill="var(--accent)"/><circle cx="262" cy="35" r="4" fill="var(--on-accent)"/></svg>`,
  cash: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}<path d="M30 160H270" stroke="var(--line)" stroke-width="1.5"/><path d="M30 130 L60 118 L90 124 L120 100 L150 108 L170 64 L190 96" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M190 96 L220 70 L250 72 L270 56 L270 92 L250 108 L220 98 Z" fill="var(--accent-soft)"/><path d="M190 96 L220 84 L250 90 L270 74" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="170" cy="64" r="12" fill="none" stroke="var(--alert)" stroke-width="2"/><circle cx="170" cy="64" r="4" fill="var(--alert)"/></svg>`,
  nace: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}<g fill="var(--line)"><rect x="30" y="52" width="110" height="9" rx="4.5"/><rect x="30" y="68" width="86" height="9" rx="4.5"/><rect x="30" y="96" width="120" height="9" rx="4.5"/><rect x="30" y="112" width="70" height="9" rx="4.5"/><rect x="30" y="140" width="100" height="9" rx="4.5"/></g><g fill="none" stroke="var(--ink)" stroke-width="1.5"><path d="M160 64 H200"/><path d="M160 108 H200"/><path d="M160 144 H200"/></g><g ${FONT} font-size="13" font-weight="600"><rect x="206" y="52" width="64" height="24" rx="6" fill="var(--accent)"/><text x="238" y="68.5" text-anchor="middle" fill="var(--on-accent)">62.01</text><rect x="206" y="96" width="64" height="24" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="238" y="112.5" text-anchor="middle" fill="var(--ink)">47.91</text><rect x="206" y="132" width="64" height="24" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="238" y="148.5" text-anchor="middle" fill="var(--ink)">56.10</text></g></svg>`,
  cryptle: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}<g ${FONT} font-size="17" font-weight="700" text-anchor="middle">${cryptleTiles}</g></svg>`,
  paytak: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}<path d="M50 50 C90 60 110 100 150 110" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M50 160 C90 150 110 116 150 110" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M150 110 C190 104 220 90 252 80" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="8" fill="var(--ink)"/><circle cx="50" cy="160" r="8" fill="var(--ink)"/><circle cx="150" cy="110" r="5.5" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><rect x="244" y="62" width="34" height="34" rx="8" fill="var(--accent)"/><path d="M252 83h18l-2.5-7h-13z" fill="var(--on-accent)"/></svg>`,
  piano: `<svg viewBox="0 0 300 200" aria-hidden="true">${BG}<path d="M40 52 Q58 30 76 52 T112 52 T148 52 T184 52 T220 52 T256 52" fill="none" stroke="var(--accent)" stroke-width="2.5"/>${pianoKeys}</svg>`,
};

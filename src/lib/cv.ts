import fs from 'node:fs';
import path from 'node:path';
import type { Lang } from '../i18n/ui';

export function cvLink(lang: Lang) {
  const file = [`cv-${lang}.pdf`, 'cv.pdf'].find((f) => fs.existsSync(path.join(process.cwd(), 'public', f)));
  if (!file) return undefined;
  const name = file === 'cv.pdf' ? 'Yusuf-Alperen-Celik-CV.pdf' : `Yusuf-Alperen-Celik-CV-${lang.toUpperCase()}.pdf`;
  return { href: `/${file}`, download: name };
}

export const LANGS = ['tr', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const HOME: Record<Lang, string> = { tr: '/', en: '/en/' };

type Skill = [group: string, items: string[]];
type Hobby = [icon: string, label: string];

const tr = {
  'meta.title': 'Yusuf Alperen Çelik · Backend geliştirici',
  'meta.desc':
    "Gebze Teknik Üniversitesi bilgisayar mühendisliği 4. Sınıf öğrencisiyim. Backend, blokzincir, ML & Deep Learning alanlarına ilgi duyuyorum; TÜBİTAK BİLGEM'de Aday Araştırmacı olarak görev alıyorum.",
  'skip': 'İçeriğe geç',
  'nav.about': 'Hakkımda',
  'nav.projects': 'Projeler',
  'nav.experience': 'Deneyim',
  'nav.chain': 'İmza zinciri',
  'nav.lang': 'Dil',
  'nav.theme': 'Temayı değiştir',
  'hero.status': 'İletişim açık.',
  'hero.focus': ['Backend', 'Blokzincir', 'ML & Deep Learning'] as string[],
  'hero.copy': 'E-postayı kopyala',
  'hero.copied': 'Kopyalandı',
  'hero.cv': "CV'yi indir",
  'fact.1': 'ETHIstanbul 2025 birincisi',
  'fact.2': 'TÜBİTAK BİLGEM Aday Araştırmacı',
  'fact.3': 'GTÜ Bilgisayar Mühendisliği 4. Sınıf (2027 mezuniyet, GNO 3.19/4.00)',
  'photo.ph': 'Fotoğrafın buraya gelecek',
  'now.label': 'Şu an',
  'now.text': 'Blokzincir Araştırması',
  'about.h': 'Hakkımda',
  'about.p1':
    "Yüksek ölçekli backend mimarileri, eşzamanlılık ve kriptografik doğrulama konularıyla uğraşmayı seviyorum. <strong>TÜBİTAK BİLGEM</strong>'deki ilk stajımda Agile metodolojisiyle geliştirilen büyük ölçekli bir projede full-stack geliştirme yaptım; <strong>Innova</strong>'da ise Spring Boot tabanlı backend servisleri üzerinde çalıştım. Şu an TÜBİTAK BİLGEM'de Bitcoin'in UTXO modeli, cüzdan mimarileri ve ECDSA ile Schnorr imzaları üzerine araştırmalar yürütüyorum.",
  'about.p2':
    "GTÜ Blockchain Kulübü'nde Aralık 2024'ten Eylül 2026'ya kadar başkan yardımcılığı yaptım, şimdi yeni yönetime mentorluk ediyorum. Bilgisayardan uzaktayken bunlarla vakit geçiriyorum:",
  'hobbies': [
    ['i-music', 'Piyano'],
    ['i-tennis', 'Tenis'],
    ['i-swim', 'Yüzme'],
    ['i-chef', 'Yeni tarifler'],
    ['i-plane', 'Maket Uçaklar'],
  ] as Hobby[],
  'skills': [
    ['Diller', ['Java', 'C', 'C++', 'JavaScript', 'TypeScript']],
    ['Backend', ['Spring Boot', 'Spring Security', 'JPA/Hibernate', 'Node.js', 'Express']],
    ['Veri ve ML', ['NLP', 'Metin sınıflandırma', 'Zaman serisi', 'Anomali tespiti']],
    ['Blokzincir', ['Solidity', 'Bitcoin', 'ECDSA', 'Schnorr']],
    ['Veritabanı ve araçlar', ['PostgreSQL', 'Git', 'Jira']],
  ] as Skill[],
  'projects.h': 'Projeler',
  'projects.p': 'Ayrıntılar için bir projeye tıkla.',
  'projects.code': 'Kaynak kodu',
  'xp.h': 'Deneyim',
  'xp.awards': 'Ödüller ve topluluk',
  'st.dev': 'Geliştiriliyor',
  'st.done': 'Tamamlandı',
  'st.win': 'Birincilik',
  'chain.h': 'İmza zinciri',
  'chain.p':
    "Bu ziyaretçi defteri küçük bir blokzincir. Mesajını yaz, bloğunu kaz ve zincire ekle; her blok bir öncekinin hash'ini taşır.",
  'chain.name': 'Adın (isteğe bağlı)',
  'chain.msg': 'Mesajın',
  'chain.mine': 'Bloğu kaz',
  'chain.nonce': 'Nonce',
  'chain.hash': 'Hash',
  'chain.diff': 'Zorluk',
  'chain.verify': 'Zinciri doğrula',
  'chain.note': 'İmzalar eklenmeden önce otomatik olarak kontrol edilir; uygunsuz mesajlar sonradan kaldırılabilir.',
  'foot.p1': 'Klavyende',
  'foot.p2': 'tuşlarına bas.',
  '404.h': 'Bu sayfa yok.',
  '404.p': 'Adres yanlış yazılmış ya da sayfa taşınmış olabilir.',
  '404.back': 'Ana sayfaya dön',
};

const en: typeof tr = {
  'meta.title': 'Yusuf Alperen Çelik · Backend developer',
  'meta.desc':
    "I'm a fourth-year computer engineering student at Gebze Technical University, interested in backend, blockchain, and ML & deep learning. I work as a Candidate Researcher at TÜBİTAK BİLGEM.",
  'skip': 'Skip to content',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.chain': 'Signature chain',
  'nav.lang': 'Language',
  'nav.theme': 'Toggle theme',
  'hero.status': 'Open to contact.',
  'hero.focus': ['Backend', 'Blockchain', 'ML & Deep Learning'],
  'hero.copy': 'Copy email',
  'hero.copied': 'Copied',
  'hero.cv': 'Download CV',
  'fact.1': 'ETHIstanbul 2025 winner',
  'fact.2': 'Candidate Researcher at TÜBİTAK BİLGEM',
  'fact.3': 'GTU Computer Engineering, 4th year (graduating 2027, GPA 3.19/4.00)',
  'photo.ph': 'Your photo goes here',
  'now.label': 'Now',
  'now.text': 'Blockchain research',
  'about.h': 'About',
  'about.p1': 
    "I enjoy working on large-scale backend architectures, concurrency and cryptographic verification. During my first internship at <strong>TÜBİTAK BİLGEM</strong>, I did full-stack development on a large-scale project built with Agile methodology; at <strong>Innova</strong>, I worked on Spring Boot-based backend services. I'm currently researching Bitcoin's UTXO model, wallet architectures, and ECDSA and Schnorr signatures at TÜBİTAK BİLGEM.",
  'about.p2':
    'I was vice president of the GTU Blockchain Club from December 2024 to September 2026 and now mentor the new board. Away from the keyboard, this is where my time goes:',
  'hobbies': [
    ['i-music', 'Piano'],
    ['i-tennis', 'Tennis'],
    ['i-swim', 'Swimming'],
    ['i-chef', 'New recipes'],
    ['i-plane', 'Model airplanes'],
  ],
  'skills': [
    ['Languages', ['Java', 'C', 'C++', 'JavaScript', 'TypeScript']],
    ['Backend', ['Spring Boot', 'Spring Security', 'JPA/Hibernate', 'Node.js', 'Express']],
    ['Data and ML', ['NLP', 'Text classification', 'Time series', 'Anomaly detection']],
    ['Blockchain', ['Solidity', 'Bitcoin', 'ECDSA', 'Schnorr']],
    ['Databases and tools', ['PostgreSQL', 'Git', 'Jira']],
  ],
  'projects.h': 'Projects',
  'projects.p': 'Click a project for details.',
  'projects.code': 'Source code',
  'xp.h': 'Experience',
  'xp.awards': 'Awards and community',
  'st.dev': 'In development',
  'st.done': 'Completed',
  'st.win': 'First place',
  'chain.h': 'Signature chain',
  'chain.p':
    'This guestbook is a tiny blockchain. Write a message, mine your block and add it to the chain; every block carries the hash of the one before it.',
  'chain.name': 'Your name (optional)',
  'chain.msg': 'Your message',
  'chain.mine': 'Mine block',
  'chain.nonce': 'Nonce',
  'chain.hash': 'Hash',
  'chain.diff': 'Difficulty',
  'chain.verify': 'Verify chain',
  'chain.note': 'Signatures are checked automatically before they are added; inappropriate messages may be removed later.',
  'foot.p1': 'Press',
  'foot.p2': 'on your keyboard.',
  '404.h': "This page doesn't exist.",
  '404.p': 'The address may be mistyped, or the page has moved.',
  '404.back': 'Back to the home page',
};

const UI = { tr, en };
export type Key = keyof typeof tr;

export function useT(lang: Lang) {
  return <K extends Key>(key: K): (typeof tr)[K] => UI[lang][key];
}

export const CHAIN_UI: Record<Lang, Record<string, string>> = {
  tr: {
    idle: 'Kazmaya hazır',
    mining: 'Kazılıyor',
    found: 'Blok bulundu',
    empty: 'Önce bir mesaj yaz.',
    valid: 'Zincir geçerli, {n} blok doğrulandı',
    invalid: '#{n} numaralı blok doğrulanamadı',
    count: '{n} blok',
    prev: 'önceki',
    anon: 'Anonim',
    genesis: 'Zincirin ilk bloğu. Hoş geldin, bir sonraki blok senin olabilir.',
    redacted: 'Bu mesaj kaldırıldı.',
    conflict: 'Bu arada başka biri imza attı; bloğun yeniden kazılıyor.',
    netErr: 'Zincire ulaşılamadı. Biraz sonra tekrar dene.',
    rejected: 'Bu mesaj kabul edilmedi. Link, küfür ve aşırı uzun mesajlar zincire eklenmez.',
    rateLimited: 'Kısa sürede çok fazla blok kazdın. Birkaç dakika sonra tekrar dene.',
    waking: 'Zincir başlatılıyor…',
    wakingNote: 'İmzalar, Spring Boot ile yazdığım bir sunucuda ve PostgreSQL veritabanında tutuluyor. Sunucu ziyaret olmayınca uykuya geçiyor; uyanması bir dakika kadar sürebilir.',
  },
  en: {
    idle: 'Ready to mine',
    mining: 'Mining',
    found: 'Block found',
    empty: 'Write a message first.',
    valid: 'Chain is valid, {n} blocks verified',
    invalid: 'Block #{n} failed verification',
    count: '{n} blocks',
    prev: 'prev',
    anon: 'Anonymous',
    genesis: 'The first block of the chain. Welcome, the next block could be yours.',
    redacted: 'This message was removed.',
    conflict: 'Someone signed in the meantime; re-mining your block.',
    netErr: "Couldn't reach the chain. Try again in a moment.",
    rejected: "This message was not accepted. Links, profanity and overly long messages aren't added to the chain.",
    rateLimited: "You've mined too many blocks in a short time. Try again in a few minutes.",
    waking: 'Starting the chain…',
    wakingNote: 'Signatures are stored by a Spring Boot service I wrote, backed by PostgreSQL. The server sleeps when there are no visitors, so waking it up can take about a minute.',
  },
};

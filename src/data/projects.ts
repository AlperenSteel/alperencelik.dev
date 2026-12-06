import type { Lang } from '../i18n/ui';

export type Status = 'dev' | 'done' | 'win';

interface Localized {
  name?: string;
  desc: string;
  bullets: string[];
  tags?: string[];
}

export interface Project {
  id: string;
  name: string;
  year: string;
  status: Status;
  tags: string[];
  repo?: string;
  tr: Localized;
  en: Localized;
}

export const PROJECTS: Project[] = [
  {
    id: 'wander',
    name: 'WanderLog',
    year: '2026',
    status: 'dev',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'PostGIS'],
    tr: {
      desc: "Seyahat rotası ve sosyal akış uygulamasının backend'i",
      bullets: [
        'Kullanıcı, gezi, rota, gönderi ve takip ilişkileri için PostgreSQL veri modeli.',
        'Rota ve yakındaki konum sorguları için PostGIS.',
        "Sosyal akış ve rota API'leri; sorgu performansı ve sayfalama ölçeğe göre tasarlandı.",
      ],
    },
    en: {
      desc: 'Backend for a travel route and social feed app',
      bullets: [
        'PostgreSQL data model for users, trips, routes, posts and follows.',
        'PostGIS for route and nearby-location queries.',
        'Feed and route APIs designed for query performance and pagination at scale.',
      ],
    },
  },
  {
    id: 'cash',
    name: 'Cash flow forecasting',
    year: '2026',
    status: 'dev',
    tags: ['Zaman serisi', 'Anomali tespiti', 'Açık bankacılık'],
    tr: {
      name: 'Nakit akışı tahmini',
      desc: 'Finansal verilerde tahmin ve anomali tespiti, bitirme projesi',
      bullets: [
        'Açık bankacılık senaryosunda nakit akışı tahmini.',
        'Şüpheli işlemler için anomali tespiti ve otomatik raporlama.',
        'Öğretim üyesi danışmanlığında üç kişilik ekip.',
      ],
    },
    en: {
      desc: 'Forecasting and anomaly detection on financial data, graduation project',
      bullets: [
        'Cash flow forecasting framed around an open banking use case.',
        'Anomaly detection for suspicious transactions, with automated reporting.',
        'Three-person team under faculty supervision.',
      ],
      tags: ['Time series', 'Anomaly detection', 'Open banking'],
    },
  },
  {
    id: 'nace',
    name: 'NACE classification',
    year: '2026',
    status: 'dev',
    tags: ['NLP', 'Metin sınıflandırma'],
    tr: {
      name: 'NACE sınıflandırma',
      desc: 'Serbest metinli faaliyet tanımlarını NACE kodlarına eşleyen NLP hattı',
      bullets: ['Metin ön işleme ve öznitelik çıkarımı.', 'Çok sınıflı sınıflandırma modelleri.'],
    },
    en: {
      desc: 'NLP pipeline mapping free-text business descriptions to NACE codes',
      bullets: ['Text preprocessing and feature extraction.', 'Multi-class classification models.'],
      tags: ['NLP', 'Text classification'],
    },
  },
  {
    id: 'cryptle',
    name: 'Cryptle',
    year: '2025',
    status: 'win',
    tags: ['Solidity', 'Polygon'],
    tr: {
      desc: 'Zincir üstünde doğrulanabilir sonuçları olan çok oyunculu kelime oyunu',
      bullets: ['ETHIstanbul 2025 birincisi.', 'Gerçek zamanlı çok oyunculu oyun; sonuçlar zincirde doğrulanabilir.'],
    },
    en: {
      desc: 'Real-time multiplayer word game with verifiable on-chain results',
      bullets: ['First place at ETHIstanbul 2025.', 'Real-time multiplayer play; results are verifiable on-chain.'],
    },
  },
  {
    id: 'paytak',
    name: 'PayTak',
    year: '2025',
    status: 'done',
    tags: ['Mobil uygulama', 'Akıllı kontrat', 'Node.js', 'Express', 'PostgreSQL'],
    tr: {
      desc: 'Öğrenciler için akıllı kontratlı, paylaşımlı taksi mobil uygulaması',
      bullets: [
        'Konum ve varış noktasına göre lobi kurma ve katılma.',
        'Ekip olarak mobil uygulamayı ve akıllı kontratları geliştirdik.',
        'Akıllı kontrat, lobiye katılan herkesten yolculuk öncesi depozito alıyor; yolculuğa gerçekten gelenlere geri ödüyor, gelmeyenlerin depozitosu iade edilmiyor.',
        'Node.js, Express ve PostgreSQL ile backend; UI/UX tasarımını da yönettim.',
      ],
    },
    en: {
      desc: 'Taxi-sharing mobile app for students, with smart contracts',
      bullets: [
        'Create or join lobbies by location and destination.',
        'As a team we built the mobile app and the smart contracts.',
        'The smart contract takes a deposit from everyone who joins a lobby, refunds those who actually show up for the ride and keeps the deposit of no-shows.',
        'Backend with Node.js, Express and PostgreSQL; also led the UI/UX design.',
      ],
      tags: ['Mobile app', 'Smart contracts', 'Node.js', 'Express', 'PostgreSQL'],
    },
  },
  {
    id: 'piano',
    name: 'Retro Piano',
    year: '2022',
    status: 'done',
    tags: ['C', 'Arduino'],
    tr: {
      desc: '10 seviyeli kulak eğitimi oyunu olan Arduino piyano',
      bullets: ['Durum makinesi mantığı ve düşük seviye G/Ç ile C.', 'Sayfanın altındaki piyano sürprizi buradan geliyor.'],
    },
    en: {
      desc: 'Arduino piano with a 10-level ear-training game',
      bullets: ['C with state-machine logic and low-level I/O.', 'The piano easter egg at the bottom of this page comes from here.'],
    },
  },
];

export function localize(p: Project, lang: Lang) {
  const L = p[lang];
  return {
    ...p,
    name: L.name ?? p.name,
    desc: L.desc,
    bullets: L.bullets,
    tags: L.tags ?? p.tags,
  };
}

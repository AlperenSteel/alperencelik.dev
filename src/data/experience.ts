import type { Lang } from '../i18n/ui';

export interface Role {
  dates: string;
  role: string;
  org: string;
  what: string;
}

export const EXPERIENCE: Record<Lang, Role[]> = {
  tr: [
    { dates: 'Ekim 2026 – Şimdi', role: 'Aday Araştırmacı (Yarı Zamanlı)', org: 'TÜBİTAK BİLGEM, Blokzincir Birimi', what: 'Bitcoin protokolü, UTXO modeli, HD cüzdanlar ve ECDSA/Schnorr imzaları üzerine araştırma.' },
    { dates: 'Ağustos – Eylül 2026', role: 'Backend Developer Intern', org: 'Innova', what: 'Spring Security ile JWT kimlik doğrulama, rol tabanlı yetkilendirme, DTO ve MapStruct, zamanlanmış işler.' },
    { dates: 'Aralık 2024 – Eylül 2026', role: 'Başkan Yardımcısı', org: 'GTÜ Blockchain Kulübü', what: 'Haftalık toplantılar ve teknik atölyeler; şimdi yeni yönetime mentor.' },
    { dates: 'Eylül 2024 – 2026 Başı', role: 'Yazılım Ekibi Üyesi', org: 'GTÜ Blockchain Kulübü', what: 'Hackathonlarda proje geliştirdim, akıllı kontratlar yazdım ve teknik atölyelere katıldım.' },
    { dates: 'Ağustos – Eylül 2025', role: 'Full Stack Developer Intern', org: 'TÜBİTAK BİLGEM', what: "Spring Boot katmanlı mimari, JPA/Hibernate; React bileşenlerini REST API'lere bağlama." },
    { dates: 'Şubat – Haziran 2025', role: 'Programlama Lab Asistanı', org: 'Gebze Teknik Üniversitesi', what: 'Birinci sınıflara C laboratuvarları, rapor değerlendirme ve geri bildirim.' },
  ],
  en: [
    { dates: 'Oct 2026 – Now', role: 'Candidate Researcher (Part-Time)', org: 'TÜBİTAK BİLGEM, Blockchain Unit', what: 'Research on the Bitcoin protocol, the UTXO model, HD wallets and ECDSA/Schnorr signatures.' },
    { dates: 'Aug – Sep 2026', role: 'Backend Developer Intern', org: 'Innova', what: 'JWT authentication with Spring Security, role-based authorization, DTOs and MapStruct, scheduled jobs.' },
    { dates: 'Dec 2024 – Sep 2026', role: 'Vice President', org: 'GTU Blockchain Club', what: 'Weekly meetings and technical workshops; now mentoring the new board.' },
    { dates: 'Sep 2024 – Early 2026', role: 'Software Team Member', org: 'GTU Blockchain Club', what: 'Built projects at hackathons, wrote smart contracts and took part in technical workshops.' },
    { dates: 'Aug – Sep 2025', role: 'Full Stack Developer Intern', org: 'TÜBİTAK BİLGEM', what: 'Spring Boot layered architecture, JPA/Hibernate; wiring React components to REST APIs.' },
    { dates: 'Feb – Jun 2025', role: 'Programming Lab Assistant', org: 'Gebze Technical University', what: 'C labs for first-year students, grading reports and giving feedback.' },
  ],
};

export interface Award {
  kind: string;
  icon?: string;
  title: string;
  detail: string;
}

export const AWARDS: Record<Lang, Award[]> = {
  tr: [
    { kind: 'Birincilik', title: 'ETHIstanbul 2025', detail: 'Cryptle, zincir üstü çok oyunculu kelime oyunu' },
    { kind: 'Ödül Havuzu Kazananı', title: 'ETHGlobal Prague 2025', detail: 'ETHRome 2025’e de katıldık; projeler ChronoTrade ve BitBrawlers' },
    { kind: 'Konferans Daveti', title: 'TUM Blockchain Club 2025', detail: 'Münih Teknik Üniversitesi blokzincir kulübünün davetiyle konferansa üç kişilik delegasyonla katıldık', icon: 'i-plane' },
  ],
  en: [
    { kind: 'First Place', title: 'ETHIstanbul 2025', detail: 'Cryptle, an on-chain multiplayer word game' },
    { kind: 'Prize Pool Winner', title: 'ETHGlobal Prague 2025', detail: 'Also took part in ETHRome 2025; projects ChronoTrade and BitBrawlers' },
    { kind: 'Conference Invitation', title: 'TUM Blockchain Club 2025', detail: "Attended the Technical University of Munich blockchain club's conference by invitation, as a three-person delegation", icon: 'i-plane' },
  ],
};

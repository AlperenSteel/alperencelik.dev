# Yusuf Alperen Çelik · portfolyo

Astro 7 ile statik site. Türkçe `/`, İngilizce `/en/` adresinde.

## Çalıştırma

Node 22.23.4 veya üstü gerekir (`.nvmrc`). Homebrew ile kurulan Node'u kullanmak için terminalde:

```sh
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"   # kalıcı olsun istersen ~/.zshrc'ye ekle
npm install
npm run dev       # http://localhost:4321, değişiklikleri anında gösterir
npm run build     # tip kontrolü + dist/ klasörüne derleme
npm run preview   # derlenmiş siteyi yerelde açar
```

## Senin eklemen gerekenler

| Ne | Nereye | Not |
| --- | --- | --- |
| Fotoğraf | `src/assets/foto/` içine tek bir jpg/png/webp | Astro boyutlandırıp optimize eder. Yoksa yer tutucu görünür. |
| Logo | `src/assets/logo.jpg` (kare) | Üst bardaki küçük resim. Aynı adla değiştirmen yeterli. |
| CV | `public/cv-tr.pdf` ve `public/cv-en.pdf` (ya da tek `public/cv.pdf`) | Üst bardaki "CV" butonu buradan indirir; dosya yoksa buton hiç çıkmaz. Telefon numarasız sürüm koy (şu anki `cv.pdf` numarasız). |
| Alan adı | `astro.config.mjs` içindeki `SITE` | canonical, hreflang, sitemap ve robots.txt buradan üretilir. |
| Proje linkleri | `src/data/projects.ts` içinde her projeye `repo: 'https://github.com/...'` | Eklenen projede "Kaynak kodu" linki çıkar. |

## Nerede ne var

```
src/
  config.ts            ad, e-posta, GitHub, LinkedIn
  i18n/ui.ts           bütün TR/EN metinler
  data/                projeler, deneyim, ödüller, proje çizimleri
  components/          sayfa bölümleri (Hero, About, Projects, Experience, Chain, Contact…)
  scripts/site.ts      tema, gezinme, proje önizlemesi, kopyalama, saat, piyano
  scripts/chain.ts     İmza zinciri: kazma, doğrulama, depolama
  scripts/sha256.ts    SHA-256 (crypto.subtle yoksa saf JS yedeği)
  styles/global.css    bütün stiller; renkler en üstteki değişkenlerde
public/                favicon, CV
```

## İmza zinciri

Her blok `sha256("i|prev|t|c|nonce")` ile kazılır; hash `000` ile başlayana kadar `nonce` artar.
`c = sha256("ad\nmesaj")`. Hash mesajın kendisini değil özetini kapsadığı için moderasyonda bir mesaj
kaldırılsa bile (`redacted: true`, sunucu `c`'yi gönderir) zincir doğrulanabilir kalır.

`PUBLIC_CHAIN_API` boşsa zincir ziyaretçinin tarayıcısında (localStorage) tutulur; herkes yalnızca
kendi zincirini görür. Gerçek, ortak zincir için backend ayrı bir depoda: [AlperenSteel/chain-api](https://github.com/AlperenSteel/chain-api)
(Spring Boot + PostgreSQL); sözleşme, doğrulama kuralları, moderasyon ve yayına alma adımları onun README'sinde. Backend yayına alınınca
sitenin derleme ayarlarına `PUBLIC_CHAIN_API=https://api.alperencelik.dev` ekle (`.env.example`'a bak).

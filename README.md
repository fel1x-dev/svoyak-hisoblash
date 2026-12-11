# Bilimdonlar oʻyini hisobi — Cloudflare Pages + D1

Tuzilma: `public/` (sayt), `functions/` (API), `schema.sql` (baza jadvali).

## Joylash
1. Ushbu papkani GitHub repozitoriyaga yuklang (`public`, `functions`, `schema.sql` repozitoriya ildizida boʻlsin).
2. Cloudflare → **Workers & Pages** → Create → **Pages** → Connect to Git → repozitoriyani tanlang.
   Build command: boʻsh. **Build output directory: `public`**. Deploy.
3. **Storage & Databases → D1** → Create database (masalan `bilimdonlar`) → **Console** boʻlimida `schema.sql` mazmunini qoʻyib Execute qiling.
4. Pages loyihasi → **Settings → Bindings → Add → D1 database**: Variable name **`DB`**, yaratgan bazangizni tanlang.
5. Pages loyihasi → **Settings → Variables and Secrets → Add**: nomi **`ADMIN_PASSWORD`**, qiymati — oʻzingiz tanlagan parol (Secret sifatida).
6. **Deployments** boʻlimida oxirgi deployni qayta ishga tushiring (Retry), sozlamalar kuchga kirishi uchun.

## Ishlatish
- Boshlovchi: saytda “🔑 Boshlovchi kirishi” → parol. Faqat u oʻyin yaratadi va ball qoʻyadi.
- Kuzatuvchilar parolsiz kiradi: “🔴 Joriy oʻyinlar” → “Kuzatish”. Sahifa har 5 soniyada oʻzi yangilanadi.
- Boshlovchi oʻyin sahifasida “Kuzatuv havolasi” chiqadi; uni yuborsangiz, kuzatuvchi toʻgʻri oʻsha oʻyinga kiradi.

## Eslatma
Bepul tarifda Functions soʻrovlari kuniga 100 000 ta bilan cheklangan. Har bir kuzatuvchi soatiga ≈720 ta soʻrov yuboradi, ya’ni ~100 kuzatuvchi bir necha soat kuzatsa limit tugashi mumkin. Kerak boʻlsa `public/index.html` dagi `setInterval(poll,5000)` ni kattaroq qiling.

# Bilimdonlar oʻyini hisobi

Oddiy statik sayt (bitta `index.html`). Build yoki framework kerak emas.
Ma’lumotlar brauzerning localStorage xotirasida saqlanadi.

## Vercelga joylash

### 1-usul: Vercel CLI
```
npm i -g vercel
cd bilimdonlar-vercel
vercel          # birinchi marta: sozlamalarga Enter bosing
vercel --prod   # ishchi (production) manzilga chiqarish
```

### 2-usul: GitHub orqali
1. Ushbu papkani yangi GitHub repozitoriyaga yuklang.
2. vercel.com → Add New → Project → repozitoriyani tanlang.
3. Framework Preset: **Other**. Build Command va Output Directory boʻsh qoldiriladi.
4. Deploy tugmasini bosing.

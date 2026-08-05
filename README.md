# Nova — AI LMS

Sun'iy intellekt yordamida ishlaydigan zamonaviy o'quv platformasi. React + Vite + Tailwind + GSAP + Three.js asosida qurilgan, o'quvchi va admin panellari alohida ishlab chiqilgan.

## Imkoniyatlar

- **Video Course** — kurslar katalogi, video dars pleyeri, mavzu ro'yxati va progress
- **Quiz** — interaktiv test tizimi, natija va tahlil
- **Certificate** — yakunlangan kurslar uchun yuklab olinadigan sertifikat
- **AI Teacher** — kursga oid savol-javob uchun AI yordamchi (demo rejim)
- **AI Chat** — umumiy AI yordamchi chat
- **Homework** — uy vazifalarini topshirish va kuzatish
- **Live Lessons** — jonli darslar jadvali
- **Progress Analytics** — grafik va statistikalar orqali shaxsiy va platforma darajasidagi tahlil
- To'liq alohida **Admin panel** (kurslar, o'quvchilar, testlar, vazifalar, jonli darslar, analitika boshqaruvi)
- **Dark / Light mode**, to'liq **responsiv dizayn**, GSAP va Three.js asosidagi 3D/scroll animatsiyalar

## Ishga tushirish

```bash
npm install
npm run dev
```

So'ngra brauzerda `http://localhost:5173` manzilini oching.

Production build uchun:

```bash
npm run build
npm run preview
```

## Kirish

- Bosh sahifadan **"O'quvchi sifatida kirish"** — `/app` (o'quvchi paneli)
- Bosh sahifadan **"Admin sifatida kirish"** — `/admin` (admin paneli)

Bu demo versiya bo'lib, barcha ma'lumotlar (`src/data/mockData.js`) frontendda saqlanadi — real backend yoki autentifikatsiya ulanmagan. AI Teacher / AI Chat javoblari demo rejimda simulyatsiya qilinadi; haqiqiy AI API bilan bog'lash uchun bu komponentlarga backend proxy orqali so'rov qo'shishingiz mumkin.

## Texnologiyalar

React 18 · React Router · Tailwind CSS · GSAP (ScrollTrigger) · Three.js · Recharts · Lucide Icons

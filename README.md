# Xarajat Bot

Telegram orqali shaxsiy moliyani boshqarish uchun yozilgan ko‘p foydalanuvchili bot. Har bir foydalanuvchining kirimlari, xarajatlari, qarzlari va hisobotlari alohida saqlanadi.

## Imkoniyatlar

- 💰 Kirimlarni saqlash
- 💸 Xarajatlarni saqlash
- 🤝 Berilgan va olingan qarzlarni boshqarish
- 💵 Qarzlarni qisman yoki to‘liq yopish
- 📒 Operatsiyalar tarixini ko‘rish va o‘chirish
- 📊 Bugungi, oylik va umumiy hisobotlar
- 💳 Jami kirim, xarajat va sof balans
- 👤 Shaxsiy profil va moliyaviy ko‘rsatkichlar
- 📅 Barcha yozuvlarda Toshkent vaqti bo‘yicha sana
- 🔐 Har bir foydalanuvchi ma’lumotlarini alohida saqlash

## Texnologiyalar

- Node.js
- TypeScript
- grammY
- Prisma ORM
- SQLite
- better-sqlite3

## Talablar

- Node.js 22 yoki undan yangi versiya
- Telegram bot tokeni

Bot tokenini [@BotFather](https://t.me/BotFather) orqali olish mumkin.

## O‘rnatish

Repository papkasiga o‘ting va dependency’larni o‘rnating:

```bash
npm install
```

`.env.example` asosida `.env` faylini yarating:

```env
BOT_TOKEN=telegram_bot_token
DATABASE_URL=file:./prisma/dev.db
```

`BOT_TOKEN` qiymatini BotFather bergan haqiqiy token bilan almashtiring.

Prisma Client’ni generatsiya qiling:

```bash
npm run db:generate
```

Migratsiyalarni bazaga qo‘llang:

```bash
npm run db:migrate
```

## Ishga tushirish

Development rejimi:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## NPM buyruqlari

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Botni watch rejimida ishga tushiradi |
| `npm run typecheck` | TypeScript turlarini tekshiradi |
| `npm run build` | Loyihani `dist` papkasiga build qiladi |
| `npm start` | Build qilingan botni ishga tushiradi |
| `npm run db:generate` | Prisma Client’ni generatsiya qiladi |
| `npm run db:migrate` | Database migratsiyasini yaratadi va qo‘llaydi |
| `npm run db:studio` | Prisma Studio interfeysini ochadi |

## Bot buyruqlari

| Buyruq | Tavsifi |
| --- | --- |
| `/start` | Asosiy menyuni ochadi |
| `/profile` | Shaxsiy profilni ko‘rsatadi |
| `/help` | Foydalanish bo‘yicha yordam beradi |
| `/cancel` | Joriy kiritish amalini bekor qiladi |
| `/myid` | Telegram ID raqamini ko‘rsatadi |

## Ma’lumot kiritish

Kirim yoki xarajat tugmasini bosgandan keyin summa va izoh yoziladi:

```text
5000000 oylik
45000 tushlik
```

Qarz berish yoki olishda shaxs nomi va summa yoziladi:

```text
Akmal 200000
Anvar 1000000
```

Qarz to‘lash uchun menyudan `💵 Qarz to‘lash` tanlanadi, ochiq qarz tugmasi bosiladi va faqat to‘lov summasi yuboriladi:

```text
50000
```

## Ma’lumotlar xavfsizligi

- Bot faqat shaxsiy Telegram chatlarida ishlaydi.
- Foydalanuvchi `telegramId` orqali aniqlanadi.
- Profil, hisobot, operatsiya va qarz so‘rovlari joriy foydalanuvchining ichki `userId` qiymati bilan filtrlanadi.
- Boshqa foydalanuvchining operatsiyasini o‘chirish yoki qarzini to‘lash mumkin emas.
- `.env` va lokal SQLite database Git’ga qo‘shilmaydi.

## Loyiha tuzilmasi

```text
src/
├── bot/
│   ├── commands/       Telegram buyruqlari
│   ├── handlers/       Menyu va xabar handlerlari
│   ├── keyboards/      Reply va inline tugmalar
│   ├── middlewares/    Chat, foydalanuvchi va session tekshiruvlari
│   └── sessions/       Foydalanuvchi dialog holati
├── config/             Environment va bot konfiguratsiyasi
├── database/           Prisma Client ulanishi
├── modules/
│   ├── transaction/    Kirim va xarajatlar
│   ├── debt/           Qarzlar va to‘lovlar
│   ├── report/         Moliyaviy hisobotlar
│   └── user/           Foydalanuvchi profili
├── utils/              Summa va sana formatterlari
├── app.ts              Botni sozlash va ishga tushirish
└── index.ts            Ilova kirish nuqtasi

prisma/
├── migrations/         Database migratsiyalari
└── schema.prisma       Prisma modellari
```

## Database modellari

- `User` — Telegram foydalanuvchisi
- `Transaction` — kirim yoki xarajat
- `Debt` — berilgan yoki olingan qarz
- `DebtPayment` — qarz bo‘yicha qisman yoki to‘liq to‘lov

Operatsiyalar o‘chirilganda bazadan butunlay olib tashlanmaydi. `deletedAt` orqali soft delete qilinadi va hisobotlarda hisobga olinmaydi.

## Tekshirish

O‘zgarishlardan keyin quyidagi buyruqlarni bajarish tavsiya etiladi:

```bash
npm run typecheck
npm run build
npx prisma validate
npx prisma migrate status
```

## Litsenziya

ISC

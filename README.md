# belajar-vibe-coding

Fondasi project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.sh/) (v1.x)
- MySQL Server

## Instalasi & Konfigurasi
1. Install dependencies:
   ```bash
   bun install
   ```
2. Salin `.env.example` menjadi `.env` dan sesuaikan kredensial MySQL serta port server:
   ```bash
   cp .env.example .env
   ```

## Menjalankan Server
- Mode development (auto-reload):
  ```bash
  bun run dev
  ```
- Mode production:
  ```bash
  bun run start
  ```

Endpoint yang tersedia:
- `GET /` — status dasar server
- `GET /health` — status server dan pengecekan koneksi MySQL

## Perintah Database (Drizzle Kit)
- Generate file migrasi dari schema:
  ```bash
  bun run db:generate
  ```
- Terapkan migrasi ke database:
  ```bash
  bun run db:migrate
  ```
- Push schema langsung ke database (development):
  ```bash
  bun run db:push
  ```
- Buka Drizzle Studio:
  ```bash
  bun run db:studio
  ```

## Typecheck
```bash
bun run typecheck
```

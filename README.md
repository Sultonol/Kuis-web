# Simple Quiz App - Starter React

Ini adalah starter project React untuk latihan membuat aplikasi kuis sederhana.
Project ini belum dibuat sebagai final submission. Masih ada beberapa TODO yang perlu kamu lengkapi sendiri supaya kamu memahami kodenya.

## Cara menjalankan

```bash
npm install
npm run dev
```

## Fitur yang sudah ada

- Halaman login sederhana
- Halaman kuis
- Satu halaman menampilkan satu soal
- Setelah memilih jawaban, pindah ke soal berikutnya
- Timer sederhana
- Halaman hasil
- Tombol ulangi kuis dan logout

## Bagian yang perlu kamu kerjakan sendiri

### 1. Mengambil soal dari API Open Trivia DB

Buka file:

```text
src/pages/Quiz.jsx
```

Cari bagian TODO 1. Kamu perlu membuat function `getQuestions()` menggunakan `fetch()`.

Endpoint contoh:

```text
https://opentdb.com/api.php?amount=10&type=multiple
```

Yang perlu dilakukan:

- Ambil data dari API
- Gabungkan `incorrect_answers` dan `correct_answer`
- Acak pilihan jawaban
- Simpan ke state `questions`

### 2. Resume kuis dengan localStorage

Cari bagian TODO 2 di file `Quiz.jsx`.

Yang perlu disimpan:

- questions
- currentNumber
- correct
- wrong
- answered
- timeLeft

Nama key yang bisa dipakai:

```text
quizProgress
```

Saat aplikasi dibuka ulang, cek apakah `quizProgress` ada. Jika ada, gunakan data tersebut untuk melanjutkan kuis.

## Saran untuk video demo Loom

Jelaskan dengan urutan ini:

1. Login
2. Halaman kuis
3. Jumlah soal dan jumlah dijawab
4. Timer
5. Satu soal per halaman
6. Hasil pengerjaan
7. Bagian localStorage atau resume yang kamu tambahkan
8. Github repository

## Catatan

Gunakan project ini sebagai bahan belajar. Jangan langsung submit tanpa memahami dan melengkapi bagian TODO.

# PRD: Habit Streak Counter

**Status:** Approved for Development
**Owner:** Hilmy Zaky (Product Manager)
**Target Phase:** Playground v1.1
**Last Updated:** 2026-11-28

---

## 1. Problem Statement
Saat ini, pengguna bisa mencentang habit, namun tidak ada *sense of progress* jangka panjang. Habit Tracker terasa seperti *to-do list* harian, bukan alat pembangun kebiasaan (habit builder). Kita butuh metrik visual yang memotivasi pengguna untuk kembali setiap hari.

## 2. Objective & Success Metrics
*   **Objective:** Meningkatkan retensi harian pengguna Playground dengan memberikan *feedback* visual atas konsistensi mereka.
*   **Success Metric (Product):** Peningkatan rata-rata habit yang dicentang per hari.
*   **Success Metric (UX):** Pengguna bisa langsung mengerti "seberapa konsisten" mereka hanya dengan melihat UI tanpa perlu membaca teks panjang.

## 3. Scope
### In-Scope
*   Perhitungan streak **per habit** (bukan global).
*   Logika reset jika bolong sehari.
*   Indikator visual *progress bar* atau angka di UI.
*   State untuk pengguna baru (0 hari).

### Out-of-Scope (Untuk saat ini)
*   Sistem notifikasi (push/email).
*   *Badges* atau *rewards* khusus.
*   *Global streak* (streak gabungan semua habit).

## 4. Logic & Business Rules (Engineering Spec)
Data habit saat ini: `{ id, text, completed }`. Kita perlu menambahkan field:
*   `streak` (integer, default: 0)
*   `lastCompletedDate` (string: `YYYY-MM-DD`, default: null)

### 4 Aturan Skenario (Saat User Mencentang Habit):
1.  **Skenario 1 (Baru Pertama Kali):** `lastCompletedDate` null. Streak jadi **1**.
2.  **Skenario 2 (Lanjut Hari Ini):** `lastCompletedDate` == hari ini. Tidak ada perubahan streak (mencegah *double count*).
3.  **Skenario 3 (Lanjut Kemarin):** `lastCompletedDate` == kemarin. Streak **+1**.
4.  **Skenario 4 (Bolong/Missed):** `lastCompletedDate` < kemarin (lebih dari 1 hari lalu). Streak **reset ke 1**.

### 4 Aturan UI (Saat User Membuka Web / Belum Centang):
1.  **User Baru:** Tampilkan teks **"0 days"** (sebagai call-to-action agar mereka memulai).
2.  **User Punya Streak (Belum Centang Hari Ini):** Tampilkan streak lama (misal: "5 days"). Jangan reset di tampilan sebelum hari berganti (user punya waktu sampai jam 23:59).
3.  **User Sudah Centang Hari Ini:** Tampilkan streak terbaru yang sudah bertambah.
4.  **Jika Streak Hangus (Buka web kemarin bolong):** Tampilkan "0 days" (karena belum nyentang hari ini), tapi jika hari ini nyentang, jadi "1 day".

## 5. UI/UX Guidelines
*   **Gaya:** Tetap *anti-slop*, minimalis, sesuai tema website.
*   **Placement:** Tampilkan di area `habit-actions` (kanan, sebelum tombol Edit/Delete) atau di bawah teks habit.
*   **Visual:** Gunakan komponen **Progress Bar** tipis atau teks kecil dengan aksen warna `--accent` (Cyan).
*   **Copywriting:** Gunakan format angka + teks kecil (e.g., `🔥 5 days` atau `5-day streak`).

---
**Approved by:** Hilmy Zaky
**Next Step:** Implementasi State Management & UI di `HabitTracker.jsx`.

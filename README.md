# Fahri Awaludin — Interactive Cybersecurity Web CV

Website profil & CV interaktif berbasis static HTML/CSS/JavaScript (tanpa build step) sehingga dapat langsung dipublikasikan melalui **GitHub Pages** dan diakses dari perangkat mana pun.

## Fitur Utama

- **Modern Cybersecurity Dark + Light Mode**: Tema gelap default yang elegan dengan tombol toggle ke mode terang (tersimpan otomatis di browser).
- **Bilingual (EN / ID)**: Tombol pindah bahasa instan Inggris (default sesuai CV) & Indonesia.
- **Filter Interaktif**: Filter tanggung jawab pengalaman berdasarkan domain (*VAPT & Offensive*, *Vulnerability Mgmt*, *DevSecOps & Lab*, *GRC & Infrastructure*) serta pencarian cepat pada *Technical Proficiencies*.
- **Print / Save as PDF**: Dilengkapi stylesheet `@media print` agar perekrut dapat mencetak atau menyimpan CV ke PDF dengan tampilan rapi di kertas putih A4.
- **Privasi Terjaga**: Menampilkan Email, LinkedIn, GitHub, link Sertifikat, dan tombol WhatsApp ke nomor utama saja.
- **Sinkronisasi GitHub**: Menampilkan tautan profil dan daftar repositori publik terbaru secara otomatis dari GitHub API.

---

## Cara Update Berkala

### 1. Ganti / Tambah Foto Profil
1. Simpan file foto Anda di folder `assets/` dengan nama **`profile.jpg`** (`assets/profile.jpg`).
2. Commit dan push ke GitHub:
   ```bash
   git add assets/profile.jpg
   git commit -m "Update foto profil"
   git push
   ```
> Jika `assets/profile.jpg` belum ada, website otomatis menampilkan monogram **FA** yang profesional (atau Anda dapat mengaktifkan avatar GitHub dengan mengubah `useGitHubAvatarFallback: true` di `data/profile.js`).

### 2. Update Isi CV (Pengalaman, Sertifikat, Keahlian, atau Username GitHub)
Semua data CV tersimpan rapi dalam satu file: **`data/profile.js`**.
Cukup edit bagian `meta` (email, username GitHub, link sertifikat) atau `content.en` & `content.id`, lalu push ke GitHub.

### 3. Mengaktifkan GitHub Pages (Akses Publik)
1. Pastikan seluruh file sudah di-push ke branch `main` repository GitHub Anda.
2. Buka **Settings → Pages** di repository GitHub Anda.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Dalam 1–2 menit, website CV Anda akan aktif di URL GitHub Pages (`https://<username>.github.io/` atau `https://<username>.github.io/<nama-repo>/`).

# Folder Foto Profil & Aset

Untuk mengganti atau memperbarui foto profil secara berkala di Website CV Anda:

1. Siapkan foto terbaik Anda (rasio kotak 1:1 disarankan, misal 500x500 px).
2. Simpan file foto di folder ini dengan nama: **`profile.jpg`** (sehingga path-nya menjadi `assets/profile.jpg`).
3. Jalankan perintah Git berikut untuk memublikasikannya:
   ```bash
   git add assets/profile.jpg
   git commit -m "Update foto profil"
   git push
   ```

> Jika `assets/profile.jpg` belum diisi, website akan otomatis menampilkan monogram elegan **FA** agar tetap profesional. Anda juga dapat mengaktifkan avatar GitHub lewat opsi `useGitHubAvatarFallback: true` di `data/profile.js`.

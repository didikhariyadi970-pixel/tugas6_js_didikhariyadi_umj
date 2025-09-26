// main.mjs
import { index, store, destroy } from "./controller.mjs";

// Tambahkan 2 data baru
store({
  nama: 'cahya',
  umur: 18,
  alamat: 'sunter',
  email: 'cahya11@gmail.com'
});

store({
  nama: 'septi',
  umur: 31,
  alamat: 'bekasi',
  email: 'septi99@gmail.com'
});

// Tampilkan data setelah penambahan
index();

// Hapus satu data terakhir
destroy();

// Tampilkan data setelah penghapusan
index();

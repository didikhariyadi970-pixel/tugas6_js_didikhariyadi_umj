// controller.mjs
import users from "./data.mjs";

// Tampilkan semua data
const index = () => {
  console.log("=== Data User ===");
  users.map((user, i) => {
    console.log(`${i + 1}. Nama: ${user.nama}, Umur: ${user.umur}, Alamat: ${user.alamat}, Email: ${user.email}`);
  });
};

// Tambah data baru
const store = (user) => {
  users.push(user);
  console.log("Data baru berhasil ditambahkan!");
};

// Hapus data terakhir
const destroy = () => {
  users.pop();
  console.log("Data terakhir berhasil dihapus!");
};

export { index, store, destroy };

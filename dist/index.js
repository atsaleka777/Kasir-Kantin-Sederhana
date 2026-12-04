"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// Program Kasir Kantin Sederhana
const readline = __importStar(require("readline"));
// Membuat input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Fungsi input
function input(tanya) {
    return new Promise((resolve) => {
        rl.question(tanya, resolve);
    });
}
// Penyimpanan array transaksi
let daftarTransaksi = [];
let idBerikutnya = 1;
// Fungsi Create: Transaksi baru (pondasi kasir UTS)
async function tambahTransaksi() {
    const nama = await input("Nama pembeli: ");
    console.log("\n=== MENU KANTIN ===");
    console.log("1. Nasi Goreng - Rp15000");
    console.log("2. Mie Goreng  - Rp12000");
    console.log("3. Es Teh      - Rp5000");
    const pilihan = Number(await input("Pilih menu: "));
    const jumlah = Number(await input("Jumlah: "));
    const member = (await input("Member? (y/n): ")).toLowerCase() === "y";
    let barang = "";
    let harga = 0;
    // Switch 1: memilih menu
    switch (pilihan) {
        case 1:
            barang = "Nasi Goreng";
            harga = 15000;
            if (jumlah >= 5 && member) {
                console.log("Mendapat promo member.");
            }
            break;
        case 2:
            barang = "Mie Goreng";
            harga = 12000;
            if (jumlah >= 5 || member) {
                console.log("Mendapat harga spesial.");
            }
            break;
        case 3:
            barang = "Es Teh";
            harga = 5000;
            break;
        default:
            console.log("Menu tidak tersedia.");
            return;
    }
    // Menghitung total
    const subtotal = harga * jumlah;
    let diskon = 0;
    if (member && subtotal >= 50000) {
        diskon = 10;
    }
    if (!member && subtotal >= 100000) {
        diskon = 5;
    }
    const potongan = (subtotal * diskon) / 100;
    let total = subtotal;
    total -= potongan;
    console.log("\n=== PEMBAYARAN ===");
    console.log("1. Cash");
    console.log("2. QRIS");
    console.log("3. Debit");
    const metode = Number(await input("Pilih pembayaran: "));
    let uang = total;
    let kembalian = 0;
    // Switch 2: memilih pembayaran
    switch (metode) {
        case 1: {
            uang = Number(await input("Uang dibayar: Rp"));
            if (uang >= total) {
                kembalian = uang;
                kembalian -= total;
                console.log("Kembalian: Rp" + kembalian);
            }
            else {
                console.log("Uang tidak cukup.");
                return;
            }
            break;
        }
        case 2:
            console.log("Pembayaran menggunakan QRIS.");
            if (member && total >= 50000) {
                console.log("Promo QRIS digunakan.");
            }
            break;
        case 3:
            console.log("Pembayaran menggunakan Debit.");
            break;
        default:
            console.log("Metode pembayaran tidak tersedia.");
            return;
    }
    // Simpan transaksi ke array
    daftarTransaksi.push({
        id: idBerikutnya++,
        nama,
        pilihan,
        barang,
        harga,
        jumlah,
        member,
        subtotal,
        diskon,
        potongan,
        total,
        metode,
        uang,
        kembalian
    });
    // Menampilkan struk
    console.log("\n===== STRUK =====");
    console.log("ID       : #" + (idBerikutnya - 1));
    console.log("Nama     : " + nama);
    console.log("Barang   : " + barang);
    console.log("Jumlah   : " + jumlah);
    console.log("Subtotal : Rp" + subtotal);
    console.log("Diskon   : " + diskon + "%");
    console.log("Total    : Rp" + total);
}
// =====================================================================
// 1. PENGULANGAN FOR — Menampilkan seluruh data transaksi
// =====================================================================
function tampilkanData() {
    console.log("\n=== DAFTAR TRANSAKSI ===");
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada data transaksi.");
        return;
    }
    for (let i = 0; i < daftarTransaksi.length; i++) {
        const trx = daftarTransaksi[i];
        if (!trx)
            continue;
        console.log(`${i + 1}. [ID: ${trx.id}] ${trx.nama} | ${trx.barang} x${trx.jumlah} | Total: Rp${trx.total}`);
    }
}
// =====================================================================
// 2. PENGULANGAN FOR...OF + ARRAY FILTER (SEARCH) — Pencarian nama pembeli
// =====================================================================
async function cariData() {
    console.log("\n=== CARI TRANSAKSI ===");
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada data transaksi.");
        return;
    }
    const kataKunci = (await input("Masukkan nama pembeli: ")).toLowerCase();
    // Operasi Array filter(): menyaring elemen array yang namanya cocok
    const hasilFilter = daftarTransaksi.filter((trx) => trx.nama.toLowerCase().includes(kataKunci));
    if (hasilFilter.length === 0) {
        console.log("Data tidak ditemukan.");
        return;
    }
    for (const trx of hasilFilter) {
        console.log(`- [ID: ${trx.id}] ${trx.nama} | ${trx.barang} x${trx.jumlah} | Total: Rp${trx.total}`);
    }
}
async function ubahData() {
    console.log("\n=== UBAH JUMLAH TRANSAKSI ===");
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada data transaksi.");
        return;
    }
    tampilkanData();
    const idCari = Number(await input("Masukkan ID transaksi yang ingin diubah: "));
    const trx = daftarTransaksi.find((item) => item.id === idCari);
    if (!trx) {
        console.log("ID transaksi tidak ditemukan.");
        return;
    }
    const jumlahBaru = Number(await input(`Jumlah baru untuk ${trx.barang} (sebelumnya ${trx.jumlah}): `));
    if (isNaN(jumlahBaru) || jumlahBaru <= 0) {
        console.log("Jumlah tidak valid.");
        return;
    }
    const subtotalBaru = trx.harga * jumlahBaru;
    let diskonBaru = 0;
    if (trx.member && subtotalBaru >= 50000) {
        diskonBaru = 10;
    }
    if (!trx.member && subtotalBaru >= 100000) {
        diskonBaru = 5;
    }
    const potonganBaru = (subtotalBaru * diskonBaru) / 100;
    const totalBaru = subtotalBaru - potonganBaru;
    if (trx.metode === 1) {
        const uangBaru = Number(await input(`Total baru Rp${totalBaru} | Uang dibayar: Rp`));
        if (uangBaru < totalBaru) {
            console.log("Uang tidak cukup. Perubahan dibatalkan.");
            return;
        }
        trx.uang = uangBaru;
        trx.kembalian = uangBaru - totalBaru;
    }
    else {
        trx.uang = totalBaru;
        trx.kembalian = 0;
    }
    trx.jumlah = jumlahBaru;
    trx.subtotal = subtotalBaru;
    trx.diskon = diskonBaru;
    trx.potongan = potonganBaru;
    trx.total = totalBaru;
    console.log(`Transaksi #${trx.id} berhasil diperbarui! Total baru: Rp${trx.total}`);
}
async function hapusData() {
    console.log("\n=== HAPUS TRANSAKSI ===");
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada data transaksi.");
        return;
    }
    tampilkanData();
    const idHapus = Number(await input("Masukkan ID transaksi yang ingin dihapus: "));
    const indeks = daftarTransaksi.findIndex((item) => item.id === idHapus);
    if (indeks === -1) {
        console.log("ID transaksi tidak ditemukan.");
        return;
    }
    daftarTransaksi.splice(indeks, 1);
    console.log(`Transaksi #${idHapus} berhasil dihapus.`);
}
// =====================================================================
// 3. PENGULANGAN DO...WHILE — Mengulang Menu Utama
// =====================================================================
async function main() {
    let menu;
    do {
        console.log("\n=== PROGRAM KASIR KANTIN ===");
        console.log("1. Transaksi Baru (Create)");
        console.log("2. Tampilkan Semua Transaksi (Read)");
        console.log("3. Cari Transaksi (Search)");
        console.log("4. Ubah Jumlah Transaksi (Update)");
        console.log("5. Hapus Transaksi (Delete)");
        console.log("0. Keluar");
        menu = Number(await input("Pilih transaksi: "));
        switch (menu) {
            case 1:
                await tambahTransaksi();
                break;
            case 2:
                tampilkanData();
                break;
            case 3:
                await cariData();
                break;
            case 4:
                await ubahData();
                break;
            case 5:
                await hapusData();
                break;
            case 0:
                console.log("Program selesai. Terima kasih!");
                break;
            default:
                console.log("Pilihan transaksi tidak valid!");
                break;
        }
    } while (menu !== 0);
    rl.close();
}
main();
//# sourceMappingURL=index.js.map
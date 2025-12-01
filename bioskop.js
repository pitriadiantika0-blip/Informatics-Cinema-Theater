// Data Film (Array)
const daftarFilm = [
    {
        id: 1,
        judul: "Avengers: Endgame",
        genre: "Action",
        harga: 50000
    },
    {
        id: 2,
        judul: "The Conjuring 3",
        genre: "Horror",
        harga: 45000
    },
    {
        id: 3,
        judul: "Dilan 1990",
        genre: "Romance",
        harga: 40000
    },
    {
        id: 4,
        judul: "Pengabdi Setan 2",
        genre: "Horror",
        harga: 45000
    },
    {
        id: 5,
        judul: "Wicked: For Good",
        genre: "Fantasy",
        harga: 55000
    }
];

// State Management
let filmDipilih = null;
let kursiDipilih = [];
let kursiTerpesan = {}; // Object untuk menyimpan kursi terpesan per film
let riwayatPesanan = []; // Array untuk menyimpan riwayat pesanan

// Konstanta
const TOTAL_KURSI = 50;
const MAX_PILIH_KURSI = 10;

// Inisialisasi data kursi terpesan
function inisialisasiKursi() {
    // Perulangan untuk inisialisasi kursi setiap film
    for (let i = 0; i < daftarFilm.length; i++) {
        kursiTerpesan[daftarFilm[i].id] = [];
        
        // Simulasi beberapa kursi sudah terpesan
        const jumlahTerpesan = Math.floor(Math.random() * 10) + 5;
        for (let j = 0; j < jumlahTerpesan; j++) {
            const kursiRandom = Math.floor(Math.random() * TOTAL_KURSI) + 1;
            // Perbandingan untuk memastikan kursi belum ada dalam array
            if (!kursiTerpesan[daftarFilm[i].id].includes(kursiRandom)) {
                kursiTerpesan[daftarFilm[i].id].push(kursiRandom);
            }
        }
    }
}

// Function: Menampilkan daftar film
function tampilkanFilm() {
    const filmList = document.getElementById('film-list');
    filmList.innerHTML = '';
    
    // Perulangan untuk menampilkan setiap film
    for (let i = 0; i < daftarFilm.length; i++) {
        const film = daftarFilm[i];
        const filmCard = document.createElement('div');
        filmCard.className = 'film-card';
        filmCard.onclick = function() { pilihFilm(film.id); };
        
        filmCard.innerHTML = `
            <h3>${film.judul}</h3>
            <div class="info">
                <span class="genre">${film.genre}</span>
                <span class="price">Rp ${formatRupiah(film.harga)}</span>
            </div>
        `;
        
        filmList.appendChild(filmCard);
    }
}

// Function: Format angka ke format rupiah
function formatRupiah(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Function: Pilih film dan tampilkan kursi
function pilihFilm(filmId) {
    // Perulangan untuk mencari film berdasarkan ID
    for (let i = 0; i < daftarFilm.length; i++) {
        // Perbandingan untuk menemukan film yang dipilih
        if (daftarFilm[i].id === filmId) {
            filmDipilih = daftarFilm[i];
            break;
        }
    }
    
    // Reset pilihan kursi
    kursiDipilih = [];
    
    // Update UI
    document.getElementById('selected-film-title').textContent = filmDipilih.judul;
    document.getElementById('selected-genre').textContent = filmDipilih.genre;
    document.getElementById('selected-price').textContent = formatRupiah(filmDipilih.harga);
    
    // Tampilkan section booking dan sembunyikan section film
    document.getElementById('film-section').classList.add('hidden');
    document.getElementById('booking-section').classList.remove('hidden');
    
    // Generate kursi
    generateKursi();
    updateBookingSummary();
}

// Function: Generate kursi
function generateKursi() {
    const seatsContainer = document.getElementById('seats-container');
    seatsContainer.innerHTML = '';
    
    // Perulangan untuk membuat setiap kursi
    for (let i = 1; i <= TOTAL_KURSI; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = i;
        
        // Perbandingan untuk menentukan status kursi
        if (kursiTerpesan[filmDipilih.id].includes(i)) {
            seat.classList.add('occupied');
        } else {
            seat.classList.add('available');
            seat.onclick = function() { pilihKursi(i); };
        }
        
        seatsContainer.appendChild(seat);
    }
}

// Function: Pilih/batalkan kursi
function pilihKursi(nomorKursi) {
    const seatElement = document.querySelectorAll('.seat')[nomorKursi - 1];
    
    // Perbandingan untuk cek apakah kursi sudah dipilih
    const indexKursi = kursiDipilih.indexOf(nomorKursi);
    
    if (indexKursi > -1) {
        // Batalkan pilihan kursi
        kursiDipilih.splice(indexKursi, 1);
        seatElement.classList.remove('selected');
        seatElement.classList.add('available');
    } else {
        // Perbandingan untuk validasi maksimal kursi
        if (kursiDipilih.length >= MAX_PILIH_KURSI) {
            alert(`Maksimal ${MAX_PILIH_KURSI} kursi per pemesanan!`);
            return;
        }
        
        // Pilih kursi
        kursiDipilih.push(nomorKursi);
        seatElement.classList.remove('available');
        seatElement.classList.add('selected');
    }
    
    // Update ringkasan pemesanan
    updateBookingSummary();
}

// Function: Update ringkasan booking
function updateBookingSummary() {
    const jumlahTiket = kursiDipilih.length;
    let totalHarga = 0;
    
    // Perbandingan untuk menghitung total harga
    if (jumlahTiket > 0) {
        totalHarga = hitungTotalHarga(filmDipilih.harga, jumlahTiket);
    }
    
    // Update tampilan
    document.getElementById('ticket-count').textContent = jumlahTiket;
    document.getElementById('total-price').textContent = formatRupiah(totalHarga);
    
    // Tampilkan nomor kursi yang dipilih
    if (jumlahTiket > 0) {
        // Sort array kursi
        const kursiSorted = [...kursiDipilih].sort((a, b) => a - b);
        document.getElementById('selected-seats-display').textContent = kursiSorted.join(', ');
    } else {
        document.getElementById('selected-seats-display').textContent = '-';
    }
    
    // Enable/disable tombol konfirmasi
    const btnConfirm = document.getElementById('btn-confirm');
    // Perbandingan untuk validasi tombol
    if (jumlahTiket > 0) {
        btnConfirm.disabled = false;
    } else {
        btnConfirm.disabled = true;
    }
}

// Function: Hitung total harga
function hitungTotalHarga(hargaSatuan, jumlah) {
    return hargaSatuan * jumlah;
}

// Function: Konfirmasi pemesanan
function konfirmasiPemesanan() {
    // Perbandingan validasi
    if (kursiDipilih.length === 0) {
        alert('Silakan pilih kursi terlebih dahulu!');
        return;
    }
    
    // Simpan kursi yang dipesan
    kursiDipilih.forEach(function(kursi) {
        kursiTerpesan[filmDipilih.id].push(kursi);
    });
    
    // Simpan ke riwayat pesanan
    const pesanan = {
        film: filmDipilih.judul,
        genre: filmDipilih.genre,
        kursi: [...kursiDipilih].sort((a, b) => a - b),
        jumlah: kursiDipilih.length,
        harga: filmDipilih.harga,
        total: hitungTotalHarga(filmDipilih.harga, kursiDipilih.length),
        waktu: new Date().toLocaleString('id-ID')
    };
    
    riwayatPesanan.push(pesanan);
    
    // Tampilkan modal konfirmasi
    tampilkanModalKonfirmasi(pesanan);
    
    // Update ringkasan pesanan
    updateRingkasanPesanan();
}

// Function: Tampilkan modal konfirmasi
function tampilkanModalKonfirmasi(pesanan) {
    const modal = document.getElementById('modal');
    const modalDetails = document.getElementById('modal-details');
    
    modalDetails.innerHTML = `
        <p><strong>Film:</strong> ${pesanan.film}</p>
        <p><strong>Genre:</strong> ${pesanan.genre}</p>
        <p><strong>Kursi:</strong> ${pesanan.kursi.join(', ')}</p>
        <p><strong>Jumlah:</strong> ${pesanan.jumlah} tiket</p>
        <p><strong>Harga/tiket:</strong> Rp ${formatRupiah(pesanan.harga)}</p>
        <p style="font-size: 1.2em; color: #667eea; margin-top: 15px;">
            <strong>Total: Rp ${formatRupiah(pesanan.total)}</strong>
        </p>
        <p style="margin-top: 15px; color: #6c757d; font-size: 0.9em;">
            ${pesanan.waktu}
        </p>
    `;
    
    modal.style.display = 'block';
}

// Function: Tutup modal
function closeModal() {
    document.getElementById('modal').style.display = 'none';
    kembaliKeFilm();
}

// Function: Kembali ke daftar film
function kembaliKeFilm() {
    document.getElementById('booking-section').classList.add('hidden');
    document.getElementById('film-section').classList.remove('hidden');
    filmDipilih = null;
    kursiDipilih = [];
}

// Function: Update ringkasan pesanan
function updateRingkasanPesanan() {
    const summaryContainer = document.getElementById('order-summary');
    
    // Perbandingan untuk cek apakah ada pesanan
    if (riwayatPesanan.length === 0) {
        summaryContainer.innerHTML = '<div class="no-orders">Belum ada pesanan hari ini.</div>';
        return;
    }
    
    let html = '';
    let totalPendapatan = 0;
    
    // Object untuk mengelompokkan pesanan per film
    const pesananPerFilm = {};
    
    // Perulangan untuk mengelompokkan pesanan
    for (let i = 0; i < riwayatPesanan.length; i++) {
        const pesanan = riwayatPesanan[i];
        
        // Perbandingan untuk cek apakah film sudah ada di object
        if (!pesananPerFilm[pesanan.film]) {
            pesananPerFilm[pesanan.film] = {
                film: pesanan.film,
                genre: pesanan.genre,
                tiketTerjual: 0,
                pendapatan: 0
            };
        }
        
        pesananPerFilm[pesanan.film].tiketTerjual += pesanan.jumlah;
        pesananPerFilm[pesanan.film].pendapatan += pesanan.total;
        totalPendapatan += pesanan.total;
    }
    
    // Perulangan untuk menampilkan ringkasan per film
    for (let namaFilm in pesananPerFilm) {
        const data = pesananPerFilm[namaFilm];
        html += `
            <div class="summary-card">
                <h3>${data.film}</h3>
                <p><strong>Genre:</strong> ${data.genre}</p>
                <p><strong>Tiket Terjual:</strong> ${data.tiketTerjual} tiket</p>
                <p><strong>Pendapatan:</strong> Rp ${formatRupiah(data.pendapatan)}</p>
            </div>
        `;
    }
    
    html += `
        <div class="summary-total">
            Total Pendapatan Hari Ini: Rp ${formatRupiah(totalPendapatan)}
        </div>
    `;
    
    summaryContainer.innerHTML = html;
}

// Event Listener: Tutup modal saat klik di luar modal
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    // Perbandingan untuk cek apakah klik di luar modal
    if (event.target === modal) {
        closeModal();
    }
}

// Inisialisasi saat halaman dimuat
window.onload = function() {
    inisialisasiKursi();
    tampilkanFilm();
    updateRingkasanPesanan();
}
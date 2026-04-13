function updateJam() {
    const sekarang = new Date();

    // 1. Data untuk Tanggal dan Hari
    const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const pasaran = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
    const namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    
    // Hitung Hari, Pasaran, Tanggal, Bulan, Tahun
    let hari = namaHari[sekarang.getDay()];
    // Hitung pasaran dengan referensi: 1 Jan 1970 adalah Kamis Wage
    let pasaranHari = pasaran[Math.floor((sekarang.getTime() / 86400000) + 3) % 5]; 
    let tgl = sekarang.getDate();
    let bln = namaBulan[sekarang.getMonth()];
    let thn = sekarang.getFullYear();

    // Tampilkan data Tanggal & Pasaran
    // Gunakan format: Hari Pasaran, Tanggal Bulan Tahun
    document.getElementById('tanggal').innerHTML = `${hari} <span style="font-weight: 500; color: #ffd700;">${pasaranHari}</span>, ${tgl} ${bln} ${thn}`;


    // 2. Data untuk Waktu (Jam)
    let jam = sekarang.getHours().toString().padStart(2, '0');
    let menit = sekarang.getMinutes().toString().padStart(2, '0');
    let detik = sekarang.getSeconds().toString().padStart(2, '0');
    
    // Tampilkan data Jam:Menit:Detik dengan HTML terpisah untuk pemisah
    // Ini memungkinkan kita memberikan gaya atau animasi pada pemisah
    let sep1 = '<span class="separator">:</span>'; // Pemisah pertama
    let sep2 = '<span class="separator">:</span>'; // Pemisah kedua

    // Contoh opsional: Buat pemisah berkedip
    if (detik % 2 === 0) {
        sep1 = '<span class="separator blink">:</span>';
        sep2 = '<span class="separator blink">:</span>';
    }

    document.getElementById('jam').innerHTML = `${jam}${sep1}${menit}${sep2}${detik}`;
}

// Tambahkan gaya CSS kedip ke dalam file JS untuk kemudahan (opsional, bisa dipindah ke CSS)
const style = document.createElement('style');
style.innerHTML = `
    .separator.blink {
        animation: blinkAnimation 1s ease infinite;
    }
    @keyframes blinkAnimation {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);


// Jalankan fungsi setiap detik
setInterval(updateJam, 1000);

// Panggil sekali di awal agar tidak menunggu 1 detik saat refresh
updateJam();
const csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ0hszsBjPA_dKuF1LSAgQY0_A0pTs69I3j7bwRjlttNO1eQOtQ0_OvAe9AroJLwgf3tCwqOadqOUjA/pub?output=csv';

// Fungsi untuk mengubah link Google Drive biasa jadi link gambar yang bisa dibaca HTML
function ubahLinkDrive(url) {
    if (url.includes('drive.google.com')) {
        const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
            return `https://drive.google.com/uc?export=view&id=${match[1]}`;
        }
    }
    return url; // Kalau bukan link drive, biarkan saja
}

fetch(csvUrl)
  .then(response => response.text())
  .then(data => {
    const container = document.getElementById('katalog-container');
    container.innerHTML = ''; 

    const baris = data.split('\n');

    for (let i = 1; i < baris.length; i++) {
      const kolom = baris[i].split(',');

      if (kolom.length >= 3) {
        const nama = kolom[0].trim();
        const harga = kolom[1].trim();
        let gambar = kolom[2].trim();
        
        // JALANKAN FUNGSI UBAH LINK DI SINI
        gambar = ubahLinkDrive(gambar);

        const htmlProduk = `
          <div class="produk-card">
            <img src="${gambar}" alt="${nama}">
            <h3>${nama}</h3>
            <p>${harga}</p>
          </div>
        `;
        
        container.innerHTML += htmlProduk;
      }
    }
  })
  .catch(error => {
    console.error('Terjadi kesalahan:', error);
    document.getElementById('katalog-container').innerHTML = '<p>Gagal memuat data produk.</p>';
  });
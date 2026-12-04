
// ===================================
// DATA PROVINSI, KOTA, DAN KECAMATAN
// ===================================

const dataWilayah = {
    "Jawa Tengah": {
      "Surakarta": [
        "Banjarsari",
        "Jebres",
        "Laweyan",
        "Pasar Kliwon",
        "Serengan"
      ],
      "Semarang": [
        "Banyumanik",
        "Candisari",
        "Gajahmungkur",
        "Pedurungan",
        "Tembalang"
      ],
      "Sukoharjo": [
        "Grogol",
        "Kartasura",
        "Mojolaban",
        "Sukoharjo"
      ],
      "Klaten": [
        "Klaten Tengah",
        "Klaten Utara",
        "Klaten Selatan"
      ]
    },
  
    "Jawa Barat": {
      "Bandung": [
        "Coblong",
        "Sukajadi",
        "Cicendo",
        "Lengkong"
      ],
      "Bogor": [
        "Bogor Barat",
        "Bogor Selatan",
        "Bogor Utara"
      ]
    },
  
    "Jawa Timur": {
      "Surabaya": [
        "Gubeng",
        "Wonokromo",
        "Tegalsari",
        "Rungkut"
      ],
      "Malang": [
        "Blimbing",
        "Klojen",
        "Lowokwaru"
      ]
    },
  
    "DKI Jakarta": {
      "Jakarta Selatan": [
        "Kebayoran Baru",
        "Pancoran",
        "Tebet"
      ],
      "Jakarta Pusat": [
        "Gambir",
        "Menteng",
        "Tanah Abang"
      ]
    }
  };
  
  
  // ===================================
  // MENGAMBIL ELEMEN HTML
  // ===================================
  
  const provinsi = document.getElementById("provinsi");
  const kota = document.getElementById("kota");
  const kecamatan = document.getElementById("kecamatan");
  const form = document.querySelector(".feedback__form");

  const tombolMenu = document.querySelector(".location__btn");
  
  
  // ===================================
  // MENGISI DROPDOWN PROVINSI
  // ===================================
  
  Object.keys(dataWilayah).forEach(namaProvinsi => {
    provinsi.add(
      new Option(namaProvinsi, namaProvinsi)
    );
  });
  
  
  // ===================================
  // SAAT PROVINSI DIPILIH
  // ===================================
  
  provinsi.addEventListener("change", function () {
  
    kota.innerHTML =
      '<option value="">Pilih kota atau kabupaten</option>';
  
    kecamatan.innerHTML =
      '<option value="">Pilih kecamatan</option>';
  
    kota.disabled = !this.value;
    kecamatan.disabled = true;
  
    if (!this.value) return;
  
    const daftarKota = dataWilayah[this.value];
  
    Object.keys(daftarKota).forEach(namaKota => {
      kota.add(
        new Option(namaKota, namaKota)
      );
    });
  
  });
  
  
  // ===================================
  // SAAT KOTA DIPILIH
  // ===================================
  
  kota.addEventListener("change", function () {
  
    kecamatan.innerHTML =
      '<option value="">Pilih kecamatan</option>';
  
    kecamatan.disabled = !this.value;
  
    if (!this.value) return;
  
    const daftarKecamatan =
      dataWilayah[provinsi.value][this.value];
  
    daftarKecamatan.forEach(namaKecamatan => {
      kecamatan.add(
        new Option(namaKecamatan, namaKecamatan)
      );
    });
  
  });
  
  
  // ===================================
  // TOMBOL LIHAT MENU LOKAL
  // ===================================
  
  tombolMenu.addEventListener("click", function () {
  
    if (
      !provinsi.value ||
      !kota.value ||
      !kecamatan.value
    ) {
      alert("Silakan pilih provinsi, kota, dan kecamatan terlebih dahulu!");
      return;
    }
  
    alert(
      "Wilayah berhasil dipilih!\n\n" +
      "Provinsi: " + provinsi.value + "\n" +
      "Kota: " + kota.value + "\n" +
      "Kecamatan: " + kecamatan.value
    );
  
    console.log("Provinsi:", provinsi.value);
    console.log("Kota:", kota.value);
    console.log("Kecamatan:", kecamatan.value);
  
  });

form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Masukan berhasil dikirim!");
});

// ===================================
// PILIH RATING MASUKAN
// ===================================

const ratings = document.querySelectorAll(".rating");

ratings.forEach(function(tombol) {

    tombol.addEventListener("click", function() {

        // Hapus pilihan sebelumnya
        ratings.forEach(function(item) {
            item.classList.remove("active");
        });

        // Aktifkan tombol yang diklik
        this.classList.add("active");

    });

});

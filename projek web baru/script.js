// 🔹 FUNGSI AJAX: Menampilkan informasi planet
function tampilInfo(planet) {
  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      document.querySelector("#infoPlanet h3").textContent = planet;
      document.getElementById("deskripsiPlanet").textContent = data[planet];
    })
    .catch(error => {
      document.getElementById("deskripsiPlanet").textContent = "Gagal memuat data planet.";
      console.  error("Error:", error);
    });
}

// 🔹 FUNGSI VALIDASI FORM
function validasiForm() {
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const hasil = document.getElementById("hasilValidasi");

  if (nama === "" || email === "" || pesan === "") {
    hasil.textContent = "⚠️ Semua kolom wajib diisi!";
    hasil.style.color = "red";
    return false;
  }

  // Validasi format email sederhana
  const polaEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(polaEmail)) {
    hasil.textContent = "⚠️ Format email tidak valid!";
    hasil.style.color = "red";
    return false;
  }

  hasil.textContent = "✅ Pesan berhasil dikirim! Terima kasih.";
  hasil.style.color = "lightgreen";
  return false; // tetap di halaman, tidak reload
}

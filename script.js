const scriptURL = "https://script.google.com/macros/s/AKfycbyKcAj-UsCZTrvFfEqXakgsF1riEaRfVbPXC03icwf55u8tYZu9mx1GDAiOpBOyqqzp/exec";
const form = document.querySelector("form");

form.addEventListener("submit", e => {
  e.preventDefault();

  const data = {
    nama: document.getElementById("nama").value,
    whatsapp: document.getElementById("whatsapp").value,
    alamat: document.getElementById("alamat").value,
    paket: document.getElementById("paket").value,
    jumlah: document.getElementById("jumlah").value
  };

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(response => {
    alert("Data berhasil dikirim!");
    form.reset();
  })
  .catch(error => console.error("Error!", error.message));
});
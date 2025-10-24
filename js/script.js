document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const resultContainer = document.getElementById("submittedData");
  const currentTime = document.getElementById("currentTime");

  // update waktu secara realtime
  function updateTime() {
    const now = new Date();
    currentTime.textContent = "Waktu sekarang: " + now.toLocaleString("id-ID");
  }

  setInterval(updateTime, 1000);
  updateTime();

  // event submit
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const gender = document.querySelector("input[name='gender']:checked").value;
    const message = document.getElementById("userMessage").value;

    const now = new Date();
    const formattedTime = now.toLocaleString("id-ID");

    resultContainer.innerHTML = `
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
      <p><strong>Waktu Submit:</strong> ${formattedTime}</p>
    `;

    form.reset();
  });
});
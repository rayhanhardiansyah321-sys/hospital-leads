form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const umur = document.getElementById("umur").value;
  const penyakit = document.getElementById("penyakit").value;

  fetch("http://localhost:3000/pasien", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nama, umur, penyakit })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
  });
});

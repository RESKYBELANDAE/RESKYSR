const API_URL = "https://script.google.com/macros/s/AKfycbyLbaKD0JjpSdgLKZ9Gw3-6w6TM2nqFZBhUYRTw5qMsBgJtD22dEJjWLYdsKNNH7mFr-Q/exec";

function loadData() {
  fetch(API_URL + "?action=read")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("data-body");
      tbody.innerHTML = "";
      data.forEach(item => {
        let row = `<tr>
          <td>${item.nama}</td>
          <td>${item.kategori}</td>
          <td>${item.kondisi}</td>
          <td>
            <button onclick="hapusData('${item.id}')">Hapus</button>
          </td>
        </tr>`;
        tbody.innerHTML += row;
      });
    });
}

function tambahData() {
  const nama = document.getElementById("nama").value;
  const kategori = document.getElementById("kategori").value;
  const kondisi = document.getElementById("kondisi").value;

  if (!nama || !kategori || !kondisi) {
    alert("Semua kolom harus diisi!");
    return;
  }

  const formData = new FormData();
  formData.append("action", "create");
  formData.append("nama", nama);
  formData.append("kategori", kategori);
  formData.append("kondisi", kondisi);

  fetch(API_URL, {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(() => {
    loadData();
    document.getElementById("nama").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("kondisi").value = "";
  });
}

function hapusData(id) {
  const formData = new FormData();
  formData.append("action", "delete");
  formData.append("id", id);

  fetch(API_URL, {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(() => loadData());
}

window.onload = loadData;
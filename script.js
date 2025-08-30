async function loadCuacaPaniai() {
  try {
    const url = "https://data.bmkg.go.id/DataMKG/MEWS/DigitalForecast/DigitalForecast-PapuaTengah.xml";
    const response = await fetch(url);
    const text = await response.text();

    const parser = new DOMParser();
    const xml = parser.parseFromString(text, "application/xml");

    const lokasi = [...xml.getElementsByTagName("area")].find(a => a.getAttribute("id") === "9403");
    if (!lokasi) {
      document.getElementById("cuaca-hari-ini").innerText = "Data tidak tersedia";
      document.getElementById("cuaca-besok").innerText = "Data tidak tersedia";
      return;
    }

    const params = lokasi.getElementsByTagName("parameter");
    const suhu = params[4].getElementsByTagName("timerange");
    const kelembapan = params[5].getElementsByTagName("timerange");
    const kondisi = params[6].getElementsByTagName("timerange");

    document.getElementById("cuaca-hari-ini").innerText =
      kondisi[0].getAttribute("weather") + " | " +
      suhu[0].getElementsByTagName("value")[0].textContent + "°C | RH " +
      kelembapan[0].getElementsByTagName("value")[0].textContent + "%";

    document.getElementById("cuaca-besok").innerText =
      kondisi[2].getAttribute("weather") + " | " +
      suhu[2].getElementsByTagName("value")[0].textContent + "°C | RH " +
      kelembapan[2].getElementsByTagName("value")[0].textContent + "%";

  } catch (err) {
    console.error("Gagal load cuaca BMKG:", err);
  }
}

document.addEventListener("DOMContentLoaded", loadCuacaPaniai);

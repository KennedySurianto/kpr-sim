let kprChartInstance = null;

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

function hitungKPR() {
  const plafon = parseFloat(document.getElementById("plafon").value);
  const tenorTahun = parseInt(document.getElementById("tenor").value);
  const bungaFixedThn = parseFloat(document.getElementById("bungaFixed").value);
  const lamaFixedTahun = parseInt(document.getElementById("lamaFixed").value);
  const bungaFloatingThn = parseFloat(
    document.getElementById("bungaFloating").value,
  );

  if (
    !plafon ||
    !tenorTahun ||
    !bungaFixedThn ||
    !lamaFixedTahun ||
    !bungaFloatingThn
  ) {
    alert("Mohon isi semua kolom dengan angka yang valid.");
    return;
  }
  if (lamaFixedTahun > tenorTahun) {
    alert("Lama Bunga Fixed tidak boleh lebih besar dari Total Tenor.");
    return;
  }

  const totalBulan = tenorTahun * 12;
  const bulanFixed = lamaFixedTahun * 12;
  const bulanFloating = totalBulan - bulanFixed;

  const rateFixedBulan = bungaFixedThn / 100 / 12;
  const rateFloatingBulan = bungaFloatingThn / 100 / 12;

  const labels = [];
  const dataPokok = [];
  const dataBunga = [];

  let sisaPokok = plafon;
  let cicilanFixed = 0;
  let cicilanFloating = 0;

  cicilanFixed =
    (plafon * (rateFixedBulan * Math.pow(1 + rateFixedBulan, totalBulan))) /
    (Math.pow(1 + rateFixedBulan, totalBulan) - 1);

  for (let i = 1; i <= bulanFixed; i++) {
    let bayarBunga = sisaPokok * rateFixedBulan;
    let bayarPokok = cicilanFixed - bayarBunga;

    sisaPokok -= bayarPokok;

    labels.push(`Bulan ${i}`);
    dataBunga.push(bayarBunga);
    dataPokok.push(bayarPokok);
  }

  if (bulanFloating > 0) {
    cicilanFloating =
      (sisaPokok *
        (rateFloatingBulan * Math.pow(1 + rateFloatingBulan, bulanFloating))) /
      (Math.pow(1 + rateFloatingBulan, bulanFloating) - 1);

    for (let i = 1; i <= bulanFloating; i++) {
      let bayarBunga = sisaPokok * rateFloatingBulan;
      let bayarPokok = cicilanFloating - bayarBunga;

      sisaPokok -= bayarPokok;

      labels.push(`Bulan ${bulanFixed + i}`);
      dataBunga.push(bayarBunga);
      dataPokok.push(bayarPokok);
    }
  }

  let totalSemuaCicilan = cicilanFixed * bulanFixed;
  if (bulanFloating > 0) {
    totalSemuaCicilan += cicilanFloating * bulanFloating;
  }
  let totalBunga = totalSemuaCicilan - plafon;

  document.getElementById("ringkasan").classList.remove("hidden");
  document.getElementById("labelMasaFixed").innerText =
    `(Tahun 1 - ${lamaFixedTahun})`;
  document.getElementById("cicilanFixedTxt").innerText =
    formatRupiah(cicilanFixed);
  document.getElementById("totalBungaTxt").innerText = formatRupiah(totalBunga);
  document.getElementById("totalBayarTxt").innerText =
    formatRupiah(totalSemuaCicilan);

  if (bulanFloating > 0) {
    document.getElementById("labelMasaFloating").innerText =
      `(Tahun ${lamaFixedTahun + 1} - ${tenorTahun})`;
    document.getElementById("cicilanFloatingTxt").innerText =
      formatRupiah(cicilanFloating);
  } else {
    document.getElementById("labelMasaFloating").innerText = ``;
    document.getElementById("cicilanFloatingTxt").innerText = "-";
  }

  renderChart(labels, dataPokok, dataBunga, lamaFixedTahun * 12);
}

function renderChart(labels, dataPokok, dataBunga, batasFixedBulan) {
  const ctx = document.getElementById("kprChart").getContext("2d");

  if (kprChartInstance) {
    kprChartInstance.destroy();
  }

  kprChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Porsi Bunga",
          data: dataBunga,
          backgroundColor: "rgba(239, 68, 68, 0.8)",
        },
        {
          label: "Porsi Pokok",
          data: dataPokok,
          backgroundColor: "rgba(59, 130, 246, 0.8)",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      scales: {
        x: {
          stacked: true,
          title: {
            display: true,
            text: "Bulan Cicilan",
          },
        },
        y: {
          stacked: true,
          title: {
            display: true,
            text: "Nominal Cicilan (Rupiah)",
          },
          ticks: {
            callback: function (value) {
              return "Rp " + value / 1000000 + " Juta";
            },
          },
        },
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || "";
              if (label) {
                label += ": ";
              }
              if (context.parsed.y !== null) {
                label += formatRupiah(context.parsed.y);
              }
              return label;
            },
            footer: function (tooltipItems) {
              let total = 0;
              tooltipItems.forEach(function (tooltipItem) {
                total += tooltipItem.parsed.y;
              });
              return "\nTotal Cicilan Bulan Ini: " + formatRupiah(total);
            },
          },
        },
      },
    },
    plugins: [
      {
        id: "verticalLine",
        afterDraw: (chart) => {
          if (batasFixedBulan >= chart.data.labels.length) return;
          const ctx = chart.ctx;
          const xAxis = chart.scales.x;
          const yAxis = chart.scales.y;
          const x =
            xAxis.getPixelForTick(batasFixedBulan - 1) +
            (xAxis.getPixelForTick(batasFixedBulan) -
              xAxis.getPixelForTick(batasFixedBulan - 1)) /
              2;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x, yAxis.top);
          ctx.lineTo(x, yAxis.bottom);
          ctx.lineWidth = 2;
          ctx.strokeStyle = "rgba(0, 0, 0, 0.5)";
          ctx.setLineDash([5, 5]);
          ctx.stroke();

          ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
          ctx.textAlign = "center";
          ctx.font = "12px sans-serif";
          ctx.fillText("Mulai Floating", x, yAxis.top - 10);
          ctx.restore();
        },
      },
    ],
  });
}

window.onload = hitungKPR;

const misi = ["Stretching 10 Min", "Pull-Ups 10x5", "Jogging 2,5 Km", "Push Ups 20x5", "Martial Arts Training 30 Min", "Completing min. 3 School Exercise", "Swiming 1 Hour", "Basketball 45 Min"];

//data disimpan per tanggal, jadi besok mulai kosong lagi
const kunci = "misi-" + new Date().toDateString();
const selesai = (JSON.parse(localStorage.getItem(kunci)) || []).filter(nama => misi.includes(nama));

const xpPerMisi = 20;

function jumlahSelesai(kunciHari) {
    return (JSON.parse(localStorage.getItem(kunciHari)) || []).length;
}

function hitungStreak() {
    const hari = new Date();
    let streak = 0;
    if (jumlahSelesai("misi-" + hari.toDateString()) === 0) {
        hari.setDate(hari.getDate() - 1);
    }
    while (jumlahSelesai("misi-" + hari.toDateString()) > 0) {
        streak++;
        hari.setDate(hari.getDate() - 1);
    }
    return streak;
}

function hitungTotalXP() {
    let total = 0;
    Object.keys(localStorage).forEach(function (k) {
        if (k.startsWith("misi-")) total += jumlahSelesai(k) * xpPerMisi;
    });
    return total;
}

function tampilkanXP() {
    document.getElementById("xp").textContent = selesai.length * xpPerMisi;
    document.getElementById("isi-bar").style.width = (selesai.length / misi.length) * 100 + "%";
    document.getElementById("streak").textContent = hitungStreak();
    document.getElementById("level").textContent = Math.floor(hitungTotalXP() / 100) + 1;
}

misi.forEach(function (nama) {
    const label = document.createElement("label");
    const kotak = document.createElement("input");
    kotak.type = "checkbox";
    kotak.checked = selesai.includes(nama);

    kotak.onchange = function () {
        if (kotak.checked) selesai.push(nama);
        else selesai.splice(selesai.indexOf(nama), 1);
        localStorage.setItem(kunci, JSON.stringify(selesai));
        tampilkanXP();
    };

    label.append(kotak, " " + nama);
    document.getElementById("daftar").append(label);
});

tampilkanXP();

//cek tiap 1 menit, kalau sudah ganti hari, muat ulang
setInterval(function () {
    if (kunci !== "misi-" + new Date().toDateString()) location.reload();
}, 60000);

document.getElementById("reset").onclick = function () {
    if (confirm("Reset today's missions?")) {
        localStorage.removeItem(kunci);
        location.reload();
    }
};
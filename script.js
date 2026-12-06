// ===== Data: ubah bagian ini sesuai data kamu =====
const EMAIL = "erieachmadhariry@gmail.com"; // GANTI dengan email asli

const skills = [
  { nama: "HTML", ikon: "bi-filetype-html" },
  { nama: "CSS & Bootstrap", ikon: "bi-bootstrap" },
  { nama: "JavaScript", ikon: "bi-filetype-js" },
  { nama: "Flutter", ikon: "bi-phone" },
  { nama: "C++", ikon: "bi-code-slash" },
  { nama: "Figma", ikon: "bi-palette" },
];

const GH = "https://github.com/Ryyhariry/";
const projects = [
  { judul: "Desain Aplikasi Edukasi", ket: "Desain UI aplikasi pendidikan menggunakan Figma.", tag: "Figma", ikon: "bi-palette", link: GH + "Desain-Education-Di-figma" },
  { judul: "Tugas Pemrograman Web", ket: "Kumpulan tugas mata kuliah Pemrograman Web.", tag: "Web", ikon: "bi-globe", link: GH + "kodingan_pemrogramanWeb/tree/main/Tugas%20Pemrograman%20Web" },
  { judul: "Login Flutter", ket: "Latihan membuat halaman login dengan Flutter.", tag: "Flutter", ikon: "bi-phone", link: GH + "fluttercreate" },
  { judul: "Belajar C++", ket: "Latihan dasar pemrograman dengan C++.", tag: "C++", ikon: "bi-terminal", link: GH + "Belajar-C-" },
  { judul: "Website Portofolio", ket: "Website portofolio responsif yang sedang kamu lihat.", tag: "Bootstrap", ikon: "bi-window", link: "https://github.com/Ryyhariry/Portofolio-Ryyhariry" },
];

// ===== Tampilkan skills & proyek =====
document.getElementById("skillList").innerHTML = skills.map(s => `
  <div class="col"><div class="card-x text-center">
    <i class="bi ${s.ikon}"></i><h3 class="h6 mt-3 mb-0">${s.nama}</h3>
  </div></div>`).join("");

document.getElementById("projectList").innerHTML = projects.map(p => `
  <div class="col"><article class="card-x d-flex flex-column">
    <i class="bi ${p.ikon}"></i>
    <h3 class="h5 mt-3">${p.judul}</h3>
    <p class="muted">${p.ket}</p>
    <div class="mt-auto d-flex justify-content-between align-items-center">
      <span class="badge text-bg-secondary">${p.tag}</span>
      <a href="${p.link}" ${p.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>Lihat <i class="bi bi-arrow-up-right"></i></a>
    </div>
  </article></div>`).join("");

// ===== Efek mengetik =====
const roles = ["Mahasiswa", "Web Developer Pemula", "Belajar Flutter", "UI Designer"];
let r = 0, c = 0, hapus = false;
function ketik() {
  c += hapus ? -1 : 1;
  document.getElementById("typing").textContent = roles[r].slice(0, c);
  let jeda = hapus ? 50 : 100;
  if (!hapus && c === roles[r].length) { hapus = true; jeda = 1500; }
  else if (hapus && c === 0) { hapus = false; r = (r + 1) % roles.length; }
  setTimeout(ketik, jeda);
}
document.getElementById("typing").textContent = "";
ketik();

// ===== Animasi saat scroll =====
document.documentElement.classList.add("js");
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Tutup menu mobile setelah diklik =====
document.querySelectorAll("#menu .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// ===== Form kontak =====
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Pesan dari " + nama)}&body=${encodeURIComponent(pesan)}`;
});

// ===== Foto cadangan & tahun footer =====
const foto = document.getElementById("foto");
function fotoCadangan() {
  foto.onerror = null;
  foto.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><rect width="100%" height="100%" fill="#171f29"/><text x="50%" y="52%" fill="#38e1c6" font-family="sans-serif" font-size="28" text-anchor="middle">Foto Kamu</text></svg>');
}
foto.onerror = fotoCadangan;
if (foto.complete && !foto.naturalWidth) fotoCadangan();
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Live Clock =====
function tick() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${hh}:${mm}:${ss}`;
}
tick();
setInterval(tick, 1000);

// ===== Boot Sequence Typing Effect =====
const bootText = "SYSTEM BOOT // LOADING PROFILE: TSHISHONGA_THABELO.DEV";
const bootEl = document.getElementById('bootLine');
let i = 0;

function typeBoot() {
  if (i <= bootText.length) {
    bootEl.innerHTML = bootText.slice(0, i) + '<span class="cursor"></span>';
    i++;
    setTimeout(typeBoot, 28);
  }
}
typeBoot();

// ===== Project Data =====
const projectData = {
  mtworld: {
    title: "MT World Roll Call",
    meta: "Biometric Attendance System • Live",
    desc: "A full-featured employee attendance register built for a South African workplace. The system includes a clock‑in kiosk with fingerprint hardware, an admin dashboard for managing employees and viewing logs, and offline‑capable sync using Firestore. It's packaged as both a responsive web app and a native Windows desktop application using Wails v2 and Go.",
    tech: ["React", "Firebase / Firestore", "Wails v2", "Go", "DigitalPersona SDK", "SourceAFIS", "Tailwind CSS"],
    links: [
      { label: "Live Demo", url: "https://mtworldrollcall.web.app" },
      { label: "GitHub", url: "https://github.com/thabie05/MT_WORLD" }
    ]
  },
  expenses: {
    title: "Track My Expenses",
    meta: "Full‑Stack Finance Tracker • Live",
    desc: "A complete personal finance manager with dual income/expense tracking, interactive doughnut and bar charts for visual insights, month/year filtering, and a sleek dark theme. The app features a secure Node.js + Express backend, MongoDB cloud storage, and JWT authentication – so each user's data is private and persistent across devices.",
    tech: ["React", "Tailwind CSS", "Chart.js", "Node.js", "Express", "JWT"],
    links: [
      { label: "Live Demo", url: "https://expense-tracker-20c32.web.app/" },
      { label: "GitHub", url: "https://github.com/thabie05/My_Capstone" }
    ]
  },
  credit: {
    title: "Debt Tracker",
    meta: "Debt Management Platform • Live",
    desc: "A comprehensive debt management application that tracks money lent to others, calculates interest and penalties (simple or compound), records repayments with priority allocation (penalties → interest → principal), and provides real‑time dashboards, transaction history, and bank statement import. Includes Firebase Authentication (email/Google), Firestore sync, debtor profiles, custom categories, currency/date settings, backup & restore, and PWA support for installable mobile experience.",
    tech: [
      "React",
      "Firebase Auth",
      "Firestore",
      "Tailwind CSS",
      "Vite",
      "PWA"
    ],
    links: [
      { label: "Live Demo", url: "https://credit-app-05.web.app" },
      { label: "GitHub", url: "https://github.com/thabie05/Credit_App" }
    ]
  }
};

// ===== Modal Logic =====
const modalOverlay = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalTech = document.getElementById('modalTech');
const modalLinks = document.getElementById('modalLinks');

function openModal(projectKey) {
  const data = projectData[projectKey];
  if (!data) return;

  modalTitle.textContent = data.title;
  modalMeta.textContent = data.meta;
  modalDesc.textContent = data.desc;

  modalTech.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');

  modalLinks.innerHTML = data.links.map(link =>
    `<a href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`
  ).join('');

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Event listeners
document.querySelectorAll('.project-card[data-project]').forEach(card => {
  card.addEventListener('click', function () {
    const key = this.dataset.project;
    openModal(key);
  });
});

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});
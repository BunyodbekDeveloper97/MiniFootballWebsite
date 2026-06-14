import { db, auth } from "../firebase/firebase-config.js";
import {
  collection,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

let players = [];

/* ================= AUTH ================= */
onAuthStateChanged(auth, (user) => {
  if (!user) location.href = "./login.html";
  const el = document.getElementById("adminEmail");
  if (el) el.textContent = user.email;
});

/* ================= DOM ================= */
const tableBody = document.getElementById("playersTable");
const searchInput = document.getElementById("searchInput");
const logoutBtn = document.getElementById("logoutBtn");
const exportBtn = document.getElementById("exportBtn");

/* ================= NORMALIZER ================= */
function normalizePosition(pos) {
  const map = {
    gk: "goalkeeper",
    goalkeeper: "goalkeeper",
    def: "defender",
    defender: "defender",
    mid: "midfielder",
    midfielder: "midfielder",
    st: "striker",
    striker: "striker",
  };

  return (
    map[
      String(pos || "")
        .toLowerCase()
        .trim()
    ] || "midfielder"
  );
}

function normalize(p, id) {
  return {
    docId: id,
    name: p.name || "Unknown",
    position: normalizePosition(p.position),
    age: Number(p.age) || 0,
    squadStatus: (p.squadStatus || "bench").toLowerCase(),
    captain: !!p.captain,
    avatarURL: p.avatarURL || "",
  };
}

/* ================= CAPTAIN SYSTEM ================= */
async function assignRandomCaptain() {
  const available = players.filter((p) => p.docId);

  if (available.length === 0) return;

  const random = available[Math.floor(Math.random() * available.length)];

  await updateDoc(doc(db, "players", random.docId), {
    captain: true,
  });
}

/* ================= AUTO FIX CAPTAIN ================= */
function ensureSingleCaptain() {
  const captains = players.filter((p) => p.captain);

  // agar 0 captain bo'lsa → random ber
  if (captains.length === 0 && players.length > 0) {
    assignRandomCaptain();
  }

  // agar 2+ captain bo'lsa → reset + 1 ta qoldir
  if (captains.length > 1) {
    captains.forEach(async (p, i) => {
      if (i !== 0) {
        await updateDoc(doc(db, "players", p.docId), {
          captain: false,
        });
      }
    });
  }
}

/* ================= FIRESTORE ================= */
onSnapshot(collection(db, "players"), (snap) => {
  players = snap.docs.map((d) => normalize(d.data(), d.id));

  ensureSingleCaptain(); // 🔥 AUTO FIX

  render(players);
  stats(players);
});

/* ================= STATS ================= */
function stats(data) {
  const count = (pos) => data.filter((x) => x.position === pos).length;

  document.getElementById("totalPlayers").textContent = data.length;
  document.getElementById("totalStrikers").textContent = count("striker");
  document.getElementById("totalMidfielders").textContent = count("midfielder");
  document.getElementById("totalDefenders").textContent = count("defender");
  document.getElementById("totalGoalkeepers").textContent = count("goalkeeper");
}

/* ================= ACTIONS ================= */
async function setStarter(id) {
  await updateDoc(doc(db, "players", id), {
    squadStatus: "starter",
  });
}

async function setBench(id) {
  await updateDoc(doc(db, "players", id), {
    squadStatus: "bench",
  });
}

async function removePlayer(id) {
  const player = players.find((p) => p.docId === id);

  await deleteDoc(doc(db, "players", id));

  // 🔥 if captain deleted → new captain
  if (player?.captain) {
    setTimeout(() => {
      assignRandomCaptain();
    }, 400);
  }
}

/* ================= RENDER ================= */
function render(data) {
  tableBody.innerHTML = "";

  data.forEach((p) => {
    const isStarter = p.squadStatus === "starter";

    tableBody.innerHTML += `
      <tr>

        <td>
          ${
            p.avatarURL
              ? `<img src="${p.avatarURL}" width="30" height="30" style="border-radius:50%">`
              : "👤"
          }
        </td>

        <td>${p.name}</td>
        <td>${p.position}</td>
        <td>${p.age}</td>

        <td>
          <span style="
            padding:4px 8px;
            border-radius:6px;
            background:${isStarter ? "#22c55e" : "#64748b"};
            color:white;
          ">
            ${p.squadStatus}
          </span>
        </td>

        <td>${p.captain ? "👑" : "-"}</td>

        <td>
          <button class="starter-btn ${isStarter ? "active" : ""}" data-id="${p.docId}">
            Starter
          </button>

          <button class="bench-btn ${!isStarter ? "active" : ""}" data-id="${p.docId}">
            Bench
          </button>

          <button class="delete-btn" data-id="${p.docId}">
            Delete
          </button>
        </td>

      </tr>
    `;
  });
}

/* ================= EVENTS ================= */
tableBody.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = btn.dataset.id;

  if (btn.classList.contains("starter-btn")) {
    await setStarter(id);
  }

  if (btn.classList.contains("bench-btn")) {
    await setBench(id);
  }

  if (btn.classList.contains("delete-btn")) {
    await removePlayer(id);
  }
});

/* ================= SEARCH ================= */
searchInput?.addEventListener("input", (e) => {
  const val = e.target.value.toLowerCase();

  render(
    players.filter((p) =>
      `${p.name} ${p.position} ${p.squadStatus}`.toLowerCase().includes(val),
    ),
  );
});

/* ================= LOGOUT ================= */
logoutBtn?.addEventListener("click", () => {
  signOut(auth);
  location.href = "./login.html";
});

/* =========================================================
   🚀 PDF EXPORT (UNCHANGED + SAFE)
========================================================= */
exportBtn?.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");

  const date = new Date().toLocaleString();

  const logo = new Image();
  logo.src = "../assets/SuwonFootballLogo1.PNG";

  logo.onload = () => {
    pdf.addImage(logo, "PNG", 80, 8, 50, 20);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("SUWON FOOTBALL FEDERATION", 105, 35, { align: "center" });

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");
    pdf.text("Players Report (Admin Dashboard)", 105, 42, {
      align: "center",
    });

    pdf.text(`Generated: ${date}`, 105, 48, { align: "center" });

    let y = 60;

    pdf.setFont("helvetica", "bold");
    pdf.text("No", 12, y);
    pdf.text("Name", 25, y);
    pdf.text("Position", 75, y);
    pdf.text("Age", 115, y);
    pdf.text("Status", 140, y);
    pdf.text("Captain", 175, y);

    pdf.line(10, y + 2, 200, y + 2);

    y += 10;

    pdf.setFont("helvetica", "normal");

    players.forEach((p, i) => {
      if (y > 270) {
        pdf.addPage();
        y = 20;
      }

      pdf.text(String(i + 1), 12, y);
      pdf.text((p.name || "-").slice(0, 18), 25, y);
      pdf.text(p.position, 75, y);
      pdf.text(String(p.age), 115, y);
      pdf.text(p.squadStatus, 140, y);
      pdf.text(p.captain ? "YES" : "-", 175, y);

      y += 8;
    });

    pdf.setFontSize(10);
    pdf.text(`Total Players: ${players.length}`, 14, 285);

    pdf.save("suwon-admin-report.pdf");
  };
});

import { db } from "../firebase/firebase-config.js";
import {
  collection,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const field = document.getElementById("field");
const groupAEl = document.getElementById("groupA");
const groupBEl = document.getElementById("groupB");
const benchEl = document.getElementById("bench");

let players = [];

/* POSITION CLEAN */
function clean(pos) {
  const map = {
    gk: "goalkeeper",
    goalkeeper: "goalkeeper",
    def: "defender",
    mid: "midfielder",
    st: "striker",
  };

  return map[String(pos).toLowerCase()] || "midfielder";
}

/* NORMALIZE */
function normalize(p, id) {
  return {
    id,
    name: p.name,
    position: clean(p.position),
    squadStatus: p.squadStatus || "bench",
  };
}

/* FIREBASE */
onSnapshot(collection(db, "players"), (snap) => {
  players = snap.docs.map((d) => normalize(d.data(), d.id));
  render();
});

/* SHUFFLE */
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

/* 5 VS 5 — respect squadStatus set in the admin dashboard */
function buildTeams() {
  const starters = shuffle(players.filter((p) => p.squadStatus === "starter"));
  const benchPlayers = players.filter((p) => p.squadStatus !== "starter");

  const groupA = starters.slice(0, 5);
  const groupB = starters.slice(5, 10);
  // starters beyond 10 overflow to bench display alongside actual bench players
  const bench = [...starters.slice(10), ...benchPlayers];

  return { groupA, groupB, bench };
}

/* FIXED POSITIONS (REAL FOOTBALL SHAPE) */
function renderField(a, b) {
  field.innerHTML = `
    <div class="center-line"></div>
    <div class="goal top-goal"></div>
    <div class="goal bottom-goal"></div>
  `;

  const aPos = [
    { top: "92%", left: "50%" }, // 🔥 GK (very close to goal)
    { top: "75%", left: "20%" },
    { top: "75%", left: "50%" },
    { top: "75%", left: "80%" },
    { top: "55%", left: "50%" },
  ];

  const bPos = [
    { top: "8%", left: "50%" }, // 🔥 GK (top goal)
    { top: "25%", left: "20%" },
    { top: "25%", left: "50%" },
    { top: "25%", left: "80%" },
    { top: "45%", left: "50%" },
  ];

  a.forEach((p, i) => drawPlayer(p, aPos[i]));
  b.forEach((p, i) => drawPlayer(p, bPos[i]));
}

/* PLAYER DRAW */
function drawPlayer(p, pos) {
  const div = document.createElement("div");
  div.className = "player";
  div.style.top = pos.top;
  div.style.left = pos.left;

  div.innerHTML = `
    <div class="card">
      ${p.name.slice(0, 10)}
    </div>
  `;

  field.appendChild(div);
}

/* GROUPS */
function renderGroups(a, b) {
  groupAEl.innerHTML = a.map((p) => `<div>🔴 ${p.name}</div>`).join("");
  groupBEl.innerHTML = b.map((p) => `<div>🔵 ${p.name}</div>`).join("");
}

/* BENCH */
function renderBench(b) {
  benchEl.innerHTML = b
    .map((p) => `<div class="bench-card">${p.name}</div>`)
    .join("");
}

/* MAIN */
function render() {
  const { groupA, groupB, bench } = buildTeams();

  renderField(groupA, groupB);
  renderGroups(groupA, groupB);
  renderBench(bench);
}

import { db } from "./firebase/firebase-config.js";
import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("playerForm");
  const loading = document.getElementById("loading");
  const successBox = document.getElementById("successBox");
  const submitBtn = document.getElementById("submitBtn");

  function cleanPosition(pos) {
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

    return map[String(pos).toLowerCase().trim()] || "midfielder";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    loading.classList.remove("hidden");

    try {
      const data = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        age: Number(document.getElementById("age").value),

        position: cleanPosition(document.getElementById("position").value),

        squadStatus: "bench",
        captain: false,
        avatarURL: "",
        createdAt: Date.now(),
      };

      await addDoc(collection(db, "players"), data);

      form.reset();
      successBox.classList.remove("hidden");
      setTimeout(() => successBox.classList.add("hidden"), 1500);
    } catch (err) {
      console.error(err);
    } finally {
      loading.classList.add("hidden");
      submitBtn.disabled = false;
    }
  });
});

/* ================= DARK / LIGHT MODE (APP.JS ONLY) ================= */

document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("themeToggle");

  let isLight = localStorage.getItem("theme") === "light";

  function applyTheme() {
    document.body.classList.toggle("light", isLight);
    if (themeBtn) {
      themeBtn.textContent = isLight ? "🌞" : "🌙";
    }
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }

  applyTheme();

  themeBtn?.addEventListener("click", () => {
    isLight = !isLight;
    applyTheme();
  });
});

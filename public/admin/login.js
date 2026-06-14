import { auth } from "../firebase/firebase-config.js";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const ADMIN_EMAIL = "suwonfootballfederation26@gmail.com";

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const errorText = document.getElementById("error");

onAuthStateChanged(auth, (user) => {
  if (user && user.email === ADMIN_EMAIL) {
    window.location.href = "./dashboard.html";
  }
});

function showError(message) {
  errorText.textContent = message;
}

async function login() {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  errorText.textContent = "";

  if (!email || !password) {
    showError("Please fill all fields");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    showError("Invalid email format");
    return;
  }

  loginBtn.disabled = true;
  loginBtn.textContent = "Logging in...";

  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);

    if (cred.user.email !== ADMIN_EMAIL) {
      await signOut(auth);
      showError("Access denied");
      return;
    }

    window.location.href = "./dashboard.html";
  } catch (error) {
    switch (error.code) {
      case "auth/invalid-credential":
        showError("Wrong email or password");
        break;

      case "auth/too-many-requests":
        showError("Too many attempts. Try again later.");
        break;

      default:
        showError("Login failed");
    }
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "Login";
  }
}

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  login();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    login();
  }
});

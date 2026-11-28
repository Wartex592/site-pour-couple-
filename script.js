
const SECRET_CODE = "111026";

const gate = document.getElementById("gate");
const site = document.getElementById("love-site");
const form = document.getElementById("code-form");
const codeInput = document.getElementById("secret-code");
const codeError = document.getElementById("code-error");

// SYSTÈME MUSICAL
const music = document.getElementById("background-music");
const secondMusic = document.getElementById("second-music");
secondMusic.volume = 1;
const musicToggle = document.getElementById("music-toggle");
const musicSelect = document.getElementById("music-select");

const playlists = [music, secondMusic];
let currentMusic = 0;

// CODE SECRET
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (codeInput.value.trim() === SECRET_CODE) {
    gate.classList.add("hidden");
    site.classList.remove("hidden");
    codeError.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    startFloatingHearts();
  } else {
    codeError.textContent = "Ce n’est pas le bon code, mon ange. Réessaie 💗";
    codeInput.value = "";
    codeInput.focus();
  }
});

// CHANGEMENT DE MUSIQUE
musicSelect.addEventListener("change", async () => {
  const wasPlaying = !playlists[currentMusic].paused;

  playlists[currentMusic].pause();

  currentMusic = Number(musicSelect.value);
  playlists[currentMusic].currentTime = 0;

  if (wasPlaying) {
    try {
      await playlists[currentMusic].play();
      musicToggle.textContent = "♫ Couper la musique";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch (error) {
      musicToggle.textContent = "♫ Lancer la musique";
      musicToggle.setAttribute("aria-pressed", "false");
    }
  } else {
    musicToggle.textContent = "♫ Lancer la musique";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

// BOUTON LANCER / PAUSE
musicToggle.addEventListener("click", async () => {
  const selectedMusic = playlists[currentMusic];

  if (selectedMusic.paused) {
    try {
      await selectedMusic.play();
      musicToggle.textContent = "♫ Couper la musique";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch (error) {
      musicToggle.textContent = "Ajoute tes fichiers MP3";
    }
  } else {
    selectedMusic.pause();
    musicToggle.textContent = "♫ Lancer la musique";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

// PETITS MOTS DOUX
const sweetMessages = [
  "Tu es ma plus belle pensées de la journée. ♡",
  "J’ai trop envie de contruire encore plein de souvenirs avec toi.",
  "tu es juste parfaite ne change jamais.",
  "quand je vois que c'est toi qui m'écrit ca me rend trop heureux. ✨",
  "je veux etre avec toi hier, aujourd'hui, demain et pour toujours.",
  "Si cette page te fait sourire, alors ma mission est réussie. 💗"
];

let lastMessage = -1;

document.getElementById("sweet-button").addEventListener("click", () => {
  let index = Math.floor(Math.random() * sweetMessages.length);

  if (sweetMessages.length > 1 && index === lastMessage) {
    index = (index + 1) % sweetMessages.length;
  }

  lastMessage = index;
  document.getElementById("sweet-message").textContent = sweetMessages[index];
});

// APERÇU DES PHOTOS
document.querySelectorAll(".photo-input").forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];

    if (!file) return;
    if (!file.type.startsWith("image/")) return;

    const preview = document.getElementById(input.dataset.target);
    const reader = new FileReader();

    reader.onload = () => {
      preview.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
});

// CŒURS FLOTTANTS
function startFloatingHearts() {
  const layer = document.querySelector(".floating-hearts");
  const symbols = ["♡", "♥", "✧"];

  setInterval(() => {
    if (document.hidden || site.classList.contains("hidden")) return;

    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 96}%`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    heart.style.animationDuration = `${6 + Math.random() * 5}s`;

    layer.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }, 1300);
}

window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
};

const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("hamburger-active");
  navMenu.classList.toggle("hidden");
});

const html = document.documentElement;
const toggle = document.getElementById("dark-toggle");

toggle.addEventListener("click", () => {
  html.classList.toggle("dark");

  localStorage.theme = html.classList.contains("dark") ? "dark" : "light";
});

if (localStorage.theme === "dark") {
  html.classList.add("dark");
}

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.remove("hidden");
    backToTop.classList.add("opacity-100");
  } else {
    backToTop.classList.add("opacity-0");
    setTimeout(() => {
      if (backToTop.classList.contains("opacity-0")) {
        backToTop.classList.add("hidden");
      }
    }, 300);
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const typingText = document.getElementById("typingText");

const words = [
  "Drummer",
  "Music Enthusiast",
  "Information Technology Student",
  "Web Learner",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  const currentText = currentWord.substring(0, charIndex);

  typingText.textContent = currentText;

  if (!isDeleting) {
    if (charIndex < currentWord.length) {
      charIndex++;
      setTimeout(typeEffect, 120);
    } else {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    }
  } else {
    if (charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 70);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, 300);
    }
  }
}

typeEffect();

window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");

  preloader.style.opacity = "0";
  preloader.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    preloader.style.display = "none";
  }, 500);
});

const loveBtn = document.getElementById("loveBtn");

loveBtn.addEventListener("click", () => {
  const rect = loveBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  for (let i = 0; i < 12; i++) {
    createConfetti(x, y);
  }
  loveBtn.classList.add("scale-125");
  setTimeout(() => loveBtn.classList.remove("scale-125"), 150);
});

function createConfetti(x, y) {
  const confetti = document.createElement("span");
  const icons = ["💙", "✨", "⭐", "💫", "😍", "🎉", "🎊"];
  confetti.innerText = icons[Math.floor(Math.random() * icons.length)];
  confetti.style.position = "fixed";
  confetti.style.left = `${x}px`;
  confetti.style.top = `${y}px`;
  confetti.style.fontSize = "14px";
  confetti.style.pointerEvents = "none";
  confetti.style.zIndex = "9999";

  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.random() * 80 + 40;

  confetti.animate(
    [
      { transform: "translate(0,0)", opacity: 1 },
      {
        transform: `translate(${Math.cos(angle) * distance}px, ${
          Math.sin(angle) * distance
        }px)`,
        opacity: 0,
      },
    ],
    {
      duration: 900,
      easing: "ease-out",
    },
  );

  document.body.appendChild(confetti);

  setTimeout(() => confetti.remove(), 900);
}

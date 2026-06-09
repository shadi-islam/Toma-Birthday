const sections = [
  {
    id: "memories",
    title: "Some of your pictures tho you didn't give me any of your today",
    subtitle: "I saved",
    icon: "📸",
    path: "cherished-memories.html",
    borderColor: "border-pink-300",
    accentBg: "bg-pink-100",
  },
  {
    id: "cake",
    title: "Birthday Cake",
    subtitle: "make a wish",
    icon: "🎂",
    path: "birthday-cake.html",
    borderColor: "border-amber-300",
    accentBg: "bg-amber-100",
  },
  {
    id: "surprises",
    title: "Birthday Surprises",
    subtitle: "unlock mystery",
    icon: "🎁",
    path: "birthday-surprises.html",
    borderColor: "border-purple-300",
    accentBg: "bg-purple-100",
  },
  {
    id: "complements",
    title: "Sweet Notes",
    subtitle: "words i adore",
    icon: "🌸",
    path: "complements.html",
    borderColor: "border-rose-300",
    accentBg: "bg-rose-100",
  },
];

const nicknameRotator = [
  "Dear Nest",
  "Toma",
  "Lily",
  "bondhu",
  "brother",
  "porinita",
  "srotosshini",
  "bhalobasha"
];

let currentIndex = 0;
let displayedText = "";
let nicknameIndex = 0;
let isDeleting = false;

const carouselViewport = document.getElementById("carousel-viewport");
const paginationDotsContainer = document.getElementById("pagination-dots");
const typingTextElement = document.getElementById("typing-text");
const particlesContainer = document.getElementById("particles-container");

document.addEventListener("DOMContentLoaded", () => {
  generateParticles();
  buildCarouselStructure();
  updateCarouselState();
  startTypingEngine();
  setupControlListeners();
  setupProposalModal(); // Hooks up the pop-up logic on load
});

function generateParticles() {
  const particleCount = 14;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.innerText = i % 2 === 0 ? "🌸" : "💖";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.fontSize = Math.random() > 0.5 ? "1.5rem" : "1rem";
    particlesContainer.appendChild(particle);
  }
}

function startTypingEngine() {
  const currentFullWord = nicknameRotator[nicknameIndex];
  let timerSpeed = isDeleting ? 40 : 90;

  if (!isDeleting && displayedText === currentFullWord) {
    timerSpeed = 1600;
    setTimeout(() => {
      isDeleting = true;
      startTypingEngine();
    }, timerSpeed);
    return;
  }

  if (isDeleting && displayedText === "") {
    isDeleting = false;
    nicknameIndex = (nicknameIndex + 1) % nicknameRotator.length;
    setTimeout(startTypingEngine, 200);
    return;
  }

  displayedText = isDeleting 
    ? currentFullWord.substring(0, displayedText.length - 1)
    : currentFullWord.substring(0, displayedText.length + 1);

  typingTextElement.innerText = displayedText;
  setTimeout(startTypingEngine, timerSpeed);
}

function buildCarouselStructure() {
  carouselViewport.innerHTML = "";
  paginationDotsContainer.innerHTML = "";

  sections.forEach((section, index) => {
    const card = document.createElement("div");
    card.className = `carousel-card ${section.borderColor}`;
    card.setAttribute("data-index", index);
    
    card.innerHTML = `
      <div class="card-inner">
        <div style="text-align: center; line-height: 1;">
          <span class="card-subtitle">${section.subtitle}</span>
          <h3 class="card-title">${section.title}</h3>
        </div>
        <div class="card-icon-box ${section.accentBg}">
          <span>${section.icon}</span>
        </div>
        <div class="card-action-area" id="action-area-${index}"></div>
      </div>
    `;

    card.addEventListener("click", () => handleCardClick(index, section.path));
    carouselViewport.appendChild(card);

    const dot = document.createElement("button");
    dot.className = "dot";
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateCarouselState();
    });
    paginationDotsContainer.appendChild(dot);
  });
}

function updateCarouselState() {
  const cards = document.querySelectorAll(".carousel-card");
  const dots = document.querySelectorAll(".dot");

  cards.forEach((card, index) => {
    let offset = index - currentIndex;
    if (currentIndex === sections.length - 1 && index === 0) offset = 1;
    if (currentIndex === 0 && index === sections.length - 1) offset = -1;

    let opacity = 0;
    let transformValue = `translateX(0px) scale(0.5)`;
    let zIndex = 0;
    let pointerEvents = "none";

    if (offset === 0) {
      opacity = 1;
      transformValue = `translateX(0px) scale(1)`;
      zIndex = 30;
      pointerEvents = "auto";
      renderActionButton(index);
    } else if (offset === 1) {
      opacity = 0.5;
      transformValue = `translateX(115px) scale(0.82)`;
      zIndex = 20;
      pointerEvents = "auto";
      clearActionButton(index);
    } else if (offset === -1) {
      opacity = 0.5;
      transformValue = `translateX(-115px) scale(0.82)`;
      zIndex = 20;
      pointerEvents = "auto";
      clearActionButton(index);
    } else {
      clearActionButton(index);
    }

    card.style.opacity = opacity;
    card.style.transform = transformValue;
    card.style.zIndex = zIndex;
    card.style.pointerEvents = pointerEvents;
  });

  dots.forEach((dot, index) => {
    if (index === currentIndex) {
      dot.classList.add("active");
      dot.style.width = "1.5rem";
    } else {
      dot.classList.remove("active");
      dot.style.width = "0.5rem";
    }
  });
}

function renderActionButton(index) {
  const container = document.getElementById(`action-area-${index}`);
  if (container && !container.hasChildNodes()) {
    const btn = document.createElement("span");
    btn.className = "open-btn";
    btn.innerHTML = "Open 💖";
    container.appendChild(btn);
  }
}

function clearActionButton(index) {
  const container = document.getElementById(`action-area-${index}`);
  if (container) container.innerHTML = "";
}

function handleCardClick(index, path) {
  let offset = index - currentIndex;
  if (currentIndex === sections.length - 1 && index === 0) offset = 1;
  if (currentIndex === 0 && index === sections.length - 1) offset = -1;

  if (offset === 0) {
    window.location.href = path;
  } else if (offset === 1) {
    handleNext();
  } else if (offset === -1) {
    handlePrev();
  }
}

function handleNext() {
  currentIndex = (currentIndex + 1) % sections.length;
  updateCarouselState();
}

function handlePrev() {
  currentIndex = (currentIndex - 1 + sections.length) % sections.length;
  updateCarouselState();
}

function setupControlListeners() {
  document.getElementById("prev-btn-desktop").addEventListener("click", handlePrev);
  document.getElementById("next-btn-desktop").addEventListener("click", handleNext);
  document.getElementById("prev-btn-mobile").addEventListener("click", handlePrev);
  document.getElementById("next-btn-mobile").addEventListener("click", handleNext);
}

/* --- Interactive Pop-up Feature Functions --- */
function setupProposalModal() {
  const overlay = document.getElementById("proposal-overlay");
  const yesBtn = document.getElementById("proposal-yes-btn");
  const noBtn = document.getElementById("proposal-no-btn");

  yesBtn.addEventListener("click", () => {
    overlay.style.opacity = "0";
    setTimeout(() => {
      overlay.style.display = "none";
    }, 500);
  });

  noBtn.addEventListener("mouseover", moveNoButton);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  function moveNoButton() {
    const padding = 20; 
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = "fixed";
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
  }
}
// 💡 CONFIGURATION: Place your 10 image details here safely!
const memoriesData = [
  {
    title: "Beautiful Day Out",
    caption: "our happy moment",
    image: "memory1.jpg", 
    description: "Remember when we took this picture? The lighting was perfect, the weather was amazing, and being there with you made it completely unforgettable."
  },
  {
    title: "Café Coffee Dates",
    caption: "sweet coffee hours",
    image: "memory2.jpg", 
    description: "Chattering about everything under the sun over sweet warm coffee cups. I could spend endless lifetimes listening to you laugh like that."
  },
  {
    title: "Unexpected Adventure",
    caption: "exploring together",
    image: "memory3.jpg",
    description: "We didn't plan for things to turn out exactly this way, but getting lost with you is still a million times better than arriving anywhere else alone."
  },
  {
    title: "Quiet Moments",
    caption: "peace and laughter",
    image: "memory4.jpg",
    description: "Sometimes my favorite pictures aren't the loudest ones, but the little simple instances where we're just resting, smiling, and feeling completely safe."
  },
  {
    title: "Celebrating Milestones",
    caption: "cheers to us",
    image: "memory5.jpg",
    description: "Proud of you then, proud of you now, and excited to stand by your side cheering for every incredible achievement waiting in your bright future!"
  },
  {
    title: "Midnight Walks",
    caption: "under the stars",
    image: "memory6.jpg", 
    description: "The world is so incredibly peaceful when everyone else is asleep, and it's just us sharing thoughts under the night sky."
  },
  {
    title: "Rainy Day Comfort",
    caption: "warm and cozy",
    image: "memory7.jpg", 
    description: "The rain outside didn't matter at all. As long as I am sitting near your presence, any gloomy storm instantly turns into sunshine."
  },
  {
    title: "The Big Smile",
    caption: "pure joy",
    image: "memory8.jpg",
    description: "This smile right here is the absolute engine to my day. Never forget how much happiness you radiating out brings into this universe."
  },
  {
    title: "Silly Selfies",
    caption: "making faces",
    image: "memory9.jpg",
    description: "No filters needed when we look this goofy! I hope we remain this wonderfully weird together even hundreds of centuries from now."
  },
  {
    title: "Perfect View",
    caption: "next to you",
    image: "memory10.jpg",
    description: "The horizon was stunning, sure, but honestly? I found myself looking at you way more than the scenery behind."
  }
];

let activeIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("DOMContentLoaded", () => {
  generateBackgroundDrift();
  buildCarouselDOM();
  updateCarouselView();
  setupNavigationTrackers();
});

function generateBackgroundDrift() {
  const container = document.getElementById("particles-container");
  const count = 12;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.innerText = i % 2 === 0 ? "🌸" : "💖";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    particle.style.fontSize = Math.random() > 0.5 ? "1.5rem" : "1rem";
    container.appendChild(particle);
  }
}

function buildCarouselDOM() {
  const viewport = document.getElementById("memories-viewport");
  const indicatorsContainer = document.getElementById("carousel-indicators");
  
  viewport.innerHTML = "";
  indicatorsContainer.innerHTML = "";

  memoriesData.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.setAttribute("data-id", idx);
    
    const angleRotation = (idx % 3 === 0) ? -3 : (idx % 2 === 0) ? 3 : -1.5;
    card.style.setProperty("--rot-deg", `${angleRotation}deg`);

    // Injected grain layer dynamically directly over picture box element structures
    card.innerHTML = `
      <div class="polaroid-img-box">
        <img src="${item.image}" alt="${item.title}">
        <div class="grain-overlay"></div>
      </div>
      <p class="polaroid-caption">${item.caption}</p>
    `;

    card.addEventListener("click", () => {
      if (idx === activeIndex) {
        launchMemoryLightbox(item);
      } else {
        activeIndex = idx;
        updateCarouselView();
      }
    });

    viewport.appendChild(card);

    const dot = document.createElement("button");
    dot.className = idx === 0 ? "indicator-dot active" : "indicator-dot";
    dot.addEventListener("click", () => {
      activeIndex = idx;
      updateCarouselView();
    });
    indicatorsContainer.appendChild(dot);
  });
}

function updateCarouselView() {
  const cards = document.querySelectorAll(".polaroid-card");
  const dots = document.querySelectorAll(".indicator-dot");
  const maxIdx = memoriesData.length;

  cards.forEach((card, idx) => {
    let offset = idx - activeIndex;
    
    // Boundary calculations optimized to handle large 10 image arrays fluidly
    if (offset < -1 && activeIndex === maxIdx - 1 && idx === 0) offset = 1;
    if (offset > 1 && activeIndex === 0 && idx === maxIdx - 1) offset = -1;

    let opac = 0;
    let tf = `translateX(0px) scale(0.4) rotate(0deg)`;
    let zIdx = 0;
    let pointerEv = "none";

    if (offset === 0) {
      opac = 1;
      const baseRot = card.style.getPropertyValue("--rot-deg") || "0deg";
      tf = `translateX(0px) scale(1) rotate(${baseRot})`;
      zIdx = 30;
      pointerEv = "auto";
    } else if (offset === 1 || (activeIndex === maxIdx - 1 && idx === 0)) {
      opac = 0.45;
      tf = `translateX(120px) scale(0.8) rotate(6deg)`;
      zIdx = 20;
      pointerEv = "auto";
    } else if (offset === -1 || (activeIndex === 0 && idx === maxIdx - 1)) {
      opac = 0.45;
      tf = `translateX(-120px) scale(0.8) rotate(-6deg)`;
      zIdx = 20;
      pointerEv = "auto";
    }

    card.style.opacity = opac;
    card.style.transform = tf;
    card.style.zIndex = zIdx;
    card.style.pointerEvents = pointerEv;
  });

  dots.forEach((dot, idx) => {
    if (idx === activeIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function launchMemoryLightbox(dataItem) {
  const overlay = document.getElementById("lightbox-overlay");
  document.getElementById("lightbox-img").src = dataItem.image;
  document.getElementById("lightbox-title").innerText = dataItem.title;
  document.getElementById("lightbox-desc").innerText = dataItem.description;
  
  // Clean text injectors handle image frame noise layers perfectly
  if(!document.querySelector(".lightbox-img-frame .grain-overlay")) {
     const innerGrain = document.createElement("div");
     innerGrain.className = "grain-overlay";
     document.querySelector(".lightbox-img-frame").appendChild(innerGrain);
  }

  overlay.classList.add("reveal");
}

function slideNext() {
  activeIndex = (activeIndex + 1) % memoriesData.length;
  updateCarouselView();
}

function slidePrev() {
  activeIndex = (activeIndex - 1 + memoriesData.length) % memoriesData.length;
  updateCarouselView();
}

function setupNavigationTrackers() {
  document.getElementById("slide-left-btn").addEventListener("click", slidePrev);
  document.getElementById("slide-right-btn").addEventListener("click", slideNext);

  const overlayPanel = document.getElementById("lightbox-overlay");
  document.getElementById("close-lightbox-btn").addEventListener("click", () => {
    overlayPanel.classList.remove("reveal");
  });
  
  overlayPanel.addEventListener("click", (e) => {
    if (e.target === overlayPanel) overlayPanel.classList.remove("reveal");
  });

  const trackViewport = document.getElementById("memories-viewport");
  
  trackViewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  trackViewport.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
  }, { passive: true });
}

function handleSwipeGesture() {
  const threshold = 45;
  if (touchStartX - touchEndX > threshold) {
    slideNext();
  } else if (touchEndX - touchStartX > threshold) {
    slidePrev();
  }
}
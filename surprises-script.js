document.addEventListener("DOMContentLoaded", () => {
  generateBackgroundDrift();
  initSurpriseBoxEngine();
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

function initSurpriseBoxEngine() {
  const giftWrappers = document.querySelectorAll(".gift-box-wrapper");
  const instructionText = document.getElementById("instruction-text");
  const proposalOverlay = document.getElementById("proposal-overlay");
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");

  let openCount = 0;

  giftWrappers.forEach(wrapper => {
    const box = wrapper.querySelector(".gift-box");
    
    box.addEventListener("click", () => {
      if (wrapper.classList.contains("opened")) return;

      wrapper.classList.add("opened");
      openCount++;

      // Emit programmatic physical poof bursts from the box centers
      triggerBoxBurst(box);

      // Track progression completion state loop
      if (openCount === giftWrappers.length) {
        instructionText.innerText = "✨ Memories unlocked! ✨";
        instructionText.style.color = "#BE185D";

        // Display ultimate sweet declaration card interface automatically
        setTimeout(() => {
          triggerScreenCelebration();
          proposalOverlay.classList.add("reveal");
        }, 1500);
      } else {
        instructionText.innerText = "There's another surprise box waiting!";
        instructionText.style.color = "#A855F7";
      }
    });
  });

  // Wire Button Action Event loops handlers 
  yesBtn.addEventListener("click", () => {
    triggerScreenCelebration();
    yesBtn.innerText = "Thank you! 🥰💖";
    setTimeout(() => {
      proposalOverlay.classList.remove("reveal");
    }, 2000);
  });

  // Soft loophole bypass override configuration (converts no option to alternative yes)
  noBtn.addEventListener("click", () => {
    triggerScreenCelebration();
    noBtn.innerText = "Yay! 🤭❤️";
    setTimeout(() => {
      proposalOverlay.classList.remove("reveal");
    }, 2000);
  });
}

function triggerBoxBurst(boxElement) {
  const items = ["✨", "🎉", "💜", "⭐"];
  const rect = boxElement.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.className = "sparkle";
    p.innerText = items[Math.floor(Math.random() * items.length)];
    
    const dx = (Math.random() - 0.5) * 120;
    const dy = (Math.random() - 0.5) * 120 - 20;

    p.style.setProperty("--dir-x", `${dx}px`);
    p.style.setProperty("--dir-y", `${dy}px`);
    p.style.setProperty("--rot", `${Math.random() * 180}deg`);
    p.style.left = `${startX}px`;
    p.style.top = `${startY}px`;
    p.style.position = "fixed";

    document.body.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
}

function triggerScreenCelebration() {
  const elements = ["💖", "🌸", "✨", "🎉", "⭐"];
  const count = 35;

  for (let i = 0; i < count; i++) {
    const item = document.createElement("div");
    item.className = "sparkle";
    item.innerText = elements[Math.floor(Math.random() * elements.length)];
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 260 + 60;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 20;

    item.style.setProperty("--dir-x", `${dx}px`);
    item.style.setProperty("--dir-y", `${dy}px`);
    item.style.setProperty("--rot", `${Math.random() * 360}deg`);
    
    item.style.left = `50%`;
    item.style.top = `50%`;
    item.style.position = "fixed";
    item.style.fontSize = Math.random() > 0.5 ? "1.8rem" : "1.2rem";

    document.body.appendChild(item);
    item.addEventListener("animationend", () => item.remove());
  }
}
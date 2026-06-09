document.addEventListener("DOMContentLoaded", () => {
  generateBackgroundDrift();
  initCandleInteractions();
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

// Logic Engine to track and handle candle clicks
function initCandleInteractions() {
  const candles = document.querySelectorAll(".candle-wrapper");
  const instructionText = document.getElementById("instruction-text");
  const wishOverlay = document.getElementById("wish-overlay");
  const closeOverlayBtn = document.getElementById("close-overlay-btn");
  
  let blownOutCount = 0;

  candles.forEach(candle => {
    candle.addEventListener("click", () => {
      // Check if candle is already blown out
      if (candle.classList.contains("blown-out")) return;

      // Extinguish candle
      candle.classList.add("blown-out");
      blownOutCount++;

      // Emit localized individual puff smoke sparkles directly from the top wick
      triggerMicroPuff(candle);

      // Dynamically upgrade instruction text
      const remaining = candles.length - blownOutCount;
      if (remaining > 0) {
        instructionText.innerText = `Great job! ${remaining} more ${remaining === 1 ? 'candle' : 'candles'} left!`;
        instructionText.style.color = "#DB2777";
      } else {
        // Complete! Trigger ultimate magical burst explosion
        instructionText.innerText = "✨ Magic is in the air! ✨";
        instructionText.style.color = "#BE185D";
        
        setTimeout(() => {
          triggerGrandCelebrationBurst();
        }, 300);

        setTimeout(() => {
          wishOverlay.classList.add("reveal");
        }, 1200);
      }
    });
  });

  // Re-initialization framework loops if modal closed
  closeOverlayBtn.addEventListener("click", () => {
    wishOverlay.classList.remove("reveal");
    blownOutCount = 0;
    instructionText.innerText = "Tap or click each flame to blow it out and unlock your wish!";
    instructionText.style.color = "";
    
    setTimeout(() => {
      candles.forEach(candle => candle.classList.remove("blown-out"));
    }, 400);
  });
}

// Sparkle Burst Logic for a Single Wick
function triggerMicroPuff(candleElement) {
  const particles = ["💨", "✨", "⚪"];
  const rect = candleElement.querySelector(".wick").getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top;

  for (let i = 0; i < 6; i++) {
    const p = document.createElement("div");
    p.className = "sparkle";
    p.innerText = particles[Math.floor(Math.random() * particles.length)];
    
    const dx = (Math.random() - 0.5) * 60;
    const dy = -Math.random() * 40 - 10;
    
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

// Super celebratory massive screen explosion
function triggerGrandCelebrationBurst() {
  const elements = ["✨", "💖", "🌸", "🎉", "⭐", "🦄"];
  const stage = document.querySelector(".cake-stage");
  const rect = stage.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 3;

  for (let i = 0; i < 40; i++) {
    const item = document.createElement("div");
    item.className = "sparkle";
    item.innerText = elements[Math.floor(Math.random() * elements.length)];
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 250 + 80;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 40; // upward bias

    item.style.setProperty("--dir-x", `${dx}px`);
    item.style.setProperty("--dir-y", `${dy}px`);
    item.style.setProperty("--rot", `${Math.random() * 360}deg`);
    item.style.left = `${startX}px`;
    item.style.top = `${startY}px`;
    item.style.position = "fixed";
    item.style.fontSize = Math.random() > 0.5 ? "1.8rem" : "1.2rem";

    document.body.appendChild(item);
    item.addEventListener("animationend", () => item.remove());
  }
}
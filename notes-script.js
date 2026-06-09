document.addEventListener("DOMContentLoaded", () => {
  generateBackgroundDrift();
});

function generateBackgroundDrift() {
  const container = document.getElementById("particles-container");
  const count = 12;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.innerText = i % 2 === 0 ? "🌸" : "💖";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 7}s`;
    particle.style.fontSize = Math.random() > 0.5 ? "1.4rem" : "1rem";
    container.appendChild(particle);
  }
}
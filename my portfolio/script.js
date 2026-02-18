// PARTICLES
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    color: { value: "#ffffff" },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.2,
      width: 1
    },
    move: { enable: true, speed: 2 }
  }
});

// TYPING EFFECT
const text = "Web Engineer";
let i = 0;

function typing() {
  const el = document.getElementById("typing");
  if (!el) return;

  if (i === 0) el.innerHTML = "";

  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}

typing();






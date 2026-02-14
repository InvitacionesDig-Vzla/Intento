// ------------------ ABRIR SOBRE ------------------
const seal = document.getElementById("seal");
const cover = document.getElementById("cover");
const inner = document.getElementById("inner");
const envelope = document.getElementById("envelope");
const music = document.getElementById("music");

seal.addEventListener("click", () => {
  envelope.classList.add("open");

  // Espera la animación antes de mostrar la invitación
  setTimeout(() => {
    cover.style.display = "none";
    inner.style.display = "block";
    music.pause(); // Opcional: detiene música al abrir
  }, 1000);
});

// ------------------ CONTROL DE MÚSICA ------------------
function playMusic() { music.play(); }
function pauseMusic() { music.pause(); }

// ------------------ SCROLL SUAVE ------------------
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ------------------ CONTADOR DE DÍAS ------------------
const eventDate = new Date("March 15, 2026 19:00:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById("countdown").innerHTML =
    days + " días " + hours + " horas " + minutes + " minutos ";
}, 1000);

// ------------------ RSVP ------------------
document.getElementById("rsvpForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Gracias por confirmar tu asistencia 💖");
});

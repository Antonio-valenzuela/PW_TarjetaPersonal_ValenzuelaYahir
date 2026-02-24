// script.js
// Interactividad mínima y profesional:
// 1) Cambiar tema claro/oscuro
// 2) Mostrar/ocultar intereses
// 3) Mensaje dinámico al pasar el mouse por la tarjeta
// 4) Copiar correo al portapapeles
// 5) Año automático en el footer

// script.js
// script.js
const btnTheme = document.getElementById("btnTheme");
const btnToggleIntereses = document.getElementById("btnToggleIntereses");
const interesesBox = document.getElementById("interesesBox");
const year = document.getElementById("year");
const cvCard = document.getElementById("cvCard");
const hoverNote = document.getElementById("hoverNote");
const btnCopyEmail = document.getElementById("btnCopyEmail");
const emailText = document.getElementById("emailText");

let interesesVisible = true;

year.textContent = String(new Date().getFullYear());

// Tema claro/oscuro
btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("theme-light");
});

// Mostrar/ocultar intereses
btnToggleIntereses.addEventListener("click", () => {
  interesesVisible = !interesesVisible;
  interesesBox.style.display = interesesVisible ? "block" : "none";
  btnToggleIntereses.setAttribute("aria-expanded", String(interesesVisible));
});

// Mensaje dinámico hover
cvCard.addEventListener("mouseenter", () => {
  hoverNote.textContent = "Disponible para prácticas / puesto junior en desarrollo backend y bases de datos.";
});

cvCard.addEventListener("mouseleave", () => {
  hoverNote.textContent = "";
});

// Copiar correo (solo si ya reemplazaste el placeholder)
btnCopyEmail.addEventListener("click", (e) => {
  e.preventDefault();

  const email = (emailText?.textContent || "").trim();
  const isPlaceholder = email.includes("<<") || email.includes(">>") || email.length < 6;

  if (isPlaceholder) {
    alert("Primero reemplaza <<tu_correo@dominio.com>> por tu correo real en index.html.");
    return;
  }

  navigator.clipboard.writeText(email)
    .then(() => alert("Correo copiado ✅"))
    .catch(() => alert("No se pudo copiar el correo. Intenta manualmente."));
});
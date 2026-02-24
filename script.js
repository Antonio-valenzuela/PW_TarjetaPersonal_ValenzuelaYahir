// script.js
// Interactividad mínima y profesional:
// 1) Cambiar tema claro/oscuro
// 2) Mostrar/ocultar intereses
// 3) Mensaje dinámico al pasar el mouse por la tarjeta
// 4) Copiar correo al portapapeles
// 5) Año automático en el footer

(() => {
  const STORAGE_KEY = "cv_theme";

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);

  // Elements
  const body = document.body;
  const btnTheme = $("#btnTheme");
  const btnToggleIntereses = $("#btnToggleIntereses");
  const interesesBox = $("#interesesBox");
  const cvCard = $("#cvCard");
  const hoverNote = $("#hoverNote");
  const yearEl = $("#year");
  const btnCopyEmail = $("#btnCopyEmail");
  const emailText = $("#emailText");

  // ---- Año automático
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---- Tema (persistente)
  const applyTheme = (theme) => {
    body.classList.remove("theme-light", "theme-dark");
    body.classList.add(theme);

    // Accesibilidad: actualiza texto del botón (opcional)
    if (btnTheme) {
      btnTheme.textContent = theme === "theme-dark" ? "Tema claro" : "Tema oscuro";
      btnTheme.setAttribute(
        "aria-label",
        theme === "theme-dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
      );
    }
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "theme-dark" || savedTheme === "theme-light") {
    applyTheme(savedTheme);
  } else {
    applyTheme("theme-light");
  }

  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      const isDark = body.classList.contains("theme-dark");
      const next = isDark ? "theme-light" : "theme-dark";
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  }

  // ---- Mostrar / ocultar intereses
  if (btnToggleIntereses && interesesBox) {
    const setExpanded = (expanded) => {
      btnToggleIntereses.setAttribute("aria-expanded", String(expanded));
      interesesBox.hidden = !expanded;

      // Para animación suave con CSS (.collapse)
      interesesBox.classList.toggle("is-collapsed", !expanded);
      interesesBox.classList.toggle("is-expanded", expanded);
    };

    // Estado inicial: visible
    setExpanded(true);

    btnToggleIntereses.addEventListener("click", () => {
      const expanded = btnToggleIntereses.getAttribute("aria-expanded") === "true";
      setExpanded(!expanded);
    });
  }

  // ---- Mensaje dinámico al hover en tarjeta CV
  if (cvCard && hoverNote) {
    const baseText =
      "Tip: pasa el mouse por esta tarjeta. Puedes mostrar un mensaje dinámico para dar “personalidad profesional”.";
    const hoverText =
      "✅ Enfoque profesional: claridad, estructura Harvard y un diseño limpio para reclutadores.";

    hoverNote.textContent = baseText;

    cvCard.addEventListener("mouseenter", () => {
      hoverNote.textContent = hoverText;
      hoverNote.classList.add("is-active");
    });

    cvCard.addEventListener("mouseleave", () => {
      hoverNote.textContent = baseText;
      hoverNote.classList.remove("is-active");
    });
  }

  // ---- Copiar correo
  if (btnCopyEmail && emailText) {
    btnCopyEmail.addEventListener("click", async (e) => {
      e.preventDefault();
      const email = (emailText.textContent || "").trim();
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        // Feedback discreto
        const original = btnCopyEmail.textContent;
        btnCopyEmail.textContent = "Copiado ✓";
        btnCopyEmail.classList.add("is-success");

        setTimeout(() => {
          btnCopyEmail.textContent = original || "Copiar correo";
          btnCopyEmail.classList.remove("is-success");
        }, 1200);
      } catch {
        // Fallback: selección manual si clipboard no está disponible
        const range = document.createRange();
        range.selectNodeContents(emailText);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);

        const original = btnCopyEmail.textContent;
        btnCopyEmail.textContent = "Seleccionado";
        setTimeout(() => (btnCopyEmail.textContent = original || "Copiar correo"), 1200);
      }
    });
  }
})();

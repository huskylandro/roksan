/* =========================================================
   ROKSAN ATELIER · Interacciones
   ========================================================= */
(function () {
  "use strict";

  /* Año en el footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Navegación: fondo al hacer scroll */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Reveal al entrar en viewport */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Cursor glow (solo punteros finos) */
  var glow = document.querySelector(".cursor-glow");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (glow && fine) {
    var gx = 0, gy = 0, cx = 0, cy = 0, raf;
    window.addEventListener("mousemove", function (e) {
      gx = e.clientX; gy = e.clientY;
      glow.classList.add("active");
      if (!raf) raf = requestAnimationFrame(loop);
    });
    window.addEventListener("mouseout", function () { glow.classList.remove("active"); });
    function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      raf = (Math.abs(gx - cx) > 0.5 || Math.abs(gy - cy) > 0.5)
        ? requestAnimationFrame(loop) : null;
    }
  }

  /* Parallax sutil del hero */
  var heroContent = document.querySelector(".hero__content");
  if (heroContent && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y < window.innerHeight) {
        heroContent.style.transform = "translateY(" + y * 0.18 + "px)";
        heroContent.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.8)));
      }
    }, { passive: true });
  }

  /* Formulario de contacto (demostración, sin backend) */
  var form = document.getElementById("leadForm");
  var status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var email = form.email.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!nombre || !valid.test(email)) {
        status.style.color = "#e0a0a0";
        status.textContent = "Por favor, indique su nombre y un correo válido.";
        return;
      }
      status.style.color = "";
      status.textContent = "Gracias, " + nombre.split(" ")[0] + ". Un especialista le contactará en breve.";
      form.reset();
      // Reposiciona las etiquetas flotantes tras reset
      Array.prototype.forEach.call(form.querySelectorAll("input, textarea"), function (el) { el.blur(); });
    });
  }
})();

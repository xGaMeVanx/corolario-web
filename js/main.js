/* Corolario — interacciones */
(function () {
  "use strict";

  /* ---------- Menú móvil ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  /* ---------- Año dinámico ---------- */
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }

  /* ---------- Copiar correo (respaldo si no hay cliente de correo) ---------- */
  var copyBtn = document.getElementById("copyMail");
  if (copyBtn) {
    var label = copyBtn.querySelector(".cm-label");
    var orig = label ? label.textContent : "";
    var timer = null;
    var done = function () {
      copyBtn.classList.add("copied");
      if (label) { label.textContent = "¡Copiado!"; }
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () {
        copyBtn.classList.remove("copied");
        if (label) { label.textContent = orig; }
      }, 1800);
    };
    var fallbackCopy = function (mail) {
      try {
        var ta = document.createElement("textarea");
        ta.value = mail; ta.setAttribute("readonly", "");
        ta.style.position = "absolute"; ta.style.left = "-9999px";
        document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); document.body.removeChild(ta);
        done();
      } catch (e) { /* sin portapapeles: el texto sigue visible para copiar a mano */ }
    };
    copyBtn.addEventListener("click", function () {
      var mail = copyBtn.getAttribute("data-mail");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done, function () { fallbackCopy(mail); });
      } else {
        fallbackCopy(mail);
      }
    });
  }

  /* ---------- "Enviar correo": abre Gmail en pestaña nueva y lanza el mailto ----------
     window.open se ejecuta dentro del gesto de clic (no lo bloquea el navegador →
     pestaña nueva fiable). No se llama a preventDefault, así que el mailto nativo
     del href se dispara igual: quien tenga cliente de correo de escritorio lo verá
     abrirse además de la pestaña de Gmail. */
  var mailBtn = document.getElementById("mailBtn");
  if (mailBtn) {
    mailBtn.addEventListener("click", function () {
      var mail = mailBtn.getAttribute("href").replace(/^mailto:/, "");
      var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(mail);
      window.open(gmail, "_blank", "noopener");
    });
  }

  /* ---------- Encabezado sólido al hacer scroll ---------- */
  var hdr = document.getElementById("hdr");
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle("solid", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Fondo animado: red de nodos ---------- */
  var canvas = document.getElementById("net");
  if (!canvas) { return; }
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var nodes = [], mouse = { x: -9999, y: -9999 }, raf = null, visible = true;
  var MAX = 134;

  function resize() {
    var r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(74, Math.max(26, (W * H) / 15500)));
    nodes = [];
    for (var i = 0; i < target; i++) {
      nodes.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 1, hot: Math.random() < 0.14
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!reduce) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) { n.vx *= -1; }
        if (n.y < 0 || n.y > H) { n.vy *= -1; }
      }
      var dxm = mouse.x - n.x, dym = mouse.y - n.y, dm = Math.sqrt(dxm * dxm + dym * dym);
      if (dm < 150 && !reduce) { n.x += dxm / dm * 0.5; n.y += dym / dm * 0.5; }
    }
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX) {
          ctx.strokeStyle = "rgba(120,150,255," + (1 - d / MAX) * 0.5 + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
        }
      }
    }
    for (var k = 0; k < nodes.length; k++) {
      var p = nodes[k];
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.hot ? "rgba(54,214,166,.95)" : "rgba(170,190,255,.8)";
      ctx.fill();
    }
    if (!reduce && visible) { raf = requestAnimationFrame(frame); }
  }

  function start() { if (raf) { cancelAnimationFrame(raf); } frame(); }

  window.addEventListener("resize", function () { resize(); if (!raf || reduce) { start(); } }, { passive: true });
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener("pointerleave", function () { mouse.x = -9999; mouse.y = -9999; });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible && !reduce) { start(); } else if (raf) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0.01 }).observe(canvas);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    else if (visible && !reduce) { start(); }
  });

  resize();
  start();
})();

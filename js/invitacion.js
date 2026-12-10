/* =========================================================
   Lógica de la invitación (no hace falta editar este archivo)
   Funciona al abrir index.html con doble clic: sin módulos ni fetch.
   ========================================================= */
(function () {
  "use strict";

  var C = window.INVITACION || {};
  var POR_CONFIRMAR = "Por confirmar";

  function texto(v) { return (typeof v === "string" ? v : "").trim(); }
  function esEnlace(v) { return /^https?:\/\/\S+$/i.test(texto(v)); }

  function activarEnlace(el, url) {
    if (!el) return;
    if (esEnlace(url)) {
      el.href = texto(url);
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.removeAttribute("aria-disabled");
      el.removeAttribute("title");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.title = "Disponible muy pronto";
    }
  }

  /* ---------- Datos de lugares ---------- */
  document.querySelectorAll("[data-dato]").forEach(function (dd) {
    var partes = dd.getAttribute("data-dato").split(".");
    var valor = texto((C[partes[0]] || {})[partes[1]]);
    dd.textContent = valor || POR_CONFIRMAR;
    dd.classList.toggle("pendiente", !valor);
  });
  document.querySelectorAll("[data-mapa]").forEach(function (a) {
    activarEnlace(a, (C[a.getAttribute("data-mapa")] || {}).mapa);
  });

  /* ---------- Pinterest ---------- */
  activarEnlace(document.getElementById("botonPinterest"), (C.vestimenta || {}).pinterest);

  /* ---------- Pase (?pase=1 … ?pase=5) ---------- */
  function leerPase() {
    var v = "";
    try { v = new URLSearchParams(window.location.search).get("pase") || ""; } catch (e) { v = ""; }
    v = v.trim();
    return /^[1-6]$/.test(v) ? parseInt(v, 10) : 1;
  }
  var pase = leerPase();
  var personas = pase === 1 ? "1 persona" : pase + " personas";

  var tituloPase = document.getElementById("textoPase");
  tituloPase.innerHTML = "Pase para <strong>" + pase + "</strong> " + (pase === 1 ? "persona" : "personas");
  tituloPase.setAttribute("aria-label", "Pase para " + personas);
  document.getElementById("detallePase").textContent =
    pase === 1 ? "Hemos reservado 1 lugar en tu honor." : "Hemos reservado " + pase + " lugares en tu honor.";

  /* ---------- WhatsApp ---------- */
  var wa = C.whatsapp || {};
  var numero = texto(wa.numero).replace(/\D/g, "");
  var botonWA = document.getElementById("botonWhatsApp");
  var avisoWA = document.getElementById("avisoWhatsApp");
  if (numero.length >= 10) {
    var plantilla = texto(wa.mensaje) ||
      "¡Hola! Quiero confirmar mi asistencia a los XV años de Ximena Navarro.\nMi pase es para {pase}.\n\nNombre del invitado: \nAsistiremos: ___ de {cantidad}";
    var mensaje = plantilla.split("{pase}").join(personas).split("{cantidad}").join(String(pase));
    activarEnlace(botonWA, "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje));
    avisoWA.hidden = true;
  } else {
    activarEnlace(botonWA, "");
    avisoWA.hidden = false;
  }

  /* ---------- Cuenta regresiva ---------- */
  var ev = C.evento || {};
  var fecha = /^\d{4}-\d{2}-\d{2}$/.test(texto(ev.fecha)) ? texto(ev.fecha) : "2026-12-20";
  var hora = /^([01]\d|2[0-3]):[0-5]\d$/.test(texto(ev.hora)) ? texto(ev.hora) : "00:00";
  var zona = /^[+-]\d{2}:\d{2}$/.test(texto(ev.zonaHoraria)) ? texto(ev.zonaHoraria) : "-07:00";
  var objetivo = new Date(fecha + "T" + hora + ":00" + zona).getTime();

  var celdas = {};
  document.querySelectorAll("[data-unidad]").forEach(function (el) { celdas[el.getAttribute("data-unidad")] = el; });
  var nota = document.getElementById("cuentaNota");
  var dos = function (n) { return (n < 10 ? "0" : "") + n; };
  var intervalo;

  function actualizar() {
    var resto = Math.max(0, objetivo - Date.now());
    var s = Math.floor(resto / 1000);
    celdas.dias.textContent = dos(Math.floor(s / 86400));
    celdas.horas.textContent = dos(Math.floor((s % 86400) / 3600));
    celdas.minutos.textContent = dos(Math.floor((s % 3600) / 60));
    celdas.segundos.textContent = dos(s % 60);
    if (resto === 0) {
      nota.textContent = "¡Llegó el gran día!";
      clearInterval(intervalo);
    }
  }
  if (!isNaN(objetivo)) {
    actualizar();
    intervalo = setInterval(actualizar, 1000);
  }

  /* ---------- Música ---------- */
  var mus = C.musica || {};
  var boton = document.getElementById("botonMusica");
  var leyenda = document.getElementById("textoMusica");
  var audio = new Audio();
  audio.loop = true;
  audio.preload = "none";
  audio.volume = Math.min(1, Math.max(0, Number(mus.volumen) || 0.8));
  var ruta = texto(mus.archivo);

  function estado(sonando, mensaje) {
    boton.setAttribute("aria-pressed", sonando ? "true" : "false");
    boton.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
    leyenda.textContent = mensaje || (sonando ? "Sonando · toca para pausar" : "Toca para escuchar");
  }
  function sinCancion() {
    estado(false, "Canción pendiente");
  }

  audio.addEventListener("error", function () { if (ruta) sinCancion(); });
  audio.addEventListener("pause", function () { estado(false); });
  audio.addEventListener("play", function () { estado(true); });

  boton.addEventListener("click", function () {
    if (!ruta) { sinCancion(); return; }
    if (!audio.src) audio.src = ruta;
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { sinCancion(); });
    } else {
      audio.pause();
    }
  });

  /* ---------- Aparición suave de secciones ---------- */
  var secciones = document.querySelectorAll(".revelar");
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducido || !("IntersectionObserver" in window)) {
    secciones.forEach(function (s) { s.classList.add("visible"); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    secciones.forEach(function (s) { obs.observe(s); });
  }
})();

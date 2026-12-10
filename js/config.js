/* =========================================================
   DATOS EDITABLES DE LA INVITACIÓN
   ---------------------------------------------------------
   Cambia solo lo que está entre comillas "..." y guarda.
   Si dejas un dato vacío (""), la página mostrará «Por confirmar»
   y su botón se quedará deshabilitado.
   ========================================================= */

window.INVITACION = {

  /* ---------- Fecha del evento (cuenta regresiva) ---------- */
  evento: {
    fecha: "2026-12-20",      // Formato AAAA-MM-DD
    hora: "",                 // Formato 24 h "HH:MM", ej. "18:30". Vacío = inicio del día (00:00)
    zonaHoraria: "-07:00"     // Hora local de Sinaloa (UTC-7, sin horario de verano)
  },

  /* ---------- Ceremonia religiosa ---------- */
  ceremonia: {
    lugar: "Iglesia Nuestra Señora de Guadalupe",                // ej. "Parroquia de San José"
    hora: "6:00 PM",                 // ej. "6:00 p. m."
    direccion: "Calle Antonio Rosales s/n, entre Av. 21 de Septiembre y Av. Gabriel Leyva Solano, Ejido Compuertas",            // ej. "Av. Juárez 123, Centro, Culiacán, Sin."
    mapa: "https://maps.app.goo.gl/aA1SDDJaf4WUiBcN8"                  // Pega aquí el enlace de Google Maps (https://maps.app.goo.gl/...)
  },

  /* ---------- Recepción ---------- */
  recepcion: {
    lugar: "Salón de Eventos Abu Dhabi",
    hora: "8:00 PM",
    direccion: "Blvd. Zacatecas 4826, Progresivo San Rafael",
    mapa: "https://maps.app.goo.gl/kLSnXHPBh6UryMqC7"
  },

  /* ---------- Vestimenta ---------- */
  vestimenta: {
    pinterest: "https://pin.it/70iG2JNUQ"
  },

  /* ---------- Confirmación por WhatsApp ---------- */
  whatsapp: {
    // Número con lada de país, solo dígitos. México: 52 + 10 dígitos, ej. "526671234567"
    numero: "526681844989",
    // {pase} se reemplaza por «1 persona», «3 personas», etc.  {cantidad} por el número.
    mensaje: "¡Hola! Quiero confirmar mi asistencia a los XV años de Ximena Navarro.\n" +
             "Mi pase es para {pase}.\n\n" +
             "Nombre del invitado: \n" +
             "Asistiremos: ___ de {cantidad}"
  },

  /* ---------- Música ---------- */
  musica: {
    // Coloca tu canción en assets/musica/ con este nombre (o cambia la ruta)
    archivo: "assets/musica/cancion.mp3",
    volumen: 0.8              // De 0 a 1
  }
};

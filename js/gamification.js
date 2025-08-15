// gamification.js

function obtenerProgreso() {
    const username = localStorage.getItem("loggedUser");
    const progreso = JSON.parse(localStorage.getItem("puntos_" + username)) || { puntos: 0, diasActivos: 0 };
    return progreso;
  }
  
  function guardarProgreso(progreso) {
    const username = localStorage.getItem("loggedUser");
    localStorage.setItem("puntos_" + username, JSON.stringify(progreso));
  }
  
  function sumarPuntos(cantidad = 5) {
    const progreso = obtenerProgreso();
    progreso.puntos += cantidad;
    guardarProgreso(progreso);
    actualizarPuntosUI();
  }
  
  function marcarDiaActivo() {
    const progreso = obtenerProgreso();
    progreso.diasActivos += 1;
    guardarProgreso(progreso);
  }
  
  function actualizarPuntosUI() {
    const progreso = obtenerProgreso();
    const puntosUI = document.getElementById("puntos");
    if (puntosUI) puntosUI.innerText = `Puntos: ${progreso.puntos} 🟡`;
  }
  
  function mostrarRetoDelDia() {
    const retos = [
      "Registra una emoción antes de dormir.",
      "Haz una pausa de 2 minutos para respirar.",
      "Escribe 3 cosas que agradeces hoy.",
      "Revisa tus emociones de la semana."
    ];
    const reto = retos[Math.floor(Math.random() * retos.length)];
    const retoUI = document.getElementById("reto");
    if (retoUI) retoUI.innerText = `🎯 Reto de hoy: ${reto}`;
  }
  
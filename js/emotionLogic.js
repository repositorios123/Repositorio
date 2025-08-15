// emotionLogic.js

// Cargar emociones desde localStorage
function obtenerEmocionesUsuario() {
    const username = localStorage.getItem("loggedUser");
    const registros = JSON.parse(localStorage.getItem("emociones_" + username)) || [];
    return registros;
  }
  
  // Obtener últimas N emociones
  function ultimasEmociones(n = 5) {
    const registros = obtenerEmocionesUsuario();
    return registros.slice(-n).map(r => r.emocion);
  }
  
  // Contar ocurrencias
  function contarEmociones(lista) {
    return lista.reduce((acc, emocion) => {
      acc[emocion] = (acc[emocion] || 0) + 1;
      return acc;
    }, {});
  }
  
  // Seleccionar emoción predominante
  function emocionDominante(ultimas) {
    const conteo = contarEmociones(ultimas);
    return Object.keys(conteo).reduce((a, b) => (conteo[a] > conteo[b] ? a : b), "feliz");
  }
  
  // Mostrar recomendación
  function mostrarRecomendacion() {
    const ultimas = ultimasEmociones(5);
    const emocion = emocionDominante(ultimas);
    const opciones = recomendacionesPorEmocion[emocion] || [];
    const recomendacion = opciones[Math.floor(Math.random() * opciones.length)];
  
    const contenedor = document.getElementById("recomendacion");
    if (contenedor) contenedor.innerText = recomendacion;
  }

  function mostrarRecomendacionDirecta(emocion) {
    const opciones = recomendacionesPorEmocion[emocion] || [];
    const recomendacion = opciones[Math.floor(Math.random() * opciones.length)];
    const contenedor = document.getElementById("recomendacion");
    if (contenedor) contenedor.innerText = recomendacion;
  }
  
// Variables globales
const emotionSelect = document.getElementById('emotion');
const descriptionInput = document.getElementById('description');
const saveBtn = document.getElementById('saveEmotion');
const historyContainer = document.getElementById('history');
const ctx = document.getElementById('emotionChart').getContext('2d');
const logoutBtn = document.getElementById('logoutBtn');

let currentUser = localStorage.getItem('currentUser');
let emotionChart;

// Colores para cada emoción para la gráfica
const emotionColors = {
  "Feliz": "#2e7d32",
  "Triste": "#1565c0",
  "Enojado": "#b71c1c",
  "Ansioso": "#ef6c00",
  "Calmado": "#6a1b9a"
};



// Función para cargar emociones guardadas del usuario
function loadEmotions() {
  const emotionsJSON = localStorage.getItem(`emotions_${currentUser}`);
  return emotionsJSON ? JSON.parse(emotionsJSON) : [];
}

// Función para guardar emociones del usuario
function saveEmotion() {
  const selectedEmotion = emotionSelect.value;
  const description = descriptionInput.value.trim();

  if (!selectedEmotion) {
    showAlert('Por favor, selecciona una emoción.', 'warning');
    return;
  }

  const emotions = loadEmotions();

  const newEntry = {
    emotion: selectedEmotion,
    description,
    date: new Date().toISOString()
  };

  emotions.push(newEntry);
  localStorage.setItem(`emotions_${currentUser}`, JSON.stringify(emotions));

  // Limpiar inputs
  emotionSelect.value = '';
  descriptionInput.value = '';

  showAlert('Emoción guardada con éxito.', 'success');

  renderHistory();
  updateChart();
}

// Mostrar alertas estilo Bootstrap
function showAlert(message, type = 'success') {
  let alertPlaceholder = document.getElementById('alertPlaceholder');
  if (!alertPlaceholder) {
    alertPlaceholder = document.createElement('div');
    alertPlaceholder.id = 'alertPlaceholder';
    const formSection = document.getElementById('emotionForm').parentElement;
    formSection.appendChild(alertPlaceholder);
  }

  alertPlaceholder.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>
  `;
}

// Función para mostrar historial de emociones
function renderHistory() {
  const emotions = loadEmotions();
  if (emotions.length === 0) {
    historyContainer.innerHTML = '<p class="text-muted">No hay emociones registradas aún.</p>';
    return;
  }

  let html = '';
  emotions.slice().reverse().forEach(e => {
    const date = new Date(e.date);
    html += `
      <div class="card mb-2" role="article" aria-label="Registro de emoción">
        <div class="card-body">
          <h5 class="card-title">${getEmotionEmoji(e.emotion)} ${e.emotion}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${date.toLocaleString()}</h6>
          <p class="card-text">${e.description || '<em>Sin comentario</em>'}</p>
        </div>
      </div>
    `;
  });
  historyContainer.innerHTML = html;
}

// Función que devuelve emoji según emoción
function getEmotionEmoji(emotion) {
  switch (emotion.toLowerCase()) {
    case 'feliz': return '😊';
    case 'triste': return '😢';
    case 'enojado': return '😠';
    case 'ansioso': return '😰';
    case 'calmado': return '😌';
    default: return '🙂';
  }
}

// Función para actualizar el gráfico
function updateChart() {
  const emotions = loadEmotions();

  const emotionCounts = {};
  emotions.forEach(e => {
    emotionCounts[e.emotion] = (emotionCounts[e.emotion] || 0) + 1;
  });

  const labels = Object.keys(emotionCounts);
  const data = labels.map(label => emotionCounts[label]);
  const backgroundColors = labels.map(label => emotionColors[label] || '#999');

  if (emotionChart) emotionChart.destroy();

  emotionChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Frecuencia de emociones',
        data,
        backgroundColor: backgroundColors,
        borderColor: 'white',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            color: 'white',
            font: {
              size: 14
            }
          },
          grid: {
            color: 'rgba(255,255,255,0.1)'
          }
        },
        y: {
          beginAtZero: true,
          precision: 0,
          ticks: {
            stepSize: 1,
            color: 'white',
            font: {
              size: 14
            }
          },
          grid: {
            color: 'rgba(255,255,255,0.1)'
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#333',
          titleColor: '#fff',
          bodyColor: '#fff',
          callbacks: {
            label: ctx => ` ${ctx.parsed.y} vez${ctx.parsed.y > 1 ? 'es' : ''}`
          }
        }
      }
    }
  });
  
  
}

// Inicialización al cargar la página
function init() {
  if (!currentUser) {
    window.location.href = 'index.html';
    return;
  }

  renderHistory();
  updateChart();

  saveBtn.addEventListener('click', saveEmotion);

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  });
}

init();

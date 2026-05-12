// Seleccionamos elementos
const valor = document.getElementById("valor");
const entrada = document.getElementById("tiempoEntrada");
const iniciar = document.getElementById("iniciar");
const pausar = document.getElementById("pausar");
const reiniciar = document.getElementById("reiniciar");

// Variables
let tiempo = 0;
let tiempoInicial = 0;
let intervalo = null;

// Función para emitir un pitido (alarma) usando Web Audio API
function reproducirAlarma() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  
  // Tocar 3 pitidos
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, ctx.currentTime + i * 0.5); // Frecuencia del pitido
    
    gainNode.gain.setValueAtTime(1, ctx.currentTime + i * 0.5);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.5 + 0.4);
    
    osc.start(ctx.currentTime + i * 0.5);
    osc.stop(ctx.currentTime + i * 0.5 + 0.4);
  }
}

// Función para actualizar la UI
function actualizarPantalla() {
  valor.textContent = tiempo;
  
  // Cambiar el color basado en el porcentaje de tiempo restante
  if (tiempoInicial > 0) {
    const porcentaje = tiempo / tiempoInicial;
    if (porcentaje > 0.5) {
      valor.style.color = "green"; // Mucho tiempo
    } else if (porcentaje > 0.2) {
      valor.style.color = "orange"; // Poco tiempo
    } else {
      valor.style.color = "red"; // Casi se acaba
    }
  } else {
    valor.style.color = "black";
  }
}

// Lógica del temporizador
function tick() {
  if (tiempo > 0) {
    tiempo--;
    actualizarPantalla();
  } else {
    clearInterval(intervalo);
    intervalo = null;
    reproducirAlarma();
  }
}

// Eventos
iniciar.addEventListener("click", () => {
  if (!intervalo) {
    // Si no hay tiempo seteado, tomar de la entrada
    if (tiempo === 0) {
      const segs = parseInt(entrada.value);
      if (isNaN(segs) || segs <= 0) return;
      tiempo = segs;
      tiempoInicial = segs;
      actualizarPantalla();
    }
    intervalo = setInterval(tick, 1000);
  }
});

pausar.addEventListener("click", () => {
  if (intervalo) {
    clearInterval(intervalo);
    intervalo = null;
  }
});

reiniciar.addEventListener("click", () => {
  if (intervalo) clearInterval(intervalo);
  intervalo = null;
  tiempo = 0;
  tiempoInicial = 0;
  entrada.value = "";
  actualizarPantalla();
});
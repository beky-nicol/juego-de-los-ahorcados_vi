const bancoCiclos = {

1: [
    {
        palabra: "MOUSE",
        pistaInicial: "Periférico que se usa para mover el cursor y hacer clic.",
        pistasExtra: [
            "Tiene botones izquierdo y derecho.",
            "Se utiliza para seleccionar opciones en la pantalla.",
            "Puede ser con cable o inalámbrico."
        ]
    },
    {
        palabra: "TECLADO",
        pistaInicial: "Periférico que permite escribir letras, números y símbolos.",
        pistasExtra: [
            "Se usa para escribir documentos.",
            "Tiene teclas de función y números.",
            "Puede conectarse por USB o Bluetooth."
        ]
    }
],

2: [
    {
        palabra: "MONITOR",
        pistaInicial: "Dispositivo donde se observa la información de la computadora.",
        pistasExtra: [
            "Muestra imágenes y videos.",
            "Es un periférico de salida.",
            "Se conecta mediante HDMI o VGA."
        ]
    },
    {
        palabra: "IMPRESORA",
        pistaInicial: "Dispositivo que imprime documentos e imágenes en papel.",
        pistasExtra: [
            "Puede usar tinta o tóner.",
            "Permite obtener copias físicas.",
            "Algunas también escanean documentos."
        ]
    }
],

3: [
    {
        palabra: "HARDWARE",
        pistaInicial: "Conjunto de todas las partes físicas de una computadora.",
        pistasExtra: [
            "Se puede tocar.",
            "Incluye el monitor, teclado y procesador.",
            "Es diferente del software."
        ]
    },
    {
        palabra: "SOFTWARE",
        pistaInicial: "Conjunto de programas que hacen funcionar la computadora.",
        pistasExtra: [
            "No se puede tocar.",
            "Incluye el sistema operativo y las aplicaciones.",
            "Windows y Linux son ejemplos."
        ]
    }
],

4: [
    {
        palabra: "WINDOWS",
        pistaInicial: "Sistema operativo utilizado en muchas computadoras.",
        pistasExtra: [
            "Fue desarrollado por Microsoft.",
            "Permite ejecutar programas.",
            "Las versiones más conocidas son Windows 10 y 11."
        ]
    },
    {
        palabra: "LINUX",
        pistaInicial: "Sistema operativo muy utilizado en servidores y por técnicos en informática.",
        pistasExtra: [
            "Es de software libre.",
            "Existen distribuciones como Ubuntu y Linux Mint.",
            "Se usa mucho en mantenimiento y programación."
        ]
    }
],

5: [
    {
        palabra: "MEMORIA",
        pistaInicial: "Componente que almacena temporalmente la información mientras el equipo está encendido.",
        pistasExtra: [
            "También se conoce como memoria RAM.",
            "Ayuda a ejecutar varios programas al mismo tiempo.",
            "Al apagar la computadora, su contenido se pierde."
        ]
    },
    {
        palabra: "PROCESADOR",
        pistaInicial: "Componente que realiza los cálculos y controla el funcionamiento de la computadora.",
        pistasExtra: [
            "Se conoce como el cerebro del equipo.",
            "Está instalado en la placa madre.",
            "Intel y AMD fabrican este componente."
        ]
    }
],

6: [
    {
        palabra: "ETHERNET",
        pistaInicial: "Tecnología que permite conectar una computadora a una red mediante un cable.",
        pistasExtra: [
            "Utiliza un conector RJ45.",
            "Es más estable que una conexión Wi-Fi.",
            "Se usa mucho en laboratorios y oficinas."
        ]
    },
    {
        palabra: "FORMATEAR",
        pistaInicial: "Proceso que prepara un disco para instalar nuevamente un sistema operativo.",
        pistasExtra: [
            "Elimina la información almacenada.",
            "Se realiza antes de una instalación limpia.",
            "Es una tarea común en mantenimiento."
        ]
    }
],

7: [
    {
        palabra: "PASTATERMICA",
        pistaInicial: "Material que ayuda a transferir el calor del procesador al disipador.",
        pistasExtra: [
            "Se coloca entre el procesador y el disipador.",
            "Se cambia durante el mantenimiento preventivo.",
            "Ayuda a mantener una buena temperatura."
        ]
    },
    {
        palabra: "MULTIMETRO",
        pistaInicial: "Herramienta que permite medir voltaje, continuidad y resistencia.",
        pistasExtra: [
            "Sirve para revisar fuentes de poder.",
            "También se conoce como téster.",
            "Es muy utilizada por los técnicos."
        ]
    }
],
8: [
    {
        palabra: "SOBRECALENTAMIENTO",
        pistaInicial: "Problema que ocurre cuando un componente alcanza una temperatura demasiado alta.",
        pistasExtra: [
            "Puede hacer que la computadora se apague sola.",
            "Sucede por polvo, mala ventilación o falta de pasta térmica.",
            "El mantenimiento preventivo ayuda a evitar este problema."
        ]
    },
    {
        palabra: "MANTENIMIENTO",
        pistaInicial: "Conjunto de acciones para cuidar y mantener en buen estado una computadora.",
        pistasExtra: [
            "Puede ser preventivo o correctivo.",
            "Incluye limpieza y revisión de componentes.",
            "Ayuda a prolongar la vida útil del equipo."
        ]
    }
]
};

// Paleta de Colores de los Sectores (Inspirada en tu imagen: Rojo, Naranja, Verde, Morado, Amarillo, Blanco, Azul, etc.)
const coloresSectores = ["#e74c3c", "#e67e22", "#2ecc71", "#9b59b6", "#f1c40f", "#ffffff", "#3498db", "#1abc9c"];

let ciclosDisponibles = Object.keys(bancoCiclos).map(Number);
let cicloSeleccionado = null;
let preguntaFaseIndice = 0; 
let totalPreguntasRespondidasGlobal = 0;
let historialResultados = [];

let palabraObjetivo = "";
let lettersAdivinadas = [];
let intentosRestantes = 6;
let pistasUtilizadasCount = 0;
let tiempoRestante = 60;
let temporizadorIntervalo;
let juegoTerminadoParaPregunta = false;

let nombreJugador1 = "";
let nombreJugador2 = "";
let turnoDeJugadorActual = "";

const estadosAhorcadoVisual = [
    "   +---+\n   |   |\n   O   |\n  /|\\  |\n  / \\  |\n       |", 
    "   +---+\n   |   |\n   O   |\n  /|\\  |\n  /    |\n       |", 
    "   +---+\n   |   |\n   O   |\n  /|\\  |\n       |\n       |", 
    "   +---+\n   |   |\n   O   |\n  /|   |\n       |\n       |", 
    "   +---+\n   |   |\n   O   |\n   |   |\n       |\n       |", 
    "   +---+\n   |   |\n   O   |\n       |\n       |\n       |", 
    "   +---+\n   |   |\n       |\n       |\n       |\n       |"  
];

// Nodos DOM
const pantallaRuleta = document.getElementById("pantalla-ruleta");
const pantallaRegistro = document.getElementById("pantalla-registro");
const pantallaJuego = document.getElementById("pantalla-juego");
const pantallaResultados = document.getElementById("pantalla-resultados");

const inputJ1 = document.getElementById("jugador1");
const inputJ2 = document.getElementById("jugador2");
const tituloCiclo = document.getElementById("titulo-ciclo");
const canvasRuleta = document.getElementById("ruleta-canvas");
const ctx = canvasRuleta.getContext("2d");
const textoResultadoRuleta = document.getElementById("texto-resultado-ruleta");
const btnGirarRuleta = document.getElementById("btn-girar-ruleta");

const infoCiclo = document.getElementById("info-ciclo");
const infoTiempo = document.getElementById("info-tiempo");
const infoVidas = document.getElementById("info-vidas");
const textTurnoJugador = document.getElementById("turno-jugador");
const divAhorcadoVisual = document.getElementById("contenedor-ahorcado");
const pPistaPregunta = document.getElementById("pista-pregunta");
const divPalabraOculta = document.getElementById("palabra-oculta");
const pTextoPistaExtra = document.getElementById("texto-pista-extra");
const btnPista = document.getElementById("btn-pista");
const spanPistasRestantes = document.getElementById("pistas-restantes");
const contenedorOpcionesTeclado = document.getElementById("opciones");
const bloqueRetro = document.getElementById("retroalimentacion");
const textoRetro = document.getElementById("texto-retroalimentacion");
const btnSiguiente = document.getElementById("btn-siguiente");
const bloqueResultadoFinal = document.getElementById("resultadoFinal");

// DIBUJAR LA RULETA DINÁMICAMENTE EN EL CANVAS
function dibujarRuleta() {
    const numSectores = ciclosDisponibles.length;
    if (numSectores === 0) return;

    const anguloSector = (2 * Math.PI) / numSectores;
    const centroX = canvasRuleta.width / 2;
    const centroY = canvasRuleta.height / 2;
    const radio = centroX - 10;

    ctx.clearRect(0, 0, canvasRuleta.width, canvasRuleta.height);

    for (let i = 0; i < numSectores; i++) {
        const anguloInicio = i * anguloSector;
        const anguloFin = anguloInicio + anguloSector;

        // Dibujar el sector de color
        ctx.beginPath();
        ctx.moveTo(centroX, centroY);
        ctx.arc(centroX, centroY, radio, anguloInicio, anguloFin);
        ctx.closePath();
        ctx.fillStyle = coloresSectores[ciclosDisponibles[i] - 1];
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#050816";
        ctx.stroke();

        // Escribir el texto rotado (ej: "Ciclo 1")
        ctx.save();
        ctx.translate(centroX, centroY);
        ctx.rotate(anguloInicio + anguloSector / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = ciclosDisponibles[i] === 6 ? "#000000" : "#ffffff";
        ctx.font = "bold 16px 'Orbitron', sans-serif";
        ctx.fillText(`Ciclo ${ciclosDisponibles[i]}`, radio - 20, 5);
        ctx.restore();
    }

    // Círculo central blanco/vacío (Como en tu imagen)
    ctx.beginPath();
    ctx.arc(centroX, centroY, 40, 0, 2 * Math.PI);
    ctx.fillStyle = "#e8f9ff";
    ctx.fill();
    ctx.stroke();
}

// Inicializar primera vista de la ruleta
dibujarRuleta();

// GIRAR LA RULETA CON CANVAS
let gradosRotacionAcumulados = 0;
btnGirarRuleta.addEventListener("click", () => {
    if (ciclosDisponibles.length === 0) return;
    btnGirarRuleta.disabled = true;
    textoResultadoRuleta.textContent = "Sorteando ciclo académico...";

// ESCUCHAR EL CLIC DEL BOTÓN PARA RESTAURAR TODOS LOS CICLOS EN LA RULETA
document.getElementById("btn-restaurar-ruleta").addEventListener("click", () => {
    if (confirm("¿Deseas restaurar todos los ciclos en la ruleta? (Se volverán a mostrar del 1 al 8)")) {
        // 1. Volver a llenar el array con todos los ciclos
        ciclosDisponibles = Object.keys(bancoCiclos).map(Number);
        
        // 2. Redibujar la ruleta con los 8 sectores completos de inmediato
        dibujarRuleta();
        
        // 3. Resetear textos y asegurar que el botón de girar esté activo
        textoResultadoRuleta.textContent = "¡Ruleta restaurada! Gira para seleccionar un ciclo.";
        btnGirarRuleta.disabled = false;
    }
});

    // Elegir índice al azar
    let indiceAzar = Math.floor(Math.random() * ciclosDisponibles.length);
    cicloSeleccionado = ciclosDisponibles[indiceAzar];

    // Calcular el ángulo donde se encuentra el ciclo seleccionado para que apunte a la flecha derecha (0 radianes / 360 grados)
    const numSectores = ciclosDisponibles.length;
    const anguloSectorGrados = 360 / numSectores;
    const centroSectorGrados = (indiceAzar * anguloSectorGrados) + (anguloSectorGrados / 2);

    // Compensación para que frene exactamente en la flecha de la derecha (0° en Canvas)
    const gradosDestino = 360 - centroSectorGrados;

    // Sumar múltiples vueltas (4 a 6 vueltas completas) para el efecto visual de velocidad
    gradosRotacionAcumulados += 1440 + gradosDestino - (gradosRotacionAcumulados % 360);
    canvasRuleta.style.transform = `rotate(${gradosRotacionAcumulados}deg)`;

    setTimeout(() => {
        textoResultadoRuleta.innerHTML = `¡Es turno del <span style="color:#00f5ff">Ciclo ${cicloSeleccionado}</span>!`;
        setTimeout(() => {
            pantallaRuleta.classList.add("oculto");
            pantallaRegistro.classList.remove("oculto");
            tituloCiclo.textContent = `Registro: Ciclo ${cicloSeleccionado}`;
            inputJ1.value = "";
            inputJ2.value = "";
        }, 1500);
    }, 4000);
});

// GUARDAR PARTICIPANTES E INICIAR JUEGO
document.getElementById("btn-iniciar-nivel").addEventListener("click", () => {
    nombreJugador1 = inputJ1.value.trim();
    nombreJugador2 = inputJ2.value.trim();
    if (!nombreJugador1 || !nombreJugador2) {
        alert("Por favor, ingresen el nombre de ambos participantes.");
        return;
    }
    pantallaRegistro.classList.add("oculto");
    pantallaJuego.classList.remove("oculto");
    preguntaFaseIndice = 0;
    iniciarPreguntaAhorcado();
});

// LOGICA JUEGO AHORCADO
function iniciarPreguntaAhorcado() {
    juegoTerminadoParaPregunta = false;
    lettersAdivinadas = [];
    intentosRestantes = 6;
    pistasUtilizadasCount = 0;
    tiempoRestante = 60;

    turnoDeJugadorActual = preguntaFaseIndice === 0 ? nombreJugador1 : nombreJugador2;

    const datosPregunta = bancoCiclos[cicloSeleccionado][preguntaFaseIndice];
    palabraObjetivo = datosPregunta.palabra.toUpperCase();

    infoCiclo.textContent = `Ciclo Activo: ${cicloSeleccionado}° Ciclo`;
    infoVidas.textContent = `Intentos: ${intentosRestantes}`;
    textTurnoJugador.textContent = `Turno de: ${turnoDeJugadorActual}`;
    pPistaPregunta.textContent = `Pista Inicial: ${datosPregunta.pistaInicial}`;
    pTextoPistaExtra.textContent = "";
    spanPistasRestantes.textContent = 3;
    btnPista.disabled = false;
    bloqueRetro.classList.add("oculto");
    btnSiguiente.classList.add("oculto");

    actualizarPalabraOculta();
    actualizarDibujoAhorcado();
    generarTecladoVirtual();

    infoTiempo.textContent = `Tiempo: ${tiempoRestante}s`;
    clearInterval(temporizadorIntervalo);
    temporizadorIntervalo = setInterval(() => {
        tiempoRestante--;
        infoTiempo.textContent = `Tiempo: ${tiempoRestante}s`;
        if (tiempoRestante <= 0) {
            clearInterval(temporizadorIntervalo);
            finalizarPregunta(false, "¡Se agotó el tiempo!");
        }
    }, 1000);
}

function actualizarPalabraOculta() {
    let display = "";
    for (let i = 0; i < palabraObjetivo.length; i++) {
        let letra = palabraObjetivo[i];
        if (lettersAdivinadas.includes(letra)) {
            display += letra + " ";
        } else {
            display += "_ ";
        }
    }
    divPalabraOculta.textContent = display.trim();
}

function actualizarDibujoAhorcado() {
    divAhorcadoVisual.innerHTML = `
        <pre style="font-family: monospace; line-height: 1.2; background: rgba(0,0,0,0.5); padding: 15px; border-radius: 10px; display: inline-block; text-align: left; color: #c77dff; border: 1px solid rgba(199,125,255,0.3);">
            ${estadosAhorcadoVisual[intentosRestantes]}
        </pre>
    `;
}

function generarTecladoVirtual() {
    contenedorOpcionesTeclado.innerHTML = "";
    const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    alfabeto.forEach(letra => {
        const btnLetra = document.createElement("button");
        btnLetra.className = "opcion";
        btnLetra.style.marginTop = "0";
        btnLetra.style.padding = "10px";
        btnLetra.textContent = letra;
        btnLetra.addEventListener("click", () => presionarLetra(btnLetra, letra));
        contenedorOpcionesTeclado.appendChild(btnLetra);
    });
}

function presionarLetra(nodoBoton, letraPresionada) {
    if (juegoTerminadoParaPregunta) return;
    nodoBoton.disabled = true;

    if (palabraObjetivo.includes(letraPresionada)) {
        nodoBoton.classList.add("correcta");
        lettersAdivinadas.push(letraPresionada);
        actualizarPalabraOculta();

        const palabraLimpia = palabraObjetivo.replace(/\s/g, "");
        const gano = palabraLimpia.split("").every(l => lettersAdivinadas.includes(l));
        if (gano) finalizarPregunta(true, "¡Correcto! Descubriste la palabra.");
    } else {
        nodoBoton.classList.add("incorrecta");
        intentosRestantes--;
        infoVidas.textContent = `Intentos: ${intentosRestantes}`;
        actualizarDibujoAhorcado();
        if (intentosRestantes <= 0) finalizarPregunta(false, "¡Ahorcado! Sin intentos.");
    }
}

btnPista.addEventListener("click", () => {
    if (juegoTerminadoParaPregunta || pistasUtilizadasCount >= 3) return;
    const datosPregunta = bancoCiclos[cicloSeleccionado][preguntaFaseIndice];
    pTextoPistaExtra.textContent = `💡 Pista ${pistasUtilizadasCount + 1}: ${datosPregunta.pistasExtra[pistasUtilizadasCount]}`;
    pistasUtilizadasCount++;
    spanPistasRestantes.textContent = 3 - pistasUtilizadasCount;
    if (pistasUtilizadasCount >= 3) btnPista.disabled = true;
});function finalizarPregunta(exito, mensajeMotivo) {juegoTerminadoParaPregunta = true;clearInterval(temporizadorIntervalo);totalPreguntasRespondidasGlobal++;const botonesTeclado = contenedorOpcionesTeclado.querySelectorAll(".opcion");botonesTeclado.forEach(btn => btn.disabled = true);historialResultados.push({preguntaNum: totalPreguntasRespondidasGlobal,ciclo: cicloSeleccionado,participante: turnoDeJugadorActual,palabra: palabraObjetivo,resultado: exito ? "Acertó" : "No acertó"});divPalabraOculta.textContent = palabraObjetivo.split("").join(" ");bloqueRetro.classList.remove("oculto");btnSiguiente.classList.remove("oculto");if (exito) {
        textoRetro.innerHTML = `<span style="color: #00ff99; font-weight: bold;">${mensajeMotivo}</span><br>¡Excelente respuesta, ${turnoDeJugadorActual}!`;
    } else {
        textoRetro.innerHTML = `<span style="color: #ff7675; font-weight: bold;">${mensajeMotivo}</span><br>La solución correcta era: <strong>${palabraObjetivo}</strong>.`;
    }
}// CONTROL AVANCE DE PANTALLAS
btnSiguiente.addEventListener("click", () => {
    if (preguntaFaseIndice === 0) {
        preguntaFaseIndice = 1;
        iniciarPreguntaAhorcado();
    } else {
        // Eliminar físicamente el ciclo completado del array
        ciclosDisponibles = ciclosDisponibles.filter(c => c !== cicloSeleccionado);
        if (ciclosDisponibles.length > 0) {
            // REDIBUJAR LA RULETA: Ahora tendrá un trozo menos en pantalla
            dibujarRuleta();
            // Regresar a la ruleta
            btnGirarRuleta.disabled = false;
            textoResultadoRuleta.textContent = "¡Giren para seleccionar el próximo ciclo!";
            pantallaJuego.classList.add("oculto");
            pantallaRuleta.classList.remove("oculto");
        } else {
            mostrarResultadosFinales();
        }
    }
});
function mostrarResultadosFinales() {
    pantallaJuego.classList.add("oculto");
    pantallaResultados.classList.remove("oculto");
    bloqueResultadoFinal.innerHTML = "";
    historialResultados.forEach(res => {
        const fila = document.createElement("p");
        fila.style.marginBottom = "15px";
        fila.style.fontSize = "18px";
        const colorResultado = res.resultado === "Acertó" ? "#00ff99" : "#ff7675";
        fila.innerHTML = `⚡ <strong>Pregunta ${res.preguntaNum} (Ciclo ${res.ciclo}):</strong> Turno de <u>${res.participante}</u> - Palabra: <strong>${res.palabra}</strong> -> <span style="color: ${colorResultado}; font-weight:bold;">[${res.resultado}]</span>`;
        bloqueResultadoFinal.appendChild(fila);
    });
}
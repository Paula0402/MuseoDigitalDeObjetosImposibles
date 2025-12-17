
// Variables globales

let secuenciaClicks = []; // Guarda la secuencia de tarjetas que el usuario va tocando
let totalIntentos = 0; // Cuenta cuántos intentos ha hecho el usuario

const ordenCorrecto = ['guitarraMagica', 'relojClima', 'lamparaSombras', 'botellaViento']; // Orden correcto que debe seguir el puzzle

const sonidoPing = document.getElementById('sonidoPing'); // Audio que se reproduce al mostrar información
const cuerpoPagina = document.getElementById('cuerpoPagina'); // Referencia al body de la página
const limiteIntentos = 10; // número máximo de intentos fallidos permitidos


// Tarjetas
const tarjetaObjeto1 = document.getElementById('tarjetaObjeto1');
const tarjetaObjeto2 = document.getElementById('tarjetaObjeto2');
const tarjetaObjeto3 = document.getElementById('tarjetaObjeto3');
const tarjetaObjeto4 = document.getElementById('tarjetaObjeto4');

// Textos escondidos
const informacionSecreta1 = document.getElementById('informacionSecreta1');
const informacionSecreta2 = document.getElementById('informacionSecreta2');
const informacionSecreta3 = document.getElementById('informacionSecreta3');
const informacionSecreta4 = document.getElementById('informacionSecreta4');

// Botones para mostrar información de cada tarjeta
const botonRevelar1 = document.getElementById('botonRevelar1');
const botonRevelar2 = document.getElementById('botonRevelar2');
const botonRevelar3 = document.getElementById('botonRevelar3');
const botonRevelar4 = document.getElementById('botonRevelar4');

//Botones para mostrar información de cada tarjeta, el de la pista, el de cambiar modo noche dpia, texto de intentos y seccón oculta
const botonReiniciarSecuencia = document.getElementById('botonReiniciarSecuencia');
const botonPista = document.getElementById('botonPista');
const pistaTexto = document.getElementById('pistaTexto');
const botonCambiarTema = document.getElementById('botonCambiarTema');

const estadoIntentos = document.getElementById('estadoIntentos');
const archivoSecreto = document.getElementById('archivoSecreto');
let intentosFallidos = 0; // cuenta cuántas veces se falla la secuencia



// Inicio
// Se ejecuta cuando el HTML termina de cargarse
window.addEventListener("DOMContentLoaded", () => {

    cuerpoPagina.classList.add('temaDia'); // Se establece el tema día por defecto
    botonCambiarTema.textContent = "Nocturno"; // Texto inicial del botón de tema

    // Mostrar / ocultar información
    function mostrarInformacion(parrafo) {

        parrafo.style.display = parrafo.style.display === 'block' ? 'none' : 'block'; // Alterna entre mostrar y ocultar el texto
        sonidoPing.currentTime = 0; // Reinicia el audio
        sonidoPing.play().catch(()=>{}); // Reproduce el sonido
    }

    // Registrar clic para el puzzle
    function registrarClic(clave) {
        secuenciaClicks.push(clave); // Agrega el objeto presionado a la secuencia
        verificarSecuencia(); // Verifica si la secuencia es correcta, la podemos ver más abajo
    }

    // Revisar secuencia
    function verificarSecuencia() {

        // Solo se verifica cuando ya hay 4 clics
        if (secuenciaClicks.length === ordenCorrecto.length) {

            // Cuenta este intento (cada 4 clics es 1 intento)
            totalIntentos++;
            estadoIntentos.textContent = "Intentos: " + totalIntentos;

            // Compara la secuencia ingresada con la correcta
            if (JSON.stringify(secuenciaClicks) === JSON.stringify(ordenCorrecto)) {

                // Si es correcta, desbloquea el archivo secreto
                desbloquearArchivoSecreto();

                // Reinicia todo
                secuenciaClicks = [];
                intentosFallidos = 0;

            } else {

                // Si la secuencia es incorrecta
                intentosFallidos++;

                // Limpia la secuencia para volver a intentar
                secuenciaClicks = [];

                // Verifica si se llegó al límite de intentos fallidos
                if (intentosFallidos >= limiteIntentos) {

                    // Reinicia contadores
                    intentosFallidos = 0;
                    totalIntentos = 0;
                    estadoIntentos.textContent = "Intentos: 0";
                }
            }
        }
    }




    // Desbloquear archivo secreto
    function desbloquearArchivoSecreto() {

        // Muestra la sección secreta
        archivoSecreto.style.display = "block";

        totalIntentos = 0; // Reinicia el contador de intentos
        estadoIntentos.textContent = "Intentos: 0"; // Enseña el contador de intentos

        // sonido shimmer para que suene al desbloquear el archivo secreto
        sonidoPing.currentTime = 0;
        sonidoPing.play().catch(()=>{});

        // Obtiene la posición actual del scroll
        const scrollActual = window.scrollY;
        const altoVentana = window.innerHeight; // Altura visible de la pantalla

        // Crea partículas mágicas
        for (let i = 0; i < 12; i++) {
            const particula = document.createElement("span"); // Crea un span para la partícula
            particula.textContent = "⋆      ✴︎     ˚｡⋆    ·    ✦︎      ⊹";  // Brillo que se muestra
            particula.style.position = "absolute"; // Posicionamiento absoluto
            particula.style.left = (20 + Math.random() * 60) + "%"; // Posición horizontal aleatoria
            particula.style.top = // Define una posición vertical cercana a la zona visible del usuario
                (scrollActual + altoVentana * 0.3 + Math.random() * 120) + "px"; 
            particula.style.fontSize = (14 + Math.random() * 14) + "px"; // Asigna un tamaño aleatorio para que las partículas se vean variadas
            particula.style.pointerEvents = "none"; // Evita que las partículas interfieran con clics del usuario
            particula.style.zIndex = "9999"; // Coloca las partículas por encima de todo el contenido

            document.body.appendChild(particula);// Agrega la partícula al body para que se muestre en la página

            setTimeout(() => particula.remove(), 1200);// Elimina la partícula después de un tiempo para no saturar la página
        }
    }



    // Cambiar tema

    botonCambiarTema.addEventListener("click", () => {
        if (cuerpoPagina.classList.contains("temaDia")) { // Verifica si actualmente está activo el tema día
            cuerpoPagina.classList.replace("temaDia", "temaNocturno"); // Cambia al tema nocturno
            botonCambiarTema.textContent = "Día";// Actualiza el texto del botón
        } else {
            cuerpoPagina.classList.replace("temaNocturno", "temaDia"); // Cambia nuevamente al tema día
            botonCambiarTema.textContent = "Nocturno"; // Actualiza el texto del botón
        }
    });

    // Mostrar info
    botonRevelar1.onclick = ()=>mostrarInformacion(informacionSecreta1);
    botonRevelar2.onclick = ()=>mostrarInformacion(informacionSecreta2);
    botonRevelar3.onclick = ()=>mostrarInformacion(informacionSecreta3);
    botonRevelar4.onclick = ()=>mostrarInformacion(informacionSecreta4);

    // Puzzle clics
    tarjetaObjeto1.onclick = ()=>registrarClic('relojClima');
    tarjetaObjeto2.onclick = ()=>registrarClic('botellaViento');
    tarjetaObjeto3.onclick = ()=>registrarClic('lamparaSombras');
    tarjetaObjeto4.onclick = ()=>registrarClic('guitarraMagica');

    // Botones puzzle
    botonReiniciarSecuencia.onclick = ()=>{
        secuenciaClicks = []; //Reinicia la secuencia
        totalIntentos = 0; //Reinicia los intentos
        estadoIntentos.textContent = "Intentos: 0"; //Muestra que intentos 0
    };

    // Botón para mostrar u ocultar la pista
    botonPista.addEventListener('click', () => { 
        pistaTexto.style.display = (pistaTexto.style.display === 'block') ? 'none' : 'block'; // Alterna la visibilidad del texto de la pista
    });

});

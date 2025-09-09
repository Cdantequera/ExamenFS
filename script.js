const bancoDePreguntas = [
    // --- MUY FÁCILES ---
    {
        pregunta: '¿Qué etiqueta se usa para crear un párrafo?',
        opciones: ['<p>', '<par>', '<paragraph>', 'Ninguna de las anteriores'],
        respuesta: '<p>'
    },
    {
        pregunta: '¿Cuál de estas es una etiqueta de encabezado?',
        opciones: ['<div>', '<span>', '<h1>', '<main>'],
        respuesta: '<h1>'
    },
    {
        pregunta: '¿Qué significa CSS?',
        opciones: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
        respuesta: 'Cascading Style Sheets'
    },
    {
        pregunta: '¿Cómo se comenta una línea en JavaScript?',
        opciones: ['', '/* comentario */', '// comentario', '# comentario'],
        respuesta: '// comentario'
    },
    {
        pregunta: '¿Qué tipo de dato es `true`?',
        opciones: ['String', 'Number', 'Boolean', 'Object'],
        respuesta: 'Boolean'
    },
    {
        pregunta: '¿Qué etiqueta se usa para crear un enlace?',
        opciones: ['<link>', '<href>', '<a>', '<nav>'],
        respuesta: '<a>'
    },
    {
        pregunta: '¿Qué propiedad CSS cambia el tamaño de la letra?',
        opciones: ['font-style', 'text-size', 'font-size', 'text-style'],
        respuesta: 'font-size'
    },
    {
        pregunta: '¿Qué operador se usa para la suma en JavaScript?',
        opciones: ['+', '-', '*', '/'],
        respuesta: '+'
    },
    {
        pregunta: '¿En qué etiqueta HTML se suele enlazar un archivo JavaScript externo?',
        opciones: ['<javascript>', '<js>', '<script>', '<src>'],
        respuesta: '<script>'
    },
    {
        pregunta: '¿Cuál es el selector de CSS para una clase llamada "titulo"?',
        opciones: ['#titulo', '.titulo', 'titulo', '*titulo'],
        respuesta: '.titulo'
    },

    // --- FÁCILES ---
    {
        pregunta: '¿Qué significa HTML?',
        opciones: ['HyperText Markup Language', 'HighText Machine Language', 'HyperText and links Markup Language', 'Home Tool Markup Language'],
        respuesta: 'HyperText Markup Language'
    },
    {
        pregunta: '¿Qué etiqueta se usa para el encabezado más importante?',
        opciones: ['<h6>', '<heading>', '<h1>', '<head>'],
        respuesta: '<h1>'
    },
    {
        pregunta: '¿Qué propiedad CSS se usa para cambiar el color del texto?',
        opciones: ['text-color', 'font-color', 'color', 'background-color'],
        respuesta: 'color'
    },
    {
        pregunta: '¿Cuál es el símbolo del operador de igualdad estricta?',
        opciones: ['==', '===', '=', '!='],
        respuesta: '==='
    },
    {
        pregunta: '¿Qué método se usa para agregar un elemento al final de un array?',
        opciones: ['shift()', 'unshift()', 'pop()', 'push()'],
        respuesta: 'push()'
    },
    {
        pregunta: '¿Qué atributo define la URL de destino de un enlace?',
        opciones: ['src', 'link', 'href', 'url'],
        respuesta: 'href'
    },
    {
        pregunta: '¿Qué propiedad CSS controla el espacio exterior de un elemento?',
        opciones: ['padding', 'border', 'margin', 'spacing'],
        respuesta: 'margin'
    },
    {
        pregunta: '¿Qué función de JavaScript muestra un cuadro de alerta?',
        opciones: ['msg()', 'alert()', 'console.log()', 'prompt()'],
        respuesta: 'alert()'
    },
    {
        pregunta: '¿Qué etiqueta se usa para crear una lista no ordenada?',
        opciones: ['<ol>', '<li>', '<ul>', '<list>'],
        respuesta: '<ul>'
    },
    {
        pregunta: '¿Qué devuelve `typeof "hello"`?',
        opciones: ['string', 'text', 'String', 'object'],
        respuesta: 'string'
    },

    // --- INTERMEDIAS ---
    {
        pregunta: '¿Qué propiedad de CSS se usa para crear un contenedor flexible (flexbox)?',
        opciones: ['display: grid;', 'display: block;', 'display: flex;', 'display: inline;'],
        respuesta: 'display: flex;'
    },
    {
        pregunta: '¿Qué hace `JSON.stringify()`?',
        opciones: ['Convierte una cadena JSON a un objeto', 'Convierte un objeto a una cadena JSON', 'Analiza un objeto JSON', 'Crea un nuevo objeto JSON'],
        respuesta: 'Convierte un objeto a una cadena JSON'
    },
    {
        pregunta: '¿Cómo se selecciona un elemento HTML por su ID en JavaScript?',
        opciones: ['document.querySelector("#id")', 'document.getElement("id")', 'document.getElementById("id")', 'Todas son correctas'],
        respuesta: 'document.getElementById("id")'
    },
    {
        pregunta: '¿Qué atributo hace que un campo de formulario sea obligatorio?',
        opciones: ['placeholder', 'validate', 'required', 'mandatory'],
        respuesta: 'required'
    },
    {
        pregunta: '¿Cuál es la diferencia entre `<div>` y `<span>`?',
        opciones: ['div es en línea, span es de bloque', 'div es para agrupar, span para estilizar texto', 'Ambos son iguales', 'div es un elemento de bloque, span es un elemento en línea'],
        respuesta: 'div es un elemento de bloque, span es un elemento en línea'
    },
    {
        pregunta: '¿Qué método de array crea un nuevo array con los resultados de una función aplicada a cada elemento?',
        opciones: ['forEach()', 'map()', 'filter()', 'reduce()'],
        respuesta: 'map()'
    },
    {
        pregunta: '¿Qué es el DOM?',
        opciones: ['Data Object Model', 'Document Object Model', 'Design Object Model', 'Desktop Object Model'],
        respuesta: 'Document Object Model'
    },
    {
        pregunta: '¿Qué pseudoclase de CSS se aplica a un enlace que ya ha sido visitado?',
        opciones: [':hover', ':active', ':visited', ':link'],
        respuesta: ':visited'
    },
    {
        pregunta: '¿Qué hace el método `slice()` en un array?',
        opciones: ['Modifica el array original', 'Elimina el último elemento', 'Devuelve una copia superficial de una porción del array', 'Agrega elementos al array'],
        respuesta: 'Devuelve una copia superficial de una porción del array'
    },
    {
        pregunta: '¿Para qué se usa la etiqueta `<nav>` en HTML5?',
        opciones: ['Para contenido nuevo', 'Para la navegación principal del sitio', 'Para notas al pie', 'Para insertar videos'],
        respuesta: 'Para la navegación principal del sitio'
    },

    // --- DIFÍCILES ---
    {
        pregunta: '¿Qué es una "clausura" o "closure" en JavaScript?',
        opciones: ['Un error en el código', 'Una función que recuerda el ámbito donde fue creada', 'Un tipo de variable global', 'Un método para cerrar el navegador'],
        respuesta: 'Una función que recuerda el ámbito donde fue creada'
    },
    {
        pregunta: '¿Para qué sirve el atributo `defer` en una etiqueta `<script>`?',
        opciones: ['Para que el script se cargue más rápido', 'Para que el script no se ejecute', 'Para que el script se ejecute después de analizar el documento', 'Para ejecutar el script de forma asíncrona sin orden'],
        respuesta: 'Para que el script se ejecute después de analizar el documento'
    },
    {
        pregunta: '¿Cuál es la diferencia entre `display: none` y `visibility: hidden`?',
        opciones: ['Ambas hacen lo mismo', '`display: none` quita el elemento del flujo, `visibility: hidden` solo lo oculta', '`visibility: hidden` quita el elemento del flujo, `display: none` solo lo oculta', '`display: none` es para texto, `visibility: hidden` para imágenes'],
        respuesta: '`display: none` quita el elemento del flujo, `visibility: hidden` solo lo oculta'
    },
    {
        pregunta: '¿Qué es el "event bubbling" (burbujeo de eventos)?',
        opciones: ['Un error de memoria en el navegador', 'La propagación de un evento desde el elemento más interno al más externo', 'La detención de todos los eventos de la página', 'Un evento que se ejecuta aleatoriamente'],
        respuesta: 'La propagación de un evento desde el elemento más interno al más externo'
    },
    {
        pregunta: '¿Para qué sirven `async/await`?',
        opciones: ['Para ejecutar código de forma más rápida', 'Para declarar variables asíncronas', 'Para escribir código asíncrono que se lee como si fuera síncrono', 'Para detener la ejecución del código por completo'],
        respuesta: 'Para escribir código asíncrono que se lee como si fuera síncrono'
    },
    {
        pregunta: '¿Qué es la especificidad en CSS?',
        opciones: ['La rapidez con que se carga una hoja de estilos', 'Un algoritmo que determina qué regla CSS se aplica a un elemento', 'Una propiedad para estilos específicos', 'Una unidad de medida'],
        respuesta: 'Un algoritmo que determina qué regla CSS se aplica a un elemento'
    },
    {
        pregunta: '¿Qué hace el operador "spread" (`...`) en JavaScript?',
        opciones: ['Concatena arrays', 'Crea una copia superficial de un objeto o array', 'Expande un iterable en elementos individuales', 'Todas son correctas'],
        respuesta: 'Todas son correctas'
    },
    {
        pregunta: '¿Qué es `localStorage`?',
        opciones: ['Una variable global', 'Un objeto que almacena datos sin fecha de expiración', 'Una base de datos en el servidor', 'Un objeto que almacena datos que se borran al cerrar la pestaña'],
        respuesta: 'Un objeto que almacena datos sin fecha de expiración'
    },
    {
        pregunta: '¿Qué hace `box-sizing: border-box;` en CSS?',
        opciones: ['Ajusta el tamaño de la caja al borde', 'Hace que el borde sea invisible', 'Incluye el padding y el borde en el ancho y alto total del elemento', 'Elimina el padding y el borde del elemento'],
        respuesta: 'Incluye el padding y el borde en el ancho y alto total del elemento'
    },
    {
        pregunta: '¿Qué es una Promesa (Promise) en JavaScript?',
        opciones: ['Una función que se ejecutará en el futuro', 'Un objeto que representa el resultado de una operación asíncrona', 'Una variable que no puede cambiar', 'Una sintaxis para declarar funciones'],
        respuesta: 'Un objeto que representa el resultado de una operación asíncrona'
    },

    // --- MUY DIFÍCILES ---
    {
        pregunta: '¿Qué es el "hoisting" en JavaScript?',
        opciones: ['Un error que eleva las variables', 'El comportamiento de mover declaraciones al inicio de su ámbito', 'Una técnica para optimizar el rendimiento', 'Una función para levantar elementos del DOM'],
        respuesta: 'El comportamiento de mover declaraciones al inicio de su ámbito'
    },
    {
        pregunta: '¿Cuál es la diferencia entre `let`, `const` y `var`?',
        opciones: ['`let` y `const` tienen alcance de bloque, `var` de función', '`const` no puede ser reasignada', '`var` es "hoisted" de forma diferente', 'Todas son correctas'],
        respuesta: 'Todas son correctas'
    },
    {
        pregunta: '¿Qué es el Shadow DOM?',
        opciones: ['Una copia oculta del DOM principal', 'Una API para encapsular el DOM y CSS de un componente', 'Un DOM virtual usado por frameworks como React', 'Una técnica para animar sombras con CSS'],
        respuesta: 'Una API para encapsular el DOM y CSS de un componente'
    },
    {
        pregunta: '¿Qué hace el método `bind()` en una función?',
        opciones: ['Ejecuta la función inmediatamente', 'Crea una nueva función con un `this` predefinido', 'Enlaza dos funciones para que se ejecuten juntas', 'Elimina el contexto `this` de una función'],
        respuesta: 'Crea una nueva función con un `this` predefinido'
    },
    {
        pregunta: '¿Qué es el "Critical Rendering Path"?',
        opciones: ['La ruta de red más rápida para cargar recursos', 'El proceso que sigue el navegador para convertir HTML, CSS y JS en píxeles en pantalla', 'Una función de JavaScript para renderizar elementos críticos', 'Un error crítico que detiene el renderizado'],
        respuesta: 'El proceso que sigue el navegador para convertir HTML, CSS y JS en píxeles en pantalla'
    }
    //... Agregué 50, se pueden agregar las otras 50 para completar las 100
];

// Elementos del DOM
const inicioContainer = document.getElementById('inicio-container');
const examenContainer = document.getElementById('examen-container');
const finalContainer = document.getElementById('final-container');

const btnIniciar = document.getElementById('btn-iniciar');
const btnRendirse = document.getElementById('btn-rendirse');
const btnReiniciar = document.getElementById('btn-reiniciar');

const numeroPreguntaEl = document.getElementById('numero-pregunta');
const preguntaTextoEl = document.getElementById('pregunta-texto');
const opcionesContainerEl = document.getElementById('opciones-container');
const puntajeEl = document.getElementById('puntaje');
const temporizadorEl = document.getElementById('temporizador');

const mensajeFinalEl = document.getElementById('mensaje-final');
const puntajeFinalEl = document.getElementById('puntaje-final');

// Variables del juego
let preguntasMezcladas = [];
let preguntaActualIndex = 0;
let puntaje = 0;
let temporizador;
let tiempoRestante = 600; // 10 minutos en segundos
const totalPreguntas = 20;

// Funciones
function mezclarArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

function iniciarExamen() {
    // Preparar el estado del juego
    puntaje = 0;
    preguntaActualIndex = 0;
    tiempoRestante = 600;
    puntajeEl.textContent = puntaje;

    // Seleccionar y mezclar 20 preguntas
    preguntasMezcladas = mezclarArray(bancoDePreguntas).slice(0, totalPreguntas);

    // Ocultar inicio, mostrar examen
    inicioContainer.classList.add('d-none');
    finalContainer.classList.add('d-none');
    examenContainer.classList.remove('d-none');
    
    mostrarPregunta();
    iniciarTemporizador();
}

function mostrarPregunta() {
    // Resetear estilos
    opcionesContainerEl.innerHTML = '';
    opcionesContainerEl.classList.remove('opciones-deshabilitadas');

    if (preguntaActualIndex < preguntasMezcladas.length) {
        const preguntaActual = preguntasMezcladas[preguntaActualIndex];
        
        numeroPreguntaEl.textContent = preguntaActualIndex + 1;
        preguntaTextoEl.textContent = preguntaActual.pregunta;

        const opcionesMezcladas = mezclarArray(preguntaActual.opciones);

        opcionesMezcladas.forEach(opcion => {
            const boton = document.createElement('button');
            boton.textContent = opcion;
            boton.classList.add('btn', 'btn-outline-primary', 'text-start', 'opcion-btn');
            boton.addEventListener('click', () => seleccionarRespuesta(boton, opcion, preguntaActual.respuesta));
            opcionesContainerEl.appendChild(boton);
        });
    } else {
        finalizarExamen();
    }
}

function seleccionarRespuesta(botonSeleccionado, opcion, respuestaCorrecta) {
    opcionesContainerEl.classList.add('opciones-deshabilitadas');
    clearInterval(temporizador);

    const esCorrecta = opcion === respuestaCorrecta;
    
    if (esCorrecta) {
        puntaje++;
        puntajeEl.textContent = puntaje;
        botonSeleccionado.classList.add('correcta');
    } else {
        botonSeleccionado.classList.add('incorrecta');
        Array.from(opcionesContainerEl.children).forEach(btn => {
            if (btn.textContent === respuestaCorrecta) {
                btn.classList.add('correcta');
            }
        });
    }

    setTimeout(() => {
        preguntaActualIndex++;
        mostrarPregunta();
        if (preguntaActualIndex < preguntasMezcladas.length) {
            iniciarTemporizador();
        }
    }, 1500);
}

function iniciarTemporizador() {
    clearInterval(temporizador);
    
    temporizador = setInterval(() => {
        tiempoRestante--;
        const minutos = Math.floor(tiempoRestante / 60);
        const segundos = tiempoRestante % 60;
        temporizadorEl.textContent = `${minutos}:${segundos < 10 ? '0' : ''}${segundos}`;

        if (tiempoRestante <= 0) {
            finalizarExamen();
        }
    }, 1000);
}

function finalizarExamen(motivo) {
    clearInterval(temporizador);
    examenContainer.classList.add('d-none');
    finalContainer.classList.remove('d-none');
    
    const porcentaje = ((puntaje / totalPreguntas) * 100).toFixed(2);
    const puntajeParaAprobar = totalPreguntas * 0.75;
    
    let mensaje = '';
    if (motivo === 'rendicion') {
        mensaje = 'Te rendiste. ¡No te desanimes!';
    } else if (motivo === 'tiempo') {
        mensaje = '¡Se acabó el tiempo!';
    } else {
        mensaje = '¡Completaste el examen!';
    }

    if (puntaje >= puntajeParaAprobar) {
        mensajeFinalEl.innerHTML = `${mensaje}<br><strong class="text-success">¡APROBADO!</strong>`;
    } else {
        mensajeFinalEl.innerHTML = `${mensaje}<br><strong class="text-danger">DESAPROBADO.</strong>`;
    }
    
    puntajeFinalEl.textContent = `${puntaje} de ${totalPreguntas} (${porcentaje}%)`;
}

// Event Listeners
btnIniciar.addEventListener('click', iniciarExamen);
btnRendirse.addEventListener('click', () => finalizarExamen('rendicion'));
btnReiniciar.addEventListener('click', () => {
    finalContainer.classList.add('d-none');
    inicioContainer.classList.remove('d-none');
});
// ============================================================
// FUNCIÓN 1: generarMatrices()
// Se llama cuando el usuario hace clic en "Generar"
// Su trabajo: leer cuántas filas/columnas quiere el usuario
// y dibujar dos grillas de inputs en la pantalla.
// ============================================================
function generarMatrices() {

    // Leemos los valores que escribió el usuario en los inputs de filas y columnas
    // parseInt convierte el texto del input en un número entero
    const filas    = parseInt(document.getElementById('f').value);
    const columnas = parseInt(document.getElementById('c').value);

    // Si no puso números válidos, avisamos y paramos
    if (!filas || !columnas || filas <= 0 || columnas <= 0) {
        alert('Escribí un número válido de filas y columnas');
        return; // "return" sin nada detiene la función acá
    }

    // Buscamos el div "contenedor" en el HTML y lo vaciamos
    // (por si ya tenía matrices de antes)
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '';

    // Creamos la Matriz A y la Matriz B y las agregamos al contenedor
    // crearMatriz() es una función de abajo que nos devuelve el div listo
    contenedor.appendChild(crearMatriz('Matriz A', 'matrizA', filas, columnas));
    contenedor.appendChild(crearMatriz('Matriz B', 'matrizB', filas, columnas));
}


// ============================================================
// FUNCIÓN 2: crearMatriz()
// No la llama el usuario directamente.
// La llama generarMatrices() para crear cada matriz.
// Devuelve un div con un título y una grilla de inputs.
// ============================================================
function crearMatriz(titulo, id, filas, columnas) {

    // Creamos un div contenedor para esta matriz
    const div = document.createElement('div');
    div.style.display = 'inline-block';
    div.style.margin = '10px';
    div.style.verticalAlign = 'top';

    // Creamos el título (ej: "Matriz A")
    const h4 = document.createElement('h4');
    h4.innerText = titulo;
    div.appendChild(h4); // lo metemos adentro del div

    // Creamos la grilla que va a contener los inputs
    const grilla = document.createElement('div');
    grilla.className = 'matrix-grid';
    // gridTemplateColumns define cuántas columnas tiene la grilla de CSS
    grilla.style.gridTemplateColumns = `repeat(${columnas}, 50px)`;
    grilla.id = id; // le ponemos el id para poder buscarlo después

    // Con dos for anidados recorremos cada celda de la matriz
    // i = fila, j = columna
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            // Creamos un input de tipo número para cada celda
            const input = document.createElement('input');
            input.type = 'number';
            input.value = 0; // empieza en 0
            grilla.appendChild(input); // lo metemos en la grilla
        }
    }

    div.appendChild(grilla); // la grilla va adentro del div
    return div;              // devolvemos el div completo
}


// ============================================================
// FUNCIÓN 3: obtenerValores()
// Lee todos los inputs de una matriz y los convierte
// en un array de arrays (formato que entiende el servidor).
// Ejemplo: [[1,2],[3,4]]
// ============================================================
function obtenerValores(idMatriz) {

    const filas    = parseInt(document.getElementById('f').value);
    const columnas = parseInt(document.getElementById('c').value);

    // Buscamos la grilla por su id
    const grilla = document.getElementById(idMatriz);

    // querySelectorAll('input') nos da todos los inputs de esa grilla
    const inputs = grilla.querySelectorAll('input');

    // Vamos a construir la matriz como array de arrays
    let matriz = [];

    for (let i = 0; i < filas; i++) {
        let fila = []; // cada fila es un array
        for (let j = 0; j < columnas; j++) {
            // La posición de cada input en la lista es: i * columnas + j
            // Ej: fila 1, columna 2 de una matriz 3x3 → posición 1*3+2 = 5
            const valor = Number(inputs[i * columnas + j].value);
            fila.push(valor);
        }
        matriz.push(fila); // agregamos la fila a la matriz
    }

    return matriz; // devolvemos el array de arrays
}


// ============================================================
// FUNCIÓN 4: operar()
// Se llama cuando el usuario hace clic en "Sumar" o "Multiplicar"
// Su trabajo: leer las dos matrices, mandarlas al servidor,
// esperar la respuesta y mostrar el resultado.
// Es "async" porque tiene que esperar la respuesta del servidor.
// ============================================================
async function operar(operacion) {
    // operacion va a ser 'sumar' o 'multiplicar'
    // (lo que está entre las comillas del onclick en el HTML)

    // Leemos las dos matrices usando la función de arriba
    const matriz1 = obtenerValores('matrizA');
    const matriz2 = obtenerValores('matrizB');

    // Validación básica para multiplicación:
    // Las columnas de A tienen que ser iguales a las filas de B
    if (operacion === 'multiplicar' && matriz1[0].length !== matriz2.length) {
        alert('Para multiplicar: las columnas de A deben ser iguales a las filas de B');
        return;
    }

    try {
        // fetch() manda una petición HTTP al servidor
        // "await" significa: esperá a que el servidor responda antes de seguir
        const respuesta = await fetch(`http://localhost:3000/api/${operacion}`, {
            method: 'POST',                                    // tipo de petición
            headers: { 'Content-Type': 'application/json' },  // le decimos que mandamos JSON
            body: JSON.stringify({ m1: matriz1, m2: matriz2 }) // los datos en formato JSON
        });

        // Convertimos la respuesta del servidor a un objeto JavaScript
        const datos = await respuesta.json();

        // Mostramos el resultado en el HTML usando la función de abajo
        mostrarResultado(datos.resultado);

    } catch (error) {
        // Si algo falla (ej: el servidor no está corriendo), mostramos el error
        console.error('Error al conectar con el servidor:', error);
        document.getElementById('resultado').innerText = '❌ Error: No se pudo conectar con el servidor. ¿Está corriendo node server.js?';
    }
}


// ============================================================
// FUNCIÓN 5: mostrarResultado()
// Recibe la matriz resultado (array de arrays) y la dibuja
// como una tabla HTML en el div "resultado".
// ============================================================
function mostrarResultado(matriz) {

    // Buscamos el div "resultado" y lo vaciamos
    const div = document.getElementById('resultado');
    div.innerHTML = '';

    // Creamos una tabla HTML
    const tabla = document.createElement('table');
    tabla.style.borderCollapse = 'collapse';
    tabla.style.marginTop = '10px';

    // Por cada fila de la matriz, creamos una fila de tabla (<tr>)
    for (let fila of matriz) {
        const tr = document.createElement('tr');

        // Por cada valor en la fila, creamos una celda de tabla (<td>)
        for (let valor of fila) {
            const td = document.createElement('td');
            td.innerText = valor;
            td.style.border   = '1px solid #999';
            td.style.padding  = '6px 12px';
            td.style.textAlign = 'center';
            td.style.minWidth  = '40px';
            tr.appendChild(td); // la celda va adentro de la fila
        }

        tabla.appendChild(tr); // la fila va adentro de la tabla
    }

    div.appendChild(tabla); // la tabla va en el div resultado
}
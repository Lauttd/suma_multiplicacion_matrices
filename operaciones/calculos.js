// ============================================================
// ARCHIVO: operaciones/calculos.js
// Este archivo tiene la LÓGICA MATEMÁTICA pura.
// No sabe nada del servidor ni del navegador.
// Solo recibe matrices, hace cuentas y devuelve el resultado.
//
// Una matriz en código se representa como un "array de arrays":
// Ejemplo de matriz 2x2:
//   [ [1, 2],
//     [3, 4] ]
// La fila 0 es [1, 2], la fila 1 es [3, 4].
// El elemento de fila 1, columna 0 es: matriz[1][0] = 3
// ============================================================


// --- FUNCIÓN 1: sumarMatrices ---
// Suma dos matrices celda por celda.
// Para sumar matrices, ambas DEBEN tener el mismo tamaño.
// Ejemplo:
//   A = [[1,2],[3,4]]   B = [[5,6],[7,8]]
//   Resultado = [[6,8],[10,12]]
//
// "export" al principio permite que otros archivos importen esta función.
export function sumarMatrices(A, B) {

    // A.length nos da la cantidad de filas (cuántos arrays hay adentro)
    let filas = A.length;

    // A[0].length nos da la cantidad de columnas (cuántos elementos tiene la primera fila)
    let columnas = A[0].length;

    // Acá vamos a guardar el resultado. Empieza vacío.
    let resultado = [];

    // Recorremos cada fila con el primer for
    for (let i = 0; i < filas; i++) {

        // Creamos una fila nueva vacía para el resultado
        let filaNueva = [];

        // Recorremos cada columna con el segundo for
        for (let j = 0; j < columnas; j++) {

            // Sumamos los elementos en la misma posición de A y B.
            // Number() convierte el valor a número por si vino como texto.
            filaNueva.push(Number(A[i][j]) + Number(B[i][j]));
        }

        // Agregamos la fila completa al resultado
        resultado.push(filaNueva);
    }

    // Devolvemos la matriz resultado
    return resultado;
}


// --- FUNCIÓN 2: multiplicarMatrices ---
// Multiplica dos matrices usando el método matemático estándar.
// IMPORTANTE: para multiplicar A x B, las columnas de A deben
// ser iguales a las filas de B. Si A es 2x3, B debe ser 3xN.
//
// La multiplicación NO es celda por celda como la suma.
// Cada celda del resultado es la SUMA de productos de una fila de A
// con una columna de B. (Producto escalar)
// Ejemplo:
//   A = [[1,2],[3,4]]   B = [[5,6],[7,8]]
//   Resultado[0][0] = 1*5 + 2*7 = 5 + 14 = 19
//   Resultado[0][1] = 1*6 + 2*8 = 6 + 16 = 22
//   etc.
export function multiplicarMatrices(A, B) {

    // Dimensiones de A
    let filasA    = A.length;       // cantidad de filas de A
    let columnasA = A[0].length;    // cantidad de columnas de A

    // Cantidad de columnas de B (las filas de B deben ser iguales a columnasA)
    let columnasB = B[0].length;

    // Acá guardamos el resultado
    let resultado = [];

    // i recorre las filas de A (también serán las filas del resultado)
    for (let i = 0; i < filasA; i++) {

        let filaNueva = [];

        // j recorre las columnas de B (también serán las columnas del resultado)
        for (let j = 0; j < columnasB; j++) {

            let suma = 0; // acumulador del producto escalar

            // k recorre los elementos para multiplicar fila de A con columna de B
            for (let k = 0; k < columnasA; k++) {
                suma += A[i][k] * B[k][j]; // acumulamos la suma de productos
            }

            filaNueva.push(suma); // guardamos el valor calculado
        }

        resultado.push(filaNueva); // guardamos la fila en el resultado
    }

    return resultado;
}
// ============================================================
// ARCHIVO: routes/endpoints.js
// Este archivo define las RUTAS del servidor.
// Una "ruta" es una dirección a la que el navegador puede mandar datos.
// Acá tenemos dos rutas:
//   POST /api/sumar        → suma dos matrices
//   POST /api/multiplicar  → multiplica dos matrices
// ============================================================


// Importamos Express para poder crear el router
import express from 'express';

// Importamos las funciones matemáticas desde el otro archivo
// Las llaves {} indican que importamos funciones específicas (no todo el archivo)
import { sumarMatrices, multiplicarMatrices } from '../operaciones/calculos.js';


// Un "Router" es como un mini-servidor dentro del servidor principal.
// Nos permite organizar las rutas en archivos separados.
const router = express.Router();


// --- RUTA 1: Sumar matrices ---
// router.post significa que esta ruta solo responde a peticiones POST.
// POST se usa cuando el navegador MANDA datos al servidor.
// '/sumar' es la dirección específica (el servidor la recibe como /api/sumar)
router.post('/sumar', (req, res) => {

    // req = request (la petición que llegó del navegador)
    // res = response (la respuesta que vamos a mandar de vuelta)

    // req.body contiene los datos que mandó el navegador en formato JSON.
    // Los desestructuramos: m1 y m2 son las dos matrices.
    const { m1, m2 } = req.body;

    // Llamamos a la función matemática con las dos matrices
    const resultado = sumarMatrices(m1, m2);

    // res.json() manda la respuesta de vuelta al navegador en formato JSON.
    // { resultado } es lo mismo que { resultado: resultado }
    res.json({ resultado });
});


// --- RUTA 2: Multiplicar matrices ---
// Igual que la de suma, pero llama a multiplicarMatrices()
router.post('/multiplicar', (req, res) => {

    const { m1, m2 } = req.body;

    const resultado = multiplicarMatrices(m1, m2);

    res.json({ resultado });
});


// Exportamos el router para que server.js lo pueda usar
export default router;
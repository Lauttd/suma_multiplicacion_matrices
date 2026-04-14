// ============================================================
// ARCHIVO: server.js
// Este es el punto de entrada del servidor.
// Cuando corrés "node server.js", este archivo es el primero
// que se ejecuta. Levanta el servidor y lo deja escuchando
// peticiones del navegador.
// ============================================================


// "import" trae código de otros paquetes que instalamos con npm.

// Express es el framework que nos ayuda a crear el servidor.
// Sin él tendríamos que escribir muchísimo más código.
import express from 'express';

// CORS (Cross-Origin Resource Sharing) es un permiso que le damos
// al navegador para que pueda hablar con nuestro servidor.
// Sin esto, el navegador bloquea las peticiones por seguridad.
import cors from 'cors';

// Importamos las rutas que definimos en otro archivo.
// Ahí están las instrucciones de qué hacer cuando llega /sumar o /multiplicar.
import rutasMatrices from './routes/endpoints.js';


// Creamos la aplicación Express. Es como "armar" el servidor.
// A partir de ahora usamos "app" para configurar todo.
const app = express();


// --- MIDDLEWARES ---
// Los middlewares son funciones que se ejecutan ANTES de que llegue
// la petición a nuestra lógica. Son como filtros o preparativos.

// Le decimos a Express que use CORS: aceptar peticiones desde el navegador.
app.use(cors());

// Le decimos a Express que entienda JSON.
// Cuando el navegador manda datos en formato JSON, esto los convierte
// automáticamente en un objeto JavaScript que podemos usar.
app.use(express.json());


// --- RUTAS ---
// Conectamos las rutas de matrices al servidor.
// Todo lo que llegue a "/api/..." va a ser manejado por rutasMatrices.
// Ej: /api/sumar → va a routes/endpoints.js
app.use('/api', rutasMatrices);


// --- INICIAR EL SERVIDOR ---
// app.listen() pone el servidor a "escuchar" peticiones.
// El primer argumento es el puerto (3000 es el más común para desarrollo).
// El segundo argumento es una función que se ejecuta cuando el servidor arranca.
app.listen(3000, () => {
    console.log("✅ Servidor corriendo en http://localhost:3000");
});
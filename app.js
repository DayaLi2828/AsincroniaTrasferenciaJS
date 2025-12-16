/*Ejercicio integrador:
Gestión de una cola de atención

Simular un proceso de atención de solicitudes de usuarios, donde cada solicitud tarda un tiempo distinto.
Se debe registrar inicio y fin de cada atención, calcular la duración total y garantizar que el sistema no se bloquee.
Realizarlo en tres versiones:
• Con callbacks
• Con promesas
• Con async/await
Meta: identificar ventajas y desventajas reales de cada técnica.*/

const solicitudes = [
  { id: 1, usuario: "Ana", tiempo: 1500 },
  { id: 2, usuario: "Luis", tiempo: 1000 },
  { id: 3, usuario: "María", tiempo: 2000 }
];

//Versión con Callbacks
function atenderSolicitud(callback, solicitud) { // Se define una función que recibe un callback y una solicitud
  const inicio = new Date(); // Se guarda el objeto de fecha inicial
  setTimeout(() => { // Se agenda un temporizador con el tiempo de la solicitud
    const fin = new Date(); // Se guarda el objeto de fecha final
    const duracion = fin.getTime() - inicio.getTime(); // Se calcula la duración en ms
    console.log(`Solicitud ${solicitud.usuario} atendida en ${duracion} ms`); // Se imprime el resultado
    callback(); // Se ejecuta el callback para continuar
  }, solicitud.tiempo);
}

// Encadenamiento de callbacks (callback hell)
function procesarColaCallback() { // Se define el flujo completo con callbacks
  atenderSolicitud(() => {
    atenderSolicitud(() => {
      atenderSolicitud(() => {
        console.log("Proceso completado con callbacks"); // Mensaje final
      }, solicitudes[2]);
    }, solicitudes[1]);
  }, solicitudes[0]);
}

procesarColaCallback(); // Se ejecuta la versión con callbacks

//Versión con Promesas
function atenderSolicitudP(solicitud) { // Se define una función que devuelve una Promesa
  return new Promise(resolve => {
    const inicio = new Date(); // Se guarda el objeto de fecha inicial
    setTimeout(() => { // Se agenda un temporizador con el tiempo de la solicitud
      const fin = new Date(); // Se guarda el objeto de fecha final
      const duracion = fin.getTime() - inicio.getTime(); // Se calcula la duración en ms
      console.log(`Solicitud ${solicitud.usuario} atendida en ${duracion} ms`); // Se imprime el resultado
      resolve(solicitud); // Se resuelve la promesa con la solicitud
    }, solicitud.tiempo);
  });
}

// Encadenamiento con .then()
atenderSolicitudP(solicitudes[0]) // Se ejecuta la primera promesa
  .then(() => atenderSolicitudP(solicitudes[1])) // Se encadena la segunda promesa
  .then(() => atenderSolicitudP(solicitudes[2])) // Se encadena la tercera promesa
  .then(() => {
    console.log("Proceso completado con promesas"); // Mensaje final
  });

//Versión async/await
async function procesarColaAsync() { // Se define una función asincrónica que usa await
  const inicioTotal = new Date(); // Se guarda el objeto de fecha inicial del proceso

  await atenderSolicitudP(solicitudes[0]); // Se espera la primera solicitud
  await atenderSolicitudP(solicitudes[1]); // Se espera la segunda solicitud
  await atenderSolicitudP(solicitudes[2]); // Se espera la tercera solicitud

  const finTotal = new Date(); // Se guarda el objeto de fecha final del proceso
  const tiempoTotal = (finTotal.getTime() - inicioTotal.getTime()) / 1000; // Se calcula el tiempo total en segundos
  console.log(`Proceso completado con async/await en ${tiempoTotal} segundos`); // Mensaje final con duración total
}

procesarColaAsync(); // Se ejecuta la versión con async/await

/*Ejercicio integrador 3:
Validación de un formulario con múltiples verificaciones externas

Enunciado:
Un sistema debe validar un formulario realizando tres verificaciones asincrónicas:
1. Validar correo en un servicio externo.
2. Validar documento en una base remota.
3. Validar disponibilidad del usuario en un registro global.
Las tres validaciones pueden ocurrir en paralelo, pero el sistema solo puede continuar si todas responden satisfactoriamente.
*/

// Datos de entrada: usuario con correo, documento y nombre
const usuario = { correo: "ana@mail.com", documento: "123456", nombre: "Ana" };

// Funciones de validación simuladas con tiempos distintos
function validarCorreo(u) { // Se define la función que valida el correo
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Correo validado"); // Se imprime el mensaje
      resolve("OK"); // Se resuelve con estado OK
    }, 1200);
  });
}

function validarDocumento(u) { // Se define la función que valida el documento
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Documento validado"); // Se imprime el mensaje
      resolve("OK"); // Se resuelve con estado OK
    }, 800);
  });
}

function validarDisponibilidad(u) { // Se define la función que valida la disponibilidad
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Disponibilidad validada"); // Se imprime el mensaje
      resolve("OK"); // Se resuelve con estado OK
    }, 2000);
  });
}

// Flujo principal con async/await y Promise.all
async function validarFormulario() { // Se define la función asincrónica
  const inicio = new Date(); // Se guarda el objeto de fecha inicial
  try {
    const resultados = await Promise.all([ // Se ejecutan todas las validaciones en paralelo
      validarCorreo(usuario),
      validarDocumento(usuario),
      validarDisponibilidad(usuario)
    ]);
    const fin = new Date(); // Se guarda el objeto de fecha final
    const tiempoTotal = (fin.getTime() - inicio.getTime()) / 1000; // Se calcula el tiempo total
    console.log("Estados individuales:", resultados); // Se imprimen los estados
    console.log("Formulario validado"); // Mensaje final
    console.log(`Tiempo total: ${tiempoTotal} segundos\n`); // Se imprime el tiempo total
  } catch (error) {
    console.log("Validación fallida:", error); // Se imprime el error global
  }
}

validarFormulario(); // Se ejecuta la función principal

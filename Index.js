// index.js
// Punto de entrada del programa

import {
  listarTareas,
  agregarTarea,
  completarTarea,
  eliminarTarea
} from "./Funciones.js";

console.log("📌 Tareas iniciales:");
console.log(listarTareas());

console.log("\n➕ Agregando tarea nueva...");
const nueva = agregarTarea("Comprar comida", "Ir al supermercado");
console.log(nueva);

console.log("\n📋 Tareas actualizadas:");
console.log(listarTareas());

console.log("\n✔ Marcando tarea #1 como completada...");
console.log(completarTarea(1));

console.log("\n🗑 Eliminando tarea #2...");
console.log(eliminarTarea(2) ? "Eliminada" : "No existe");

console.log("\n📋 Estado final de tareas:");
console.log(listarTareas());
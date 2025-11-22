// funciones.js
// Funciones del gestor de tareas

import { tareas } from "./Datos.js";

// Genera un ID automático
function generarId() {
  return tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
}

// Listar todas las tareas
export function listarTareas() {
  return tareas.map(t => ({ ...t }));
}

// Agregar nueva tarea
export function agregarTarea(titulo, descripcion) {
  const nueva = {
    id: generarId(),
    titulo,
    descripcion,
    completada: false
  };

  tareas.push(nueva);
  return nueva;
}

// Marcar tarea como completada
export function completarTarea(id) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return null;

  tarea.completada = true;
  return tarea;
}

// Eliminar una tarea
export function eliminarTarea(id) {
  const index = tareas.findIndex(t => t.id === id);
  if (index === -1) return false;

  tareas.splice(index, 1);
  return true;
}
// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// app.js

// 1) Array para almacenar los nombres
let amigos = [];

// Referencias a elementos del DOM (se resuelven cuando el script se ejecuta)
const inputAmigo = document.getElementById('amigo');
const listaAmigosEl = document.getElementById('listaAmigos');
const resultadoEl = document.getElementById('resultado');

// (Opcional) permitir "Enter" para agregar
inputAmigo.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});

/**
 * 2) Función para agregar amigos
 * - Captura el valor del campo
 * - Valida que no esté vacío
 * - Añade al array usando .push()
 * - Limpia el campo de entrada
 * - Actualiza la lista visible
 */
function agregarAmigo() {
    const nombre = inputAmigo.value.trim(); // quitar espacios al inicio/final

    // Validación: no vacío
    if (!nombre) {
        alert('Por favor, inserte un nombre.');
        return;
    }

    // Agregar al array
    amigos.push(nombre);

    // Limpiar campo de entrada
    inputAmigo.value = '';

    // Actualizar lista en pantalla
    actualizarLista();
}

/**
 * 3) Función para actualizar la lista de amigos en el DOM
 * - Limpia lista.innerHTML = ""
 * - Recorre el array y crea <li> por cada amigo
 */
function actualizarLista() {
    // Limpiar la lista existente para evitar duplicados
    listaAmigosEl.innerHTML = '';

    // Si no hay amigos, mostrar un mensaje pequeño (opcional)
    if (amigos.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No hay amigos agregados.';
        li.style.fontStyle = 'italic';
        listaAmigosEl.appendChild(li);
        return;
    }

    // Recorrer el arreglo y agregar elementos <li>
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        listaAmigosEl.appendChild(li);
    }
}

/**
 * Función extra: sortear un amigo aleatoriamente y mostrarlo en #resultado
 * - Verifica que haya al menos 1 nombre
 * - Muestra el nombre sorteado (cambia el contenido de #resultado)
 */
function sortearAmigo() {
    // Mensaje si no hay suficientes participantes
    if (amigos.length === 0) {
        alert('Agrega al menos un amigo antes de sortear.');
        return;
    }

    // Selección aleatoria
    const indice = Math.floor(Math.random() * amigos.length);
    const elegido = amigos[indice];

    // Limpiar y mostrar resultado
    resultadoEl.innerHTML = ''; // limpia cualquier resultado previo
    const li = document.createElement('li');
    li.textContent = `¡El amigo sorteado es: ${elegido}!`;
    resultadoEl.appendChild(li);

    // (Opcional) si quieres eliminar al elegido del listado después del sorteo,
    // descomenta la siguiente línea:
    // amigos.splice(indice, 1); actualizarLista();
}

// Inicializar la lista al cargar (muestra mensaje si está vacía)
actualizarLista();

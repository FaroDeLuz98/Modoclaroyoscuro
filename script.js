/**
 * CONFIGURACIÓN DE TEMA (MODO OSCURO / CLARO)
 * Organizado para mayor claridad y corregido de errores tipográficos.
 */

// 1. SELECCIÓN DE ELEMENTOS
// Usamos los iconos directamente como IDs tal como están en el HTML
const btnLuna = document.getElementById('☾'); // Icono de Luna
const btnSol  = document.getElementById('☀'); // Icono de Sol

// 2. COMPROBACIÓN INICIAL DEL TEMA
// Recuperamos la preferencia guardada en localStorage
const temaGuardado = localStorage.getItem('tema');

// Si el tema guardado es 'oscuro', lo aplicamos al cargar la página
if (temaGuardado === 'oscuro') {
    document.body.classList.add('dark');
}

// 3. MANEJADORES DE EVENTOS

/**
 * Click en la LUNA: Activa el Modo Oscuro
 */
btnLuna.addEventListener('click', () => {
    document.body.classList.add('dark');
    localStorage.setItem('tema', 'oscuro');
});

/**
 * Click en el SOL: Activa el Modo Claro
 */
btnSol.addEventListener('click', () => {
    document.body.classList.remove('dark');
    localStorage.setItem('tema', 'claro');
});

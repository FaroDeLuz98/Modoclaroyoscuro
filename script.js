/* 
   ============================================================
   CLASE MAESTRA DE JAVASCRIPT: EL CEREBRO DE TU WEB
   ============================================================
   Bienvenido, alumno. Aquí aprenderás CÓMO PIENSA un programador.
   No solo memorizaremos comandos, entenderemos la LÓGICA.
*/

// ------------------------------------------------------------
// LÍNEA 13: const btnToggle = document.getElementById('theme-toggle');
// ------------------------------------------------------------
// QUÉ HACE: Crea una conexión entre el botón del HTML y una variable en JS.
// EXPLICACIÓN SIMPLE: Es como ponerle un nombre corto a un objeto lejano para poder usarlo fácilmente.
// EXPLICACIÓN TÉCNICA: Usa el método 'getElementById' del objeto global 'document' para buscar un nodo en el DOM.
// POR QUÉ ESTÁ AHÍ: Porque sin esta línea, JS no sabría a qué elemento te refieres cuando quieres hacer clic.
// EJEMPLO BÁSICO: const miLampara = encontrarEnMiCasa('lampara-salon');
// OTRAS FORMAS: document.querySelector('#theme-toggle'); (es más moderno y flexible).
// ERRORES COMUNES: Escribir mal el ID (ej: 'themeToggle' en vez de 'theme-toggle'). JS no te avisará, solo dirá que es "null".
// ANALOGÍA: Es como guardar el número de un fontanero en tus contactos bajo el nombre "Fontanero" para no tener que marcar todo el número cada vez.
const btnToggle = document.getElementById('theme-toggle');

// ------------------------------------------------------------
// LÍNEA 20: const temaGuardado = localStorage.getItem('tema');
// ------------------------------------------------------------
// QUÉ HACE: Pregunta al navegador si hay algún dato guardado con el nombre 'tema'.
// EXPLICACIÓN SIMPLE: Es como mirar en una libreta de notas si anotamos algo la última vez que vinimos.
// EXPLICACIÓN TÉCNICA: Accede a la API de Web Storage para recuperar una cadena de texto asociada a una clave.
// POR QUÉ ESTÁ AHÍ: Para que si el usuario elige modo oscuro y refresca la página, el navegador "recuerde" su elección.
// EJEMPLO BÁSICO: const miNombre = miMemoria.recordar('nombre');
// OTRAS FORMAS: sessionStorage.getItem('tema'); (pero esto se borra al cerrar la pestaña).
// ERRORES COMUNES: Intentar recuperar algo que no existe. Si no hay nada, JS devuelve 'null'.
// ANALOGÍA: Es como cuando entras a un café y el camarero ya sabe que quieres "lo de siempre" porque te conoce.
const temaGuardado = localStorage.getItem('tema');

// ------------------------------------------------------------
// LÍNEA 28-31: if (temaGuardado === 'oscuro') { ... }
// ------------------------------------------------------------
// QUÉ HACE: Toma una decisión basada en lo que recuperamos de la memoria.
// EXPLICACIÓN SIMPLE: "Si en la libreta anotamos 'oscuro', entonces pinta la página de negro ahora mismo".
// EXPLICACIÓN TÉCNICA: Es una estructura de control condicional que evalúa una expresión booleana.
// POR QUÉ ESTÁ AHÍ: Para aplicar el tema guardado apenas se carga la página, evitando el "flash" de luz blanca.
// EJEMPLO BÁSICO: if (haceFrio) { ponermeAbrigo(); }
// OTRAS FORMAS: temaGuardado === 'oscuro' && document.body.classList.add('dark'); (forma corta llamada 'cortocircuito').
// ERRORES COMUNES: Usar un solo '=' en vez de '===' (el triple igual compara valor y tipo de dato, es el más seguro).
// ANALOGÍA: Es como un guardia de seguridad que mira tu invitación: "Si eres VIP, puedes pasar a la zona oscura".
if (temaGuardado === 'oscuro') {
    document.body.classList.add('dark');
}

// ------------------------------------------------------------
// LÍNEA 39: btnToggle.addEventListener('click', () => { ... });
// ------------------------------------------------------------
// QUÉ HACE: Configura un "escuchador" que espera a que el usuario haga clic en el botón.
// EXPLICACIÓN SIMPLE: Le dices al botón: "Avísame cuando te toquen para que yo haga mi trabajo".
// EXPLICACIÓN TÉCNICA: Registra un manejador de eventos (event handler) para el evento 'click' usando una función callback.
// POR QUÉ ESTÁ AHÍ: Es la base de la interactividad. Sin esto, el botón sería solo una imagen estática.
// EJEMPLO BÁSICO: timbre.esperarSonido(() => { abrirPuerta(); });
// OTRAS FORMAS: btnToggle.onclick = function() { ... }; (forma antigua y menos recomendada porque solo permite una acción).
// ERRORES COMUNES: Olvidar los paréntesis '()' o escribir mal el tipo de evento (ej: 'onclick' dentro del addEventListener).
// ANALOGÍA: Es como poner un sensor de movimiento en la puerta; no hace nada hasta que alguien pasa por delante.
btnToggle.addEventListener('click', () => {

    // ------------------------------------------------------------
    // LÍNEA 47: document.body.classList.toggle('dark');
    // ------------------------------------------------------------
    // QUÉ HACE: Quita la clase 'dark' si está, y la pone si no está.
    // EXPLICACIÓN SIMPLE: Es el interruptor. Si la luz está apagada, la enciende; si está encendida, la apaga.
    // EXPLICACIÓN TÉCNICA: Manipula la propiedad classList del elemento body usando el método toggle.
    // POR QUÉ ESTÁ AHÍ: Es la forma más rápida y limpia de cambiar entre dos estados visuales.
    // EJEMPLO BÁSICO: puerta.estado.alternar('cerrada');
    // OTRAS FORMAS: Usar un IF que pregunte si existe la clase y luego usar .remove() o .add().
    // ERRORES COMUNES: Escribir el nombre de la clase con un punto inicial (ej: '.dark'). En JS solo va el nombre 'dark'.
    // ANALOGÍA: Como el botón de encendido de un control remoto: un solo botón hace dos funciones contrarias.
    document.body.classList.toggle('dark');

    // ------------------------------------------------------------
    // LÍNEA 54-59: if (document.body.classList.contains('dark')) { ... }
    // ------------------------------------------------------------
    // QUÉ HACE: Revisa cómo quedó la página después del cambio para guardar el resultado.
    // EXPLICACIÓN SIMPLE: "Si después del clic la página quedó oscura, anótalo en la libreta como 'oscuro'".
    // EXPLICACIÓN TÉCNICA: Una condicional que sincroniza el estado visual (clase CSS) con el estado persistente (localStorage).
    // POR QUÉ ESTÁ AHÍ: Para que el navegador no se olvide de tu elección en cuanto cambies de página o refresques.
    // ERRORES COMUNES: Olvidar el 'else'. Si no lo pones, nunca podrías volver a guardar el modo 'claro'.
    // ANALOGÍA: Como cuando te vas a dormir y pones la alarma: guardas una instrucción para que el futuro sepa qué hacer.
    if (document.body.classList.contains('dark')) {
        localStorage.setItem('tema', 'oscuro');
    } else {
        localStorage.setItem('tema', 'claro');
    }
});

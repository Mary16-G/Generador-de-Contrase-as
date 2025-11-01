// main.js
const cantidadInput = document.getElementById('cantidad');
const botonGenerar = document.getElementById('generar');
const botonLimpiar = document.getElementById('limpiar');
const contrasenaInput = document.getElementById('contrasena');

const cadenaCaracteres = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz0123456789!@#$%^&*()';

function generar() {
    const numeroDigitado = parseInt(cantidadInput.value);
    if (isNaN(numeroDigitado) || numeroDigitado < 8) {
        alert("La cantidad de caracteres debe ser mayor o igual a 8");
        return;
    }

    let password = '';
    let intentos = 0;
    const maxIntentos = 100; // Evita loops infinitos

    // Generar hasta que cumpla criterios de seguridad
    while (intentos < maxIntentos) {
        password = '';
        for (let i = 0; i < numeroDigitado; i++) {
            const caracterAleatorio = cadenaCaracteres[Math.floor(Math.random() * cadenaCaracteres.length)];
            password += caracterAleatorio;
        }

        const tieneMayuscula = /[A-ZÑ]/.test(password);
        const tieneMinuscula = /[a-zñ]/.test(password);
        const tieneNumero = /\d/.test(password);
        const tieneSimbolo = /[!@#$%^&*()]/.test(password);

        if (tieneMayuscula && tieneMinuscula && tieneNumero && tieneSimbolo) {
            break; // Contraseña segura generada
        }
        intentos++;
    }

    contrasenaInput.value = password;

    // Mensaje de seguridad
    if (intentos >= maxIntentos) {
        alert("No se pudo generar una contraseña fuerte en el intento, revise la longitud o criterios.");
    } else {
        alert("Contraseña generada con éxito");
    }
}

function limpiar() {
    contrasenaInput.value = '';
    cantidadInput.value = '';
}

// Asignar eventos
botonGenerar.addEventListener('click', generar);
botonLimpiar.addEventListener('click', limpiar);

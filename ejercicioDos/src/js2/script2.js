let configurarPin = parseInt(prompt("Establezca el PIN numerico de seguridad"));
let intentosPermitidos = parseInt(prompt("Cuantos intentos fallidos permitira?"));

if (isNaN(configurarPin)) {
    console.log("ERROR: El PIN debe ser numerico");
} else if (isNaN(intentosPermitidos)) {
    console.log("ERROR: Los intentos deben ser numericos");
} else {
    let intentosRestantes = intentosPermitidos;
    let bovedaAbierta = false;

    while (intentosRestantes > 0) {
        if (bovedaAbierta === false) {
            let entrada = prompt("GUARDIA: Ingrese el PIN. Intentos restantes: " + intentosRestantes);

            if (entrada === "") {
                intentosRestantes--;
                console.log("Formato no valido. Intentos restantes: " + intentosRestantes);
            } else {
                let pinIngresado = parseInt(entrada);

                if (isNaN(pinIngresado)) {
                    intentosRestantes--;
                    console.log("Formato no valido. Intentos restantes: " + intentosRestantes);
                } else if (pinIngresado === configurarPin) {
                    bovedaAbierta = true;
                    console.log("BOVEDA DESBLOQUEADA");
                } else {
                    intentosRestantes--;
                    console.log("PIN incorrecto. Intentos restantes: " + intentosRestantes);
                }
            }
        } else {
            intentosRestantes = 0;
        }
    }

    if (bovedaAbierta === false) {
        console.log("ALARMA SILENCIOSA ACTIVADA. SISTEMA BLOQUEADO. CONTACTANDO A LA POLICIA");
    }
}
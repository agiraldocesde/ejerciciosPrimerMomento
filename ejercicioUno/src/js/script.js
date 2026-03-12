let aforo = parseInt(prompt("¿Cuál es el aforo para hoy?"));

let personasAdentro = 0;
let vip = 0;
let general = 0;
let menoresRechazados = 0;
let boletosFalsos = 0;

while (personasAdentro < aforo) {
    
    let edad = parseInt(prompt("Ingrese edad: "));
    let boleto = prompt("Tipo de boleto (General o VIP): ");


    if (isNaN(edad)) {
        console.log("Error: La edad debe ser un número.");
        continue;
    }


    if(edad < 18) {
        console.log("Acceso denegado: Menor de edad");
        menoresRechazados ++;
    }
    else if(boleto !== "General" && boleto !== "VIP") {
        console.log("Acceso denegado: Boleto Falso.");
        boletosFalsos ++;
    }
    else{
        
        console.log("¡Bienvenido al festival!");
        personasAdentro ++;

        if(boleto == "VIP"){
            vip ++;
        }else{
            if (boleto == "General"){
                general ++;
            }
        }
    }
}

console.log(" AUDITORÍA FINAL ");
console.log("Entraron: " + personasAdentro);
console.log("VIP: " + vip);
console.log("General: " + general);
console.log("Menores rechazados: " + menoresRechazados);
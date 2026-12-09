// Promesas
// Una promesa puede tener tres estados: 
// Pendiente: La operacion aun no se ha completado
// Cumplida: La operacion se ha completado con exito
// Rechazada: La operacion ha fallado

// Crear una nueva promesa.
let miPromesa = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = false; // Simula si hubo un error
        if (!error) {
            resolve("La operacion fue exitosa"); // La promesa se cumple
        } else {
            reject("Hbo un error en la operacion"); // La promesa se rechaza
        }
    }, 3000); // Simula un retraso de 3 segundos antes de resolver o rechazar la promesa.
});

// Uso de la promesa con "then" y "catch".
miPromesa
    .then(function(mensaje) {
        console.log(mensaje);
    })
    .catch(function(mensaje) {
        console.log(mensaje);
    });
    
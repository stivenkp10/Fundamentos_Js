//Funcion "avanzarFila" que simula el avance de una fila de espera
function avanzarFila(callback0) {

    // "setTimeout" simula un retraso de 3 segundos antes de ejecutar la funcion de callback
    setTimeout(function(){
        console.log("tu turno ha llegado"); // Imprime e mensaje al usuario.
        callback0(); // se ejecuta la funcion callback proporcionada despues del retraso.
    }, 3000); // Tiempo de espera de 3 segundos (3000 milisegundos).
}

// Funcion "llamada"

function llamada(){
    console.log("Reclama tu pedido");

}

console.log("toma tu turno");

avanzarFila(llamada); // Llama a la funcion "avanzarFila" pasando "llamada"como callback.

console.log("Compraste un café"); // Imprime un mensaje indicando que se ha comprado un café. 

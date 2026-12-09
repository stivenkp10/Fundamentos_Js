/* 
Target prevent Default

event.Target
event.currentTarget
event.preventDefault()
*/
let boton = document.getElementById("boton1");
function mostrarMensaje(evene) {
    alert(event.target);
    //event.target: Es el elemento que disparo el evento, en este caso el botón.

}
boton.addEventListener("click", mostrarMensaje);
// El mensaje de alerta mostrara el elemento que disparo el evento, en este caso el boton.
// El mensaje mostrara algo como: {object HTLMBuottonElemrnt}.

let div = document.getElementById(divBtn2);
function readMessage(e) { //recibe el evneto como parametro
    alert(e.currentTarget); // Utiliza el parametro del evento para acceder a currentTaget
    // event.currentTaget: es el elemento al que se le asigno el evento, en este caso el div.
}
div.addEventListener("click", readMessage);
// El mensaje de alerta mostrara el elemento al que se le asigno al evento el div.
// El mensaje mostrara algo como : {object HTMLDivElement}.

let enlace = document.getElementById("link");
function blockLink(event){
    event.preventDefault();
// Evita que se ejecuta la accion predeterminada del enlace, que se redigir a google.
    alert("El enlace ha sido bloqueado. No se redigira a google.");
}
enlace.addEventListener("link", blockLink);

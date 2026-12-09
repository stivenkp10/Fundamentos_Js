/* Eventos
Los eventosmás comunes son: click, mouseover, mouseut, keydown, keyup, change, submit, load, unload, focus
blur, etc.

Los eventos son acciones que ocurren en el navegador, como hacer el clic en un botón, mover el mause sobre un elemento
precionar una tecla, cmabiar el valor de un campo de formulario, enviar un formulario, cargar una
pagina, etc.
*/

// Agregar un evento escuchar al presionar el boton con id boton1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
    alert("¡Haz hecho click en el botón!");
});
// Agregar en evento escuchar al presionar el boton con id boton2
    let botonAzul = document.getElementById("boton2");
    function mostrarMensaje (){
        alert("¡Haz hecho click en el boton Azul!");
    }
    botonAzul.addEventListener("click", mostrarMensaje)

// Agregar un evento escuchar al pasar el mause sobre el titulo con id titulo
let pasarEncima = document. getElementById("titulo");
function mostrarEcima () {
    alert("¡Haz pasado el mause sobre el titulo!");
}
pasarEncima,addEventListener("mouseover", mostrarEcima);
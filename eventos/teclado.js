/* Eventos del teclado, keydown y keypu
cada tecla tiene un codigo ASCII, el cual es un número que 
representa a cada tecla.
*/

let texto1 = document.getElementById("mitexto");

function verNumero(event) {
    if(event.keyCode < 48 || event.keyCode > 57) {
        //propiedad obsoleta, no se recomienda su uso, pero funciona en todos
        //los navegadores.
        event.preventDefault();
    };
};

texto1.addEventListener("keydown", verNumero);

// El texto es un Número, pero es imprimible, previene su entrada con preventDefault().
let numeros = document.getElementById("mynumber");
function verificarNumero(event){
    const regex = /^[0-9]$/;
    if(!regex.test(event.key) && event.key.length === 1) {
        event.preventDefault();
    };
};

numeros.addEventListener("keydown", verificarNumero);
// función validar campos numericos, permite borrar y modificar con las fechas
let documentoNUIP = document.getElementById("identificacion");
function validarNUIP(event) {
    const teclasPermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRinght", "Tab"];
    if ((event.key < "0" || event.key > "9") && ! teclasPermitidas.includes(event.key)){
        event.preventDefault();
    };
};
documentoNUIP.addEventListener("keydown", validarNUIP);
//Función para verificar las teclas que oprimió el usuario.
documentoNUIP.addEventListener("keyup", function(event){
    console.log("tecla oprimida: ", event.target.value);
});

documentoNUIP.addEventListener("keypress", function(event){
    console.log("caracter ingresado por el usuario: ", event.key);
});

let textarea = document.getElementById("catchKey");
let textUser = "";
let readOnlyArea = document.getElementById("readKey");
function validarTexto(event) {
    const regex = /^[a-zA-Z\s]$/;
    const teclasPermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter"];

    if (!regex.test(event.key) && !teclasPermitidas.incluidas(event.key)){
        event.preventDefault();
    };
};

textarea.addEventListener("keydown", validarTexto);

textarea.addEventListener("keyup", function(event) {
    textUser = event.target.value; 
    console.log("Texto ingresado por el usuario: ", event.target.value);
    readOnlyArea.value = textUser; 
});
textarea.addEventListener("keypress", function(event){
    console.log("caracter ingresado por el usuario: ", event.key);
});

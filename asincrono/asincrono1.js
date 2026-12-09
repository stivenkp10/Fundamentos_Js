// Ejemplo de sincronia
console.log("Inicio del codigo sincróno");

for (let f=0; f<10; f++) {
    console.log(f);
}
console.log("Fin del codigo sincróno");

// Ejemplo de asincronia
console.log("Inicio del codigo asincróno");

setTimeout(function() {
    for (let f=0; f<10; f++) {
        console.log(f);
    }
},3000);
console.log("Fin del codigo asincróno");
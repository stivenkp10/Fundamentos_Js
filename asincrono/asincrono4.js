async function obtenerContenido () {
    console.log("Iniciando la obtencion de contenido...");

    let datosGasolina = null;
    try {
        const res = await fetch("https://api.datos.gob.mx/v1/precio.gasolina.publico");
        if (!res.ok) {throw new Error(`Error en la solicitud: ${res.status}`);
        }
        datosGasolina = await res.json();
    } catch (error) {
        console.warn("Gasolina no disponible:", error.message);
    }

    console.log("Codigo Intermedio");

    let datosDollar = null;
    try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) {throw new Error(`HTTP: ${res.status}`);
        }
        datosDollar = await res.json();
    } catch (error) {
        console.warn("Dólar no disponible:", error.message);
    }

    console.log("Codigo Intermedio");
    console.log("Datos de gasolina:", datosGasolina);
    console.log("Datos del dólar:", datosDollar);
}

obtenerContenido();
console.log("Codigo final del script");


// try: intentar hacer un proceso
// chatch: si eso no funciona, capta el error y muestralo en consola
// if (!res.ok) 
// fetch: es una funcion que permite hacer solicitudes a un servidor y obtener datos de manera asincrona

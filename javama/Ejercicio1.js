//Entrada:Definir palabra como cadena 
//Definir longitud como entero 
//Proceso:Mostrar"ingrese una palabra:"
//Leer palabra
//Longitud=longitud(palabra)
//Escribir"La longitud de la plabra es :",longitud
//Salida:Lalongitud de la palabra es[numero de caracteres]
function longitud_palabra(){
    let palabra = prompt("Ingrese una palabra:");
    let longitud = palabra.length;
    console.log("La longitud de la palabra es:", longitud);
}
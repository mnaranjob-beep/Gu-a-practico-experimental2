//Entrada Definir palbra como cadena
//Definir nueva palabra como cadena
//proceso:Mostrar"ingrese una palabra:"
//Leer palabra
//nueva palabra=remplazar(palabra,"o","#")
//Escribir"La nueva palabra es :",nueva palabra
//Salida:La nueva palabra es :[nueva palabra con"o"remplazar por"#"]
function remplazar_caractere(palabras){
 let palabra =prompt("Ingrese una palabra:");
    let nuevaPalabra = "";
    for (let i = 0; i < palabra.length; i++) {
        if (palabra.charAt(i) === 'o') {
            nuevaPalabra += '#';
        } else {
            nuevaPalabra += palabra.charAt(i);
        }
    }
console.log("La nueva palabra es:", nuevaPalabra);
}
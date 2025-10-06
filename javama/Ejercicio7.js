//Entrada :Definir palabra como cadena 
//defini palabra invertida como cadena
//Proceso:Mostrar"ingrese una palabra:"
//Leer palabra
//palabra invertida=invertir(palabra)
//si palabra invertida= palabra entonces
//Escribir"La palabra es un palindromo"
//SiNo
//Escribir"La palabra no es un palindromo"
//FinSi 
//Salida:La palabra es un palindromo o no es un palindromo
function es_palindromo(){
    let palabra = prompt("Ingrese una palabra:");
    let palabraInvertida = "";
    for (let i = palabra.length - 1; i >= 0; i--) {
        palabraInvertida += palabra.charAt(i);
    }
    if (palabraInvertida === palabra) {
        console.log("La palabra es un palindromo");
    } else {
        console.log("La palabra no es un palindromo");
    }
}
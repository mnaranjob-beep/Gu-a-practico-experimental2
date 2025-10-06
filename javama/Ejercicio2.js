//Entrada:Definir palabra como cadena
//Definir letra como caracter
//Definir contador como entero
//Proceso:Mostrar"ingrese una frase :"
//Leer frase
//Mostrar"ingrese una letra:"
//Leer letra
//contador=0 
//Para i=1 hasta longitud(frase) hacer
//Si letra=caracter(frase,i) entonces
//contador=contador+1
//FinSi
//FinPara
//Escribir"La letra",letra,"se repite",contador,"veces en la frase"
//Salida:La letra [letra] se repite [numero] veces en la frase
function contar_letra(){
let frase = prompt("Ingrese una frase:");
let letra = prompt("Ingrese una letra:");
let contador = 0;  
for (let i = 0; i < frase.length; i++) {
    if (letra === frase.charAt(i)) {
        contador++;
    }
}
console.log("La letra '" + letra + "' se repite " + contador + " veces en la frase.");
}
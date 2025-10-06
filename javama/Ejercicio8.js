//Entrada: Definir palabra como cadena
//Definir longitud como entero
//Proceso: Mostrar"ingrese una frase1 :"
//Leer frase1
//Mostrar"ingrese una frase2 :"
//Leer frase2
//Definir contador como entero
//contador=0
//Para i=1 hasta longitud(frase1) hacer
//Si letra=caracter(frase1,i) entonces
//contador=contador+1
//FinSi
//FinPara
//salida "la primera frase tiene mas caracteres que la segunda frase o no
function comparar_frases(){ 
    let frase1 = prompt("Ingrese una frase1:");
    let  frase2 = prompt("Ingrese una frase2:");
    let longitud1 = frase1.length;
    let longitud2 = frase2.length;
    if (longitud1 > longitud2) {
        console.log("La primera frase tiene más caracteres que la segunda.");
    } else {
        console.log("La primera frase no tiene más caracteres que la segunda.");
    }
}
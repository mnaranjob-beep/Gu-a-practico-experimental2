//Entrada: Definir como lista de enteros =[6,10]
//proceso:
//Para i=0 hasta longitud(numeros)-1 hacer
//Escribir"Divisores de",numeros[i],":"
//Para d=1 hasta numeros[i] hacer
//Si numeros[i] mod d=0 entonces
//Escribir d
//FinSi
//FinPara
//Escribir""
//FinPara
//salida: Muestra los divisores de 6 y 10 en el arreglo 
function encontrar_divisores(){
    let numeros = [6, 10];
    for (let i = 0; i < numeros.length; i++) {
        console.log("Divisores de", numeros[i], ":");
        for (let d = 1; d <= numeros[i]; d++) {
            if (numeros[i] % d === 0) {
                console.log(d);
            }
        }
        console.log("");
    }
}
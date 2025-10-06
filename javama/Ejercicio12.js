//Entrada: definir numeros como arreglos de entero=[6,12]
//proceso:Definir suma ,i,d como enteros
//proceso:
//Para i=0 hasta longitud(numeros)-1 hacer
//suma=0
//Para d=1 hasta numeros[i] hacer
//Si numeros[i] mod d=0 entonces
//suma=suma+d
//FinSi
//FinPara
//Escribir "La suma de los divisores de", numeros[i], "es:", suma
//FinPara
//salida: Muestra la suma de los divisores de 6 y 12 en el arreglo
function sumar_divisores(){
    let numeros = [6, 12];
    for (let i = 0; i < numeros.length; i++) {
        let suma = 0;
        for (let d = 1; d <= numeros[i]; d++) {
            if (numeros[i] % d === 0) {
                suma += d;
            }
        }
        console.log("La suma de los divisores de", numeros[i], "es:", suma);
    }
}
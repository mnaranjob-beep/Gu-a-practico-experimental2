//Entrada: leer n1, leer n2
//Definir  arreglo numeros[3,5]
//Proceso:
//Para i=0 hasta longitud(numeros)-1 hacer
//Definir tabla  como arreglo vacio
//Para j=1 hasta 10 hacer
//tabla[j-1=arreglo[i]*j
//FinPara
//salida: Escribir "La tabla de multiplicar de",numeros[i],"es:",tabla
function calcular_tablas_multiplicar(){
    let n1=parseInt(prompt("Ingrese el primer numero:"));
    let n2=parseInt(prompt("Ingrese el segundo numero:"));
    let numeros = [n1, n2];
    for (let i = 0; i < numeros.length; i++) {
        let tabla = [];
        for (let j = 1; j <= 10; j++) {
            tabla[j - 1] = numeros[i] * j;
        }
        console.log("La tabla de multiplicar de", numeros[i], "es:", tabla);
    }
}

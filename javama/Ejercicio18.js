//Entrada:Definir contar impares 
//definir:leer n1,leer n2,leer n3,leer n4,leer n5
//definir numeros [2,5,7,8,10]
//proceso:Definir contador como entero
//contadorin=0
//i=0
//mientras i sea menor que 5 hacer
//si numeros[i] es impar entonces
//contadorin=contadorin+1
//i=i+1
//fin mientras
//salida:Escribir "La cantidad de impares es:",contadorin
function contar_impares(){
    let numeros = [2, 5, 7, 8, 10];
    let contadorin = 0;
    let i = 0;
    while (i < 5) {
        if (numeros[i] % 2 !== 0) {
            contadorin++;
        }
        i++;
    }
    console.log("La cantidad de impares es:", contadorin);
}
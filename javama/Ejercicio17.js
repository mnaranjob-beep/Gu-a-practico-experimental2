//Entrada:leer n1,leer n2,leer n3,leer n4,leer n5
//definir  numeros [5,7,9,3,6]
//proceso:Definir suma,i como enteros
//suma=0
//i=0
//mientras i sea menor que 5 hacer
//suma=suma+numeros[i]
//i=i+1
//fin mientras
//promedio=suma/5
//salida:Escribir "El promedio es:",promedio
function calcular_promedio(){
    let numeros = [5, 7, 9, 3, 6];
    let suma = 0;
    let i = 0;
    for (i = 0; i < 5; i++) {
        suma = suma + numeros[i];
        i = i + 1;
    }
    let promedio = suma / 5;
    console.log("El promedio es:", promedio);
}
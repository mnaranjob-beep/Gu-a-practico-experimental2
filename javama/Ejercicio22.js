//Entrada leer n1,leer n2,leer n3
//Definir arreglo numeros[2,3,4]
//proceso:
//Definir cubo como arreglo vacio 
//Para i=0 hasta longitud(numeros)-1hacer
//cubo[i]=numeros[i]^3
//FinPara
//salida: Escribir"el cubo de los numeros es:",cubo
function calcular_cubos(){
    let n1=parseInt(prompt("Ingrese el primer numero:"));
    let n2=parseInt(prompt("Ingrese el segundo numero:"));
    let n3=parseInt(prompt("Ingrese el tercer numero:"));
    let numeros = [n1, n2, n3];
    let cubo = [];
    for (let i = 0; i < numeros.length; i++) {
        cubo[i] = Math.pow(numeros[i], 3);
    }
    console.log("El cubo de los numeros es:", cubo);
}

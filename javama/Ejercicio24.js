//Entrada:
//Definir numeros como arreglo =[4,6]
//Proceso: Calcular el factorial de cada numero
//Definir resultado como arreglo vacio
//Para  cada numero en arreglo numeros hacer
//definir resultado[i]=1
//Para i=1 hasta numeros[i] hacer
//resultado[i]=resultado[i]*i
//FinPara
//agregar resultado al arreglo resultado
//FinPara
//Salida: Escribir "El factorial de los numeros es:",resultado
function calcular_factoriales(){
    let numeros = [4, 6];
    let resultado = [];
    for (let i = 0; i < numeros.length; i++) {
        resultado[i] = 1;
        for (let j = 1; j <= numeros[i]; j++) {
            resultado[i] = resultado[i] * j;
        }
    }
    console.log("El factorial de los numeros es:", resultado);
}

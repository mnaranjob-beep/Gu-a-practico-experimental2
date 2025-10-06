//Entrada:
//Definir A como arreglo =[2,4,6]
//Definir B como arreglo =[1,3,5]
//Definir C como arreglo vacio
//Proceso:
//Para i=0 hasta longitud(A)-1 hacer
//C[i]=A[i]+B[i]
//FinPara
//Salida: Escribir "La suma de los arreglos es:",C
function sumar_arreglos(){
    let A = [2, 4, 6];
    let B = [1, 3, 5];
    let C = [];
    for (let i = 0; i < A.length; i++) {
        C[i] = A[i] + B[i];
    }
    console.log("La suma de los arreglos es:", C);
}

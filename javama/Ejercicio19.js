//Entrada: leer n1,leer n2,leer n3,leer n4,leer n5
//definir  numeros [12,22,18,30,12]
//proceso:
//Definir mayor de edad =0
//para i=0 hasta longitud(numeros)-1 hacer
//si numeros[i]>=18 entonces
//mayor de edad=mayor de edad+1
//FinSi
//FinPara
//salida:Escribir "La cantidad de mayores de edad es:",mayor de edad
function contar_mayores_de_edad(){
    let numeros = [12, 22, 18, 30, 12];
    let mayorDeEdad = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] >= 18) {
            mayorDeEdad++;
        }
    }
    console.log("La cantidad de mayores de edad es:", mayorDeEdad);
}
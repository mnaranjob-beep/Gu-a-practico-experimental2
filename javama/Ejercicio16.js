//Entrada:leer n1,leer n2
// Definir invertir numeros en un arreglo =[123,450]
//Proceso: Invertir cada numero
//Definir numerosInvertidos como arreglo
//Para i=0 hasta longitud(numeros) hacer
//Definir num como cadena
//num=numeros[i].toString()
//Definir numInvertido como cadena
//numInvertido=""
//Para j=num.length-1 hasta 0 hacer
//numInvertido=numInvertido+num.charAt(j)
//FinPara
//numerosInvertidos[i]=parseInt(numInvertido)
//FinPara
//Salida: Escribir "Los numeros invertidos son:",numerosInvertidos
function invertir_numeros(){
    let numeros = [123, 450];
    let numerosInvertidos = [];
    for (let i = 0; i < numeros.length; i++) {
        let num = numeros[i].toString();
        let numInvertido = "";
        for (let j = num.length - 1; j >= 0; j--) {
            numInvertido += num.charAt(j);
        }
        numerosInvertidos[i] = parseInt(numInvertido);
    }
    console.log("Los numeros invertidos son:", numerosInvertidos);
}
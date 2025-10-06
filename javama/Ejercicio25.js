//Entrada :
// Definir numeros como arreglo =[3,8,11,14,25]
//Definir pares como arreglo vacio
//Proceso:
//para i=0 hasta longitud(numeros)-1 hacer
//si numeros[i] mod 2=0 entonces
//agregar numeros[i] al arreglo pares
//FinSi
//FinPara
//Salida: Escribir "mostrar numeros pares son:",pares
function mostrar_numeros_pares(){
    let numeros = [3, 8, 11, 14, 25];
    let pares = [];
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares.push(numeros[i]);
        }
    }
    console.log("Los numeros pares son:", pares);
}

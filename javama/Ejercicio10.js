//Entrada Definir oracion como cadena
//Definir palabras como arreglo de cadenas
//Proceso:Mostrar"ingrese una oracion:"
//Leer oracion
//palabras=dividir(oracion," ")
//Escribir"La oracion de las palabras son:",palabras
//Para i=1 hasta longitud(palabras) hacer
//escribir(palabras[i])
//FinPara
//Salida:La oracion de las palabras son:[arreglo de palabras]
function dividir_oracion(){
    let oracion = prompt("Ingrese una oracion:");
    let palabras = oracion.split(" ");
    for(let i = 0; i < palabras.length; i++) {
        console.log(palabras[i]);
    }
    console.log("La oracion de las palabras son:", palabras);
}
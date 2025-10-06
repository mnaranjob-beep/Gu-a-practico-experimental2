//Entrada:Definir longitudes de cadena
//Definir cadena1 como cadena
//Definir cadena2 como cadena
//Definir long1 como entero
//Definir long2 como entero
//Proceso:Mostrar"ingrese la primera cadena:"
//Leer cadena1
//Mostrar"ingrese la segunda cadena:"
//Leer cadena2
//long1=longitud(cadena1)
//long2=longitud(cadena2)
//Si long1=long2 entonces
//Escribir"Las cadenas tienen la misma longitud"
//SiNo  
//Escribir"Las cadenas tienen diferente longitud"
//FinSi
//Salida:Las cadenas tienen la misma longitud o diferente longitud
function comparar_longitudes(){
let cadena1 = prompt("Ingrese la primera cadena:");
let cadena2 = prompt("Ingrese la segunda cadena:");
let long1 = cadena1.length;
let long2 = cadena2.length; 
if (long1 === long2) {
    console.log("Las cadenas tienen la misma longitud");
}
else {
    console.log("Las cadenas tienen diferente longitud");
}
}
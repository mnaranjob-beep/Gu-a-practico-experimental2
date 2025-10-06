//Entrada:Definir nombre completo como cadena 
//definir palabras como arreglos de cadena 
//definir iniciales como cadena 
//proceso:Mostrar"ingrese nombre completo:"
//Leer nombre completo
//palabras=dividir(nombre completo," ")
//iniciales=""
//Para i=0 hasta longitud(palabras)-1 hacer
//    iniciales=iniciales+subcadena(palabras[i],1,1)
//FinPara
//Salida:Su nombre es:[nombre] Su apellido es:[apellido] Sus iniciales son:[iniciales]
function obtener_iniciales(){
let nombreCompleto = prompt("Ingrese nombre completo:");
let palabras = nombreCompleto.split(" ");
let iniciales = "";
for (let i = 0; i < palabras.length; i++) {
    iniciales += palabras[i].charAt(0);
}
console.log("Su nombre es:", palabras[0]);
console.log("Su apellido es:", palabras[1]);
console.log("Sus iniciales son:", iniciales);
}

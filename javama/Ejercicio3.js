//Entrada:Definir texto como cadena
//proceso:Mostrar"ingrese un texto:"
//Leer texto
//recorrer el text de atras hacia a delante
//Escribir el texto al reves
//Salida:El texto al reves es [texto al reves]
function invertir_texto(){
let texto = prompt("Ingrese un texto:");
let textoAlReves = "";
for (let i = texto.length - 1; i >= 0; i--) {
    textoAlReves += texto.charAt(i);
}
console.log("El texto al reves es: " + textoAlReves); 
}  

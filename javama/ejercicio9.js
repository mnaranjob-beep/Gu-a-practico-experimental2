//Entrada:Definir texto como cadena
//Definir caracter como cadena
//Definir m como entero
//Proceso:Mostrar"ingrese una texto:"
//Leer texto
//si texto=caracter entonces
//m=m+1
//FinSi
//Escribir"La frase tiene",m,"caracteres"
//Salida:La frase tiene [numero] caracteres
function contar_caracteres(){
  let texto = prompt("Ingrese un texto:");
  let caracter = "m";
  let m = 0;
  for ( let i = 0; i < texto.length; i++) {
    if (texto[i] === caracter) {
      m++;
    }
  }
  console.log("La frase tiene " + m + " caracteres");
}
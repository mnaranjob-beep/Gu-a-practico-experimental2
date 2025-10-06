//Entrada: arreglo =["me","gusta","programar"]
//Proceso:
//Definir frase =""
//Para i=0 hasta longitud(arreglo) -1 hacer
//frase=frase+arreglo[i]
//si i< longitud(arreglo)-1 entonces
//frase=frase+" "
//FinSi 
//FinPara
//salida: Escribir"la frase es:",frase
function concatenar_frase(){
    let arreglo = ["me", "gusta", "programar"];
    let frase = "";
    for (let i = 0; i < arreglo.length; i++) {
        frase = frase + arreglo[i];
        if (i < arreglo.length - 1) {
            frase = frase + " ";
        }
    }
    console.log("La frase es:", frase);
}

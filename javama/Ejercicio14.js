//Entrada:Definir numeros primeros en un arreglo de enteros=[7,8,13]
//Definir i,d,contador como enteros
//proceso:"nueros primos"
// Para i=1 hasta longitud(numeros primos)hacer
//contador=0
//Para d=1 hasta numeros primos[i]hacer
//Si numeros primos[i] mod d=0 entonces
//contador=contador+1
//FinSi
//FinPara
//Si contador=2 entonces
//salida:Escribir numeros primos[i],"es un numero primo"
//SiNo
//Escribir numeros primos[i],"no es un numero primo"
//FinSi
//FinPara
function verificar_numeros_primos(){ 
    let numerosPrimos = [7, 8, 13];
    for (let i = 0; i < numerosPrimos.length; i++) {
        let contador = 0;
        for (let d = 1; d <= numerosPrimos[i]; d++) {
            if (numerosPrimos[i] % d === 0) {
                contador++;
            }
        }
        if (contador === 2) {
            console.log(numerosPrimos[i], "es un numero primo.");
        } else {
            console.log(numerosPrimos[i], "no es un numero primo.");
        }
    }
}
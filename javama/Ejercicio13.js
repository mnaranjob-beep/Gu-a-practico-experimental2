//Entrada:Definir numeros perfectos como arreglos de enteros=[6,10,28]
//proceso:Definir suma como entero=0
//Para i=0 hasta longitud(numeros perfectos)-1 hacer
//suma=0
//Para d=1 hasta numeros perfectos[i]-1 hacer
//Si numeros perfectos[i] mod d=0 entonces
//suma=suma+d
//FinSi
//FinPara
//Si suma=numeros perfectos[i] entonces
//salida:Escribir numeros perfectos[i],"es un numero perfecto"
//SiNo
//Escribir numeros perfectos[i],"no es un numero perfecto" 
//FinSi
//FinPara
function verificar_numeros_perfectos(){
    let numerosPerfectos = [6, 10, 28];
    for (let i = 0; i < numerosPerfectos.length; i++) {
        let suma = 0;
        for (let d = 1; d < numerosPerfectos[i]; d++) {
            if (numerosPerfectos[i] % d === 0) {
                suma += d;
            }
        }
        if (suma === numerosPerfectos[i]) {
            console.log(numerosPerfectos[i], "es un numero perfecto.");
        } else {
            console.log(numerosPerfectos[i], "no es un numero perfecto.");
        }
    }
}

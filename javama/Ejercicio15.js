//Entrada:Definir fanctorial de nuemros en un arreglo =[3,5]
//proceso :Definir cada numero como arreglo
//Definir fact=1
//para i=0 hasta longitud(factorial) hacer
//fact=1
//para d=1 hasta numeros[i] hacer
//fact=fact*d
//FinPara
//salida:Escribir "El numero de",factorial[i],"es:",fact
function calcular_factoriales(){
    let numeros = [3, 5];
    for (let i = 0; i < numeros.length; i++) {
        let fact = 1;
        for (let d = 1; d <= numeros[i]; d++) {
            fact *= d;
        }
        console.log("El numero de", numeros[i], "es:", fact);
    }
}
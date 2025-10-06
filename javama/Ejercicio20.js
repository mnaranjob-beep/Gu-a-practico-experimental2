//Entrada leer n1,leer n2,leer n3,leer n4,
//definir  numeros [4,8,15,23]
//Definir valor buscado=15
//proceso:
//Definir existe=falso
//para cada numero en numeros hacer
//si numero=valor buscado entonces
//existe=verdadero
//salir del ciclo 
//fin si
//fin para
//salida: 
// si valor buscado=existe  entonces
//escribir "El valor", valor buscado,"existe en el arreglo."
//sino
//escribir "El valor", valor buscado,"no existe en el arreglo."
//fin si
function buscar_valor_en_arreglo(){
    let numeros = [4, 8, 15, 23];
    let valorBuscado = 15;
    let existe = false;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] === valorBuscado) {
            existe = true;
            break;
        }
    }
    if (existe) {
        console.log("El valor", valorBuscado, "existe en el arreglo.");
    } else {
        console.log("El valor", valorBuscado, "no existe en el arreglo.");
    }
}

/* 
Bucles
Tiene la capacidad de repetir bloques de codigo

Existen 2 tipos de bucle

WHILE
Condicion: No se sabe exactamente cuantas veces queremos hacer algo, es una condicion

FOR
Por limite/conteo: Sabemos exactamente cuatas veces vamos a repetir algo
*/

/* 
let sumatoria = 0

let numero_1 = prompt('Ingrese un numero')
sumatoria = sumatoria + Number(numero_1)

let numero_2 = prompt('Ingrese un numero')
sumatoria = sumatoria + Number(numero_2)

let numero_3 = prompt('Ingrese un numero')
sumatoria = sumatoria + Number(numero_3)

let promedio = sumatoria / 3
console.log("El promedio de los numeros es " + promedio)

 */

/* 
decir 10 veces 
    hola mundo por consola

*/

/* for(
    let iterator = 1;
    iterator <= 10; //Mientras esto se cumpla el bucle se repite
    iterator = iterator + 1
){
    console.log('hola mundo ' + iterator)
}

console.log('FIN DEL BLUCLE') */

/* let sumatoria = 0
let cantidad_numeros = 10

for(
    let iterator = 1;
    iterator <= cantidad_numeros; 
    iterator = iterator + 1
){
    console.log('hola mundo ' + iterator)
    let numero = prompt('Ingrese un numero')
    sumatoria = sumatoria + Number(numero)
}

let promedio = sumatoria / cantidad_numeros
console.log("El promedio de los numeros es " + promedio) */

/* 
Vamos a simular el calculo del total de un carrito
Vamos a pedir 3 productos al usuario
    Por cada producto vamos a pedir:
        precio
        cantidad
Sumarizar precio * cantidad de los 3 productos y mostrar por consola 'El total del carrito es: $'

Asumimos que el usuario es un crack y siempre da numeros positivos
*/
/* 
let totalCarrito = 0

for(
    let iterator = 0;
    iterator < 3;
    iterator = iterator + 1
){
    let precio = prompt('Ingresar un precio')
    let cantidad = prompt('Ingresar la cantidad')

    totalCarrito = totalCarrito + ( Number(precio) * Number(cantidad) )
}

console.log( 'El total de tu carrito es $' + totalCarrito ) */



/* let contrasena_correcta = 'pepe123'

let contrasena = prompt('Ingresa la contraseña')

while(contrasena != contrasena_correcta){
    contrasena = prompt('Error, ingresa la contraseña')

}

alert('Contraseña correcta') */


/* 
Para saber si un numero es valido o no podemos usar isNaN
es una funcion nativa que al darle un dato devuelve true si el dato es un NaN sino te devuelve false, que significa que el dato es o puede ser un numero

isNaN transforma el dato a numero, si el resultado es NaN, isNaN devuelve true
Si el resultado no es NaN devuelve false

isNaN('hola') //true
isNaN('1') //False
isNaN(null) //false
isNaN(undefined) //true
*/

/* 
Debemos hacer un validador de numero
Vamos a pedirle al usuario un numero, si el dato que ingreso es incorrecto entonces debemos decirle en un prompt 'Error, dato no valido, el dato debe ser un numero, volve a ingresar'

Recomendaciones: 
    prompt que tipo/s de datos puede retornar?
        string: cuando el usuario da aceptar
        null: cuando el usuario da cancelar

    Casos que un dato NO es coinsiderado un numero:
    '' 
    null
    'hola' o parecidos
    'e12' 
*/
let input = 'hola'

let isNaNInput = isNaN(input)
console.log(isNaN(input))
/* alert(isNaN(input)) */

if (isNaN(input)) {
    console.log("No es un numero...")
}


/* 
Hacer una funcion llamada pedirNumero que solicite via prompt un numero, lo valide y lo retorne como numero
Si el dato no es numero debe volver a solicitar


ej:
    pedirNumero() //devuelve el numero que escribio el usuario
    

*/

/* let numero = prompt('ingrese un número')
while (numero === null || numero === '' || isNaN(numero)) {
    numero = prompt('No es un número válido')
}
alert('Número válido')
 */

/* 
function pedirNumero(){
    let dato = prompt('Ingresa tu dato')
    while( isNaN(dato) || dato === '' || dato === null){
        dato = prompt('Error, Ingresa el dato de nuevo')
    }
    return Number(dato)
}

pedirNumero() */


/* 

Crear la funcion sumar que reciba 2 numeros y retorne la suma de ambos numeros (No hace falta validar numeros)
Crear la funcion restar que reciba 2 numeros y retorne la resta de ambos numeros (No hace falta validar numeros)
Crear la funcion calcular que reciba 2 numeros y una operacion (puede ser '+' o '-'). En base a la operacion debe invocar a la funcion de sumar o restar

calcular(1, 1, '+') // 2

calcular(2, 1, '-') // 1

calcular(2, 2, 'pepe') //null



Crear una nueva funcion llamada inicializarCalculadora

Solicitara al usuario por una operacion entre las disponibles (actualmente '+' y '-'). Si el usuario ingresa una operacion no valida, debe volver a solicitar hasta que ingrese una valida (Esto conviene tenerlo en una funcion aparte)

Solicitara 2 numeros (aca conviene usar la funcion pedirNumero)

Invocara a la funcion calcular para determinar el resultado.

*/


function sumar(numero1, numero2) {
    return numero1 + numero2;
}
function restar(numero1, numero2) {
    return numero1 - numero2;
}

function calcular(numero1, numero2, operacion) {

    if (operacion === '+') {
        return sumar(numero1, numero2);

    } else if (operacion === '-') {
        return restar(numero1, numero2);

    } else {
        return null;
    }

}
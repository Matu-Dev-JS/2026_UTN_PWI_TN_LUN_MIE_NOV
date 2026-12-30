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

console.log( 'El total de tu carrito es $' + totalCarrito )
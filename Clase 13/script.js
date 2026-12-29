/* 
Funciones nativas
Son funciones ya incorporadas x el lenguaje
EJ:
Boolean(1) => true
console.log('hola mundo')
*/

/* 
alert
Recibe un string y lo muestra como mensaje en un pop up
*/
//alert('Hola mundo')

/* 
prompt
Recibe un string y abre un popup con ese mensaje y un input para ingresar informacion
Retorna el resultado de lo que haya escrito el usuario SIEMPRE COMO STRING. Si el usuario da cancelar entonces retorna null
*/

/* let edad = prompt('Dime tu edad!')

console.log("La edad del usuario es " + edad) */

/* 
let 
    Pueden variar su valor
    
const
    No pueden variar su valor
    Se usan para valores que no cambiaran a lo largo de la ejecucion del programa
*/

/* let vida = 100

vida = vida - 10

const PI = 3.14
const IVA = 21
const version = '1.1.0'
 */

/* 
Bloques de codigo
Son bloques de codigo de JS que se ejecutaran, van entre {}
*/
/* let vida = 100

console.log(vida)
{
    vida = 10
    {
        let vida = 200
        console.log(vida)
    }
    console.log(vida)
}
console.log(vida) */

/* 100
200
10
10 */


/* let nombre = 'pepe'

if (nombre === 'pepe') {
    let nombre = 'sandia'
    console.log("da para comer " + nombre)
}

console.log(nombre)
 */

/* 
Solicitar al usuario un precio, si el precio es mayor a 1 entonces decir cuanto costara el iva de ese precio (21% mas)
1. Solicitar al usuario un precio (asumiendo que el usuario nos da un numero)
2. Condicionar por mayor a 1
3. Calcular el iva si corresponde
4. Mostrar el iva por alerta o consola
*/

/* const IVA = 21

let precio = prompt("Ingrese un precio")

if(precio > 1){
    let valor_iva = precio * (IVA / 100)
    alert("El iva de $" + precio + ' es $' + valor_iva)
}
else{
    alert("Numero no valido!")
} */



/* 
Solicitar al usuario un numero del 1 al 7, suponiendo que el usuario ingresara un numero.
Validar que este sea del 1 al 7 y en caso de valer 
    1 decir 'Hoy es lunes'
    2 decir 'Hoy es martes'
    3 decir 'Hoy es miercoles'
    ...
    7 decir 'Hoy es domingo'


1. Solicitar numero al usuario
2. Validar numero sea entre 1 y 7 inclusive
3. Dependiendo el numero determinar el dia

Si el numero no es entre 1 y 7 lanzar 'numero de dia invalido'

Recomendacion:
Empiezen solicitando un numero y probando el caso del 1, osea que cuando ingresen 1 apareza por alerta el 'Hoy es lunes'
numero === '1'

*/

/* let numero = prompt("Ingresar un numero")
numero = Number(numero)

if (numero >= 1 && numero <= 7) {
    if (numero === 1) {
        alert("hoy es Lunes")
    }
    else if (numero === 2) {
        alert("hoy es Martes")
    }
    else if (numero === 3) {
        alert("hoy es Miercoles")
    }
    else if (numero === 4) {
        alert("hoy es Jueves")
    }
    else if (numero === 5) {
        alert("hoy es Viernes")
    }
    else if (numero === 6) {
        alert("hoy es Sabado")
    }
    else if (numero === 7) {
        alert("hoy es Domingo")
    }
}
else {
    alert("Numero equivocado")
}

 */



/* 
Funciones

Son un bloque de codigo parametrizable guardado en memoria
*/

//Declaracion de una funcion
function sumar(a, b){
    console.log('Hago una suma')
    let suma = a + b
    console.log("la suma entre " + a + ' + ' + b + ' es ' + suma)
    return suma
}


//llamada / invocacion
//La funcion es llamada a ejecutarse

let total = sumar(5, 5)
console.log('Guardo el resultado ' + total + ' en la DB')



/* 
Crear la funcion calcularIva que reciba un precio (asumiendo que el precio es positivo y esta bien) y retorne el 21% de ese precio

EJ:
    calcularIva(100) => 21
    calcularIva(200) => 42
*/

function calculariva( precio ){
    let iva = precio * 0.21
    return iva
}

console.log('El iva de $100 es $' + calculariva(100) )
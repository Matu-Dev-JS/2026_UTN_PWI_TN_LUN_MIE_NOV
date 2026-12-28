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


let nombre = 'pepe'

if(nombre === 'pepe'){
    let nombre = 'sandia'
    console.log("da para comer " + nombre)
}

console.log(nombre)


/* 
Solicitar al usuario un precio, si el precio es mayor a 1 entonces decir cuanto costara el iva de ese precio (21% mas)
1. Solicitar al usuario un precio (asumiendo que el usuario nos da un numero)
2. Condicionar por mayor a 1
3. Calcular el iva si corresponde
4. Mostrar el iva por alerta o consola
*/

const IVA = 21

let precio = prompt("Ingrese un precio")

if(precio > 1){
    let valor_iva = precio * (IVA / 100)
    alert("El iva de $" + precio + ' es $' + valor_iva)
}
else{
    alert("Numero no valido!")
}


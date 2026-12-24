//console.log("Hola desde JS")

/* Tipos de datos */


//string: Cadena de caracteres (texto)
/* 
Existen 2 tipos:
    Strings numericos: 1, 1.1, 1.30, -12 (transformables a numeros)
    Strings normales: 'hola 1', 'jose'
*/

'hola'
"hola mundo"
'1'
"-1"

//number: Numeros
5
-5
1.1
-1.1
NaN //Ocurre cuando JS pasa a numero cierto dato que NO tiene un valor numerico

//boolean: Verdadero y falso
true
false

//null: nulidad
null

//undefined: No definicion de un dato
undefined


/* 
Constructores de datos
*/

//String
//console.log( typeof String(1) )

//Number
/* console.log( typeof '1' )
console.log( typeof Number('1') ) */
//console.log( typeof Number('hola'))

//Boolean
/* 
Si un valor al transformarse en booleando da
    true: Es un valor truthy
    false: Es un valor falsy
        0 
        ''
        null
        undefined
        NaN
*/



/* 
Operaciones aritmeticas
*/

/* 
EXCEPCION DE NAN:
    Cualquier operacion excepto concatenacion con NaN da como resultado NaN
    Es incomparable, nisiquiera es igual a si mismo

CONCATENACION: + Es la union de dos strings
    Ocurre cuando almenos 1 dato de los operados sea string
    Si algun dato de la contenacion NO es string este dato SE TRANSFORMARA IMPLICITAMENTE EN STRING
    TODA CONCATENACION SIEMPRE DEVUELVE UN STRING

    EJ: 'hola' + ' ' + 'mundo' = 'hola mundo'
    EJ: 'hola' + 1 = 'hola1'
    EJ: 0 + '' = '0'
    EJ: NaN + 'hola' = 'NaNhola'
    EJ: true + 'hola' = 'truehola'
    EJ: 7 + '1' = '71'

SUMA: + Es la suma de 2 numeros
    Ocurre cuando ninguno de los datos operados es string
    Si algun dato de la suma NO es numerico ese dato se transforma a implicitamente numerico
    TODA SUMA SIEMPRE DEVUELVE UN NUMERO

    EJ: true + null = Number(true) + Number(null) = 1 + 0 = 1 
    EJ: NaN + 1 = NaN

RESTA: -
    SIEMPRE DEVUELVE UN NUMERO

    EJ: '10' - 1 = 9

MULTIPLICACION: *
    SIEMPRE DEVUELVE UN NUMERO

DIVISION: /
    SIEMPRE DEVUELVE UN NUMERO
*/

/* 
Comparadores: Comparar 2 datos
Siempre devuelven booleanos

Igualdad: ==
    1 == 1
Diferencia: !=
    1 != 1

Estricta igualdad: === (Compara por valor y tipo de datos)
    1 === '1' 

Estricta diferencia: !== (Compara por valor y tipo datos)
Mayor: >
Menor: <
Mayor o igual: >=
Menor o igual: <=
*/

/* 
OPERADORES LOGICOS:

NOT (!): Devuelve el valor booleano opuesto
    !true = false
    !'hola' = false

OR (||): Selecciona entre 2 datos
    Si el primer valor es truthy entonces devuelve el primero
    Sino el segundo

    EJ: 9 || 10
    EJ: 0 || null

    Tabla de la verdad
        En or para que devuelva verdadero almenos 1 de condiciones debe cumplirse
            true || true = true
            true || false = true
            flase || true = true
            false || false = false

AND (&&) Selecciona entre 2 datos
    Si el primer valor es truthy entonces devuelve el segundo
    Sino el primero

    Tabla de la verdad
        En and para que devuelva verdadero ambas condiciones deben cumplirse
            true && true = true
            true && false = false
            flase && true = false
            false && false = false

*/


let esDeDia = true
let dinero = 50

//Salgo al super si es de dia y tengo mas de 100 pesos

let salgoAlSuper = esDeDia === true && dinero > 100
let noSalgoAlSuper = !salgoAlSuper

//Salgo al super si es de dia o tengo mas de 100 pesos

//let salgoAlSuper_2 = esDeDia === true || dinero > 100

console.log("Debo salir al super: " + salgoAlSuper)

if(salgoAlSuper){
    console.log("Podes ir al super")
}
else{
    console.log("No da para ir...")
}

let nombre = 'juan'

if(nombre === 'pepe'){
    console.log("me gusta ese nombre")
}
else{
    console.log("Quien sos?")
}
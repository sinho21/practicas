"use strict"; 
// 🔹 Directiva: activa modo estricto (más reglas, menos errores silenciosos)

/*
========================================
  1️⃣ COMENTARIOS
========================================
Este es un comentario de múltiples líneas.
No se ejecuta.
*/

// 🔹 Comentario de una sola línea


// ========================================
// 2️⃣ IDENTIFICADORES Y CASE SENSITIVE
// ========================================

let nombre = "Isacc";  // Identificador válido
let Nombre = "Juan";   // Diferente variable (JavaScript es case sensitive)

console.log(nombre);  // Isacc
console.log(Nombre);  // Juan


// ========================================
// 3️⃣ LITERALES
// ========================================

let numero = 10;                // Literal numérico
let texto = "Hola mundo";       // Literal string
let booleano = true;            // Literal booleano
let arreglo = [1, 2, 3];        // Literal array
let objeto = { edad: 19 };      // Literal objeto
let nulo = null;                // Literal null

console.log(numero, texto, booleano);
console.log(arreglo);
console.log(objeto);


// ========================================
// 4️⃣ PALABRAS RESERVADAS
// ========================================

// if, else, return, function, class, const, let
// No se pueden usar como nombres de variables

if (numero > 5) {      // if es palabra reservada
    console.log("Mayor que 5");
} else {
    console.log("Menor o igual a 5");
}


// ========================================
// 5️⃣ DELIMITADORES Y SÍMBOLOS
// ========================================

// { }  → bloque
// ( )  → condición / parámetros
// [ ]  → array
// ;    → fin de instrucción
// .    → acceder a propiedades

function saludar(persona) {  // function es palabra reservada
    return "Hola " + persona; // return también
}

console.log(saludar(nombre));


// ========================================
// 6️⃣ ESPACIOS EN BLANCO
// ========================================

// Esto funciona igual aunque tenga muchos espacios:

let     edad      =       19      ;

console.log(edad);


// ========================================
// 7️⃣ OPERADORES
// ========================================

let suma = 5 + 3;     // Operador aritmético
let igual = (5 === 5); // Operador de comparación estricta

console.log(suma);
console.log(igual);


// ========================================
// 8️⃣ AUTOMATIC SEMICOLON INSERTION (ASI)
// ========================================

// JavaScript a veces inserta el ; automáticamente

let x = 10
let y = 20

console.log(x + y)

// Pero esto puede causar errores raros:

function ejemploASI() {
    return
    {
        mensaje: "Esto nunca se ejecuta"
    }
}

console.log(ejemploASI()); 
// Devuelve undefined porque JS puso un ; después del return automáticamente


// ========================================
// 9️⃣ TOKENS (ANÁLISIS LÉXICO)
// ========================================

// Cuando el motor de JS lee esta línea:

let total = 50 + 25;

// La divide en tokens:
// "let" → palabra reservada
// "total" → identificador
// "=" → operador
// "50" → literal numérico
// "+" → operador
// "25" → literal numérico
// ";" → delimitador

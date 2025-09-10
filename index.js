// Programa: Verificar múltiplos entre dos números
// Autor: Juan Sebastián González Montenegro
// Grupo: 327
// Profesor: Óscar Darío Bautista Loza
// Curso: Programación 1

// ---------------------------------------------
// Fase 1: Definimos los números a evaluar
// Puedes cambiar estos valores para probar
let num1 = 12;
let num2 = 3;

// ---------------------------------------------
// Fase 2: Función que verifica si un número es múltiplo de otro
function esMultiplo(a, b) {
    // Un número es múltiplo de otro si el residuo (a % b) es 0
    return a % b === 0;
}

// ---------------------------------------------
// Fase 3: Lógica del programa con estructuras de control
if (esMultiplo(num1, num2)) {
    console.log(`${num1} es múltiplo de ${num2}`);
} else if (esMultiplo(num2, num1)) {
    console.log(`${num2} es múltiplo de ${num1}`);
} else {
    console.log(`Ninguno es múltiplo del otro`);
}

/*Ejercicio 1: Saludo personalizado

Crea una función llamada saludar que acepte un nombre como argumento y devuelva un mensaje de saludo como: "¡Hola, [nombre]!".*/


const saludar = (nombre, cb) => {
  const saludo = "¡Hola, " + nombre + "!";
  cb(saludo);
};

saludar("Ana", function(saludo) {console.log("Se ejecuta la función cb:", saludo);
});


/*Ejercicio 2: Suma de dos números

Crea una función llamada suma que acepte dos números y devuelva la suma de estos.*/

const suma = (a, b) =>{
    return a + b;
}

console.log(suma(4, 5));

/*Ejercicio 3: Números pares 

Escribe una función llamada esPar que reciba un número y devuelva true si el número es par o false si es impar.*/

 const esPar = (num) => {
    if (num % 2 === 0) {

        return true;

    } else {
        return false;
    }
 };
console.log(esPar(6));


/*Ejercicio 4: Mayor de tres números 

Escribe una función llamada mayorDeTres que reciba tres números como argumentos y devuelva el número mayor.*/

function mayorDeTres(a, b, c) {
  let mayor;

  if (a >= b && a >= c) {
        mayor = a;

  } else if (b >= a && b >= c) {
        mayor = b;

  } else {
        mayor = c;
  }

  return mayor;
}

console.log(mayorDeTres(5, 8, 3));  


/*Ejercicio 5: Conversión de grados Celsius a Fahrenheit

Crea una función llamada celsiusAFahrenheit que convierta una temperatura de grados Celsius a Fahrenheit usando la fórmula: F = (C * 9/5) + 32.*/

const celsiusAFahrenheit = (Celsius ) => {

    return Fahrenheit = (Celsius * 9/5) + 32;

};
console.log(celsiusAFahrenheit(15));
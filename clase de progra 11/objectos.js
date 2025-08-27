//const nombre = "Danis";   
//const edad = 19;
const altura = 1.70;

// Creacion de objectos con objectos literal
const persona = {
    nombre: "Danis",
     edad:    "19",
     altura: "1.70",

}

// imprimir el objecto
console.log(persona);

// Acceder a las propiedades del objecto
// Acceso por punto
console.log(persona.nombre);
// Acceder a las propiedades por Corchete
console.log(persona [edad]);

// Agregamos mas proridades al objecto
persona.imagen = "imagen.jpg";

console.log(persona);

// eliminando propiedades del objecto
delete persona.altura;

// Modificamos el valor de una propiedad o llave
persona = "Danis";
console.log(persona);

// Asignado el valor del objeto a una variable
const nom = persona.nombre
console.log(nom);

// Destructuring
// const {nombre} = persona

//const {nombre} = persona;

console.log(nombre);
console.log(edad);

const {nombre,edad}= persona;
console.log(nombre);
console.log(edad)

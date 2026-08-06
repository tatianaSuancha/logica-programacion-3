let entrada = prompt("ingresa el numero que deseas calcular factorial");
let numero = Number(entrada);


let esValido = true;

if (entrada === null) {
  esValido = false;
} else if (entrada.trim() === "" || isNaN(numero)) {
  alert("no es un numero o esta vacio");
  esValido = false;
} else if (numero < 0) {
  alert("no hay numeros negativos");
  esValido = false;
} else if (!Number.isInteger(numero)) {
  alert("no puede ser decimal");
  esValido = false;
}

if (esValido) {
  alert(`el factorial de ${numero} es ${factorial(numero)}`);
}

function factorial(num) {
  let resultado = 1;
  for (let i = 2; i <= num; i++) {
    resultado *= i;
  }
  return resultado;
}
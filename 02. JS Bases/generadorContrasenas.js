function checkLongitud(longitud) {

  if (!longitud) return "Debe ingresar la longitud";
  if (typeof longitud !== "string") return "La longitud recibida no es válida";
  if (longitud < 3) return "La longitud debe ser mayor o igual a 3";
  if (longitud > 10) return "La longitud debe ser menor o igual a 10";
  else {return longitud}

}

function generarContrasena(longitud, incluirEspeciales, incluirNumeros, incluirMayusculas ) {

  var letras = "abcdefghijklmnopqrstuvwxyz";

  var numeros = "0123456789";

  var especiales = "!@#$%^&*()_+";

  var letrasMayusculas = letras.toUpperCase();

  var caracteresDisponibles = letras;

  if (incluirEspeciales) caracteresDisponibles = caracteresDisponibles + especiales;
  if (incluirMayusculas) caracteresDisponibles = caracteresDisponibles + letrasMayusculas;
  if (incluirNumeros) caracteresDisponibles = caracteresDisponibles + numeros;
  
  var contrasena = "";
  for (var i = 0; i < longitud; i++) {
    var indiceAleatorio = Math.floor(Math.random() * caracteresDisponibles.length);
    contrasena = contrasena + caracteresDisponibles[indiceAleatorio];
  }

  return "Contraseña generada: " + contrasena;
}



// <------- NO TOCAR -------->
module.exports = {
  checkLongitud,
  generarContrasena, 
};

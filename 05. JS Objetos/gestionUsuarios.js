// <----- NO TOCAR ------->
const { perfiles } = require("../build/js/perfiles.js")

var asistente = {
    verPerfiles: function(opcion){

      if (opcion === "todo"){ return perfiles;}

      if (opcion === "nombre") return perfiles.map((perfiles) => perfiles.usuario);
        
      if (opcion === "codigo") return perfiles.map((perfiles) => perfiles.codigo);

      if (opcion === "nivel") return perfiles.map((perfiles) => perfiles.nivel_de_autorizacion);

      if (opcion === "antiguedad") return perfiles.map((perfiles) => perfiles.antiguedad);
    },
    
    verPerfilesPorAntiguedad: function(){

        const ordenar = [...perfiles].sort((a ,b) => b.antiguedad - a.antiguedad);

        return ordenar;

    },

    verAdministradores: function(){
        
       const soloAdmin = perfiles.filter(elemento => elemento.nivel_de_autorizacion === "admin")
       return soloAdmin;
    },

    modificarAcceso: function(usuario, codigo){
        
        const existeUsuario = perfiles.find(perfil => perfil.usuario === usuario)
        
        if (!existeUsuario) return "usuario no encontrado";

        if (codigo.length !== 4 || isNaN(codigo)) return "codigo de acceso invalido, debe contener solo 4 numeros";

        existeUsuario.codigo = codigo;

        return "codigo de acceso modificado";

    }
}

// <----- NO TOCAR ------->
module.exports = {
    asistente
}


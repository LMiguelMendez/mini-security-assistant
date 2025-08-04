// <------- Arreglo de actividades sospechozas -----> modificar el valor de ser necesario
var actividadesSospechosas = [];
const nivelesRiesgo = ["bajo", "medio", "alto"];

function agregarActividad(descripcion, nivelRiesgo) {
  if (!descripcion || !nivelRiesgo) {
    return "Descripcion o nivel de riesgo no valido";
  }

  if (!nivelesRiesgo.includes(nivelRiesgo.toLowerCase())) {
    return "Nivel de riesgo no valido, el nivel debe ser: bajo, medio o alto";
  }

  actividadesSospechosas.push({
    Descripcion: descripcion,
    Riesgo: nivelRiesgo,
  });

  return `Actividad: '${descripcion}' con Nivel de riesgo: '${nivelRiesgo}' fue agregada con éxito`;
}

function eliminarActividad(indice) {
  if (typeof indice !== "number" || isNaN(indice)) {
    return "El indice no es valido, debe ser un numero";
  }
  if (
    !Number.isInteger(indice) ||
    indice < 0 ||
    indice >= actividadesSospechosas.length
  ) {
    return "El indice no es valido, se encuentra fuera del rango";
  }

  actividadesSospechosas.splice(indice, 1);
  return "Actividad eliminada con exito";
}

function filtrarActividadesPorRiesgo(nivelRiesgo) {
  if (!nivelRiesgo) return "Nivel de riesgo no valido";

  if (!nivelesRiesgo.includes(nivelRiesgo.toLowerCase())) {
    return "Nivel de riesgo no valido, el nivel debe ser: bajo, medio o alto";
  }

  const actividadesFiltradas = actividadesSospechosas.filter(function(elemento) {
    if (!elemento || !elemento.Riesgo) return false;

    return elemento.Riesgo.toLowerCase() === nivelRiesgo;
  });

  if (actividadesFiltradas.length === 0) {
    return "No hay actividades con este nivel de riesgo";
  }

  const resultadosFormateados = actividadesFiltradas.map(function(elemento) {
    return `Descripcion: ${elemento.Descripcion} Riesgo: ${elemento.Riesgo}`;
  });

  return resultadosFormateados;
}

function generarReporteDeActividades() {
  if (actividadesSospechosas.length === 0) {
    return "No hay actividades para mostrar";
  }

  return actividadesSospechosas.map((elemento, index) => {
    return `Id: ${index} Descripcion: ${elemento.Descripcion} Riesgo: ${elemento.Riesgo}`;
  });
}

// <------- NO TOCAR -------->
module.exports = {
  agregarActividad,
  eliminarActividad,
  filtrarActividadesPorRiesgo,
  generarReporteDeActividades,
};

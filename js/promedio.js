const TABLA_BODY = document.getElementById('tablaBody');
const INFO_INFERIOR = document.getElementById('infoInferior');
const BTN_MOSTRAR = document.getElementById('mostrarListaBtn');
const BTN_LIMPIAR = document.getElementById('limpiarListaBtn');
const CALIFICACION_MINIMA_APROBATORIA = 7;

function realizarLista() {
    if (TABLA_BODY.children.length > 0) {
        return; 
    }

    fetch('/js/calificaciones.json') 
        .then(respuesta => respuesta.json())
        .then(datos => {
            let suma = 0;
            let aprobados = 0;
            let reprobados = 0;
            const totalAlumnos = datos.length;

            datos.forEach(alumno => {
                const fila = document.createElement("tr");
                const calificacion = parseFloat(alumno.calificacion);

                const campos = [alumno.matricula, alumno.nombre, calificacion];

                campos.forEach(contenido => {
                    const celda = document.createElement("td");
                    celda.textContent = contenido;
                    fila.appendChild(celda);
                });

                TABLA_BODY.appendChild(fila);

                suma += calificacion;
                if (calificacion >= CALIFICACION_MINIMA_APROBATORIA) {
                    aprobados++;
                } else {
                    reprobados++;
                }
            }); 

         
            const promedio = suma / totalAlumnos;
            const promedioFormateado = promedio.toFixed(2);

            INFO_INFERIOR.innerHTML = 
                "Promedio Grupal: <strong>" + promedioFormateado + "</strong> <br>" + 
                "Alumnos Aprobados: <strong>" + aprobados + "</strong> <br>" +
                "Alumnos Reprobados: <strong>" + reprobados + "</strong>";
            
            BTN_MOSTRAR.disabled = true;
        })
}

function limpiarLista() {
    TABLA_BODY.innerHTML = ''; 
    INFO_INFERIOR.innerHTML = ''; 
    BTN_MOSTRAR.disabled = false; 
}

BTN_MOSTRAR.addEventListener('click', realizarLista);
BTN_LIMPIAR.addEventListener('click', limpiarLista);
// ==========================================
// EDUCA EDW - NAVEGACIÓN
// ==========================================


// MOSTRAR REGISTRO
function mostrarRegistro() {

    ocultarPantallas();

    document.getElementById("registro").style.display = "flex";

    window.scrollTo(0, 0);
}


// VOLVER A LA PORTADA
function volverInicio() {

    ocultarPantallas();

    document.querySelector(".cabecera").style.display = "flex";
    document.querySelector(".portada").style.display = "flex";
    document.querySelector("footer").style.display = "block";

    window.scrollTo(0, 0);
}


// ==========================================
// INGRESAR DIRECTAMENTE A LOS CURSOS
// ==========================================

const formulario = document.getElementById("formularioRegistro");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();

        if (nombre === "" || apellido === "") {
            alert("Por favor, ingresa tus nombres y apellidos.");
            return;
        }

        // Guardar el nombre para utilizarlo más adelante
        localStorage.setItem("nombreEstudiante", nombre);
        localStorage.setItem("apellidoEstudiante", apellido);

        // Mostrar nombre y apellido en el aula
        document.getElementById("nombreCompletoEstudiante").textContent =
        nombre + " " + apellido;

        // Ocultar todas las pantallas
        ocultarPantallas();

        // Mostrar directamente los cursos
        document.getElementById("aula").style.display = "block";

        window.scrollTo(0, 0);

    });

}


// ==========================================
// OCULTAR PANTALLAS
// ==========================================

function ocultarPantallas() {

    document.querySelector(".cabecera").style.display = "none";
    document.querySelector(".portada").style.display = "none";

    const registro = document.getElementById("registro");
    const bienvenida = document.getElementById("bienvenida");
    const aula = document.getElementById("aula");
    const footer = document.querySelector("footer");

    if (registro) registro.style.display = "none";
    if (bienvenida) bienvenida.style.display = "none";
    if (aula) aula.style.display = "none";
    if (footer) footer.style.display = "none";

}


// ==========================================
// MOSTRAR AULA
// ==========================================

function mostrarAula() {

    ocultarPantallas();

    document.getElementById("aula").style.display = "block";

    window.scrollTo(0, 0);

}


// ==========================================
// BOTONES VER MÓDULOS
// ==========================================

function abrirCurso(numero) {

    alert("Próximamente: contenido del curso " + numero);

}
// ==========================================
// CERRAR SESIÓN
// ==========================================

function cerrarSesion() {

    // Eliminar los datos del estudiante actual
    localStorage.removeItem("nombreEstudiante");
    localStorage.removeItem("apellidoEstudiante");

    // Ocultar el aula y mostrar el registro
    ocultarPantallas();

    document.getElementById("registro").style.display = "flex";

    // Limpiar los campos del formulario
    document.getElementById("formularioRegistro").reset();

    window.scrollTo(0, 0);

}
// ==========================================
// INFORMACIÓN SOBRE EDUCA EDW
// ==========================================

function mostrarInformacion(event) {

    event.preventDefault();

    document.getElementById("modalInformacion").style.display = "flex";

}

function cerrarInformacion() {

    document.getElementById("modalInformacion").style.display = "none";

}
// =====================================
// MI PERFIL - VENTANA FLOTANTE
// =====================================

// ABRIR PERFIL
function mostrarPerfil(event) {

    if (event) {
        event.preventDefault();
    }

    const modal = document.getElementById("modalPerfil");

    modal.style.display = "flex";

    // Cargar descripción guardada
    document.getElementById("descripcionPerfil").value =
        localStorage.getItem("descripcionPerfil") || "";

    // Cargar foto guardada
    const fotoGuardada = localStorage.getItem("fotoPerfil");

    if (fotoGuardada) {
        document.getElementById("fotoEstudiante").src = fotoGuardada;
    }

    // Actualizar datos visibles en cursos
    actualizarPerfilCursos();

    document.getElementById("mensajePerfil").textContent = "";
}


// CERRAR PERFIL
function cerrarPerfil() {
    document.getElementById("modalPerfil").style.display = "none";
}


// GUARDAR PERFIL
function guardarPerfil() {

    const descripcion = document
        .getElementById("descripcionPerfil")
        .value.trim();

    localStorage.setItem("descripcionPerfil", descripcion);

    // Actualizar datos visibles en cursos
    actualizarPerfilCursos();

    document.getElementById("mensajePerfil").textContent =
        "¡Tu perfil se guardó correctamente!";
}


// ACTUALIZAR PERFIL EN CURSOS
function actualizarPerfilCursos() {

    const nombre = localStorage.getItem("nombreEstudiante") || "";
    const apellido = localStorage.getItem("apellidoEstudiante") || "";

    const nombreCompleto = (nombre + " " + apellido).trim();

    const nombrePerfil = document.getElementById("nombrePerfilCursos");
    const fotoCursos = document.getElementById("fotoCursos");

    if (nombrePerfil) {
        nombrePerfil.textContent = nombreCompleto || "Estudiante";
    }

    const fotoGuardada = localStorage.getItem("fotoPerfil");

    if (fotoGuardada && fotoCursos) {
        fotoCursos.src = fotoGuardada;
    }

}


// SUBIR FOTO DE PERFIL
const subirFotoPerfil = document.getElementById("subirFoto");

if (subirFotoPerfil) {

    subirFotoPerfil.addEventListener("change", function(event) {

        const archivo = event.target.files[0];

        if (!archivo) return;

        if (!archivo.type.startsWith("image/")) {
            alert("Selecciona una imagen válida.");
            return;
        }

        if (archivo.size > 2 * 1024 * 1024) {
            alert("La imagen debe pesar menos de 2 MB.");
            this.value = "";
            return;
        }

        const lector = new FileReader();

        lector.onload = function() {

            const foto = lector.result;

            document.getElementById("fotoEstudiante").src = foto;

            localStorage.setItem("fotoPerfil", foto);

            // Actualizar también la foto en cursos
            actualizarPerfilCursos();

            document.getElementById("mensajePerfil").textContent =
                "Foto actualizada correctamente.";
        };

        lector.readAsDataURL(archivo);

    });

}
// ==========================================
// MÓDULO 1: COMPUTACIÓN EN LA EDUCACIÓN
// ==========================================

// ABRIR MÓDULO

function abrirModuloComputacion() {

    ocultarPantallas();

    document.getElementById("moduloComputacion")
        .style.display = "block";

    window.scrollTo(0, 0);
}


// VOLVER A CURSOS

function volverCursos(event) {

    if (event) {
        event.preventDefault();
    }

    document.getElementById("moduloComputacion")
        .style.display = "none";

    document.getElementById("aula")
        .style.display = "block";

    window.scrollTo(0, 0);
}


// ENVIAR REFLEXIÓN

function enviarReflexion() {

    const respuesta = document
        .getElementById("respuestaReflexion")
        .value.trim();

    const mensaje = document
        .getElementById("mensajeReflexion");


    // VALIDAR RESPUESTA

    if (respuesta.length < 15) {

        mensaje.textContent =
            "Escribe una reflexión un poco más completa antes de enviarla.";

        mensaje.className =
            "mensaje-reflexion error";

        return;
    }


    // GUARDAR RESPUESTA

    localStorage.setItem(
        "reflexionComputacion",
        respuesta
    );


    // MOSTRAR MENSAJE

    mensaje.textContent =
        "¡Respuesta registrada! Buen trabajo al relacionar la tecnología con la labor docente.";

    mensaje.className =
        "mensaje-reflexion exito";

}
// ==========================================
// MÓDULOS > RECURSOS: BIBLIOTECA DIGITAL
// ==========================================

function mostrarRecursos(event) {

    if (event) event.preventDefault();

    document.getElementById("aula").style.display = "none";

    document.getElementById("moduloComputacion").style.display = "none";

    document.getElementById("paginaRecursos").style.display = "block";

    window.scrollTo(0, 0);
}


function volverCursosDesdeRecursos(event) {

    if (event) event.preventDefault();

    document.getElementById("paginaRecursos").style.display = "none";

    document.getElementById("aula").style.display = "block";

    window.scrollTo(0, 0);
}
// =========================================
// FILTRAR RECURSOS POR CATEGORÍA
// =========================================

function filtrarRecursos(categoria, boton) {

    // Seleccionar todas las tarjetas
    const tarjetas = document.querySelectorAll(
        '.tarjeta-recurso[data-categoria]'
    );

    // Mostrar u ocultar tarjetas
    tarjetas.forEach(tarjeta => {

        const mostrar =
            categoria === 'todos' ||
            tarjeta.dataset.categoria === categoria;

        tarjeta.style.display = mostrar ? 'flex' : 'none';

    });


    // Quitar selección de los botones
    document.querySelectorAll('.filtros-recursos button')
        .forEach(btn => {

            btn.classList.remove('filtro-activo');

        });


    // Activar botón seleccionado
    if (boton) {

        boton.classList.add('filtro-activo');

    }

}


// =====================================
// ABRIR VENTANA DE CONTACTOS
// =====================================

function mostrarContactos(event) {

    event.preventDefault();

    const ventana = document.getElementById("ventanaContactos");

    ventana.style.display = "flex";

}


// =====================================
// CERRAR VENTANA DE CONTACTOS
// =====================================

function cerrarContactos() {

    document.getElementById("ventanaContactos").style.display = "none";

}


// Cerrar haciendo clic fuera de la ventana

document.addEventListener("click", function(event) {

    const ventana = document.getElementById("ventanaContactos");

    if (event.target === ventana) {

        cerrarContactos();

    }

});


// Cerrar con tecla ESC

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        cerrarContactos();

    }

});

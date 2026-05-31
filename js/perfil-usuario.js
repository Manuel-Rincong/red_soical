document.addEventListener("DOMContentLoaded", function() {
    // 1. Intentar cargar foto previa desde el LocalStorage
    const fotoGuardada = localStorage.getItem('userFoto');
    const nombre = localStorage.getItem('userNombre');

    // Elementos de la interfaz
    const avatar = document.getElementById('user-avatar-main');
    const linkCambiarFoto = document.getElementById('link-cambiar-foto');
    const inputFoto = document.getElementById('user-input-foto');

    // Función para renderizar la imagen de perfil dentro del cuadro
    function renderizarFoto(base64Url) {
        if (avatar && base64Url) {
            avatar.style.overflow = 'hidden'; 
            avatar.innerHTML = `<img src="${base64Url}" style="width: 100%; height: 100%; object-fit: cover;">`;
        }
    }

    // Cargar foto existente o poner iniciales por defecto
    if (fotoGuardada) {
        renderizarFoto(fotoGuardada);
    } else if (nombre && avatar) {
        const iniciales = nombre.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
        avatar.textContent = iniciales;
    } else if (avatar) {
        avatar.textContent = "MG"; 
    }

    // =========================================================
    // ESCUCHADORES DE EVENTOS PARA CAPTURAR LA FOTO
    // =========================================================
    if (linkCambiarFoto && inputFoto) {
        linkCambiarFoto.addEventListener('click', function(e) {
            e.preventDefault(); // Evita que la página intente recargarse
            inputFoto.click();  // LLAMA FORZOSAMENTE AL EXPLORADOR DE ARCHIVOS DE TU PC
        });
    }

    if (inputFoto) {
        inputFoto.addEventListener('change', function(e) {
            const archivo = e.target.files[0];
            if (archivo) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const nuevaFotoBase64 = event.target.result;
                    
                    // Guardar en la sesión del navegador
                    localStorage.setItem('userFoto', nuevaFotoBase64);
                    
                    // Pintar la foto en el recuadro azul de inmediato
                    renderizarFoto(nuevaFotoBase64);
                };
                reader.readAsDataURL(archivo);
            }
        });
    }

    // =========================================================
    // INTERRUPTORES SÍ/NO (Para limpiar las cajas negras del CSS)
    // =========================================================
    const btnNotificaciones = document.getElementById('user-btn-notificaciones');
    const btnPerfilPublico = document.getElementById('user-btn-perfil-publico');

    function aplicarEstilosBoton(boton, estado) {
        if (!boton) return;
        boton.style.display = 'flex';
        boton.style.alignItems = 'center';
        boton.style.justifyContent = 'center';
        boton.style.fontSize = '11px';
        boton.style.fontWeight = 'bold';
        boton.style.cursor = 'pointer';
        boton.style.transition = 'all 0.2s ease';

        if (estado === 'activo') {
            boton.style.backgroundColor = '#000000';
            boton.style.color = '#ffffff';
            boton.innerHTML = 'SÍ';
        } else {
            boton.style.backgroundColor = '#ffffff';
            boton.style.color = '#000000';
            boton.style.border = '2px solid #000000';
            boton.innerHTML = 'NO';
        }
    }

    if (btnNotificaciones) {
        const estadoNotif = localStorage.getItem('userNotificaciones') || 'inactivo';
        aplicarEstilosBoton(btnNotificaciones, estadoNotif);
        btnNotificaciones.addEventListener('click', function() {
            const nuevoEstado = localStorage.getItem('userNotificaciones') === 'activo' ? 'inactivo' : 'activo';
            localStorage.setItem('userNotificaciones', nuevoEstado);
            aplicarEstilosBoton(btnNotificaciones, nuevoEstado);
        });
    }

    if (btnPerfilPublico) {
        const estadoPerfil = localStorage.getItem('userPerfilPublico') || 'inactivo';
        aplicarEstilosBoton(btnPerfilPublico, estadoPerfil);
        btnPerfilPublico.addEventListener('click', function() {
            const nuevoEstado = localStorage.getItem('userPerfilPublico') === 'activo' ? 'inactivo' : 'activo';
            localStorage.setItem('userPerfilPublico', nuevoEstado);
            aplicarEstilosBoton(btnPerfilPublico, nuevoEstado);
        });
    }
});
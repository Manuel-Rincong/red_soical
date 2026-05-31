document.addEventListener("DOMContentLoaded", function() {
    // 1. Intentar leer los datos de localStorage
    const nombre = localStorage.getItem('adminNombre');
    const correo = localStorage.getItem('adminCorreo');
    const telefono = localStorage.getItem('adminTelefono');
    const bio = localStorage.getItem('adminBio');

    // 2. Reemplazar datos del perfil usando clases
    if (nombre) {
        const nombreCabecera = document.querySelector('.user-name');
        if (nombreCabecera) nombreCabecera.textContent = nombre;

        const valoresDetalle = document.querySelectorAll('.info-field .field-value');
        if (valoresDetalle.length > 0) valoresDetalle[0].textContent = nombre;

        const avatar = document.querySelector('.profile-avatar');
        if (avatar) {
            const iniciales = nombre.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
            avatar.textContent = iniciales;
        }
    }

    if (correo) {
        const correoCabecera = document.querySelector('.user-email');
        if (correoCabecera) correoCabecera.textContent = correo;

        const valoresDetalle = document.querySelectorAll('.info-field .field-value');
        if (valoresDetalle.length > 1) valoresDetalle[1].textContent = correo;
    }

    if (telefono) {
        const telefonoCabecera = document.querySelector('.user-phone');
        if (telefonoCabecera) telefonoCabecera.textContent = telefono;

        const valoresDetalle = document.querySelectorAll('.info-field .field-value');
        if (valoresDetalle.length > 2) valoresDetalle[2].textContent = telefono;
    }

    if (bio) {
        const parrafoBio = document.querySelector('.profile-card .info-field p');
        if (parrafoBio) parrafoBio.textContent = bio;
    }

    // =========================================================
    // CONFIGURACIÓN DE INTERRUPTORES (CAMBIO DE TEXTO FORZADO)
    // =========================================================

    const btnNotificaciones = document.getElementById('btn-notificaciones');
    const btnPerfilPublico = document.getElementById('btn-perfil-publico');

    function aplicarEstilosBoton(boton, estado) {
        if (!boton) return;
        
        // Forzamos los estilos para que el texto se vea perfecto
        boton.style.display = 'flex';
        boton.style.alignItems = 'center';
        boton.style.justifyContent = 'center';
        boton.style.fontSize = '12px';
        boton.style.fontWeight = 'bold';
        boton.style.cursor = 'pointer';
        boton.style.transition = 'all 0.2s ease';

        if (estado === 'activo') {
            boton.style.backgroundColor = '#000000';
            boton.style.color = '#ffffff';
            boton.innerHTML = 'SÍ'; // Forzamos el texto con innerHTML
        } else {
            boton.style.backgroundColor = '#ffffff';
            boton.style.color = '#000000';
            boton.style.border = '2px solid #000000';
            boton.innerHTML = 'NO';  // Forzamos el texto con innerHTML
        }
    }

    // Inicializar estados al cargar la página leyendo desde LocalStorage
    if (btnNotificaciones) {
        const estadoNotif = localStorage.getItem('configNotificaciones') || 'inactivo';
        aplicarEstilosBoton(btnNotificaciones, estadoNotif);
    }

    if (btnPerfilPublico) {
        const estadoPerfil = localStorage.getItem('configPerfilPublico') || 'inactivo';
        aplicarEstilosBoton(btnPerfilPublico, estadoPerfil);
    }

    // Evento Click - Notificaciones
    if (btnNotificaciones) {
        btnNotificaciones.addEventListener('click', function() {
            // Miramos el estado actual guardado
            const estadoActual = localStorage.getItem('configNotificaciones');
            let nuevoEstado = 'activo';
            
            if (estadoActual === 'activo') {
                nuevoEstado = 'inactivo';
            }
            
            localStorage.setItem('configNotificaciones', nuevoEstado);
            aplicarEstilosBoton(btnNotificaciones, nuevoEstado);
        });
    }

    // Evento Click - Perfil Público
    if (btnPerfilPublico) {
        btnPerfilPublico.addEventListener('click', function() {
            const estadoActual = localStorage.getItem('configPerfilPublico');
            let nuevoEstado = 'activo';
            
            if (estadoActual === 'activo') {
                nuevoEstado = 'inactivo';
            }
            
            localStorage.setItem('configPerfilPublico', nuevoEstado);
            aplicarEstilosBoton(btnPerfilPublico, nuevoEstado);
        });
    }
});
document.addEventListener("DOMContentLoaded", function() {
    // 1. Cargar datos desde localStorage independientes para el usuario
    const nombre = localStorage.getItem('userNombre');
    const correo = localStorage.getItem('userCorreo');
    const telefono = localStorage.getItem('userTelefono');
    const bio = localStorage.getItem('userBio');
    const fotoGuardada = localStorage.getItem('userFoto');

    // Elementos del DOM de la interfaz
    const avatar = document.getElementById('user-avatar-main');
    const linkCambiarFoto = document.getElementById('link-cambiar-foto');
    const inputFoto = document.getElementById('user-input-foto');

    // Función interna para inyectar la imagen de forma perfecta
    function renderizarFoto(base64Url) {
        if (avatar && base64Url) {
            avatar.style.overflow = 'hidden'; 
            avatar.innerHTML = `<img src="${base64Url}" style="width: 100%; height: 100%; object-fit: cover;">`;
        }
    }

    // 2. Renderizar la foto existente o calcular las iniciales por defecto
    if (fotoGuardada) {
        renderizarFoto(fotoGuardada);
    } else if (nombre && avatar) {
        const iniciales = nombre.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
        avatar.textContent = iniciales;
    } else if (avatar) {
        avatar.textContent = "MG"; 
    }

    // =========================================================
    // ACCIÓN: ABRIR SELECTOR Y GUARDAR LA FOTO EN LOCALSTORAGE
    // =========================================================
    if (linkCambiarFoto && inputFoto) {
        linkCambiarFoto.addEventListener('click', function(e) {
            e.preventDefault(); 
            inputFoto.click();  // Abre la ventana de archivos de tu PC
        });
    }

    if (inputFoto) {
        inputFoto.addEventListener('change', function(e) {
            const archivo = e.target.files[0];
            if (archivo) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const nuevaFotoBase64 = event.target.result;
                    
                    // Guardamos permanentemente en el localStorage del usuario
                    localStorage.setItem('userFoto', nuevaFotoBase64);
                    
                    // Actualizamos la caja azul de inmediato sin recargar la página
                    renderizarFoto(nuevaFotoBase64);
                };
                reader.readAsDataURL(archivo);
            }
        });
    }

    // 3. Sincronizar dinámicamente los campos de texto
    if (nombre) {
        const nc = document.querySelector('.user-name');
        if (nc) nc.textContent = nombre;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 0) fieldVal[0].textContent = nombre;
    }
    if (correo) {
        const ec = document.querySelector('.user-email');
        if (ec) ec.textContent = correo;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 1) fieldVal[1].textContent = correo;
    }
    if (telefono) {
        const tc = document.querySelector('.user-phone');
        if (tc) tc.textContent = telefono;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 2) fieldVal[2].textContent = telefono;
    }
    if (bio) {
        const pb = document.querySelector('.profile-card .info-field p');
        if (pb) pb.textContent = bio;
    }

    // =========================================================
    // CONTROL TOTAL DE LOS BOTONES INTERRUPTORES (SÍ / NO)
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
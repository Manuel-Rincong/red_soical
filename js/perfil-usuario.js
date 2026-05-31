document.addEventListener("DOMContentLoaded", function() {
    const fotoGuardada = localStorage.getItem('userFoto');
    const nombre = localStorage.getItem('userNombre');
    const avatar = document.getElementById('user-avatar-main');
    const linkCambiarFoto = document.getElementById('link-cambiar-foto');
    const inputFoto = document.getElementById('user-input-foto');

    function renderizarFoto(base64Url) {
        if (avatar && base64Url) {
            avatar.style.overflow = 'hidden'; 
            avatar.innerHTML = `<img src="${base64Url}" style="width: 100%; height: 100%; object-fit: cover;">`;
        }
    }

    if (fotoGuardada) {
        renderizarFoto(fotoGuardada);
    } else if (avatar) {
        avatar.textContent = "MG"; 
    }

    if (linkCambiarFoto && inputFoto) {
        linkCambiarFoto.addEventListener('click', function(e) {
            e.preventDefault(); 
            inputFoto.click();
        });
    }

    if (inputFoto) {
        inputFoto.addEventListener('change', function(e) {
            const archivo = e.target.files[0];
            if (archivo) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const nuevaFotoBase64 = event.target.result;
                    localStorage.setItem('userFoto', nuevaFotoBase64);
                    renderizarFoto(nuevaFotoBase64);
                };
                reader.readAsDataURL(archivo);
            }
        });
    }

    // BOTONES SÍ/NO USUARIO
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
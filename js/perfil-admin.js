document.addEventListener("DOMContentLoaded", function() {
    // 1. Cargar datos desde localStorage independientes para el ADMIN
    const nombreAdmin = localStorage.getItem('adminNombre');
    const correoAdmin = localStorage.getItem('adminCorreo');
    const telefonoAdmin = localStorage.getItem('adminTelefono');
    const bioAdmin = localStorage.getItem('adminBio');
    const fotoAdmin = localStorage.getItem('adminFoto');

    const avatar = document.getElementById('admin-avatar-main');

    // Renderizar foto del admin o poner iniciales por defecto
    if (fotoAdmin && avatar) {
        avatar.style.overflow = 'hidden';
        avatar.innerHTML = `<img src="${fotoAdmin}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else if (nombreAdmin && avatar) {
        const iniciales = nombreAdmin.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
        avatar.textContent = iniciales;
    } else if (avatar) {
        avatar.textContent = "MG";
    }

    // Sincronizar la información de los bloques de texto si existen datos guardados
    if (nombreAdmin) {
        const nc = document.querySelector('.user-name');
        if (nc) nc.textContent = nombreAdmin;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 0) fieldVal[0].textContent = nombreAdmin;
    }
    if (correoAdmin) {
        const ec = document.querySelector('.user-email');
        if (ec) ec.textContent = correoAdmin;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 1) fieldVal[1].textContent = correoAdmin;
    }
    if (telefonoAdmin) {
        const tc = document.querySelector('.user-phone');
        if (tc) tc.textContent = telefonoAdmin;
        const fieldVal = document.querySelectorAll('.info-field .field-value');
        if (fieldVal.length > 2) fieldVal[2].textContent = telefonoAdmin;
    }
    if (bioAdmin) {
        const pb = document.querySelector('.profile-card .info-field p');
        if (pb) pb.textContent = bioAdmin;
    }

    // =========================================================
    // CONTROL DE INTERRUPTORES (IDs del Administrador)
    // =========================================================
    const btnNotifAdmin = document.getElementById('btn-notificaciones');
    const btnPerfilAdmin = document.getElementById('btn-perfil-publico');

    function aplicarEstilosBotonAdmin(boton, estado) {
        if (!boton) return;
        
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
            boton.innerHTML = 'SÍ';
        } else {
            boton.style.backgroundColor = '#ffffff';
            boton.style.color = '#000000';
            boton.style.border = '2px solid #000000';
            boton.innerHTML = 'NO';
        }
    }

    // Interruptor de Notificaciones para Administrador
    if (btnNotifAdmin) {
        const estadoNotif = localStorage.getItem('adminNotificaciones') || 'inactivo';
        aplicarEstilosBotonAdmin(btnNotifAdmin, estadoNotif);
        
        btnNotifAdmin.addEventListener('click', function() {
            const nuevoEstado = localStorage.getItem('adminNotificaciones') === 'activo' ? 'inactivo' : 'activo';
            localStorage.setItem('adminNotificaciones', nuevoEstado);
            aplicarEstilosBotonAdmin(btnNotifAdmin, nuevoEstado);
        });
    }

    // Interruptor de Perfil Público para Administrador
    if (btnPerfilAdmin) {
        const estadoPerfil = localStorage.getItem('adminPerfilPublico') || 'inactivo';
        aplicarEstilosBotonAdmin(btnPerfilAdmin, estadoPerfil);
        
        btnPerfilAdmin.addEventListener('click', function() {
            const nuevoEstado = localStorage.getItem('adminPerfilPublico') === 'activo' ? 'inactivo' : 'activo';
            localStorage.setItem('adminPerfilPublico', nuevoEstado);
            aplicarEstilosBotonAdmin(btnPerfilAdmin, nuevoEstado);
        });
    }
});
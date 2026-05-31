document.addEventListener("DOMContentLoaded", function() {
    // 1. Cargar los datos actuales en los inputs
    if (localStorage.getItem('adminNombre')) {
        document.getElementById('edit-nombre').value = localStorage.getItem('adminNombre');
    }
    if (localStorage.getItem('adminCorreo')) {
        document.getElementById('edit-correo').value = localStorage.getItem('adminCorreo');
    }
    if (localStorage.getItem('adminTelefono')) {
        document.getElementById('edit-telefono').value = localStorage.getItem('adminTelefono');
    }
    if (localStorage.getItem('adminBio')) {
        document.getElementById('edit-biografia').value = localStorage.getItem('adminBio');
    }

    // 2. Manejar el evento de guardar
    const formulario = document.getElementById('form-editar-perfil');
    if (formulario) { // Validación de seguridad para evitar errores en consola
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); 

            localStorage.setItem('adminNombre', document.getElementById('edit-nombre').value);
            localStorage.setItem('adminCorreo', document.getElementById('edit-correo').value);
            localStorage.setItem('adminTelefono', document.getElementById('edit-telefono').value);
            localStorage.setItem('adminBio', document.getElementById('edit-biografia').value);

            alert('¡Datos actualizados correctamente!');
            window.location.href = 'perfil-admin.html';
        });
    }
});
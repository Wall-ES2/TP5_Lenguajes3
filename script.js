document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('registroForm');
    const displayErrores = document.getElementById('contenedorErrores');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        displayErrores.innerHTML = '';
        let errores = [];

        const datos = {
            nombre: document.getElementById('nombre').value.trim(),
            apellido: document.getElementById('apellido').value.trim(),
            email: document.getElementById('email').value.trim(),
            fecha: document.getElementById('fechaNacimiento').value,
            pass: document.getElementById('password').value,
            passConf: document.getElementById('passwordConfirm').value
        };


        //Campos obligatorios
        if (Object.values(datos).some(val => val ==="")) {
            errores.push("Todos los campos deben estar completos")
        }

        //Nombre y apellido: solo letras y > 3 caracteres
        const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        if (datos.nombre.length <= 3 || !regexLetras.test(datos.nombre)){ 
            errores.push("Nombre inválido (solo letras, mín. 4).");}
        if (datos.apellido.length <= 3 || !regexLetras.test(datos.apellido)) {
            errores.push("Apellido inválido (solo letras, mín. 4).")};

            
        //Email UCASAL 
        if (datos.email && !datos.email.endsWith('@ucasal.edu.ar')) {
            errores.push("Debe usar un email institucional @ucasal.edu.ar")
        }

        //Edad (18 a 40 años)
        if (datos.fecha) {
            const nac = new Date(datos.fecha);
            const hoy = new Date();

            let edad = hoy.getFullYear() - nac.getFullYear();
            if (hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) {
                edad--;
            }
            if (edad < 18 || edad > 40) {
                errores.push("La edad permitida es de 18 a 40 años.")
            }
        }

        //Contraseñas iguales
        if (datos.pass !== datos.passConf) {
            errores.push("Las contraseñas no coinciden. ")
        }

        //Informar errores
        if (errores.length > 0) {
            displayErrores.innerHTML = `
                <div class="alert alert-light border-0 shadow-sm mb-4" style="border-radius: 12px; color: #c53030;">
                    <ul class="mb-0 small">${errores.map(err => `<li>${err}</li>`).join('')}</ul>
                </div>`;
            form.reset();
        
        } else {
            contenedorErrores.innerHTML = '<div class="alert alert-success" role="alert">¡Formulario validado y enviado con éxito!</div>';
            form.reset();
        }
    })
})
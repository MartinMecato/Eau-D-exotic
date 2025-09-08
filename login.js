
document.addEventListener('DOMContentLoaded', function() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    if (usuarioActual) {
        window.location.href = 'index.html';
    }
});

const formulario = document.getElementById('formulario-login');
const inputs = document.querySelectorAll('#formulario-login input');

const expresiones = {
    usuario: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$|^[a-zA-Z0-9\_\-]{4,16}$/,
    password: /^.{4,12}$/
}

const campos = {
    usuario: false,
    password: false
}

const validarFormulario = (e) => {
    switch (e.target.name) {
        case "usuario":
            validarCampo(expresiones.usuario, e.target, 'usuario');
            break;
        case "password":
            validarCampo(expresiones.password, e.target, 'password');
            break;
    }
}

const validarCampo = (expresion, input, campo) => {
    if (expresion.test(input.value)) {
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-check-circle');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-times-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.remove('formulario__input-error-activo');
        campos[campo] = true;
    } else {
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-times-circle');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-check-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.add('formulario__input-error-activo');
        campos[campo] = false;
    }
}

inputs.forEach((input) => {
    input.addEventListener('keyup', validarFormulario);
    input.addEventListener('blur', validarFormulario);
});

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    if (campos.usuario && campos.password) {
        const usuario = document.getElementById('usuario').value;
        const password = document.getElementById('password').value;
        
        if (verificarCredenciales(usuario, password)) {

            formulario.reset();

            document.getElementById('formulario__mensaje-exito').classList.add('formulario__mensaje-exito-activo');
            setTimeout(() => {
                document.getElementById('formulario__mensaje-exito').classList.remove('formulario__mensaje-exito-activo');

                window.location.href = "index.html";
            }, 2000);

            document.querySelectorAll('.formulario__grupo-correcto').forEach((icono) => {
                icono.classList.remove('formulario__grupo-correcto');
            });

            document.getElementById('formulario__mensaje').classList.remove('formulario__mensaje-activo');
        } else {
            document.getElementById('formulario__mensaje').innerHTML = '<p><i class="fas fa-exclamation-triangle"></i> <b>Error:</b> Usuario o contraseña incorrectos.</p>';
            document.getElementById('formulario__mensaje').classList.add('formulario__mensaje-activo');
        }
    } else {
        document.getElementById('formulario__mensaje').classList.add('formulario__mensaje-activo');
    }
});

function verificarCredenciales(usuario, password) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    if (usuarios.length === 0) {
        document.getElementById('formulario__mensaje').innerHTML = '<p><i class="fas fa-exclamation-triangle"></i> <b>Error:</b> No hay usuarios registrados. Por favor, <a href="registro.html" style="color: #fff; text-decoration: underline;">regístrese primero</a>.</p>';
        document.getElementById('formulario__mensaje').classList.add('formulario__mensaje-activo');
        return false;
    }
    
    const usuarioEncontrado = usuarios.find(user => 
        (user.usuario === usuario || user.correo === usuario) && user.password === password
    );
    
    if (usuarioEncontrado) {
        localStorage.setItem('usuarioActual', JSON.stringify({
            id: new Date().getTime(),
            usuario: usuarioEncontrado.usuario,
            nombre: usuarioEncontrado.nombre,
            correo: usuarioEncontrado.correo,
            fechaLogin: new Date().toISOString()
        }));
        return true;
    }
    
    return false;
}
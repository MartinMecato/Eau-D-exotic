

document.addEventListener('DOMContentLoaded', function() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    const menuLogin = document.querySelector('.navbar ul li:nth-child(3) a');
    const menuRegistro = document.querySelector('.navbar ul li:nth-child(2) a');
    
    if (usuarioActual) {
        if (menuLogin) {
            menuLogin.textContent = `Hola, ${usuarioActual.nombre}`;
            menuLogin.href = '#';
            
            const menuCerrarSesion = document.createElement('li');
            menuCerrarSesion.innerHTML = '<a href="#" id="cerrar-sesion">Cerrar Sesión</a>';
            
            menuLogin.parentElement.parentElement.appendChild(menuCerrarSesion);
            
            document.getElementById('cerrar-sesion').addEventListener('click', function(e) {
                e.preventDefault();
                cerrarSesion();
            });
        }
        
        if (menuRegistro) {
            menuRegistro.parentElement.style.display = 'none';
        }
        

        const headerTxt = document.querySelector('.header-txt');
        if (headerTxt && headerTxt.querySelector('h1')) {
            const welcomeMessage = headerTxt.querySelector('p');
            if (welcomeMessage) {
                welcomeMessage.textContent = `¡Bienvenido/a de nuevo, ${usuarioActual.nombre}! Explora nuestra colección de perfumes exclusivos.`;
            }
        }
    }
});

function cerrarSesion() {

    localStorage.removeItem('usuarioActual');
    
    window.location.reload();
}
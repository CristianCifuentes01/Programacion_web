// Esperar a que el documento esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log("Javascript cargado correctamente"); // Prueba en consola

    // --- FUNCIONALIDAD 1: MENÚ HAMBURGUESA ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        // Alternar clase 'active' en el menú y el icono
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar el menú al hacer clic en un enlace (UX básica)
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- FUNCIONALIDAD 2: BOTONES DEL HERO ---
    const btnProyectos = document.getElementById('btn-proyectos');
    const btnContacto = document.getElementById('btn-contacto');

    btnProyectos.addEventListener('click', () => {
        alert("¡Aquí irían tus proyectos! (Por ahora es un demo)");
        // En una app real, esto haría scroll a la sección #proyectos
    });

    btnContacto.addEventListener('click', () => {
        let nombre = prompt("¿Cómo te llamas?");
        if (nombre) {
            alert("¡Hola " + nombre + "! Gracias por visitar mi portfolio.");
        }
    });
});
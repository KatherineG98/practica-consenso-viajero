document.addEventListener('DOMContentLoaded', function() {
    const btnTop = document.getElementById('btnTop');
    const targetElement = document.body; 

    btnTop.addEventListener('click', function() {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        console.log('Para arriba'); // Mensaje en la consola para verificar el clic
    });
});
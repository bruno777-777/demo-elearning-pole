// Esperar a que el HTML cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    
    const boton = document.getElementById('botonCompra');

    boton.addEventListener('click', () => {
        // 1. Cambiar estado del botón
        boton.innerText = "¡Añadido! ✅";
        boton.style.backgroundColor = "#2ecc71";
        boton.disabled = true; // Evita múltiples clics seguidos

        // 2. Crear la notificación visual
        const alerta = document.createElement('div');
        alerta.innerText = "Video añadido al carrito de compras";
        alerta.classList.add('notificacion-flotante');
        
        document.body.appendChild(alerta);

        // 3. Limpiar la notificación y resetear el botón después de 3 segundos
        setTimeout(() => {
            alerta.style.opacity = "0";
            setTimeout(() => alerta.remove(), 500); // Borra el elemento después de la animación de salida
            
            boton.innerText = "Comprar Acceso";
            boton.style.backgroundColor = "#333";
            boton.disabled = false;
        }, 3000);
    });
});
// 1. ABRIR EL SOBRE
function abrirPantalla() {
    const pantalla = document.getElementById('pantalla-sobre');
    pantalla.classList.add('abierto');
    setTimeout(() => {
        pantalla.classList.add('oculto');
    }, 1200);
}

// 2. MAGIA DE LA ANIMACIÓN AL BAJAR (FADE-IN)
// Creamos un "observador" que vigila cuándo un elemento entra en la pantalla
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Si el elemento se asoma en la pantalla, le agrega la clase 'active' para que aparezca
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 }); 

// Le decimos al observador que vigile todos los elementos que tienen la clase "reveal"
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 3. CONTADOR REGRESIVO (17 de Octubre de 2026, 15:30)
const fechaBoda = new Date(2026, 9, 17, 15, 30, 0).getTime();

const intervalo = setInterval(function() {
    const ahora = new Date().getTime(); 
    const distancia = fechaBoda - ahora; 

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    // Inyectamos un diseño de cuadritos premium para los números
    // Inyectamos el nuevo diseño circular minimalista
    // Inyectamos la nueva estructura tipográfica vintage
    const relojHtml = `
        <div class="bloque-tiempo-vintage">
            <span class="numero-tiempo-vintage">${dias}</span>
            <span class="etiqueta-tiempo-vintage">días</span>
        </div>
        <div class="divisor-vintage">|</div>
        <div class="bloque-tiempo-vintage">
            <span class="numero-tiempo-vintage">${horas}</span>
            <span class="etiqueta-tiempo-vintage">horas</span>
        </div>
        <div class="divisor-vintage">|</div>
        <div class="bloque-tiempo-vintage">
            <span class="numero-tiempo-vintage">${minutos}</span>
            <span class="etiqueta-tiempo-vintage">minutos</span>
        </div>
        <div class="divisor-vintage">|</div>
        <div class="bloque-tiempo-vintage">
            <span class="numero-tiempo-vintage">${segundos}</span>
            <span class="etiqueta-tiempo-vintage">segundos</span>
        </div>
    `;

    document.getElementById("reloj").innerHTML = relojHtml;

    if (distancia < 0) {
        clearInterval(intervalo);
        document.getElementById("reloj").innerHTML = "<h3 class='txt-principal'>¡El gran día ha llegado!</h3>";
    }
}, 1000);
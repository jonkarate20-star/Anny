// 4. ANIMACIÓN Y APERTURA INTERACTIVA DEL SOBRE INICIAL
function abrirSobre() {
    const envelope = document.getElementById('main-envelope');
    const envelopeScreen = document.getElementById('envelope-screen');
    const mainCard = document.getElementById('main-card');
    const music = document.getElementById('bg-music');

    envelope.classList.add('open');

    if(music) {
        music.play().catch(err => console.log("Audio en espera de interacción: ", err));
    }

    setTimeout(() => {
        envelopeScreen.style.opacity = '0';
        envelopeScreen.style.pointerEvents = 'none';
        
        mainCard.style.display = 'block';
        setTimeout(() => {
            mainCard.style.opacity = '1';
            handleScrollReveal();
        }, 50);

        setTimeout(() => {
            envelopeScreen.remove();
        }, 1000);
    }, 1700);
}

function toggleMute() {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('mute-toggle');
    if(!music) return;
    
    if (music.paused) {
        music.play();
        btn.innerText = "🎵";
    } else {
        music.pause();
        btn.innerText = "🔇";
    }
}

// GENERACIÓN DE ELEMENTOS DE CIELO DINÁMICO
function crearCieloEstrellado() {
    const contenedor = document.getElementById('stars-container');
    if (!contenedor) return;
    const totalEstrellas = 45;

    for (let i = 0; i < totalEstrellas; i++) {
        const estrella = document.createElement('div');
        estrella.classList.add('star');
        const tamano = Math.random() * 3 + 1;
        estrella.style.width = `${tamano}px`;
        estrella.style.height = `${tamano}px`;
        estrella.style.left = `${Math.random() * 100}vw`;
        estrella.style.top = `${Math.random() * 100}vh`;
        estrella.style.animationDelay = `${Math.random() * 2}s`;
        estrella.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
        contenedor.appendChild(estrella);
    }
}
crearCieloEstrellado();

function lanzarEstrellaFugaz() {
    const contenedor = document.getElementById('shooting-stars-container');
    if(!contenedor) return;

    setInterval(() => {
        const estrella = document.createElement('div');
        estrella.classList.add('shooting-star');
        
        estrella.style.left = `${Math.random() * 80 + 20}vw`;
        estrella.style.top = `${Math.random() * 40}vh`;
        estrella.style.width = `${Math.random() * 80 + 50}px`;
        
        contenedor.appendChild(estrella);
        
        setTimeout(() => { estrella.remove(); }, 4000);
    }, 12000);
}
lanzarEstrellaFugaz();

function crearPetalosDecorativos() {
    const contenedor = document.getElementById('petalos-container');
    const simbolos = ['🌸', '✨', '💕', '❤️'];
    
    setInterval(() => {
        if (!contenedor) return;
        const petalo = document.createElement('div');
        petalo.classList.add('petalo');
        petalo.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)];
        petalo.style.left = Math.random() * 100 + 'vw';
        petalo.style.animationDuration = (Math.random() * 3 + 4) + 's'; 
        petalo.style.fontSize = (Math.random() * 15 + 12) + 'px';
        contenedor.appendChild(petalo);
        
        setTimeout(() => { petalo.remove(); }, 7000);
    }, 500);
}
crearPetalosDecorativos();

function handleScrollReveal() {
    const elementos = document.querySelectorAll('.scroll-reveal');
    const alturaVentana = window.innerHeight * 0.9;

    elementos.forEach(elemento => {
        const posicionTop = elemento.getBoundingClientRect().top;
        if (posicionTop < alturaVentana) {
            elemento.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', handleScrollReveal);

// CONTADOR PERSONALIZADO - CORREGIDO (Formato matemático universal sin saltos)
const fechaInicio = new Date(2026, 3, 2, 0, 0, 0).getTime(); // Mes 3 = Abril

function actualizarContador() {
    const ahora = new Date().getTime();
    const diferencia = ahora - fechaInicio;
    const tiempoTranscurrido = diferencia > 0 ? diferencia : 0;

    const dias = Math.floor(tiempoTranscurrido / (1000 * 60 * 60 * 24));
    const horas = Math.floor((tiempoTranscurrido % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((tiempoTranscurrido % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((tiempoTranscurrido % (1000 * 60)) / 1000);

    document.getElementById('dias').innerText = dias < 10 ? '0' + dias : dias;
    document.getElementById('horas').innerText = horas < 10 ? '0' + horas : horas;
    document.getElementById('minutos').innerText = minutos < 10 ? '0' + minutos : minutos;
    document.getElementById('segundos').innerText = segundos < 10 ? '0' + segundos : segundos;
}
setInterval(actualizarContador, 1000);
actualizarContador();

function actualizarCielos() {
    const ahora = new Date();
    const opciones = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const stringHora = ahora.toLocaleTimeString('es-PE', opciones);
    
    if(document.getElementById('hora-lima')) document.getElementById('hora-lima').innerText = stringHora;
    if(document.getElementById('hora-tarapoto')) document.getElementById('hora-tarapoto').innerText = stringHora;
}
setInterval(actualizarCielos, 1000);
actualizarCielos();

const card3d = document.getElementById('card3d');
let isFlipped = false;

if(card3d) {
    card3d.addEventListener('mousemove', (e) => {
        if(isFlipped) return; 
        const { width, height, left, top } = card3d.getBoundingClientRect();
        const x = e.clientX - left - width/2;
        const y = e.clientY - top - height/2;
        
        const rotateX = -(y / height) * 25; 
        const rotateY = (x / width) * 25;
        
        card3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });

    card3d.addEventListener('mouseleave', () => {
        if(isFlipped) return;
        card3d.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
}

function girarFoto() {
    isFlipped = !isFlipped;
    card3d.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)'; 
    card3d.classList.toggle('flipped');
}

function toggleTimeline(elemento) {
    const estaActivo = elemento.classList.contains('active');
    document.querySelectorAll('.timeline-item').forEach(item => item.classList.remove('active'));
    if(!estaActivo) elemento.classList.add('active');
}

function mostrarAlerta(mensaje, event) {
    const alerta = document.getElementById('custom-alert');
    document.getElementById('alert-text').innerText = mensaje;
    alerta.style.display = 'flex';
    setTimeout(() => {
        alerta.classList.remove('alert-hidden');
        alerta.classList.add('alert-visible');
    }, 10);

    const xOrigen = event.clientX || window.innerWidth / 2;
    const xY = event.clientY || window.innerHeight / 2;
    const confetiIconos = ['🌸', '✨', '💖', '💕', '🎉', '🌹'];

    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.classList.add('cupon-particle');
        p.innerHTML = confetiIconos[Math.floor(Math.random() * confetiIconos.length)];
        p.style.left = xOrigen + 'px';
        p.style.top = xY + 'px';

        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 140 + 40;
        p.style.setProperty('--cx', `${Math.cos(angulo) * distancia}px`);
        p.style.setProperty('--cy', `${Math.sin(angulo) * distancia}px`);

        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1200);
    }
}

function cerrarAlerta() {
    const alerta = document.getElementById('custom-alert');
    alerta.classList.remove('alert-visible');
    alerta.classList.add('alert-hidden');
    setTimeout(() => { alerta.style.display = 'none'; }, 300);
}

// BOTÓN "NO" - CORREGIDO (Soporte total para computadoras, clicks y pantallas táctiles)
let conteoIntentosNo = 0;

function moverBotonNo(e) {
    if (e) {
        e.preventDefault(); // Previene que el navegador ejecute acciones fantasma en móviles
    }
    
    const botonNo = document.getElementById('btn-no');
    const pista = document.getElementById('pista-no');
    conteoIntentosNo++;

    if (conteoIntentosNo === 2) {
        botonNo.innerText = "¿Segura? 🥺";
    } else if (conteoIntentosNo === 4) {
        botonNo.innerText = "¡Oye, esquivar cansa! 🏃‍♂️💨";
        pista.innerText = "(Pista: El botón 'SÍ' es más cariñoso)";
        pista.style.opacity = "0.85";
    } else if (conteoIntentosNo === 6) {
        botonNo.innerText = "¡Me rindo! ¡Dale al SÍ! 🏳️";
        botonNo.style.background = "#ff4d6d";
        botonNo.style.color = "white";
        botonNo.style.boxShadow = "0 10px 20px rgba(255, 77, 109, 0.4)";
        
        // Se vuelve un clon del botón "Sí"
        botonNo.onclick = function(event) { aceptarAmor(event); };
        botonNo.onmouseover = null; 
        botonNo.ontouchstart = function(event) { aceptarAmor(event); };
        return;
    }

    botonNo.style.position = 'fixed';
    
    const maxX = window.innerWidth - botonNo.offsetWidth - 60;
    const maxY = window.innerHeight - botonNo.offsetHeight - 60;
    
    const x = Math.max(30, Math.floor(Math.random() * maxX));
    const y = Math.max(30, Math.floor(Math.random() * maxY));
    
    botonNo.style.left = x + 'px';
    botonNo.style.top = y + 'px';
}

function aceptarAmor(event) {
    if (event) event.preventDefault();
    document.getElementById('btn-no').style.display = 'none';
    document.getElementById('pista-no').style.display = 'none';
    document.getElementById('titulo-pregunta').innerText = "¡SABÍA QUE DIRÍAS QUE SÍ! Te amo infinitamente, mi dulce amada. 💖✨";

    const originX = (event && event.clientX) ? event.clientX : window.innerWidth / 2;
    const originY = (event && event.clientY) ? event.clientY : window.innerHeight / 2;
    const iconos = ['❤️', '💖', '✨', '💕', '🌸', '🌹', '🎉'];

    for (let i = 0; i < 60; i++) {
        const particula = document.createElement('div');
        particula.classList.add('explosive-particle');
        particula.innerHTML = iconos[Math.floor(Math.random() * iconos.length)];
        particula.style.left = originX + 'px';
        particula.style.top = originY + 'px';
        particula.style.fontSize = (Math.random() * 20 + 15) + 'px';

        const angulo = Math.random() * Math.PI * 2;
        const velocidad = Math.random() * 300 + 100; 
        const xDestino = Math.cos(angulo) * velocidad;
        const yDestino = Math.sin(angulo) * velocidad - 100; 

        particula.style.setProperty('--x', `${xDestino}px`);
        particula.style.setProperty('--y', `${yDestino}px`);

        document.body.appendChild(particula);
        setTimeout(() => { particula.remove(); }, 2000);
    }
}

function establecerSaludoPorHora() {
    const subtitulo = document.getElementById('subtitulo-carta');
    if (!subtitulo) return;
    
    const horaActual = new Date().getHours();
    let mensajeSaludo = "";

    if (horaActual >= 6 && horaActual < 12) {
        mensajeSaludo = "¡Buenos días, mi amor! Espero que empieces tu día con una gran sonrisa... ☀️🌸";
    } else if (horaActual >= 12 && horaActual < 19) {
        mensajeSaludo = "¿Cómo va tu tarde, mi dulce amada? Te extraño muchísimo por aquí... ☕💖";
    } else {
        mensajeSaludo = "Buenas noches, mi reina. Gracias por hacerme el chico más feliz un mes más... 🌙✨";
    }

    subtitulo.innerText = mensajeSaludo;
}

setTimeout(establecerSaludoPorHora, 200);
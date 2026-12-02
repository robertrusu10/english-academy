// js/juegos.js
const board = document.getElementById('memory-board');
const winMessage = document.getElementById('win-message');
const items = ['🐶', '🐱', '🦊', '🐻', '🐸', '🐵'];
let cards = [];
let first, second, lock = false, matches = 0;

function initGame() {
    // 1. Limpiamos el tablero y reseteamos variables
    board.innerHTML = '';
    winMessage.style.display = 'none';
    matches = 0;
    first = second = null;
    lock = false;

    // 2. AHORA SÍ: Barajamos las cartas CADA VEZ que se inicia el juego
    cards = [...items, ...items].sort(() => 0.5 - Math.random());

    // 3. Pintamos las cartas en el HTML
    cards.forEach(item => {
        const div = document.createElement('div');
        div.className = 'memory-card';
        div.dataset.val = item;
        div.addEventListener('click', flip);
        board.appendChild(div);
    });
}

function flip() {
    // Si el tablero está bloqueado, o tocamos la misma carta, o ya está emparejada, no hacemos nada
    if (lock || this === first || this.classList.contains('matched')) return;
    
    // Girar la carta
    this.classList.add('flipped');
    this.textContent = this.dataset.val;

    // Si es la primera carta que levantamos...
    if (!first) { 
        first = this; 
        return; 
    }
    
    // Si es la segunda carta...
    second = this;
    lock = true; // Bloqueamos el tablero para que no giren una tercera

    // Comprobamos si son iguales
    if (first.dataset.val === second.dataset.val) {
        first.classList.add('matched'); 
        second.classList.add('matched');
        first = second = null; 
        lock = false; 
        matches++;
        
        // Si han encontrado todas las parejas (6 en este caso)
        if(matches === items.length) {
            setTimeout(() => {
                winMessage.style.display = 'block'; // Mostramos el mensaje en el HTML
            }, 500);
        }
    } else {
        // Si fallan, las volvemos a dar la vuelta tras 1 segundo
        setTimeout(() => {
            first.classList.remove('flipped'); 
            second.classList.remove('flipped');
            first.textContent = ''; 
            second.textContent = '';
            first = second = null; 
            lock = false;
        }, 1000);
    }
}

// Arrancamos el juego la primera vez que se carga la página
if(board) initGame();
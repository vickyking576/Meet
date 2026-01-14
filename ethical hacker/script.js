/* --- MATRIX RAIN EFFECT --- */
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const alphabet = katakana + latin + nums;

const fontSize = 16;
const columns = canvas.width / fontSize;

const rainDrops = [];

for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(11, 15, 20, 0.05)'; // Fade effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0'; // Neon Green Text
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}

setInterval(drawMatrix, 30);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* --- TYPING ANIMATION --- */
const typingText = document.getElementById('typing-text');
const phrases = [
    "Ethical Hacker",
    "Penetration Tester",
    "Security Researcher",
    "Code Breaker"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000); // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500); // Pause before new word
    } else {
        const speed = isDeleting ? 50 : 100;
        setTimeout(typeEffect, speed);
    }
}

document.addEventListener('DOMContentLoaded', typeEffect);

/* --- SCROLL REVEAL --- */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-section');
        }
    });
});

const hiddenSections = document.querySelectorAll('.hidden-section');
hiddenSections.forEach((el) => observer.observe(el));

/* --- MOBILE MENU --- */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

/* --- INTERACTIVE TERMINAL (BONUS) --- */
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.querySelector('.output');

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.toLowerCase().trim();
        const outputLine = document.createElement('p');
        
        outputLine.innerHTML = `<span class="prompt">visitor@mainframe:~$</span> ${command}`;
        terminalOutput.appendChild(outputLine);

        let response = document.createElement('p');
        response.style.color = "#e0e0e0";
        response.style.marginBottom = "10px";

        switch (command) {
            case 'help':
                response.innerHTML = "Available commands: <br> - whoami: Display user identity <br> - clear: Clear terminal <br> - date: Show current system time <br> - sudo: [RESTRICTED]";
                break;
            case 'whoami':
                response.innerText = "You are a guest visiting the portfolio of 0xUSER.";
                break;
            case 'clear':
                terminalOutput.innerHTML = "";
                response.innerText = ""; // Empty response
                break;
            case 'date':
                response.innerText = new Date().toString();
                break;
            case 'sudo':
                response.style.color = "#ff1744";
                response.innerText = "PERMISSION DENIED: You do not have root privileges.";
                break;
            default:
                response.style.color = "#ff1744";
                response.innerText = `Command not found: ${command}`;
        }

        if(command !== 'clear') {
            terminalOutput.appendChild(response);
        }
        
        this.value = '';
        // Scroll to bottom
        const terminalBody = document.getElementById('fake-terminal');
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
});
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const questionBox = document.getElementById('questionBox');
const successMessage = document.getElementById('successMessage');

let yesButtonScale = 1;
let hasHoveredBroski = false;

yesButton.addEventListener('click', () => {
    questionBox.style.display = 'none';
    successMessage.classList.add('show');
    
    createConfetti();
});

const claimButton = document.getElementById('claimButton');

claimButton.addEventListener('click', () => {
    window.open('./house-navigation-game/index.html', '_blank');
});

noButton.addEventListener('mouseenter', () => {
    if (!hasHoveredBroski) {
        document.body.classList.add('angry-cursor');
        hasHoveredBroski = true;
    }
    moveButton();
});

noButton.addEventListener('click', () => {
    moveButton();
});

function moveButton() {
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    
    const maxX = containerRect.width - noButton.offsetWidth - 40;
    const maxY = containerRect.height - noButton.offsetHeight - 40;
    
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    yesButtonScale += 0.1;
    yesButton.style.transform = `scale(${yesButtonScale})`;
}

function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ffa801', '#ff5e78', '#ffffff', '#ffb6c1'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '12px';
        confetti.style.height = '12px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = 200 + Math.random() * 400;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        const duration = 1.5 + Math.random() * 1;
        
        confetti.style.transition = `all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        
        setTimeout(() => {
            confetti.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg) scale(0)`;
            confetti.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000 + 100);
    }
}

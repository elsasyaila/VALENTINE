// Messages for each heart
const messages = [
    'Terima kasih sudah selalu ada.',
    'Kalian adalah rumah yang nyata.',
    'Bersyukur punya teman seperti kalian.',
    'Tetap di sini, ya, selamanya.',
    'Tanpa kalian, aku bukan apa-apa.',
    'makasi slalu dengerin ceritaku.',
    'Hadir kalian adalah hadiah.',
    'Persahabatan ini lebih dari cukup.',
];

// State
let clickedHearts = [];
let messageIdCounter = 0;

// Get elements
const loginPage = document.getElementById('loginPage');
const valentinePage = document.getElementById('valentinePage');
const loginForm = document.getElementById('loginForm');
const loginCard = document.getElementById('loginCard');
const errorMessage = document.getElementById('errorMessage');
const heartsGrid = document.getElementById('heartsGrid');
const completionMessage = document.getElementById('completionMessage');
const floatingMessagesContainer = document.getElementById('floatingMessages');
const confettiContainer = document.getElementById('confettiContainer');

// Login Form Handler
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === 'SYAILACANTIK' && password === 'SYAILACANTIKPAKEBANGET') {
        // Success - show loading and redirect
        const submitBtn = loginForm.querySelector('.btn-submit');
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = '<span>Loading...</span>';
        
        setTimeout(() => {
            loginPage.classList.remove('active');
            valentinePage.classList.add('active');
        }, 1500);
    } else {
        // Error - show error message and shake
        errorMessage.textContent = 'Username atau password salah! 💔';
        errorMessage.classList.add('show');
        loginCard.classList.add('shake');
        
        setTimeout(() => {
            loginCard.classList.remove('shake');
        }, 500);
        
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 3000);
    }
});

// Heart Click Handler
heartsGrid.addEventListener('click', function(e) {
    const button = e.target.closest('.heart-button');
    if (!button) return;
    
    const index = parseInt(button.dataset.index);
    
    // Check if already clicked
    if (clickedHearts.includes(index)) return;
    
    // Mark as clicked
    clickedHearts.push(index);
    button.classList.add('clicked');
    
    // Show floating message
    showFloatingMessage(messages[index], e.clientX, e.clientY);
    
    // Check if all hearts are clicked
    if (clickedHearts.length === 8) {
        setTimeout(() => {
            completionMessage.textContent = '🎉 Terima kasih sudah membuka semua pesanku! 🎉';
            completionMessage.classList.add('show');
            showConfetti();
        }, 500);
    }
});

// Show Floating Message
function showFloatingMessage(text, x, y) {
    const messageEl = document.createElement('div');
    messageEl.className = 'floating-message';
    messageEl.textContent = text;
    messageEl.style.left = x + 'px';
    messageEl.style.top = y + 'px';
    
    floatingMessagesContainer.appendChild(messageEl);
    
    // Remove after animation
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Show Confetti
function showConfetti() {
    const confettiSymbols = ['♥', '✨', '⭐'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.color = ['#f43f5e', '#ec4899', '#f9a8d4'][Math.floor(Math.random() * 3)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
    
    // Clear confetti container after all animations
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 10000);
}

// Butterfly Click Handler (Reset Animation)
document.querySelectorAll('.butterfly.clickable').forEach(butterfly => {
    butterfly.addEventListener('click', function() {
        // Remove and re-add animation
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});

// Prevent form submission on Enter in password field
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        loginForm.dispatchEvent(new Event('submit'));
    }
});

// Add pulse animation to hearts on hover
document.querySelectorAll('.heart-button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        if (!this.classList.contains('clicked')) {
            this.style.animation = 'pulse 0.5s ease-in-out';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        if (!this.classList.contains('clicked')) {
            this.style.animation = '';
        }
    });
});

// Console Easter Egg
console.log('%c💕 Happy Valentine\'s Day! 💕', 'color: #ec4899; font-size: 24px; font-weight: bold;');
console.log('%cDibuat dengan cinta untuk sahabat-sahabat tersayang', 'color: #f9a8d4; font-size: 14px;');

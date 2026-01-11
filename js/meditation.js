// Meditation timer and animations

let meditationTimer = null;
let remainingTime = 0;
let isMeditating = false;

function getMeditationType() {
    const params = new URLSearchParams(window.location.search);
    return params.get('type') || 'breathing';
}

function updateMeditationTitle() {
    const type = getMeditationType();
    const titles = {
        'breathing': 'Guided Breathing Session',
        'focus': 'Focus Meditation',
        'stress': 'Stress Relief Session',
        'sleep': 'Sleep Calm Session'
    };
    
    const titleEl = document.getElementById('meditationTitle');
    if (titleEl) {
        titleEl.textContent = titles[type] || 'Meditation Session';
    }
}

function startMeditation() {
    const timerSelect = document.getElementById('timerSelect');
    const minutes = parseInt(timerSelect.value) || 10;
    remainingTime = minutes * 60;
    
    isMeditating = true;
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'block';
    
    // Start breathing animation
    const circle = document.getElementById('breathingCircle');
    if (circle) {
        circle.classList.add('breathing');
    }
    
    // Update instruction
    const instruction = document.getElementById('instruction');
    if (instruction) {
        instruction.textContent = 'Breathe in... Breathe out... Focus on your breath.';
    }
    
    // Start timer
    meditationTimer = setInterval(() => {
        remainingTime--;
        updateTimerDisplay();
        
        if (remainingTime <= 0) {
            stopMeditation();
            alert('Meditation session complete! Great job taking time for yourself.');
        }
    }, 1000);
    
    // Create particles
    createParticles();
    
    // Save meditation session
    saveMeditationSession(minutes);
}

function stopMeditation() {
    isMeditating = false;
    clearInterval(meditationTimer);
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('stopBtn').style.display = 'none';
    
    // Stop breathing animation
    const circle = document.getElementById('breathingCircle');
    if (circle) {
        circle.classList.remove('breathing');
    }
    
    // Update instruction
    const instruction = document.getElementById('instruction');
    if (instruction) {
        instruction.textContent = 'Click Start to begin your meditation session';
    }
    
    // Clear particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach(p => p.remove());
    
    remainingTime = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const timerDisplay = document.getElementById('timerDisplay');
    if (timerDisplay) {
        timerDisplay.textContent = display;
    }
}

function createParticles() {
    const animation = document.getElementById('meditationAnimation');
    if (!animation) return;
    
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.bottom = '0%';
            particle.style.animationDelay = Math.random() * 3 + 's';
            animation.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }, i * 200);
    }
}

function saveMeditationSession(duration) {
    const sessions = JSON.parse(localStorage.getItem('meditationSessions') || '[]');
    sessions.push({
        type: getMeditationType(),
        duration: duration,
        date: new Date().toISOString()
    });
    localStorage.setItem('meditationSessions', JSON.stringify(sessions));
    
    // Update achievements
    updateAchievements();
}

function updateAchievements() {
    const sessions = JSON.parse(localStorage.getItem('meditationSessions') || '[]');
    const count = sessions.length;
    
    // Update achievement counts if on achievements page
    const meditationCount = document.getElementById('meditationCount');
    if (meditationCount) {
        meditationCount.textContent = count;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateMeditationTitle();
    updateTimerDisplay();
});


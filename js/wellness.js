// Wellness and activity tracking

function addGoal(event) {
    event.preventDefault();
    
    const input = document.getElementById('goalInput');
    const goalText = input.value.trim();
    
    if (!goalText) return;
    
    const goalsList = document.getElementById('goalsList');
    const goalItem = document.createElement('div');
    goalItem.className = 'goal-item';
    goalItem.innerHTML = `
        <span>${goalText}</span>
        <button class="btn-complete" onclick="completeGoal(this)">Complete</button>
    `;
    
    goalsList.appendChild(goalItem);
    input.value = '';
    
    // Save goals
    saveGoals();
}

function completeGoal(button) {
    const goalItem = button.parentElement;
    goalItem.classList.add('completed');
    button.remove();
    
    // Move to bottom
    const goalsList = document.getElementById('goalsList');
    goalsList.appendChild(goalItem);
    
    // Save goals
    saveGoals();
    
    // Update achievements
    updateActivityAchievements();
}

function saveGoals() {
    const goals = [];
    document.querySelectorAll('#goalsList .goal-item').forEach(item => {
        const text = item.querySelector('span').textContent;
        const completed = item.classList.contains('completed');
        goals.push({ text, completed });
    });
    
    localStorage.setItem('dailyGoals', JSON.stringify(goals));
}

function loadGoals() {
    const goals = JSON.parse(localStorage.getItem('dailyGoals') || '[]');
    const goalsList = document.getElementById('goalsList');
    
    if (goals.length === 0) {
        // Default goals
        const defaultGoals = [
            'Complete morning meditation',
            '30 minutes of exercise',
            'Drink 8 glasses of water'
        ];
        
        defaultGoals.forEach(goalText => {
            const goalItem = document.createElement('div');
            goalItem.className = 'goal-item';
            goalItem.innerHTML = `
                <span>${goalText}</span>
                <button class="btn-complete" onclick="completeGoal(this)">Complete</button>
            `;
            goalsList.appendChild(goalItem);
        });
    } else {
        goals.forEach(goal => {
            const goalItem = document.createElement('div');
            goalItem.className = 'goal-item';
            if (goal.completed) {
                goalItem.classList.add('completed');
            }
            goalItem.innerHTML = `
                <span>${goal.text}</span>
                ${goal.completed ? '' : '<button class="btn-complete" onclick="completeGoal(this)">Complete</button>'}
            `;
            goalsList.appendChild(goalItem);
        });
    }
}

function logActivity(event) {
    event.preventDefault();
    
    const activity = {
        type: document.getElementById('activityType').value,
        duration: parseInt(document.getElementById('activityDuration').value),
        date: new Date().toISOString()
    };
    
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    activities.push(activity);
    localStorage.setItem('activities', JSON.stringify(activities));
    
    // Update chart
    updateActivityChart();
    
    // Update achievements
    updateActivityAchievements();
    
    alert('Activity logged successfully!');
    
    // Reset form
    document.getElementById('activityForm').reset();
}

function updateActivityChart() {
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    const canvas = document.getElementById('activityChart');
    
    if (!canvas || activities.length === 0) return;
    
    // Group activities by date (last 7 days)
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        last7Days.push({
            date: date.toISOString().split('T')[0],
            duration: 0
        });
    }
    
    activities.forEach(activity => {
        const activityDate = new Date(activity.date).toISOString().split('T')[0];
        const dayData = last7Days.find(d => d.date === activityDate);
        if (dayData) {
            dayData.duration += activity.duration;
        }
    });
    
    // Draw simple bar chart
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 300;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = chartWidth / last7Days.length;
    const maxDuration = Math.max(...last7Days.map(d => d.duration), 1);
    
    last7Days.forEach((day, index) => {
        const barHeight = (day.duration / maxDuration) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.1;
        const y = canvas.height - padding - barHeight;
        
        ctx.fillStyle = '#4a90e2';
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
        
        // Draw label
        const dateLabel = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });
        ctx.fillStyle = '#212121';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(dateLabel, x + barWidth * 0.4, canvas.height - padding + 15);
        
        // Draw value
        if (day.duration > 0) {
            ctx.fillText(day.duration + 'm', x + barWidth * 0.4, y - 5);
        }
    });
}

function updateActivityAchievements() {
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    const count = activities.length;
    
    // Update achievement count if on achievements page
    const activityCount = document.getElementById('activityCount');
    if (activityCount) {
        activityCount.textContent = count;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGoals();
    updateActivityChart();
});


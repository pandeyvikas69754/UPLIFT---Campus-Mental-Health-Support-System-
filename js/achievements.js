// Achievements tracking

function loadAchievements() {
    // Load meditation count
    const meditationSessions = JSON.parse(localStorage.getItem('meditationSessions') || '[]');
    const meditationCount = document.getElementById('meditationCount');
    if (meditationCount) {
        meditationCount.textContent = meditationSessions.length;
    }
    
    // Load streak count
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    const streak = calculateStreak(activities);
    const streakCount = document.getElementById('streakCount');
    if (streakCount) {
        streakCount.textContent = streak;
    }
    
    // Load activity count
    const activityCount = document.getElementById('activityCount');
    if (activityCount) {
        activityCount.textContent = activities.length;
    }
    
    // Load session count
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const sessionCount = document.getElementById('sessionCount');
    if (sessionCount) {
        sessionCount.textContent = appointments.length;
    }
    
    // Update achievement cards
    updateAchievementCards(meditationSessions.length, activities.length, appointments.length);
}

function calculateStreak(activities) {
    if (activities.length === 0) return 0;
    
    // Sort by date
    const sorted = activities.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    for (let activity of sorted) {
        const activityDate = new Date(activity.date);
        activityDate.setHours(0, 0, 0, 0);
        
        const diffDays = Math.floor((currentDate - activityDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays === streak) {
            streak++;
        } else if (diffDays > streak) {
            break;
        }
    }
    
    return streak;
}

function updateAchievementCards(meditationCount, activityCount, sessionCount) {
    // Meditation achievements
    if (meditationCount >= 1) {
        markAchievementCompleted('meditation-first');
    }
    if (meditationCount >= 10) {
        markAchievementCompleted('meditation10');
    }
    if (meditationCount >= 30) {
        markAchievementCompleted('meditation30');
    }
    
    // Activity achievements
    if (activityCount >= 1) {
        markAchievementCompleted('activity-first');
    }
    if (activityCount >= 10) {
        markAchievementCompleted('activity10');
    }
    if (activityCount >= 50) {
        markAchievementCompleted('activity50');
    }
    
    // Session achievements
    if (sessionCount >= 1) {
        markAchievementCompleted('session1');
    }
    if (sessionCount >= 5) {
        markAchievementCompleted('session5');
    }
    
    // Streak achievements
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    const streak = calculateStreak(activities);
    
    if (streak >= 3) {
        markAchievementCompleted('streak3');
    }
    if (streak >= 7) {
        markAchievementCompleted('streak7');
    }
    if (streak >= 30) {
        markAchievementCompleted('streak30');
    }
}

function markAchievementCompleted(achievementId) {
    const card = document.getElementById(achievementId);
    if (card) {
        card.classList.add('completed');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadAchievements();
});


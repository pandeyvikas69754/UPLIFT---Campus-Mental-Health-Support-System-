// Community functionality

function joinChatRoom(roomType) {
    alert(`Joining ${roomType} chat room...\n\nNote: This is a prototype. In a full implementation, this would connect you to a real-time chat room.`);
    // In a real app, this would connect to WebSocket or similar
}

function joinVideoSession() {
    alert('Joining video session...\n\nNote: This is a prototype. In a full implementation, this would connect you to a video conferencing room.');
    // In a real app, this would use WebRTC or similar
}

function searchFriends() {
    const searchTerm = document.getElementById('friendSearch').value;
    if (!searchTerm.trim()) {
        alert('Please enter a search term');
        return;
    }
    
    // Simulate friend search
    const friendsList = document.getElementById('friendsList');
    if (friendsList) {
        friendsList.innerHTML = `
            <div class="friend-item">
                <div class="friend-avatar"></div>
                <div class="friend-info">
                    <h4>Sample Friend</h4>
                    <p>College Student</p>
                </div>
                <button class="btn btn-submit" onclick="addFriend()">Add Friend</button>
            </div>
        `;
    }
}

function addFriend() {
    alert('Friend request sent!\n\nNote: This is a prototype. In a full implementation, this would send a real friend request.');
}

function handleWeeklyCheckIn(event) {
    event.preventDefault();
    
    const answers = {
        q1: document.getElementById('checkinQ1').value,
        q2: document.getElementById('checkinQ2').value,
        q3: document.getElementById('checkinQ3').value,
        q4: document.getElementById('checkinQ4').value,
        date: new Date().toISOString()
    };
    
    const checkIns = JSON.parse(localStorage.getItem('communityCheckIns') || '[]');
    checkIns.push(answers);
    localStorage.setItem('communityCheckIns', JSON.stringify(checkIns));
    
    alert('Weekly check-in submitted successfully! Thank you for taking care of your mental health.');
    
    // Reset form
    document.getElementById('weeklyCheckIn').reset();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('weeklyCheckIn');
    if (form) {
        form.addEventListener('submit', handleWeeklyCheckIn);
    }
});


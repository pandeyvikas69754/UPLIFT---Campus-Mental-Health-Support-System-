// Profile management

function loadProfile() {
    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const profile = JSON.parse(localStorage.getItem(`profile_${user.id}`) || '{}');
    
    // Load user data
    if (user.name) {
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('name').value = user.name;
    }
    
    if (user.email) {
        document.getElementById('email').value = user.email;
    }
    
    if (user.college) {
        document.getElementById('college').value = user.college;
    }
    
    // Load profile data
    if (profile.course) {
        document.getElementById('course').value = profile.course;
    }
    
    if (profile.interests) {
        document.getElementById('interests').value = profile.interests;
    }
    
    if (profile.hobbies) {
        document.getElementById('hobbies').value = profile.hobbies;
    }
    
    if (profile.futurePlans) {
        document.getElementById('futurePlans').value = profile.futurePlans;
    }
    
    // Load avatar if exists
    const avatarData = localStorage.getItem(`avatar_${user.id}`);
    if (avatarData) {
        const avatar = document.getElementById('profileAvatar');
        if (avatar) {
            avatar.style.backgroundImage = `url(${avatarData})`;
            avatar.style.backgroundSize = 'cover';
            avatar.style.backgroundPosition = 'center';
        }
    }
}

function saveProfile(event) {
    event.preventDefault();
    
    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!user.id) {
        alert('Please login to save your profile');
        return;
    }
    
    const profile = {
        course: document.getElementById('course').value,
        interests: document.getElementById('interests').value,
        hobbies: document.getElementById('hobbies').value,
        futurePlans: document.getElementById('futurePlans').value,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem(`profile_${user.id}`, JSON.stringify(profile));
    
    // Update user name if changed
    const newName = document.getElementById('name').value;
    if (newName !== user.name) {
        user.name = newName;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        document.getElementById('profileName').textContent = newName;
        
        // Update in users list
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex].name = newName;
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
    
    alert('Profile saved successfully!');
    toggleEditMode();
}

function toggleEditMode() {
    const form = document.getElementById('profileForm');
    const inputs = form.querySelectorAll('input, textarea');
    const isEditing = inputs[0].disabled === false;
    
    inputs.forEach(input => {
        input.disabled = !isEditing;
    });
    
    const editBtn = document.querySelector('.btn-edit');
    if (editBtn) {
        editBtn.textContent = isEditing ? 'Edit Profile' : 'Cancel';
    }
}

function cancelEdit() {
    loadProfile();
    toggleEditMode();
}

function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const avatar = document.getElementById('profileAvatar');
        if (avatar) {
            avatar.style.backgroundImage = `url(${e.target.result})`;
            avatar.style.backgroundSize = 'cover';
            avatar.style.backgroundPosition = 'center';
            
            // Save avatar
            const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
            if (user.id) {
                localStorage.setItem(`avatar_${user.id}`, e.target.result);
            }
        }
    };
    reader.readAsDataURL(file);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    loadProfile();
    
    // Make avatar clickable
    const avatar = document.getElementById('profileAvatar');
    if (avatar) {
        avatar.addEventListener('click', () => {
            document.getElementById('avatarInput').click();
        });
    }
    
    // Initially disable form
    const form = document.getElementById('profileForm');
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.disabled = true;
    });
});


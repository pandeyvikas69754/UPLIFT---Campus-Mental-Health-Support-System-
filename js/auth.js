// Authentication and Session Management

// Check if user is logged in
function checkAuth() {
    const user = sessionStorage.getItem('currentUser');
    if (user) {
        const userData = JSON.parse(user);
        updateNavbar(userData.name);
        return userData;
    }
    return null;
}

// Update navbar based on auth status
function updateNavbar(userName) {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn && logoutBtn) {
        if (userName) {
            loginBtn.style.display = 'none';
            logoutBtn.style.display = 'block';
        } else {
            loginBtn.style.display = 'block';
            logoutBtn.style.display = 'none';
        }
    }
}

// Signup function
function signup(name, email, password, college) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return false;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // In production, this should be hashed
        college,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

// Login function
function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store in session
        sessionStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email,
            college: user.college
        }));
        return true;
    }
    return false;
}

// Logout function
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize auth check on page load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        checkAuth();
    });
}


// Counselling and appointment booking

function bookAppointment(type) {
    document.getElementById('appointmentType').value = type;
    document.getElementById('appointmentForm').scrollIntoView({ behavior: 'smooth' });
}

function handleAppointment(event) {
    event.preventDefault();
    
    const appointment = {
        type: document.getElementById('appointmentType').value,
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        notes: document.getElementById('appointmentNotes').value,
        id: Date.now().toString(),
        status: 'upcoming',
        createdAt: new Date().toISOString()
    };
    
    // Validate date is in the future
    const appointmentDate = new Date(appointment.date);
    if (appointmentDate < new Date().setHours(0,0,0,0)) {
        alert('Please select a future date');
        return;
    }
    
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Show confirmation
    showConfirmation(appointment);
    
    // Reset form
    document.getElementById('appointmentForm').reset();
    
    // Update appointments list
    displayAppointments();
}

function showConfirmation(appointment) {
    const modal = document.getElementById('confirmationModal');
    const details = document.getElementById('confirmationDetails');
    
    if (modal && details) {
        const typeNames = {
            'counsellor': 'Online Counsellor',
            'mentor': 'Mentor',
            'psychologist': 'Psychologist',
            'college': 'College Counselling Cell'
        };
        
        details.innerHTML = `
            <p><strong>Service:</strong> ${typeNames[appointment.type] || appointment.type}</p>
            <p><strong>Date:</strong> ${new Date(appointment.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${appointment.time}</p>
            ${appointment.notes ? `<p><strong>Notes:</strong> ${appointment.notes}</p>` : ''}
        `;
        
        modal.style.display = 'block';
    }
}

function closeConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function displayAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const container = document.getElementById('appointmentsList');
    
    if (!container) return;
    
    if (appointments.length === 0) {
        container.innerHTML = '<p class="empty-state">No appointments scheduled. Book your first session above!</p>';
        return;
    }
    
    const typeNames = {
        'counsellor': 'Online Counsellor',
        'mentor': 'Mentor',
        'psychologist': 'Psychologist',
        'college': 'College Counselling Cell'
    };
    
    container.innerHTML = appointments.map(apt => {
        const date = new Date(apt.date).toLocaleDateString();
        return `
            <div class="appointment-item">
                <div class="appointment-info">
                    <h4>${typeNames[apt.type] || apt.type}</h4>
                    <p>Date: ${date}</p>
                    <p>Time: ${apt.time}</p>
                    ${apt.notes ? `<p>Notes: ${apt.notes}</p>` : ''}
                </div>
                <span class="appointment-status ${apt.status}">${apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}</span>
            </div>
        `;
    }).join('');
}

// Set minimum date to today
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    displayAppointments();
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('confirmationModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
});


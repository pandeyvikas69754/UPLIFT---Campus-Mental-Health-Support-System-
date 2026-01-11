// Mood tracker functionality

let selectedMood = null;
let isRecording = false;
let mediaRecorder = null;

function selectMood(mood) {
    selectedMood = mood;
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    document.querySelector(`[data-mood="${mood}"]`).classList.add('selected');
}

function saveMoodEntry() {
    if (!selectedMood) {
        alert('Please select a mood first');
        return;
    }
    
    const notes = document.getElementById('moodNotes').value;
    const entry = {
        mood: selectedMood,
        notes: notes,
        date: new Date().toISOString()
    };
    
    const moodEntries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
    moodEntries.push(entry);
    localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
    
    // Update charts
    updateMoodCharts();
    
    // Reset form
    selectedMood = null;
    document.getElementById('moodNotes').value = '';
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    alert('Mood entry saved successfully!');
}

function submitCheckIn() {
    const answers = {
        q1: document.getElementById('q1').value,
        q2: document.getElementById('q2').value,
        q3: document.getElementById('q3').value,
        q4: document.getElementById('q4').value,
        date: new Date().toISOString()
    };
    
    const checkIns = JSON.parse(localStorage.getItem('weeklyCheckIns') || '[]');
    checkIns.push(answers);
    localStorage.setItem('weeklyCheckIns', JSON.stringify(checkIns));
    
    alert('Check-in submitted successfully!');
    
    // Reset form
    document.getElementById('checkinForm').reset();
}

function toggleRecording() {
    if (!isRecording) {
        startRecording();
    } else {
        stopRecording();
    }
}

function startRecording() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                mediaRecorder = new MediaRecorder(stream);
                const audioChunks = [];
                
                mediaRecorder.ondataavailable = event => {
                    audioChunks.push(event.data);
                };
                
                mediaRecorder.onstop = () => {
                    const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                    saveVoiceNote(audioBlob);
                    stream.getTracks().forEach(track => track.stop());
                };
                
                mediaRecorder.start();
                isRecording = true;
                document.getElementById('recordBtn').textContent = 'Stop Recording';
                document.getElementById('recordBtn').classList.add('recording');
                document.getElementById('recordingStatus').textContent = 'Recording...';
            })
            .catch(err => {
                console.error('Error accessing microphone:', err);
                alert('Microphone access denied. Please enable microphone permissions.');
            });
    } else {
        alert('Voice recording is not supported in your browser.');
    }
}

function stopRecording() {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;
        document.getElementById('recordBtn').textContent = 'Start Recording';
        document.getElementById('recordBtn').classList.remove('recording');
        document.getElementById('recordingStatus').textContent = 'Recording saved!';
    }
}

function saveVoiceNote(audioBlob) {
    const voiceNotes = JSON.parse(localStorage.getItem('voiceNotes') || '[]');
    const note = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        // In a real app, you'd upload this to a server
        // For now, we'll just store metadata
        duration: 'N/A'
    };
    voiceNotes.push(note);
    localStorage.setItem('voiceNotes', JSON.stringify(voiceNotes));
    
    displayVoiceNotes();
}

function displayVoiceNotes() {
    const voiceNotes = JSON.parse(localStorage.getItem('voiceNotes') || '[]');
    const container = document.getElementById('voiceNotesList');
    
    if (container) {
        container.innerHTML = voiceNotes.map(note => {
            const date = new Date(note.date).toLocaleDateString();
            return `<div class="voice-note-item">
                <span>Voice Note - ${date}</span>
                <button onclick="deleteVoiceNote('${note.id}')">Delete</button>
            </div>`;
        }).join('');
    }
}

function deleteVoiceNote(id) {
    const voiceNotes = JSON.parse(localStorage.getItem('voiceNotes') || '[]');
    const filtered = voiceNotes.filter(note => note.id !== id);
    localStorage.setItem('voiceNotes', JSON.stringify(filtered));
    displayVoiceNotes();
}

function updateMoodCharts() {
    const entries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
    
    // Group by week
    const weeklyData = {};
    entries.forEach(entry => {
        const date = new Date(entry.date);
        const week = getWeekNumber(date);
        if (!weeklyData[week]) {
            weeklyData[week] = [];
        }
        weeklyData[week].push(entry.mood);
    });
    
    // Draw charts (simplified - would need proper chart library)
    // For now, just update the canvas if it exists
    const canvas = document.getElementById('moodTrendChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Simple line chart implementation would go here
    }
}

function getWeekNumber(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    displayVoiceNotes();
    updateMoodCharts();
});


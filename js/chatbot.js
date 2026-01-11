// Chatbot functionality

const chatbotResponses = {
    'stressed': [
        "I understand that stress can be overwhelming. Let's take some deep breaths together. Have you tried any relaxation techniques?",
        "Stress is a common experience, especially during exams. Remember to take breaks and prioritize self-care. Would you like to try a guided meditation?",
        "It sounds like you're going through a tough time. What specific aspects are causing you the most stress? We can work through them together."
    ],
    'anxious': [
        "Anxiety can feel very intense. Let's focus on what you can control right now. Can you tell me more about what's making you feel anxious?",
        "I'm here to support you. Anxiety is manageable with the right techniques. Have you tried breathing exercises or mindfulness?",
        "Your feelings are valid. Let's break down what's causing your anxiety into smaller, manageable pieces."
    ],
    'exams': [
        "Exam stress is completely normal. Let's create a study plan that works for you. How are you currently preparing?",
        "Remember, your worth isn't determined by exam results. Let's focus on effective study strategies and stress management.",
        "It's important to balance study time with breaks. What subjects are you finding most challenging?"
    ],
    'time': [
        "Time management can be challenging. Let's identify your priorities and create a realistic schedule. What tasks feel most urgent?",
        "Breaking tasks into smaller chunks can make them more manageable. What's your biggest time management challenge right now?",
        "Remember to schedule time for rest and self-care too. A balanced schedule leads to better productivity."
    ],
    'default': [
        "I'm here to listen and support you. Can you tell me more about what's on your mind?",
        "Thank you for sharing. How can I help you feel better today?",
        "Your feelings matter. Let's work through this together. What would be most helpful right now?",
        "I understand this is difficult. Remember, seeking help is a sign of strength. What support do you need?"
    ]
};

function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('stress') || lowerMessage.includes('stressed')) {
        return chatbotResponses.stressed[Math.floor(Math.random() * chatbotResponses.stressed.length)];
    } else if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
        return chatbotResponses.anxious[Math.floor(Math.random() * chatbotResponses.anxious.length)];
    } else if (lowerMessage.includes('exam') || lowerMessage.includes('test')) {
        return chatbotResponses.exams[Math.floor(Math.random() * chatbotResponses.exams.length)];
    } else if (lowerMessage.includes('time') || lowerMessage.includes('manage')) {
        return chatbotResponses.time[Math.floor(Math.random() * chatbotResponses.time.length)];
    } else {
        return chatbotResponses.default[Math.floor(Math.random() * chatbotResponses.default.length)];
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    
    if (!input || !input.value.trim()) return;
    
    const userMessage = input.value.trim();
    
    // Add user message
    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'message user-message';
    userMsgDiv.innerHTML = `<div class="message-content"><p>${userMessage}</p></div>`;
    messagesContainer.appendChild(userMsgDiv);
    
    // Save conversation
    saveConversation(userMessage, 'user');
    
    // Clear input
    input.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Get bot response (simulate delay)
    setTimeout(() => {
        const botResponse = getBotResponse(userMessage);
        
        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'message bot-message';
        botMsgDiv.innerHTML = `<div class="message-content"><p>${botResponse}</p></div>`;
        messagesContainer.appendChild(botMsgDiv);
        
        // Save conversation
        saveConversation(botResponse, 'bot');
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}

function sendSuggestion(text) {
    document.getElementById('chatInput').value = text;
    sendMessage();
}

function saveConversation(message, sender) {
    const conversations = JSON.parse(localStorage.getItem('chatbotConversations') || '[]');
    conversations.push({
        message,
        sender,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('chatbotConversations', JSON.stringify(conversations));
}

// Load previous conversations
document.addEventListener('DOMContentLoaded', () => {
    const conversations = JSON.parse(localStorage.getItem('chatbotConversations') || '[]');
    const messagesContainer = document.getElementById('chatMessages');
    
    if (conversations.length > 0 && messagesContainer) {
        // Only show last 10 messages to avoid clutter
        const recentMessages = conversations.slice(-10);
        recentMessages.forEach(conv => {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${conv.sender}-message`;
            msgDiv.innerHTML = `<div class="message-content"><p>${conv.message}</p></div>`;
            messagesContainer.appendChild(msgDiv);
        });
    }
    
    // Allow Enter key to send message
    const input = document.getElementById('chatInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
});


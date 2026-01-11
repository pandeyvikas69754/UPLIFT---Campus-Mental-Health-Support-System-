# UPLIFT - Campus Counselling System

A modern, clean, and user-friendly web application focused on student mental health, mentorship, and support services.

## Features

### Core Functionality
- **Authentication System**: Login and signup with session management
- **AI Mental Health Chatbot**: Empathetic AI companion for emotional support
- **Mood Tracker**: Daily mood entries, weekly check-ins, and voice notes
- **Meditation Sessions**: Guided breathing, focus meditation, stress relief, and sleep sessions
- **Counselling & Mentorship**: Book appointments with counsellors, mentors, and psychologists
- **Community Support**: Live chat rooms, video conferencing, and peer connections
- **Wellness Tracking**: Daily goals, physical activity logging, and exercise charts
- **Achievements System**: Track progress and celebrate milestones
- **Resources Library**: Curated books, podcasts, videos, and motivational content
- **Multilingual Support**: English, Hindi, Tamil, and Telugu

### Design Features
- Clean, modern UI with soft colorful accents
- Card-based layout for easy navigation
- Fully responsive (desktop, tablet, mobile)
- Smooth animations and transitions
- Fixed navigation bar with language switcher
- Emergency helpline integration

## Project Structure

```
cursorproject2/
├── index.html              # Home page with hero section and card sections
├── login.html              # Authentication page
├── chatbot.html            # AI chatbot interface
├── mood-tracker.html       # Mood tracking and weekly check-ins
├── meditation.html         # Meditation sessions with timer
├── community.html          # Community features and weekly check-in
├── counselling.html        # Appointment booking system
├── resources.html          # Resource library
├── achievements.html       # Achievement tracking
├── profile.html            # User profile management
├── wellness.html           # Wellness and activity tracking
├── css/
│   ├── styles.css          # Main stylesheet
│   ├── auth.css            # Authentication page styles
│   ├── chatbot.css         # Chatbot interface styles
│   ├── mood-tracker.css    # Mood tracker styles
│   ├── meditation.css      # Meditation page styles
│   ├── community.css       # Community page styles
│   ├── counselling.css     # Counselling page styles
│   ├── resources.css       # Resources page styles
│   ├── achievements.css    # Achievements page styles
│   ├── profile.css         # Profile page styles
│   └── wellness.css        # Wellness page styles
└── js/
    ├── auth.js             # Authentication and session management
    ├── i18n.js             # Multilingual support
    ├── main.js             # Main page functionality
    ├── charts.js           # Chart rendering
    ├── chatbot.js          # Chatbot logic
    ├── mood-tracker.js     # Mood tracking functionality
    ├── meditation.js       # Meditation timer and animations
    ├── community.js        # Community features
    ├── counselling.js      # Appointment booking
    ├── resources.js        # Resources modal
    ├── achievements.js     # Achievement tracking
    ├── profile.js          # Profile management
    └── wellness.js         # Wellness tracking

```

## Getting Started

1. **Open the Application**
   - Simply open `index.html` in a modern web browser
   - No build process or server required (pure HTML/CSS/JS)

2. **Create an Account**
   - Click "Login" in the navigation bar
   - Switch to "Sign Up" tab
   - Fill in: Name, Email, Password, College
   - Click "Sign Up"

3. **Login**
   - Use your email and password to login
   - You'll be redirected to the home page

## Usage Guide

### Navigation
- Use the top navigation bar to access all features
- Language switcher is available in the top right
- Emergency helpline numbers are accessible via the "Quick Actions" section

### Key Features

**Chatbot**
- Share your thoughts and feelings
- Get empathetic responses and support
- Conversation history is saved locally

**Mood Tracker**
- Select your daily mood
- Add notes about your day
- Complete weekly mental health check-ins
- Record voice notes (requires microphone permission)

**Meditation**
- Choose from different meditation types
- Set timer (5-30 minutes)
- Follow breathing animations
- Track completed sessions

**Counselling**
- Browse available professionals
- Book appointments with date and time selection
- View your scheduled appointments

**Wellness**
- Add and complete daily goals
- Log physical activities
- View exercise charts
- Get exercise suggestions

**Achievements**
- Track meditation sessions completed
- Monitor daily streaks
- View activity counts
- See counselling sessions attended

## Data Storage

All data is stored locally in the browser using:
- `localStorage` for persistent data (user accounts, mood entries, activities, etc.)
- `sessionStorage` for session data (current user)

**Note**: This is a prototype. In a production environment, data would be stored on a secure server.

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires modern browser with JavaScript enabled.

## Future Enhancements

- Backend integration for secure data storage
- Real-time chat functionality
- Video conferencing integration
- AI chatbot with advanced NLP
- Mobile app version
- Integration with wearable devices
- Advanced analytics and insights

## National Helpline Numbers

- Mental Health Helpline: 1800-599-0019
- Suicide Prevention: 9152987821
- iCall: 022-25521111

## License

This project is created for educational purposes and hackathon/project demonstrations.

## Support

For issues or questions, please contact: support@uplift.edu


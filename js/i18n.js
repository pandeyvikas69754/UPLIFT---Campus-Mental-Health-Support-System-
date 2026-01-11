// Multilingual Support System

const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.chatbot': 'Chatbot',
        'nav.mood': 'Mood Tracker',
        'nav.community': 'Community',
        'nav.counselling': 'Counselling',
        'nav.resources': 'Resources',
        'nav.achievements': 'Achievements',
        'nav.profile': 'Profile',
        
        // Hero
        'hero.title': 'Supporting Student Mental Health, because it matters the most',
        'hero.description': 'A safe space for students to share, heal, and grow. Your mental wellness journey starts here.',
        'hero.chatbot': 'Talk to Chatbot',
        'hero.book': 'Book Counselling',
        
        // Sections
        'section.emotional.title': 'Emotional Support',
        'section.emotional.chatbot': 'AI Mental Health Chatbot',
        'section.emotional.chatbot.desc': 'Share your weekly experiences and receive empathetic support from our AI companion.',
        'section.emotional.mood': 'Weekly Mental Health Check-In',
        'section.emotional.mood.desc': 'Track your mood patterns and emotional well-being over time.',
        'section.emotional.assessment': 'Weekly Assessment',
        'section.emotional.assessment.desc': 'Complete weekly mental health assessments to understand your current state.',
        
        'section.meditation.title': 'Meditative Solutions',
        'section.meditation.breathing': 'Guided Breathing',
        'section.meditation.breathing.desc': 'Practice deep breathing exercises to calm your mind and reduce stress.',
        'section.meditation.focus': 'Focus Meditation',
        'section.meditation.focus.desc': 'Improve concentration and mental clarity through guided meditation sessions.',
        'section.meditation.stress': 'Stress Relief Session',
        'section.meditation.stress.desc': 'Release tension and anxiety with specialized stress relief techniques.',
        'section.meditation.sleep': 'Sleep Calm Session',
        'section.meditation.sleep.desc': 'Drift into peaceful sleep with calming bedtime meditation practices.',
        
        'section.quick.title': 'Quick Actions',
        'section.quick.emergency': 'Emergency Helpline',
        'section.quick.emergency.desc': 'Immediate access to crisis support and emergency mental health services.',
        'section.quick.book': 'Book Counselling',
        'section.quick.book.desc': 'Schedule a session with professional counsellors and mental health experts.',
        'section.quick.mentor': 'Talk to Mentor',
        'section.quick.mentor.desc': 'Connect with experienced mentors for guidance and support.',
        'section.quick.psychologist': 'Connect to Psychologist',
        'section.quick.psychologist.desc': 'Access licensed psychologists for professional mental health support.',
        
        'section.wellness.title': 'Wellness & Activity Tracking',
        'section.wellness.goals': 'Daily Goals',
        'section.wellness.goals.desc': 'Set and track your daily wellness goals for a healthier lifestyle.',
        'section.wellness.activity': 'Physical Activity',
        'section.wellness.activity.desc': 'Monitor your physical activities and maintain an active routine.',
        'section.wellness.charts': 'Exercise Charts',
        'section.wellness.charts.desc': 'Visualize your exercise progress with interactive charts and analytics.',
        
        'section.community.title': 'Community & Social Support',
        'section.community.chat': 'Live Chat Rooms',
        'section.community.chat.desc': 'Join safe and moderated chat rooms to connect with peers.',
        'section.community.video': 'Video Conferencing',
        'section.community.video.desc': 'Participate in group video sessions for peer support and discussions.',
        'section.community.friends': 'Connect with Friends',
        'section.community.friends.desc': 'Build meaningful connections and support networks with fellow students.',
        
        'section.analytics.title': 'Mental Health Awareness',
        'section.analytics.chart1.title': 'Mental Health Issues Among Students',
        'section.analytics.chart2.title': 'Help-Seeking Behavior',
        
        // Footer
        'footer.about': 'About',
        'footer.about.desc': 'UPLIFT is dedicated to supporting student mental health and wellness through accessible counselling and support services.',
        'footer.contact': 'Contact',
        'footer.helpline': 'National Helpline Numbers',
        'footer.privacy': 'Privacy Policy',
        'footer.privacy.desc': 'Your privacy and data security are our top priorities.',
        
        // Emergency
        'emergency.title': 'Emergency Helpline Numbers',
        
        // Auth
        'auth.subtitle': 'Campus Counselling System',
        'auth.login': 'Login',
        'auth.signup': 'Sign Up',
        'auth.email': 'Email',
        'auth.password': 'Password',
        'auth.name': 'Name',
        'auth.college': 'College',
        
        // Chatbot
        'chatbot.title': 'AI Mental Health Chatbot',
        'chatbot.subtitle': 'Share your thoughts, feelings, and weekly experiences. I\'m here to listen and support you.',
        'chatbot.welcome': 'Hello! I\'m your AI mental health companion. How are you feeling today? Feel free to share anything that\'s on your mind.',
        'chatbot.send': 'Send',
        'chatbot.suggestions': 'Quick Topics:',
        'chatbot.suggestion1': 'I feel stressed about exams',
        'chatbot.suggestion2': 'I am feeling anxious',
        'chatbot.suggestion3': 'I need help with time management',
        'chatbot.suggestion4': 'Share weekly experience',
        
        // Mood Tracker
        'mood.title': 'Mood Tracker',
        'mood.subtitle': 'Track your emotional well-being and identify patterns over time',
        'mood.daily.title': 'How are you feeling today?',
        'mood.happy': 'Happy',
        'mood.calm': 'Calm',
        'mood.anxious': 'Anxious',
        'mood.sad': 'Sad',
        'mood.stressed': 'Stressed',
        'mood.save': 'Save Entry',
        'mood.weekly.title': 'Weekly Mental Health Check-In',
        'mood.checkin.q1': 'How would you rate your overall stress level this week?',
        'mood.checkin.q2': 'How well did you sleep this week?',
        'mood.checkin.q3': 'How connected do you feel to your peers?',
        'mood.checkin.q4': 'How manageable is your academic workload?',
        'mood.checkin.submit': 'Submit Check-In',
        'mood.voice.title': 'Weekly Voice Notes',
        'mood.voice.desc': 'Record your weekly experiences and thoughts about college life',
        'mood.voice.record': 'Start Recording',
        'mood.charts.title': 'Mood Trends',
        'mood.charts.weekly': 'Weekly Mood Trend',
        'mood.charts.stress': 'Stress Patterns',
        
        // Meditation
        'meditation.title': 'Meditation Session',
        'meditation.desc': 'Take a moment to breathe and find your inner peace',
        'meditation.timer': 'Set Timer (minutes):',
        'meditation.start': 'Start Session',
        'meditation.stop': 'Stop Session',
        'meditation.ready': 'Click Start to begin your meditation session',
        'meditation.other': 'Other Meditation Sessions:',
        'meditation.type.breathing': 'Guided Breathing',
        'meditation.type.focus': 'Focus Meditation',
        'meditation.type.stress': 'Stress Relief',
        'meditation.type.sleep': 'Sleep Calm',
        
        // Community
        'community.title': 'Community & Social Support',
        'community.subtitle': 'Connect with peers, share experiences, and build a supportive network',
        'community.chat.title': 'Live Chat Rooms',
        'community.chat.general': 'General Discussion',
        'community.chat.general.desc': 'Open discussion about college life and experiences',
        'community.chat.support': 'Peer Support',
        'community.chat.support.desc': 'Share and receive support from fellow students',
        'community.chat.academics': 'Academic Help',
        'community.chat.academics.desc': 'Discuss study tips and academic challenges',
        'community.video.title': 'Video Conferencing',
        'community.video.group': 'Group Support Session',
        'community.video.group.desc': 'Join weekly group video sessions for peer support',
        'community.video.join': 'Join Session',
        'community.friends.title': 'Connect with Friends',
        'community.friends.search': 'Search for friends...',
        'community.friends.search.btn': 'Search',
        'community.friends.empty': 'No friends found. Start connecting with peers!',
        'community.checkin.title': 'Weekly Mental Health Check-In',
        'community.checkin.intro': 'Answer these questions to track your mental wellness this week:',
        'community.checkin.q1': 'How would you rate your overall mood this week?',
        'community.checkin.q2': 'How well did you manage stress this week?',
        'community.checkin.q3': 'How connected did you feel to others?',
        'community.checkin.q4': 'How satisfied are you with your academic progress?',
        'community.checkin.submit': 'Submit Check-In',
        
        // Counselling
        'counselling.title': 'Counselling & Mentorship',
        'counselling.subtitle': 'Connect with professional counsellors, mentors, and mental health experts',
        'counselling.available.title': 'Available Professionals',
        'counselling.online': 'Online Counsellor',
        'counselling.online.desc': 'Licensed mental health counsellors available for online sessions',
        'counselling.mentor': 'Mentor',
        'counselling.mentor.desc': 'Experienced mentors for guidance and career support',
        'counselling.psychologist': 'Psychologist',
        'counselling.psychologist.desc': 'Licensed psychologists for professional mental health support',
        'counselling.college': 'College Counselling Cell',
        'counselling.college.desc': 'On-campus counselling services and support',
        'counselling.book': 'Book Session',
        'counselling.booking.title': 'Book an Appointment',
        'counselling.booking.type': 'Service Type',
        'counselling.booking.date': 'Select Date',
        'counselling.booking.time': 'Select Time',
        'counselling.booking.notes': 'Additional Notes (Optional)',
        'counselling.booking.submit': 'Confirm Booking',
        'counselling.my.title': 'My Appointments',
        'counselling.my.empty': 'No appointments scheduled. Book your first session above!',
        'counselling.confirm.title': 'Appointment Confirmed',
        'counselling.confirm.close': 'Close',
        
        // Resources
        'resources.title': 'Resources',
        'resources.subtitle': 'Curated collection of books, podcasts, videos, and motivational content',
        'resources.books.title': 'Free Books',
        'resources.books.book1': 'The Mindful Student',
        'resources.books.book1.desc': 'A guide to managing stress and anxiety in college',
        'resources.books.book2': 'Mental Health Handbook',
        'resources.books.book2.desc': 'Comprehensive guide to student mental wellness',
        'resources.books.book3': 'Overcoming Academic Pressure',
        'resources.books.book3.desc': 'Strategies for managing academic stress',
        'resources.podcasts.title': 'Podcasts',
        'resources.podcasts.podcast1': 'Student Mental Health Podcast',
        'resources.podcasts.podcast1.desc': 'Weekly discussions on student wellness',
        'resources.podcasts.podcast2': 'Mindful Moments',
        'resources.podcasts.podcast2.desc': 'Daily meditation and mindfulness practices',
        'resources.podcasts.podcast3': 'Coping Strategies',
        'resources.podcasts.podcast3.desc': 'Practical tips for managing stress',
        'resources.comedy.title': 'Comedy Videos',
        'resources.comedy.comedy1': 'College Life Comedy',
        'resources.comedy.comedy1.desc': 'Light-hearted videos to lift your mood',
        'resources.comedy.comedy2': 'Student Humor Collection',
        'resources.comedy.comedy2.desc': 'Funny moments from student life',
        'resources.motivation.title': 'Motivational Speeches',
        'resources.motivation.motivation1': 'Overcoming Challenges',
        'resources.motivation.motivation1.desc': 'Inspirational talks on resilience',
        'resources.motivation.motivation2': 'Success Mindset',
        'resources.motivation.motivation2.desc': 'Building confidence and self-belief',
        'resources.motivation.motivation3': 'Mental Strength',
        'resources.motivation.motivation3.desc': 'Developing emotional resilience',
        
        // Achievements
        'achievements.title': 'My Achievements',
        'achievements.subtitle': 'Track your progress and celebrate your wellness journey',
        'achievements.meditations': 'Meditations Completed',
        'achievements.streak': 'Day Streak',
        'achievements.activities': 'Physical Activities',
        'achievements.sessions': 'Counselling Sessions',
        'achievements.meditation.title': 'Meditation Achievements',
        'achievements.meditation.first': 'First Meditation',
        'achievements.meditation.first.desc': 'Complete your first meditation session',
        'achievements.meditation.ten': '10 Sessions',
        'achievements.meditation.ten.desc': 'Complete 10 meditation sessions',
        'achievements.meditation.thirty': '30 Sessions',
        'achievements.meditation.thirty.desc': 'Complete 30 meditation sessions',
        'achievements.streak.title': 'Streak Achievements',
        'achievements.streak.three': '3 Day Streak',
        'achievements.streak.three.desc': 'Maintain a 3-day activity streak',
        'achievements.streak.seven': '7 Day Streak',
        'achievements.streak.seven.desc': 'Maintain a 7-day activity streak',
        'achievements.streak.month': '30 Day Streak',
        'achievements.streak.month.desc': 'Maintain a 30-day activity streak',
        'achievements.activity.title': 'Activity Achievements',
        'achievements.activity.first': 'First Activity',
        'achievements.activity.first.desc': 'Log your first physical activity',
        'achievements.activity.ten': '10 Activities',
        'achievements.activity.ten.desc': 'Complete 10 physical activities',
        'achievements.activity.fifty': '50 Activities',
        'achievements.activity.fifty.desc': 'Complete 50 physical activities',
        'achievements.counselling.title': 'Counselling Achievements',
        'achievements.counselling.first': 'First Session',
        'achievements.counselling.first.desc': 'Attend your first counselling session',
        'achievements.counselling.five': '5 Sessions',
        'achievements.counselling.five.desc': 'Attend 5 counselling sessions',
        
        // Profile
        'profile.name': 'Student Name',
        'profile.edit': 'Edit Profile',
        'profile.personal.title': 'Personal Information',
        'profile.name.label': 'Name',
        'profile.email': 'Email',
        'profile.college': 'College',
        'profile.course': 'Course',
        'profile.interests.title': 'Interests & Hobbies',
        'profile.interests': 'Interests',
        'profile.hobbies': 'Hobbies',
        'profile.future.title': 'Future Plans',
        'profile.future.plans': 'Future Plans',
        'profile.save': 'Save Changes',
        'profile.cancel': 'Cancel',
        
        // Wellness
        'wellness.title': 'Wellness & Activity Tracking',
        'wellness.subtitle': 'Track your daily goals and physical activities',
        'wellness.goals.title': 'Daily Goals',
        'wellness.goals.add': 'Add Goal',
        'wellness.goals.complete': 'Complete',
        'wellness.activity.title': 'Physical Activity',
        'wellness.activity.type': 'Activity Type',
        'wellness.activity.walking': 'Walking',
        'wellness.activity.running': 'Running',
        'wellness.activity.cycling': 'Cycling',
        'wellness.activity.yoga': 'Yoga',
        'wellness.activity.gym': 'Gym Workout',
        'wellness.activity.sports': 'Sports',
        'wellness.activity.duration': 'Duration (minutes)',
        'wellness.activity.log': 'Log Activity',
        'wellness.charts.title': 'Exercise Charts',
        'wellness.suggestions.title': 'Exercise Suggestions',
        'wellness.suggestions.cardio': 'Cardio Exercises',
        'wellness.suggestions.cardio1': '30-minute brisk walk',
        'wellness.suggestions.cardio2': '15-minute jogging',
        'wellness.suggestions.cardio3': '20-minute cycling',
        'wellness.suggestions.strength': 'Strength Training',
        'wellness.suggestions.strength1': 'Push-ups (3 sets of 10)',
        'wellness.suggestions.strength2': 'Squats (3 sets of 15)',
        'wellness.suggestions.strength3': 'Plank (3 sets of 30 seconds)',
        'wellness.suggestions.flexibility': 'Flexibility',
        'wellness.suggestions.flexibility1': 'Morning stretching routine',
        'wellness.suggestions.flexibility2': 'Yoga session (20 minutes)',
        'wellness.suggestions.flexibility3': 'Evening relaxation stretches'
    },
    hi: {
        // Hindi translations (simplified - would need full translations)
        'nav.home': 'होम',
        'nav.chatbot': 'चैटबॉट',
        'hero.title': 'छात्र मानसिक स्वास्थ्य का समर्थन, क्योंकि यह सबसे महत्वपूर्ण है'
    },
    ta: {
        // Tamil translations (simplified)
        'nav.home': 'வீடு',
        'nav.chatbot': 'சாட்பாட்',
        'hero.title': 'மாணவர் மனநல ஆதரவு, ஏனெனில் இது மிக முக்கியமானது'
    },
    te: {
        // Telugu translations (simplified)
        'nav.home': 'హోమ్',
        'nav.chatbot': 'చాట్బాట్',
        'hero.title': 'విద్యార్థి మానసిక ఆరోగ్యానికి మద్దతు, ఎందుకంటే ఇది చాలా ముఖ్యమైనది'
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    translatePage();
}

function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = translations[currentLanguage]?.[key] || translations.en[key] || key;
        element.textContent = translation;
    });
    
    // Handle placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = translations[currentLanguage]?.[key] || translations.en[key] || key;
        element.placeholder = translation;
    });
}

// Initialize language on page load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        const langSelect = document.getElementById('languageSelect');
        if (langSelect) {
            langSelect.value = currentLanguage;
            langSelect.addEventListener('change', (e) => {
                setLanguage(e.target.value);
            });
        }
        translatePage();
    });
}


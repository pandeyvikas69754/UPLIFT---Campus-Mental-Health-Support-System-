// Resources functionality

const resourceLinks = {
    'book1': {
        title: 'The Mindful Student',
        description: 'A comprehensive guide to managing stress and anxiety in college.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'book2': {
        title: 'Mental Health Handbook',
        description: 'Comprehensive guide to student mental wellness.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'book3': {
        title: 'Overcoming Academic Pressure',
        description: 'Strategies for managing academic stress.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'podcast1': {
        title: 'Student Mental Health Podcast',
        description: 'Weekly discussions on student wellness.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'podcast2': {
        title: 'Mindful Moments',
        description: 'Daily meditation and mindfulness practices.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'podcast3': {
        title: 'Coping Strategies',
        description: 'Practical tips for managing stress.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'comedy1': {
        title: 'College Life Comedy',
        description: 'Light-hearted videos to lift your mood.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'comedy2': {
        title: 'Student Humor Collection',
        description: 'Funny moments from student life.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'motivation1': {
        title: 'Overcoming Challenges',
        description: 'Inspirational talks on resilience.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'motivation2': {
        title: 'Success Mindset',
        description: 'Building confidence and self-belief.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    'motivation3': {
        title: 'Mental Strength',
        description: 'Developing emotional resilience.',
        link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
};

function openResource(resourceId) {
    const resource = resourceLinks[resourceId];
    if (!resource) return;
    
    // Directly open YouTube video in new tab
    window.open(resource.link, '_blank');
}

function closeResourceModal() {
    const modal = document.getElementById('resourceModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('resourceModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};


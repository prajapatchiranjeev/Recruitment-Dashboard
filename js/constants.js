/**
 * Constants File
 * 
 * Centralized configuration and constants for the RecruitAI application.
 */

const Constants = {
    // Color Palette - Matching Figma Design
    COLORS: {
        PRIMARY: {
            PURPLE: '#7C3AED',
            CYAN: '#06B6D4',
        },
        SUCCESS: '#10B981',
        DANGER: '#FB7185',
        INFO: '#22D3EE',
        REVIEW: '#A78BFA',
        TEXT: {
            PRIMARY: '#FFFFFF',
            SECONDARY: '#9CA3AF',
            MUTED: '#6B7280',
        },
        BORDER: 'rgba(255, 255, 255, 0.1)',
    },

    // Chart Configuration
    CHART: {
        COLORS: {
            APPLICANTS: '#7C3AED',
            HIRED: '#06B6D4',
            INTERVIEWS: '#10B981',
        },
        DOMAIN: {
            MIN: 0,
            MAX: 800,
        },
    },

    // API Configuration
    API: {
        GEMINI: {
            BASE_URL: 'https://generativelanguage.googleapis.com/v1beta',
            MODEL: 'gemini-pro',
        },
    },
};

// Make constants globally available
window.Constants = Constants;


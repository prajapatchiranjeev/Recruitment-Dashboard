/**
 * Helper Functions
 * 
 * Utility functions used across the application.
 */

const Helpers = {
    /**
     * Format number with commas for better readability
     * @param {number} num - Number to format
     * @returns {string} Formatted number string
     */
    formatNumber(num) {
        return new Intl.NumberFormat('en-US').format(num);
    },

    /**
     * Get status badge styling based on status type
     * @param {string} status - Status type (Interview, Hired, Review, etc.)
     * @returns {Object} Style object with classes and styles
     */
    getStatusStyles(status) {
        const statusMap = {
            Interview: {
                class: 'interview',
                bg: 'rgba(6, 182, 212, 0.2)',
                color: '#22d3ee',
                border: 'rgba(6, 182, 212, 0.3)',
            },
            Hired: {
                class: 'hired',
                bg: 'rgba(16, 185, 129, 0.2)',
                color: '#34d399',
                border: 'rgba(16, 185, 129, 0.3)',
            },
            Review: {
                class: 'review',
                bg: 'rgba(139, 92, 246, 0.2)',
                color: '#a78bfa',
                border: 'rgba(139, 92, 246, 0.3)',
            },
            Rejected: {
                class: 'rejected',
                bg: 'rgba(244, 63, 94, 0.2)',
                color: '#fb7185',
                border: 'rgba(244, 63, 94, 0.3)',
            },
        };

        return statusMap[status] || statusMap.Review;
    },

    /**
     * Get gradient style for icon backgrounds
     * @param {string} type - Gradient type (purple, cyan, green, red)
     * @returns {string} CSS gradient string
     */
    getGradientStyle(type) {
        const gradients = {
            purple: 'linear-gradient(135deg, rgba(124, 58, 237, 1) 0%, rgba(147, 51, 234, 1) 100%)',
            cyan: 'linear-gradient(135deg, rgba(8, 145, 178, 1) 0%, rgba(37, 99, 235, 1) 100%)',
            green: 'linear-gradient(135deg, rgba(5, 150, 105, 1) 0%, rgba(22, 163, 74, 1) 100%)',
            red: 'linear-gradient(135deg, rgba(225, 29, 72, 1) 0%, rgba(220, 38, 38, 1) 100%)',
            default: 'linear-gradient(135deg, rgba(124, 58, 237, 1) 0%, rgba(8, 145, 178, 1) 100%)',
        };

        return gradients[type] || gradients.default;
    },

    /**
     * Debounce function to limit API calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Format time ago string
     * @param {Date} date - Date to format
     * @returns {string} Formatted time string
     */
    timeAgo(date) {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    },
};

// Make helpers globally available
window.Helpers = Helpers;


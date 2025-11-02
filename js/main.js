/**
 * Main Application File
 * 
 * Initializes all components and handles application-wide functionality.
 */

/**
 * Application state
 */
const App = {
    sidebarOpen: false,

    /**
     * Initialize the application
     */
    init() {
        this.initSidebar();
        this.initStatsCards();
        this.initApplicantsTable();
        this.initMessages();
        this.initActivityFeed();
        this.initChart();
        this.initChatbot();
    },

    /**
     * Initialize sidebar functionality
     */
    initSidebar() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebarClose = document.getElementById('sidebarClose');
        const sidebar = document.getElementById('sidebar');
        const mobileOverlay = document.getElementById('mobileOverlay');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => this.toggleSidebar());
        }

        if (sidebarClose) {
            sidebarClose.addEventListener('click', () => this.closeSidebar());
        }

        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', () => this.closeSidebar());
        }

        // Close sidebar when clicking nav items on mobile
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth < 1024) {
                    this.closeSidebar();
                }
            });
        });
    },

    /**
     * Toggle sidebar open/closed
     */
    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
        this.updateSidebar();
    },

    /**
     * Close sidebar
     */
    closeSidebar() {
        this.sidebarOpen = false;
        this.updateSidebar();
    },

    /**
     * Update sidebar visibility
     */
    updateSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mobileOverlay = document.getElementById('mobileOverlay');

        if (sidebar && mobileOverlay) {
            if (this.sidebarOpen) {
                sidebar.classList.add('active');
                if (window.innerWidth < 1024) {
                    mobileOverlay.classList.add('active');
                }
            } else {
                sidebar.classList.remove('active');
                mobileOverlay.classList.remove('active');
            }
        }
    },

    /**
     * Initialize statistics cards
     */
    initStatsCards() {
        const statsGrid = document.getElementById('statsGrid');
        if (!statsGrid) return;

        const stats = DashboardData.stats;
        statsGrid.innerHTML = '';

        stats.forEach(stat => {
            const card = document.createElement('div');
            card.className = 'stat-card';

            const gradientStyle = Helpers.getGradientStyle(stat.gradient);
            const changeIcon = stat.changeType === 'positive' ? '↑' : '↓';

            card.innerHTML = `
                <div class="stat-header">
                    <div class="stat-icon" style="background: ${gradientStyle}">
                        ${stat.icon}
                    </div>
                    <div class="stat-change ${stat.changeType}">
                        <span class="stat-change-icon">${changeIcon}</span>
                        ${stat.change}
                    </div>
                </div>
                <div class="stat-content">
                    <p class="stat-label">${stat.title}</p>
                    <p class="stat-value">${stat.value}</p>
                </div>
            `;

            statsGrid.appendChild(card);
        });
    },

    /**
     * Initialize applicants table
     */
    initApplicantsTable() {
        const tableBody = document.getElementById('applicantsTableBody');
        const mobileContainer = document.getElementById('applicantsMobile');
        const applicants = DashboardData.applicants;

        if (!tableBody || !mobileContainer) return;

        // Clear existing content
        tableBody.innerHTML = '';
        mobileContainer.innerHTML = '';

        applicants.forEach(applicant => {
            const statusStyles = Helpers.getStatusStyles(applicant.status);

            // Desktop table row
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="applicant-info">
                        <div class="applicant-avatar">${applicant.initials}</div>
                        <span class="applicant-name">${applicant.name}</span>
                    </div>
                </td>
                <td>
                    <span class="status-badge ${statusStyles.class}">${applicant.status}</span>
                </td>
                <td>
                    <button class="action-btn" aria-label="More options">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);

            // Mobile card view
            const card = document.createElement('div');
            card.className = 'applicant-card-mobile';
            card.innerHTML = `
                <div class="applicant-card-header">
                    <div class="applicant-info">
                        <div class="applicant-avatar">${applicant.initials}</div>
                        <span class="applicant-name">${applicant.name}</span>
                    </div>
                    <button class="action-btn" aria-label="More options">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                    </button>
                </div>
                <div class="applicant-card-footer">
                    <span class="status-badge ${statusStyles.class}">${applicant.status}</span>
                </div>
            `;
            mobileContainer.appendChild(card);
        });
    },

    /**
     * Initialize messages list
     */
    initMessages() {
        const messagesList = document.getElementById('messagesList');
        if (!messagesList) return;

        const messages = DashboardData.messages;
        messagesList.innerHTML = '';

        messages.forEach(message => {
            const item = document.createElement('div');
            item.className = 'message-item';

            const unreadClass = message.unread ? 'unread' : '';

            item.innerHTML = `
                <div class="message-content">
                    <div class="message-avatar">
                        ${message.initials}
                        ${message.unread ? '<span class="message-unread"></span>' : ''}
                    </div>
                    <div class="message-details">
                        <div class="message-header">
                            <span class="message-name">${message.name}</span>
                            <span class="message-time">${message.time}</span>
                        </div>
                        <p class="message-text ${unreadClass}">${message.message}</p>
                    </div>
                </div>
            `;

            messagesList.appendChild(item);
        });
    },

    /**
     * Initialize activity feed
     */
    initActivityFeed() {
        const activityList = document.getElementById('activityList');
        if (!activityList) return;

        const activities = DashboardData.activities;
        activityList.innerHTML = '';

        activities.forEach((activity, index) => {
            const item = document.createElement('div');
            item.className = 'activity-item';

            const showConnector = index < activities.length - 1;

            item.innerHTML = `
                ${showConnector ? '<div class="activity-connector"></div>' : ''}
                <div class="activity-icon" style="background: ${activity.iconBg}">
                    ${activity.icon}
                </div>
                <div class="activity-content">
                    <p class="activity-text">${activity.title}</p>
                    <p class="activity-time">${activity.time}</p>
                </div>
            `;

            activityList.appendChild(item);
        });
    },

    /**
     * Initialize chart
     */
    initChart() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initChart();
            });
        } else {
            initChart();
        }
    },

    /**
     * Initialize chatbot
     */
    initChatbot() {
        Chatbot.init();
    },
};

// Set API key from environment or use default
window.API_KEY = window.API_KEY || '';

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        App.init();
    });
} else {
    App.init();
}


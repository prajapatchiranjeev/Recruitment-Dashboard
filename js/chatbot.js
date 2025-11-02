/**
 * Chatbot Module
 * 
 * Handles Gemini AI chatbot integration and UI interactions.
 */

const Chatbot = {
    isOpen: false,
    messages: [
        {
            role: 'assistant',
            content: 'Hello! I\'m your RecruitAI assistant. How can I help you with your recruitment needs today?'
        }
    ],
    loading: false,

    /**
     * Initialize chatbot functionality
     */
    init() {
        const toggleBtn = document.getElementById('chatToggleBtn');
        const closeBtn = document.getElementById('chatCloseBtn');
        const sendBtn = document.getElementById('chatSendBtn');
        const chatInput = document.getElementById('chatInput');
        const chatWindow = document.getElementById('chatWindow');
        const chatMessages = document.getElementById('chatMessages');

        // Toggle chat window
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
        }

        // Close chat window
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Send message
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleSend());
        }

        // Send on Enter key
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleSend();
                }
            });
        }

        // Render initial messages
        this.renderMessages();
    },

    /**
     * Toggle chat window open/closed
     */
    toggle() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('chatWindow');
        const toggleBtn = document.getElementById('chatToggleBtn');

        if (chatWindow && toggleBtn) {
            if (this.isOpen) {
                chatWindow.style.display = 'flex';
                toggleBtn.style.display = 'none';
            } else {
                chatWindow.style.display = 'none';
                toggleBtn.style.display = 'flex';
            }
        }
    },

    /**
     * Close chat window
     */
    close() {
        this.isOpen = false;
        const chatWindow = document.getElementById('chatWindow');
        const toggleBtn = document.getElementById('chatToggleBtn');

        if (chatWindow && toggleBtn) {
            chatWindow.style.display = 'none';
            toggleBtn.style.display = 'flex';
        }
    },

    /**
     * Handle send message
     */
    async handleSend() {
        const chatInput = document.getElementById('chatInput');
        if (!chatInput || this.loading) return;

        const message = chatInput.value.trim();
        if (!message) return;

        // Clear input
        chatInput.value = '';

        // Add user message
        this.messages.push({
            role: 'user',
            content: message
        });

        this.renderMessages();
        this.setLoading(true);

        try {
            const response = await this.sendToGemini(message);
            this.messages.push({
                role: 'assistant',
                content: response
            });
        } catch (error) {
            console.error('Error calling Gemini API:', error);
            this.messages.push({
                role: 'assistant',
                content: 'I apologize, but I encountered an error. Please make sure your Gemini API key is configured correctly.'
            });
        } finally {
            this.setLoading(false);
            this.renderMessages();
        }
    },

    /**
     * Send message to Gemini API
     * @param {string} message - User message
     * @returns {Promise<string>} Assistant response
     */
    async sendToGemini(message) {
        const API_KEY = window.API_KEY || 'YOUR_API_KEY_HERE';

        // Use mock responses if no API key
        if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
            return new Promise((resolve) => {
                setTimeout(() => {
                    const mockResponses = [
                        "I can help you with recruitment analytics, applicant management, and interview scheduling. What specific information would you like to know?",
                        "Based on your dashboard, you have 1,284 total applicants with 342 interviews scheduled. Would you like more details about any specific metric?",
                        "I can assist you with:\n• Analyzing recruitment trends\n• Managing applicant pipelines\n• Scheduling interviews\n• Reviewing candidate profiles\n\nWhat would you like to explore?",
                        "Great question! Your hiring rate shows a positive trend with a 15.3% increase. The recruitment analytics chart indicates strong performance across all metrics."
                    ];
                    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
                    resolve(randomResponse);
                }, 1000);
            });
        }

        // Call Gemini API
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a helpful recruitment assistant for RecruitAI. Help users with recruitment-related questions about applicant management, interview scheduling, analytics, and hiring processes. Be concise and professional. User message: ${message}`
                        }]
                    }]
                })
            }
        );

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid response format');
        }
    },

    /**
     * Render messages in chat window
     */
    renderMessages() {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        chatMessages.innerHTML = '';

        this.messages.forEach((message, index) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${message.role}`;

            const bubble = document.createElement('div');
            bubble.className = 'chat-message-bubble';
            bubble.textContent = message.content;

            messageDiv.appendChild(bubble);
            chatMessages.appendChild(messageDiv);
        });

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Update badge count
        this.updateBadge();
    },

    /**
     * Set loading state
     * @param {boolean} loading - Loading state
     */
    setLoading(loading) {
        this.loading = loading;
        const chatMessages = document.getElementById('chatMessages');
        const sendBtn = document.getElementById('chatSendBtn');
        const chatInput = document.getElementById('chatInput');

        if (loading) {
            const loadingDiv = document.createElement('div');
            loadingDiv.className = 'chat-message assistant';
            loadingDiv.innerHTML = `
                <div class="chat-loading">
                    <div class="chat-loading-dot"></div>
                    <div class="chat-loading-dot"></div>
                    <div class="chat-loading-dot"></div>
                </div>
            `;
            chatMessages.appendChild(loadingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        if (sendBtn) {
            sendBtn.disabled = loading;
        }
        if (chatInput) {
            chatInput.disabled = loading;
        }
    },

    /**
     * Update notification badge
     */
    updateBadge() {
        const badge = document.getElementById('chatBadge');
        const userMessageCount = this.messages.filter(m => m.role === 'user').length;

        if (badge) {
            if (userMessageCount > 0) {
                badge.textContent = userMessageCount;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    },
};

// Make chatbot globally available
window.Chatbot = Chatbot;


// Trinken - Social Web Application

// Channel switching functionality
document.querySelectorAll('.channel').forEach(channel => {
    channel.addEventListener('click', function() {
        // Remove active class from all channels
        document.querySelectorAll('.channel').forEach(c => c.classList.remove('active'));
        // Add active class to clicked channel
        this.classList.add('active');
        
        // Update header with channel name
        const channelName = this.querySelector('span:last-child').textContent;
        const headerTitle = document.querySelector('.header-left h3');
        if (headerTitle) {
            headerTitle.textContent = channelName;
        }
    });
});

// Server icon switching
document.querySelectorAll('.server-icon:not(.add-server)').forEach(icon => {
    icon.addEventListener('click', function() {
        document.querySelectorAll('.server-icon').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// Message input functionality
const messageInput = document.querySelector('.message-input input');
if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim()) {
            addMessage(this.value.trim());
            this.value = '';
        }
    });
}

// Function to add a new message
function addMessage(text) {
    const messagesContainer = document.querySelector('.messages-container');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    
    const currentTime = new Date();
    const timeString = `Today at ${currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <img src="https://via.placeholder.com/40/8B5CF6/FFFFFF?text=U" alt="User">
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">You</span>
                <span class="message-time">${timeString}</span>
            </div>
            <p>${escapeHtml(text)}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Video embed click handler
document.querySelectorAll('.play-button').forEach(button => {
    button.addEventListener('click', function() {
        alert('Video playback would start here. In a real application, this would open a video player or navigate to the video page.');
    });
});

// Search functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            alert(`Searching for: ${this.value}`);
            this.value = '';
        }
    });
}

// Member click handler
document.querySelectorAll('.member').forEach(member => {
    member.addEventListener('click', function() {
        const memberName = this.querySelector('span').textContent;
        alert(`Viewing profile of ${memberName}`);
    });
});

// Header icons functionality
document.querySelectorAll('.header-icons button').forEach(button => {
    button.addEventListener('click', function() {
        const action = this.textContent;
        switch(action) {
            case '🔔':
                alert('Notifications panel would open here');
                break;
            case '👥':
                alert('Member list panel would toggle');
                break;
            case '📌':
                alert('Pinned messages would be shown');
                break;
        }
    });
});

// User controls functionality
document.querySelectorAll('.user-controls button').forEach(button => {
    button.addEventListener('click', function() {
        const action = this.textContent;
        switch(action) {
            case '🎤':
                alert('Toggle microphone mute/unmute');
                break;
            case '🎧':
                alert('Toggle deafen/undeafen');
                break;
            case '⚙️':
                alert('User settings would open');
                break;
        }
    });
});

// Console welcome message
console.log('%c Welcome to Trinken! 🟣 ', 'background: #8b5cf6; color: white; font-size: 16px; padding: 10px;');
console.log('A new social web experience combining the best of Discord and YouTube.');

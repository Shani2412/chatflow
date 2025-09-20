// Chat data
const chatData = {
    alex: {
        name: 'Alex Johnson',
        avatar: 'A',
        status: 'Active now',
        messages: [
            { sender: 'alex', text: 'Hey! How\'s your project going?', time: '2:30 PM' },
            { sender: 'me', text: 'Going great! Just finished the main functionality. Thanks for asking! 😊', time: '2:32 PM' },
            { sender: 'alex', text: 'That\'s awesome! Can\'t wait to see it. Are you planning to demo it tomorrow?', time: '2:33 PM' },
            { sender: 'me', text: 'Yes! I\'ll be presenting it in the morning session.', time: '2:35 PM' }
        ]
    },
    sarah: {
        name: 'Sarah Wilson',
        avatar: 'S',
        status: 'Active 5 minutes ago',
        messages: [
            { sender: 'sarah', text: 'Thanks for the help yesterday!', time: '1:15 PM' },
            { sender: 'me', text: 'You\'re welcome! Happy to help anytime 😊', time: '1:16 PM' },
            { sender: 'sarah', text: 'I finally got that feature working properly', time: '1:18 PM' }
        ]
    },
    mike: {
        name: 'Mike Chen',
        avatar: 'M',
        status: 'Last seen 2 days ago',
        messages: [
            { sender: 'mike', text: 'Let\'s catch up soon', time: 'Monday' },
            { sender: 'me', text: 'Sounds good! How about this weekend?', time: 'Monday' }
        ]
    },
    emma: {
        name: 'Emma Davis',
        avatar: 'E',
        status: 'Active now',
        messages: [
            { sender: 'emma', text: 'The meeting is at 3 PM', time: '12:00 PM' },
            { sender: 'me', text: 'Got it! I\'ll be there', time: '12:01 PM' },
            { sender: 'emma', text: 'Great! Don\'t forget to bring the reports', time: '12:02 PM' }
        ]
    },
    team: {
        name: 'Team Chat',
        avatar: 'T',
        status: '5 members',
        messages: [
            { sender: 'team', text: 'Great work everyone! 🎉', time: 'Yesterday' },
            { sender: 'me', text: 'Thank you! Team effort made it possible', time: 'Yesterday' }
        ]
    }
};

let currentChat = 'alex';
let isTyping = false;

// DOM Elements
const chatList = document.getElementById('chatList');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const typingIndicator = document.getElementById('typingIndicator');
const currentAvatar = document.getElementById('currentAvatar');
const currentName = document.getElementById('currentName');
const currentStatus = document.getElementById('currentStatus');
const notification = document.getElementById('notification');
const searchInput = document.getElementById('searchInput');

// Initialize chat
function initChat() {
    loadMessages(currentChat);
    updateChatHeader(currentChat);
}

// Load messages for current chat
function loadMessages(chatId) {
    const chat = chatData[chatId];
    messagesContainer.innerHTML = '';

    chat.messages.forEach(message => {
        addMessage(message.sender, message.text, message.time, false);
    });

    scrollToBottom();
}

// Add message to chat
function addMessage(sender, text, time, animate = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender === 'me' ? 'sent' : ''}`;
    
    const avatarLetter = sender === 'me' ? 'Y' : chatData[currentChat].avatar;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatarLetter}</div>
        <div class="message-content">
            <div class="message-text">${text}</div>
            <div class="message-time">${time || getCurrentTime()}</div>
        </div>
    `;

    if (animate) {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
    }

    messagesContainer.appendChild(messageDiv);

    if (animate) {
        setTimeout(() => {
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 10);
    }

    scrollToBottom();
}

// Send message
function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;

    // Add message to current chat data
    chatData[currentChat].messages.push({
        sender: 'me',
        text: text,
        time: getCurrentTime()
    });

    addMessage('me', text, getCurrentTime());
    messageInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Simulate response after delay
    setTimeout(() => {
        hideTypingIndicator();
        simulateResponse(text);
    }, 1000 + Math.random() * 2000);

    // Update last message in sidebar
    updateLastMessage(currentChat, text);
}

// Simulate AI response based on user message
function simulateResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    let response;

    // Greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        const greetings = [
            "Hello! How are you doing today? 😊",
            "Hey there! Great to hear from you!",
            "Hi! What's up?",
            "Hello! Hope you're having a good day!"
        ];
        response = greetings[Math.floor(Math.random() * greetings.length)];
    }
    // How are you
    else if (msg.includes('how are you') || msg.includes('how r u')) {
        const howAreYouResponses = [
            "I'm doing great, thanks for asking! How about you? 😊",
            "Pretty good! Just working on some projects. How are you?",
            "I'm fine, thank you! What's going on with you today?",
            "All good here! Thanks for asking. How's your day going?"
        ];
        response = howAreYouResponses[Math.floor(Math.random() * howAreYouResponses.length)];
    }
    // Good responses
    else if (msg.includes('good') || msg.includes('great') || msg.includes('awesome') || msg.includes('nice')) {
        const positiveResponses = [
            "That's fantastic! I'm happy to hear that! 🎉",
            "Awesome! Glad things are going well for you!",
            "That's great news! Keep it up!",
            "Nice! Sounds like you're doing amazing!"
        ];
        response = positiveResponses[Math.floor(Math.random() * positiveResponses.length)];
    }
    // Questions about projects/work
    else if (msg.includes('project') || msg.includes('work') || msg.includes('code') || msg.includes('programming')) {
        const workResponses = [
            "That sounds like an interesting project! What technology are you using?",
            "Cool! Programming projects are always exciting. Need any help?",
            "Nice! I love hearing about coding projects. Tell me more!",
            "That's awesome! What's the most challenging part so far?"
        ];
        response = workResponses[Math.floor(Math.random() * workResponses.length)];
    }
    // Thank you
    else if (msg.includes('thank') || msg.includes('thanks')) {
        const thankResponses = [
            "You're welcome! Happy to help! 😊",
            "No problem at all! Anytime!",
            "Glad I could help! That's what friends are for!",
            "You're very welcome! Feel free to ask anything!"
        ];
        response = thankResponses[Math.floor(Math.random() * thankResponses.length)];
    }
    // Questions
    else if (msg.includes('?')) {
        const questionResponses = [
            "That's a great question! Let me think about that...",
            "Hmm, interesting question! What do you think?",
            "Good point! I'd say it depends on the situation.",
            "That's something I've been wondering about too!"
        ];
        response = questionResponses[Math.floor(Math.random() * questionResponses.length)];
    }
    // Food related
    else if (msg.includes('food') || msg.includes('eat') || msg.includes('lunch') || msg.includes('dinner')) {
        const foodResponses = [
            "I love talking about food! What's your favorite cuisine? 🍕",
            "Food is life! What are you having today?",
            "Yummy! I'm getting hungry just thinking about it 😋",
            "Great choice! Food always brings people together!"
        ];
        response = foodResponses[Math.floor(Math.random() * foodResponses.length)];
    }
    // Weather
    else if (msg.includes('weather') || msg.includes('rain') || msg.includes('sunny') || msg.includes('cold')) {
        const weatherResponses = [
            "The weather can really affect our mood, right? ☀️",
            "I hope the weather is nice where you are!",
            "Weather talk is always interesting! How's it looking today? 🌤️",
            "Yeah, weather has been quite unpredictable lately!"
        ];
        response = weatherResponses[Math.floor(Math.random() * weatherResponses.length)];
    }
    // Sad/bad responses  
    else if (msg.includes('sad') || msg.includes('bad') || msg.includes('tired') || msg.includes('stressed')) {
        const supportResponses = [
            "I'm sorry to hear that. Is there anything I can do to help? 🤗",
            "That sounds tough. Want to talk about it?",
            "I hope things get better for you soon. You've got this! 💪",
            "Take care of yourself! Tomorrow is a new day!"
        ];
        response = supportResponses[Math.floor(Math.random() * supportResponses.length)];
    }
    // Time related
    else if (msg.includes('morning') || msg.includes('evening') || msg.includes('night') || msg.includes('time')) {
        const timeResponses = [
            "Time flies so fast! Hope you're making the most of it! ⏰",
            "Yeah, time management is so important these days!",
            "I know what you mean! There's never enough time in a day!",
            "Time is precious! How are you spending yours today?"
        ];
        response = timeResponses[Math.floor(Math.random() * timeResponses.length)];
    }
    // Learning/study related
    else if (msg.includes('learn') || msg.includes('study') || msg.includes('exam') || msg.includes('college') || msg.includes('school')) {
        const studyResponses = [
            "Learning new things is always exciting! What are you studying? 📚",
            "Education is so important! Keep up the great work!",
            "That's awesome! Knowledge is power! 🎓",
            "Study hard! Your future self will thank you!"
        ];
        response = studyResponses[Math.floor(Math.random() * studyResponses.length)];
    }
    // Technology related
    else if (msg.includes('tech') || msg.includes('computer') || msg.includes('app') || msg.includes('website')) {
        const techResponses = [
            "Technology is fascinating! What's your favorite tech trend? 💻",
            "I love talking about tech! So many innovations happening!",
            "The tech world moves so fast! Always something new to learn! 🚀",
            "Technology makes everything possible these days!"
        ];
        response = techResponses[Math.floor(Math.random() * techResponses.length)];
    }
    // Default responses for unmatched messages
    else {
        const defaultResponses = [
            "That's really interesting! Tell me more about it! 🤔",
            "I see what you mean! That's a good point!",
            "Absolutely! I totally understand where you're coming from!",
            "That sounds fascinating! I'd love to hear more!",
            "You always have such great insights! Keep sharing! ✨",
            "That's a unique perspective! Thanks for sharing!",
            "Interesting! I hadn't thought about it that way!",
            "You're absolutely right! That makes perfect sense!"
        ];
        response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    // Add response to chat data
    chatData[currentChat].messages.push({
        sender: currentChat,
        text: response,
        time: getCurrentTime()
    });

    addMessage(currentChat, response, getCurrentTime());
    updateLastMessage(currentChat, response);
    showNotification('New message from ' + chatData[currentChat].name);
}

// Show typing indicator
function showTypingIndicator() {
    typingIndicator.style.display = 'flex';
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

// Update chat header
function updateChatHeader(chatId) {
    const chat = chatData[chatId];
    currentAvatar.textContent = chat.avatar;
    currentName.textContent = chat.name;
    currentStatus.textContent = chat.status;
}

// Update last message in sidebar
function updateLastMessage(chatId, message) {
    const chatItem = document.querySelector(`[data-chat="${chatId}"]`);
    if (chatItem) {
        const lastMessageEl = chatItem.querySelector('.last-message');
        const timeEl = chatItem.querySelector('.chat-time');
        lastMessageEl.textContent = message.length > 30 ? message.substring(0, 30) + '...' : message;
        timeEl.textContent = 'now';
    }
}

// Get current time
function getCurrentTime() {
    return new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
}

// Scroll to bottom
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Show notification
function showNotification(text) {
    document.getElementById('notificationText').textContent = text;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Chat switching
chatList.addEventListener('click', (e) => {
    const chatItem = e.target.closest('.chat-item');
    if (chatItem) {
        const chatId = chatItem.dataset.chat;
        if (chatId && chatId !== currentChat) {
            // Remove active class from all items
            document.querySelectorAll('.chat-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked item
            chatItem.classList.add('active');
            
            // Switch chat
            currentChat = chatId;
            loadMessages(currentChat);
            updateChatHeader(currentChat);
        }
    }
});

// Send message on button click
sendBtn.addEventListener('click', sendMessage);

// Send message on Enter key
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Emoji picker toggle
emojiBtn.addEventListener('click', () => {
    emojiPicker.style.display = emojiPicker.style.display === 'grid' ? 'none' : 'grid';
});

// Add emoji to message
emojiPicker.addEventListener('click', (e) => {
    if (e.target.classList.contains('emoji')) {
        messageInput.value += e.target.textContent;
        messageInput.focus();
    }
});

// Close emoji picker when clicking outside
document.addEventListener('click', (e) => {
    if (!emojiBtn.contains(e.target) && !emojiPicker.contains(e.target)) {
        emojiPicker.style.display = 'none';
    }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const chatItems = document.querySelectorAll('.chat-item');
    
    chatItems.forEach(item => {
        const chatName = item.querySelector('.chat-name').textContent.toLowerCase();
        if (chatName.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
});

// Auto-scroll on new messages
const observer = new MutationObserver(() => {
    scrollToBottom();
});

observer.observe(messagesContainer, { childList: true });

// Simulate online status changes
setInterval(() => {
    const avatars = document.querySelectorAll('.avatar');
    avatars.forEach(avatar => {
        if (Math.random() > 0.7) {
            avatar.classList.toggle('online');
        }
    });
}, 10000);

// Initialize the chat app
initChat();

// Add some demo automation
setTimeout(() => {
    showNotification('Welcome to ChatFlow! 🎉');
}, 2000);

// Mobile responsiveness
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

// Add mobile menu button if needed
if (window.innerWidth <= 768) {
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        padding: 10px;
        border-radius: 5px;
        cursor: pointer;
        z-index: 1001;
    `;
    mobileMenuBtn.addEventListener('click', toggleSidebar);
    document.body.appendChild(mobileMenuBtn);
}
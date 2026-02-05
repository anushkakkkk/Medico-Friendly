document.addEventListener('DOMContentLoaded', function() {
    // Highlight active sidebar link
    const currentPage = window.location.pathname.split('/').pop() || 'home';
    const sidebarLinks = document.querySelectorAll('.sidebar nav ul li a');

    sidebarLinks.forEach(link => {
        if (link.getAttribute('href').includes(currentPage)) {
            link.classList.add('active');
        }
    });

    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(event) {
            event.preventDefault();
            alert('You have been logged out.');
            window.location.href = '/';
        });
    }

    // Theme switching
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        themeSwitch.checked = savedTheme === 'dark';
    }

    // Toggle theme on switch click
    if (themeSwitch) {
        themeSwitch.addEventListener('change', function() {
            if (themeSwitch.checked) {
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            } else {
                body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
        });
    }
    
  // Enhanced Chatbot Functionality
  const chatbox = document.getElementById('medico-chatbox');
  const messagesContainer = document.getElementById('chat-messages');
  const inputField = document.getElementById('chat-input-field');
  const sendBtn = document.getElementById('send-message-btn');
  const toggleBtn = document.getElementById('chatbox-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
        // Toggle the minimized class
        chatbox.classList.toggle('minimized');
        
        // Focus the input field when expanded
        if (!chatbox.classList.contains('minimized') && inputField) {
            inputField.focus();
        }
    });
}
  // Health knowledge base
  const healthKnowledge = {
      "headache": {
          causes: ["Stress", "Dehydration", "Lack of sleep", "Eye strain", "Caffeine withdrawal"],
          treatments: [
              "Rest in a quiet, dark room",
              "Apply a cool compress to your forehead",
              "Try over-the-counter pain relievers like acetaminophen",
              "Drink plenty of water",
              "Practice relaxation techniques"
          ],
          whenToWorry: "If headaches are severe, persistent, or accompanied by fever, stiff neck, confusion, or vision changes"
      },
      "fever": {
          causes: ["Viral infections", "Bacterial infections", "Heat exhaustion", "Immunizations"],
          treatments: [
              "Stay hydrated",
              "Rest",
              "Use fever-reducers like acetaminophen",
              "Take a lukewarm bath",
              "Dress in lightweight clothing"
          ],
          whenToWorry: "If fever is above 103°F (39.4°C), lasts more than 3 days, or is accompanied by severe symptoms"
      },
      "back pain": {
        causes: ["Poor posture", "Muscle strain", "Herniated disc", "Arthritis"],
        treatments: [
            "Apply ice or heat",
            "Practice gentle stretching",
            "Try over-the-counter pain relievers",
            "Improve posture",
            "Consider physical therapy"
        ],
        whenToWorry: "If pain radiates down legs, causes weakness/numbness, or follows an injury"
    },
    "insomnia": {
        causes: ["Stress", "Caffeine", "Irregular schedule", "Screen time before bed"],
        treatments: [
            "Establish a regular sleep schedule",
            "Create a relaxing bedtime routine",
            "Limit caffeine and screens before bed",
            "Make your bedroom sleep-friendly",
            "Try relaxation techniques"
        ],
        whenToWorry: "If insomnia persists for weeks or significantly impacts daily functioning"
    },
    "sore throat": {
        causes: ["Viral infections", "Bacterial infections", "Allergies"],
        treatments: ["Warm salt water gargle", "Lozenges", "Stay hydrated"],
        whenToWorry: "If severe pain, difficulty swallowing, or lasts >1 week"
    }
  };

  // Add message to chat
  function addMessage(text, sender, isHtml = false) {
      const messageDiv = document.createElement('div');
      messageDiv.className = `message ${sender}-message`;
      messageDiv.innerHTML = isHtml ? text : `<p>${text}</p>`;
      messagesContainer.appendChild(messageDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Show typing indicator
  function showTyping() {
      const typingDiv = document.createElement('div');
      typingDiv.className = 'message bot-message typing';
      typingDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
      messagesContainer.appendChild(typingDiv);
      return typingDiv;
  }

  // Generate intelligent health response
  function generateHealthResponse(message) {
      const lowerMsg = message.toLowerCase();
      
      // Check for specific conditions
      for (const [condition, info] of Object.entries(healthKnowledge)) {
          if (lowerMsg.includes(condition)) {
              return `
                  <strong>About ${condition}:</strong>
                  <p><u>Possible causes:</u> ${info.causes.join(', ')}</p>
                  <p><u>Suggested treatments:</u></p>
                  <ul>${info.treatments.map(t => `<li>${t}</li>`).join('')}</ul>
                  <p><u>When to seek help:</u> ${info.whenToWorry}</p>
              `;
          }
      }

      // General health responses
      if (/(diet|nutrition|eat)/i.test(lowerMsg)) {
          return `For a healthy diet:
          - Eat plenty of fruits and vegetables
          - Choose whole grains over refined
          - Include lean proteins
          - Limit processed foods and sugars
          - Stay hydrated with water`;
      }
      
      if (/(exercise|workout|fitness)/i.test(lowerMsg)) {
          return `Regular exercise recommendations:
          - 150 minutes moderate activity per week
          - Include strength training 2x/week
          - Stretch daily
          - Listen to your body
          - Stay consistent for best results`;
      }

      if (/(sleep|insomnia)/i.test(lowerMsg)) {
        return `For better sleep:
        - Maintain a consistent sleep schedule
        - Create a relaxing bedtime routine
        - Keep your bedroom cool and dark
        - Avoid caffeine and screens before bed
        - Limit naps to 20-30 minutes`;
    }
    
    if (/(stress|anxiety)/i.test(lowerMsg)) {
        return `Stress management techniques:
        - Practice deep breathing exercises
        - Try meditation or mindfulness
        - Get regular physical activity
        - Maintain a healthy work-life balance
        - Consider talking to a professional if needed`;
    }

      // Default response
      return `I'm your Medico health assistant. I can help with:
      - Symptom analysis
      - Medication information
      - General health advice
      - Fitness and nutrition guidance
      
      Could you please rephrase or provide more details about your health concern?`;
  }

  // Handle sending messages
  async function handleSendMessage() {
      const message = inputField.value.trim();
      if (!message) return;
      
      addMessage(message, 'user');
      inputField.value = '';
      
      const typingIndicator = showTyping();
      
      setTimeout(() => {
          typingIndicator.remove();
          const response = generateHealthResponse(message);
          addMessage(response, 'bot', true);
      }, 1500); // Simulate processing time
  }

  // Event listeners
  sendBtn.addEventListener('click', handleSendMessage);
  inputField.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSendMessage();
  });

  // Initial greeting
  setTimeout(() => {
      addMessage(`Hello! I'm your Medico health assistant. How can I help you today?`, 'bot');
  }, 1000);
});
const chatContent = document.getElementById("chatContent");
const userInput = document.getElementById("userInput");

function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Remove welcome screen
    const welcome = document.querySelector(".welcome");

    if (welcome) {
        welcome.remove();
    }

    // Display user message
    addMessage(message, "user");

    userInput.value = "";

    // Show loading message
    const loading = document.createElement("div");

    loading.className = "message bot";
    loading.innerHTML = `
        <div class="avatar">🐱</div>
        <div class="message-content">Thinking... 🐾</div>
    `;

    chatContent.appendChild(loading);

    chatContent.scrollTop = chatContent.scrollHeight;

    // Demo response
    setTimeout(() => {

        loading.remove();

        const selectedModel =
            document.getElementById("modelSelect").value;

        const response = `
Hello! 🐱

You asked: ${message}

I'm your AI Cat Assistant!

Selected model: ${
    selectedModel === "groq" ? "Groq AI" : "Google Gemini"
}

This is a frontend demonstration. Connect the API to receive real AI responses.
        `;

        addMessage(response, "bot");

    }, 1200);
}

function addMessage(text, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.className = `message ${sender}`;

    const avatar = sender === "user" ? "👤" : "🐱";

    const avatarDiv = document.createElement("div");
    avatarDiv.className = "avatar";
    avatarDiv.textContent = avatar;

    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";
    contentDiv.textContent = text;

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);

    chatContent.appendChild(messageDiv);

    chatContent.scrollTop = chatContent.scrollHeight;
}

function handleEnter(event) {

    if (event.key === "Enter") {
        sendMessage();
    }
}

function suggestMessage(message) {

    userInput.value = message;

    sendMessage();
}

function newChat() {

    chatContent.innerHTML = `
        <div class="welcome">
            <div class="cat-icon">🐱</div>

            <h1>Meow! Welcome to AI Cat</h1>

            <p>I'm your AI assistant. Ask me anything!</p>

            <div class="suggestions">

                <button onclick="suggestMessage('Tell me about cats')">
                    🐈 Tell me about cats
                </button>

                <button onclick="suggestMessage('Help me learn Java')">
                    💻 Help me learn Java
                </button>

                <button onclick="suggestMessage('Write a story')">
                    📖 Write a story
                </button>

            </div>
        </div>
    `;
}
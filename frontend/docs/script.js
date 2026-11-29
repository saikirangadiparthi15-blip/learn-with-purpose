
/* =====================================================
   LEARN WITH PURPOSE
   COMPLETE SCRIPT.JS — PART 1 OF 2
===================================================== */

// 1. BACKEND CONFIGURATION

const API_BASE = "https://learn-with-purpose-2.onrender.com";


// 2. SUBJECT DATABASE

const subjects = [
    { name: "Mathematics", category: "School Subjects", icon: "📐" },
    { name: "Physics", category: "School Subjects", icon: "⚛️" },
    { name: "Chemistry", category: "School Subjects", icon: "🧪" },
    { name: "Biology", category: "School Subjects", icon: "🧬" },
    { name: "Computer Science", category: "Technology", icon: "💻" },
    { name: "English", category: "Languages", icon: "📖" },
    { name: "History", category: "Humanities", icon: "🏛️" },
    { name: "Geography", category: "Humanities", icon: "🌍" },
    { name: "Economics", category: "Commerce", icon: "📊" },
    { name: "Statistics", category: "School Subjects", icon: "📈" },
    { name: "Psychology", category: "Humanities", icon: "🧠" },
    { name: "Sociology", category: "Humanities", icon: "👥" },
    { name: "Political Science", category: "Humanities", icon: "⚖️" },
    { name: "Civics", category: "Humanities", icon: "🏛️" },
    { name: "Environmental Science", category: "School Subjects", icon: "🌱" },
    { name: "Commerce", category: "Commerce", icon: "💼" },
    { name: "Accountancy", category: "Commerce", icon: "🧾" },
    { name: "Business Studies", category: "Commerce", icon: "📚" },
    { name: "Agriculture", category: "Other Learning", icon: "🌾" },
    { name: "Artificial Intelligence", category: "Technology", icon: "🤖" },
    { name: "Cybersecurity", category: "Technology", icon: "🔐" },
    { name: "Data Science", category: "Technology", icon: "📊" },
    { name: "Electrical Engineering", category: "Engineering", icon: "⚡" },
    { name: "Electronics Engineering", category: "Engineering", icon: "🔌" },
    { name: "Mechanical Engineering", category: "Engineering", icon: "⚙️" },
    { name: "Civil Engineering", category: "Engineering", icon: "🏗️" },
    { name: "Web Development", category: "Technology", icon: "🌐" },
    { name: "Cloud Computing", category: "Technology", icon: "☁️" },
    { name: "Robotics", category: "Technology", icon: "🦾" },
    { name: "Number System", category: "Competitive Exams", icon: "🔢" },
    { name: "Logical Reasoning", category: "Competitive Exams", icon: "🧩" },
    { name: "Quantitative Aptitude", category: "Competitive Exams", icon: "📏" },
    { name: "Indian Polity", category: "Competitive Exams", icon: "🇮🇳" }
];


// 3. GET HTML ELEMENTS

const subjectGrid = document.getElementById("subjectGrid");
const searchSubject = document.getElementById("searchSubject");
const categoryFilter = document.getElementById("categoryFilter");
const selectedSubject = document.getElementById("selectedSubject");

const questionInput = document.getElementById("question");
const chatHistory = document.getElementById("chatHistory");

const sendBtn = document.getElementById("sendBtn");
const statusElement = document.getElementById("status");


// 4. LANGUAGE SUPPORT

function getSelectedLanguage() {

    const languageElement =
        document.getElementById("language") ||
        document.getElementById("languageSelect");

    if (!languageElement) return "en-IN";

    const value = languageElement.value.toLowerCase();

    if (value.includes("telugu") || value === "te" || value === "te-in") {
        return "te-IN";
    }

    if (value.includes("hindi") || value === "hi" || value === "hi-in") {
        return "hi-IN";
    }

    return "en-IN";
}


// 5. RENDER SUBJECTS

function renderSubjects(subjectList) {

    if (!subjectGrid) return;

    subjectGrid.replaceChildren();

    if (subjectList.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No subjects found.";

        subjectGrid.appendChild(message);
        return;
    }

    subjectList.forEach(subject => {

        const card = document.createElement("div");

        card.className = "subject-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "Select " + subject.name);

        const icon = document.createElement("div");
        icon.className = "subject-icon";
        icon.textContent = subject.icon;

        const name = document.createElement("h3");
        name.textContent = subject.name;

        const category = document.createElement("p");
        category.textContent = subject.category;

        card.append(icon, name, category);

        function selectThisSubject() {

            if (selectedSubject) {
                selectedSubject.value = subject.name;
            }

            document.querySelectorAll(".subject-card")
                .forEach(item => item.classList.remove("active"));

            card.classList.add("active");

            if (questionInput) questionInput.focus();
        }

        card.addEventListener("click", selectThisSubject);

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectThisSubject();
            }
        });

        subjectGrid.appendChild(card);
    });
}


// 6. CATEGORY FILTER

function setupCategoryFilter() {

    if (!categoryFilter) return;

    const categories = [
        ...new Set(subjects.map(item => item.category))
    ];

    categoryFilter.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All Categories";

    categoryFilter.appendChild(allOption);

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}


// 7. FILTER SUBJECTS

function filterSubjects() {

    const searchText = searchSubject
        ? searchSubject.value.toLowerCase().trim()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "all";

    const filtered = subjects.filter(subject => {

        const matchesSearch =
            subject.name.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" || subject.category === category;

        return matchesSearch && matchesCategory;
    });

    renderSubjects(filtered);
}


// 8. DISPLAY CHAT MESSAGES

function addMessage(message, sender) {

    if (!chatHistory) return null;

    const messageBox = document.createElement("div");

    messageBox.className =
        sender === "user" ? "user-message" : "ai-message";

    const content = document.createElement("div");

    content.className = "message-content";
    content.textContent = String(message);
    content.style.whiteSpace = "pre-wrap";
    content.style.overflowWrap = "anywhere";

    messageBox.appendChild(content);
    chatHistory.appendChild(messageBox);

    chatHistory.scrollTop = chatHistory.scrollHeight;

    return messageBox;
}


// 9. SEND QUESTION TO AI BACKEND

async function sendQuestion() {

    if (!questionInput) return;

    const question = questionInput.value.trim();

    const subject = selectedSubject
        ? selectedSubject.value.trim()
        : "General Learning";

    const language = getSelectedLanguage();

    if (!question) {
        alert("Please enter your question.");
        questionInput.focus();
        return;
    }

    if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.textContent = "Thinking...";
    }

    addMessage(question, "user");

    questionInput.value = "";

    const loadingMessage = addMessage(
        "AI is preparing your answer...",
        "ai"
    );

    try {

        const response = await fetch(`${API_BASE}/ask`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question,
                subject: subject,
                language: language
            })
        });

        let data;

        try {
            data = await response.json();
        } catch {
            throw new Error("The server returned an invalid response.");
        }

        if (!response.ok) {

            const errorMessage =
                data.detail ||
                data.message ||
                `Server error (${response.status})`;

            throw new Error(errorMessage);
        }

        const answer =
            data.answer ||
            data.response ||
            data.message ||
            data.result;

        if (!answer) {
            throw new Error("The AI did not return an answer.");
        }

        if (loadingMessage) {

            loadingMessage.querySelector(".message-content").textContent =
                String(answer);
        }

        if (statusElement) {
            statusElement.textContent = "AI response received";
        }

    } catch (error) {

        console.error("AI request error:", error);

        if (loadingMessage) {

            loadingMessage.querySelector(".message-content").textContent =
                "Sorry! AI is temporarily unavailable.\n\n" +
                "Reason: " + error.message +
                "\n\nPlease check your backend deployment and API configuration.";
        }

        if (statusElement) {
            statusElement.textContent = "AI service unavailable";
        }

    } finally {

        if (sendBtn) {
            sendBtn.disabled = false;
            sendBtn.textContent = "Send";
        }

        questionInput.focus();
    }
}

// 10. CLEAR CHAT

function clearChat() {

    if (!chatHistory) return;

    chatHistory.replaceChildren();

    addMessage(
        "Welcome to Learn With Purpose! Ask me anything about your studies.",
        "ai"
    );
}


// 11. VOICE INPUT

function startVoiceInput() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice recognition is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = getSelectedLanguage();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function () {

        if (statusElement) {
            statusElement.textContent = "Listening...";
        }
    };

    recognition.onresult = function (event) {

        const transcript = event.results[0][0].transcript;

        if (questionInput) {
            questionInput.value = transcript;
        }

        if (statusElement) {
            statusElement.textContent = "Voice input received";
        }
    };

    recognition.onerror = function (event) {

        console.error("Voice recognition error:", event.error);

        if (statusElement) {
            statusElement.textContent = "Voice input failed";
        }
    };

    recognition.onend = function () {

        if (statusElement) {
            statusElement.textContent = "Ready";
        }
    };

    recognition.start();
}


// 12. TEXT TO SPEECH

function speakText(text) {

    if (!("speechSynthesis" in window)) {
        alert("Text-to-speech is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = getSelectedLanguage();
    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


// 13. MOBILE MENU

function toggleMenu() {

    const menu = document.getElementById("mobileMenu");

    if (!menu) return;

    menu.classList.toggle("active");
}


// 14. CHECK BACKEND CONNECTION

async function checkBackend() {

    if (statusElement) {
        statusElement.textContent = "Checking backend...";
    }

    try {

        const response = await fetch(`${API_BASE}/health`);

        if (!response.ok) {
            throw new Error("Backend returned " + response.status);
        }

        const data = await response.json();

        console.log("Backend health:", data);

        if (statusElement) {
            statusElement.textContent = "Backend connected";
        }

        return true;

    } catch (error) {

        console.error("Backend connection error:", error);

        if (statusElement) {
            statusElement.textContent = "Backend connection failed";
        }

        return false;
    }
}


// 15. CHECK AI CONFIGURATION

async function checkAIStatus() {

    try {

        const response = await fetch(`${API_BASE}/ai-status`);

        const data = await response.json();

        console.log("AI status:", data);

        return data;

    } catch (error) {

        console.error("AI status check failed:", error);

        return null;
    }
}


// 16. INITIALIZE WEBSITE

function initializeLearnWithPurpose() {

    setupCategoryFilter();

    renderSubjects(subjects);

    if (searchSubject) {
        searchSubject.addEventListener("input", filterSubjects);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterSubjects);
    }

    if (sendBtn) {
        sendBtn.addEventListener("click", sendQuestion);
    }

    if (questionInput) {

        questionInput.addEventListener("keydown", event => {

            if (event.key === "Enter" && !event.shiftKey) {

                event.preventDefault();
                sendQuestion();
            }
        });
    }

    checkBackend();
    checkAIStatus();

    if (chatHistory && chatHistory.children.length === 0) {

        addMessage(
            "Welcome to Learn With Purpose! 🎓\n\n" +
            "Your learning journey starts here.\n" +
            "Select a subject and ask your question.",
            "ai"
        );
    }

    console.log("Learn With Purpose initialized successfully.");
}


// 17. GLOBAL FUNCTIONS FOR HTML BUTTONS

window.sendQuestion = sendQuestion;
window.clearChat = clearChat;
window.startVoiceInput = startVoiceInput;
window.speakText = speakText;
window.toggleMenu = toggleMenu;
window.checkBackend = checkBackend;
window.checkAIStatus = checkAIStatus;


// 18. START APPLICATION

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeLearnWithPurpose,
        { once: true }
    );

} else {

    initializeLearnWithPurpose();
}

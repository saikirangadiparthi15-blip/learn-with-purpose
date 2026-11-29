
/* =====================================================
   LEARN WITH PURPOSE
   DUAL MODE JAVASCRIPT
   PART 1 OF 2
===================================================== */

// 1. BACKEND URL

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


// 3. HTML ELEMENTS

const subjectGrid = document.getElementById("subjectGrid");
const searchSubject = document.getElementById("searchSubject");
const categoryFilter = document.getElementById("categoryFilter");
const selectedSubject = document.getElementById("selectedSubject");

const questionInput = document.getElementById("question");
const chatHistory = document.getElementById("chatHistory");

const sendBtn = document.getElementById("sendBtn");
const statusElement = document.getElementById("status");


// 4. LANGUAGE

function getSelectedLanguage() {

    const element =
        document.getElementById("language") ||
        document.getElementById("languageSelect");

    if (!element) return "en-IN";

    const value = element.value.toLowerCase();

    if (value.includes("telugu") || value === "te" || value === "te-in") {
        return "te-IN";
    }

    if (value.includes("hindi") || value === "hi" || value === "hi-in") {
        return "hi-IN";
    }

    return "en-IN";
}


// 5. SELECTED SUBJECT

function getCurrentSubject() {

    if (selectedSubject && selectedSubject.value.trim()) {
        return selectedSubject.value.trim();
    }

    return "General Learning";
}


// 6. RENDER SUBJECTS

function renderSubjects(list) {

    if (!subjectGrid) return;

    subjectGrid.replaceChildren();

    if (!list.length) {

        const empty = document.createElement("p");
        empty.textContent = "No subjects found.";

        subjectGrid.appendChild(empty);
        return;
    }

    list.forEach(subject => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "subject-card";
        card.setAttribute("aria-label", "Select " + subject.name);

        const icon = document.createElement("span");
        icon.className = "subject-icon";
        icon.textContent = subject.icon;

        const title = document.createElement("strong");
        title.textContent = subject.name;

        const category = document.createElement("small");
        category.textContent = subject.category;

        card.append(icon, title, category);

        card.addEventListener("click", () => {

            if (selectedSubject) {
                selectedSubject.value = subject.name;
            }

            document.querySelectorAll(".subject-card")
                .forEach(item => item.classList.remove("active"));

            card.classList.add("active");

            if (questionInput) questionInput.focus();
        });

        subjectGrid.appendChild(card);
    });
}


// 7. CATEGORY FILTER

function setupCategoryFilter() {

    if (!categoryFilter) return;

    const categories = [...new Set(
        subjects.map(subject => subject.category)
    )];

    categoryFilter.replaceChildren();

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "All Categories";

    categoryFilter.appendChild(all);

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}


// 8. FILTER SUBJECTS

function filterSubjects() {

    const search = searchSubject
        ? searchSubject.value.toLowerCase().trim()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "all";

    const filtered = subjects.filter(subject => {

        return (
            subject.name.toLowerCase().includes(search) &&
            (category === "all" || subject.category === category)
        );
    });

    renderSubjects(filtered);
}


// 9. CHAT MESSAGE

function addMessage(message, sender, mode = "") {

    if (!chatHistory) return null;

    const box = document.createElement("div");

    box.className =
        sender === "user" ? "user-message" : "ai-message";

    const content = document.createElement("div");
    content.className = "message-content";

    content.textContent = String(message);
    content.style.whiteSpace = "pre-wrap";

    box.appendChild(content);

    if (mode) {

        const tag = document.createElement("small");

        tag.className = "mode-label";
        tag.textContent =
            mode === "AI" ? "OpenAI AI response" : "Basic learning response";

        box.appendChild(tag);
    }

    chatHistory.appendChild(box);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    return box;
}


// 10. UPDATE MODE STATUS

function updateMode(mode) {

    const modeElement = document.getElementById("modeStatus");

    if (modeElement) {

        modeElement.textContent =
            mode === "AI"
                ? "AI Mode Active"
                : "Basic Mode Active";

        modeElement.className =
            "mode-status " +
            (mode === "AI" ? "mode-ai" : "mode-basic");
    }
}


// 11. SEND QUESTION

async function sendQuestion() {

    if (!questionInput) return;

    const question = questionInput.value.trim();

    if (!question) {
        alert("Please enter your question.");
        return;
    }

    const subject = getCurrentSubject();
    const language = getSelectedLanguage();

    addMessage(question, "user");

    questionInput.value = "";

    if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.textContent = "Thinking...";
    }

    const loading = addMessage(
        "Preparing your learning response...",
        "ai"
    );

    try {

        const response = await fetch(`${API_BASE}/ask`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question,
                subject,
                language
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Backend error");
        }

        const answer = data.answer || data.response;

        if (!answer) {
            throw new Error("No answer received.");
        }

        if (loading) {

            loading.querySelector(".message-content").textContent =
                answer;

            const label = document.createElement("small");

            label.className = "mode-label";
            label.textContent =
                data.mode === "AI"
                    ? "OpenAI AI response"
                    : "Basic learning response";

            loading.appendChild(label);
        }

        updateMode(data.mode || "BASIC");

        if (statusElement) {
            statusElement.textContent = "Response received";
        }

    } catch (error) {

        console.error("Question error:", error);

        if (loading) {

            loading.querySelector(".message-content").textContent =
                "Unable to connect to the learning service.\n\n" +
                "Please check your internet connection and try again.";
        }

        if (statusElement) {
            statusElement.textContent = "Connection problem";
        }

    } finally {

        if (sendBtn) {
            sendBtn.disabled = false;
            sendBtn.textContent = "Send";
        }

        questionInput.focus();
    }
}

/* =====================================================
   LEARN WITH PURPOSE
   DUAL MODE JAVASCRIPT
   PART 2 OF 2
===================================================== */

// 12. CLEAR CHAT

function clearChat() {

    if (!chatHistory) return;

    chatHistory.replaceChildren();

    addMessage(
        "Welcome to Learn With Purpose! 🎓\n\n" +
        "Choose a subject and ask your learning question.",
        "ai"
    );

    updateMode("BASIC");
}


// 13. BACKEND HEALTH CHECK

async function checkBackend() {

    try {

        const response = await fetch(`${API_BASE}/health`);

        if (!response.ok) {
            throw new Error("Backend unavailable");
        }

        const data = await response.json();

        if (statusElement) {
            statusElement.textContent = "Backend connected";
        }

        console.log("Backend:", data);

        return true;

    } catch (error) {

        console.error("Backend check:", error);

        if (statusElement) {
            statusElement.textContent = "Backend unavailable";
        }

        return false;
    }
}


// 14. CHECK AI STATUS

async function checkAIStatus() {

    try {

        const response = await fetch(`${API_BASE}/ai-status`);

        if (!response.ok) {
            throw new Error("AI status unavailable");
        }

        const data = await response.json();

        console.log("AI status:", data);

        return data;

    } catch (error) {

        console.error("AI status error:", error);

        return null;
    }
}


// 15. VOICE INPUT

function startVoiceInput() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice input is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = getSelectedLanguage();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {

        if (statusElement) {
            statusElement.textContent = "Listening...";
        }
    };

    recognition.onresult = event => {

        questionInput.value =
            event.results[0][0].transcript;

    };

    recognition.onerror = event => {

        console.error("Voice error:", event.error);

        if (statusElement) {
            statusElement.textContent = "Voice input failed";
        }
    };

    recognition.onend = () => {

        if (statusElement) {
            statusElement.textContent = "Ready";
        }
    };

    recognition.start();
}


// 16. TEXT TO SPEECH

function speakText(text) {

    if (!window.speechSynthesis) {
        alert("Speech is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = getSelectedLanguage();
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}


// 17. STOP SPEECH

function stopSpeech() {

    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
}


// 18. MOBILE MENU

function toggleMenu() {

    const menu = document.getElementById("mobileMenu");

    if (menu) {
        menu.classList.toggle("active");
    }
}


// 19. INITIALIZE APPLICATION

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

    if (chatHistory && chatHistory.children.length === 0) {

        addMessage(
            "Welcome to Learn With Purpose! 🎓\n\n" +
            "Your personal learning space is ready.",
            "ai"
        );
    }

    checkBackend();
    checkAIStatus();

    console.log("Learn With Purpose is ready.");
}


// 20. GLOBAL FUNCTIONS

window.sendQuestion = sendQuestion;
window.clearChat = clearChat;
window.startVoiceInput = startVoiceInput;
window.speakText = speakText;
window.stopSpeech = stopSpeech;
window.toggleMenu = toggleMenu;
window.checkBackend = checkBackend;
window.checkAIStatus = checkAIStatus;


// 21. START APPLICATION

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeLearnWithPurpose,
        { once: true }
    );

} else {

    initializeLearnWithPurpose();
}

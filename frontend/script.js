
/* =====================================================
   LEARN WITH PURPOSE
   Main JavaScript File
   ===================================================== */

/* 1. BACKEND CONFIGURATION */

// Replace this with your actual Render backend URL.
// Example: https://learn-with-purpose-api.onrender.com

const API_BASE = "https://YOUR-RENDER-SERVICE.onrender.com";


/* 2. ALL 33 SUBJECTS */

const subjects = [
  { name: "Mathematics", category: "Academic", icon: "📐" },
  { name: "Physics", category: "Academic", icon: "⚛️" },
  { name: "Chemistry", category: "Academic", icon: "🧪" },
  { name: "Biology", category: "Academic", icon: "🧬" },
  { name: "Computer Science", category: "Technology", icon: "💻" },
  { name: "English", category: "Languages", icon: "📖" },
  { name: "History", category: "Humanities", icon: "🏛️" },
  { name: "Geography", category: "Humanities", icon: "🌍" },
  { name: "Economics", category: "Commerce", icon: "📊" },
  { name: "Statistics", category: "Academic", icon: "📈" },
  { name: "Psychology", category: "Humanities", icon: "🧠" },
  { name: "Sociology", category: "Humanities", icon: "👥" },
  { name: "Political Science", category: "Humanities", icon: "⚖️" },
  { name: "Civics", category: "Humanities", icon: "🏛️" },
  { name: "Environmental Science", category: "Science", icon: "🌱" },
  { name: "Commerce", category: "Commerce", icon: "💼" },
  { name: "Accountancy", category: "Commerce", icon: "🧾" },
  { name: "Business Studies", category: "Commerce", icon: "📚" },
  { name: "Agriculture", category: "Science", icon: "🌾" },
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
  { name: "Quantitative Aptitude", category: "Competitive Exams", icon: "📝" },
  { name: "Indian Polity", category: "Competitive Exams", icon: "🇮🇳" }
];


/* 3. GET HTML ELEMENTS */

const subjectGrid = document.getElementById("subjectGrid");
const searchInput = document.getElementById("searchSubject");
const categoryFilter = document.getElementById("categoryFilter");
const selectedSubject = document.getElementById("selectedSubject");

const questionInput = document.getElementById("question");
const chatHistory = document.getElementById("chatHistory");
const sendButton = document.getElementById("sendBtn");
const statusElement = document.getElementById("status");


/* 4. DISPLAY SUBJECTS */

function renderSubjects(list = subjects) {
  if (!subjectGrid) return;

  subjectGrid.innerHTML = "";

  const noResults = document.getElementById("noResults");

  if (list.length === 0) {
    if (noResults) noResults.style.display = "block";
    return;
  }

  if (noResults) noResults.style.display = "none";

  list.forEach(subject => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "subject-card";
    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <span class="subject-name">${subject.name}</span>
      <span class="subject-category">${subject.category}</span>
    `;

    card.addEventListener("click", () => {
      if (selectedSubject) {
        selectedSubject.value = subject.name;
      }

      document.querySelectorAll(".subject-card").forEach(item => {
        item.classList.remove("active");
      });

      card.classList.add("active");

      const aiSection = document.getElementById("ai");
      if (aiSection) {
        aiSection.scrollIntoView({ behavior: "smooth" });
      }

      if (questionInput) {
        questionInput.focus();
      }
    });

    subjectGrid.appendChild(card);
  });
}


/* 5. SEARCH SUBJECTS */

function filterSubjects() {
  const searchText = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedCategory = categoryFilter
    ? categoryFilter.value
    : "all";

  const filtered = subjects.filter(subject => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      subject.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderSubjects(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", filterSubjects);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", filterSubjects);

  // Create category options automatically.
  const categories = [...new Set(
    subjects.map(subject => subject.category)
  )];

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}


/* 6. CHAT MESSAGE DISPLAY */

function addMessage(message, sender) {
  if (!chatHistory) return;

  const messageElement = document.createElement("div");

  messageElement.className =
    sender === "user" ? "user-message" : "bot-message";

  const label = document.createElement("strong");
  label.textContent =
    sender === "user" ? "You: " : "Learn With Purpose AI: ";

  const content = document.createElement("span");
  content.textContent = message;

  messageElement.appendChild(label);
  messageElement.appendChild(content);

  chatHistory.appendChild(messageElement);

  chatHistory.scrollTop = chatHistory.scrollHeight;
}


/* 7. AI TUTOR CONNECTION */

async function sendQuestion() {
  if (!questionInput) return;

  const question = questionInput.value.trim();

  const subject = selectedSubject
    ? selectedSubject.value
    : "General Learning";

  const languageElement = document.getElementById("language");

  const language = languageElement
    ? languageElement.value
    : "English";

  if (!question) {
    alert("Please enter your question first.");
    questionInput.focus();
    return;
  }

  if (
    !API_BASE ||
    API_BASE.includes("YOUR-RENDER-SERVICE")
  ) {
    addMessage(
      "The backend URL has not been configured yet. Add your actual Render service URL in script.js.",
      "bot"
    );
    return;
  }

  addMessage(question, "user");

  questionInput.value = "";

  if (sendButton) {
    sendButton.disabled = true;
    sendButton.textContent = "Thinking...";
  }

  if (statusElement) {
    statusElement.textContent = "Connecting to AI...";
  }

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

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage =
        data.detail || data.message ||
        `Server error (${response.status})`;

      throw new Error(errorMessage);
    }

    const answer =
      data.answer ||
      data.response ||
      data.message ||
      data.result;

    if (!answer) {
      throw new Error(
        "The backend responded, but no answer was returned. Check your main.py response format."
      );
    }

    addMessage(answer, "bot");

    if (statusElement) {
      statusElement.textContent = "AI Tutor connected";
    }

  } catch (error) {
    console.error("AI Tutor Error:", error);

    addMessage(
      "AI is temporarily unavailable. Please check your internet connection, Render backend, API configuration and /ask endpoint. Error: " +
      error.message,
      "bot"
    );

    if (statusElement) {
      statusElement.textContent = "AI temporarily unavailable";
    }

  } finally {
    if (sendButton) {
      sendButton.disabled = false;
      sendButton.textContent = "Send";
    }
  }
}


/* 8. SEND BUTTON */

if (sendButton) {
  sendButton.addEventListener("click", sendQuestion);
}


/* 9. ENTER KEY TO SEND */

if (questionInput) {
  questionInput.addEventListener("keydown", event => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      sendQuestion();
    }
  });
}


/* 10. CLEAR CHAT */

function clearChat() {
  if (chatHistory) {
    chatHistory.innerHTML = "";
  }

  addMessage(
    "Hello! Welcome to Learn With Purpose. Ask me a question to start learning.",
    "bot"
  );
}


/* 11. VOICE INPUT */

function startVoiceInput() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert(
      "Voice recognition is not supported in this browser. Try a supported browser."
    );
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    if (statusElement) {
      statusElement.textContent = "Listening...";
    }
  };

  recognition.onresult = event => {
    const transcript =
      event.results[0][0].transcript;

    if (questionInput) {
      questionInput.value = transcript;
    }

    if (statusElement) {
      statusElement.textContent = "Voice captured";
    }
  };

  recognition.onerror = () => {
    if (statusElement) {
      statusElement.textContent = "Voice input failed";
    }
  };

  recognition.start();
}


/* 12. TEXT TO SPEECH */

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("Text-to-speech is not supported in this browser.");
    return;
  }

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-IN";
  speech.rate = 0.9;
  speech.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}


/* 13. MOBILE MENU */

function toggleMenu() {
  const mobileMenu = document.getElementById("mobileMenu");

  if (mobileMenu) {
    mobileMenu.classList.toggle("active");
  }
}


/* 14. BACKEND STATUS CHECK */

async function checkBackend() {
  if (
    !API_BASE ||
    API_BASE.includes("YOUR-RENDER-SERVICE")
  ) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/health`);

    if (!response.ok) {
      throw new Error("Backend health check failed");
    }

    if (statusElement) {
      statusElement.textContent = "Backend is online";
    }

  } catch (error) {
    console.error("Backend Status:", error);

    if (statusElement) {
      statusElement.textContent = "Backend is unavailable";
    }
  }
}


/* 15. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {
  renderSubjects();

  if (chatHistory && chatHistory.children.length === 0) {
    addMessage(
      "Welcome to Learn With Purpose! Select a subject and ask your learning question.",
      "bot"
    );
  }

  checkBackend();
});

/* =====================================================
   LEARN WITH PURPOSE
   SCRIPT.JS - PART 2 OF 2
   ===================================================== */


/* 8. SEND BUTTON */

if (sendButton) {
  sendButton.addEventListener("click", sendQuestion);
}


/* 9. ENTER KEY TO SEND MESSAGE */

if (questionInput) {
  questionInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendQuestion();
    }
  });
}


/* 10. CLEAR CHAT */

function clearChat() {
  if (chatHistory) {
    chatHistory.innerHTML = "";
  }

  addMessage(
    "Hello! Welcome to Learn With Purpose. Ask me a question to start learning.",
    "bot"
  );
}


/* 11. VOICE INPUT */

function startVoiceInput() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert(
      "Voice recognition is not supported in this browser. Try a supported browser."
    );
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    if (statusElement) {
      statusElement.textContent = "Listening...";
    }
  };

  recognition.onresult = event => {
    const transcript =
      event.results[0][0].transcript;

    if (questionInput) {
      questionInput.value = transcript;
    }

    if (statusElement) {
      statusElement.textContent = "Voice captured";
    }
  };

  recognition.onerror = () => {
    if (statusElement) {
      statusElement.textContent = "Voice input failed";
    }
  };

  recognition.start();
}


/* 12. TEXT TO SPEECH */

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert(
      "Text-to-speech is not supported in this browser."
    );
    return;
  }

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-IN";
  speech.rate = 0.9;
  speech.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}


/* 13. MOBILE MENU */

function toggleMenu() {
  const mobileMenu =
    document.getElementById("mobileMenu");

  if (mobileMenu) {
    mobileMenu.classList.toggle("active");
  }
}


/* 14. BACKEND STATUS CHECK */

async function checkBackend() {
  if (
    !API_BASE ||
    API_BASE.includes("YOUR-RENDER-SERVICE")
  ) {
    return;
  }

  try {
    const response =
      await fetch(`${API_BASE}/health`);

    if (!response.ok) {
      throw new Error("Backend health check failed");
    }

    if (statusElement) {
      statusElement.textContent =
        "Backend is online";
    }

  } catch (error) {
    console.error("Backend Status:", error);

    if (statusElement) {
      statusElement.textContent =
        "Backend is unavailable";
    }
  }
}


/* 15. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {

  // Display all 33 subjects.
  renderSubjects();

  // Display welcome message.
  if (chatHistory && chatHistory.children.length === 0) {
    addMessage(
      "Welcome to Learn With Purpose! Select a subject and ask your learning question.",
      "bot"
    );
  }

  // Check backend connection.
  checkBackend();

});


/* =====================================================
   END OF LEARN WITH PURPOSE SCRIPT.JS
   ===================================================== */

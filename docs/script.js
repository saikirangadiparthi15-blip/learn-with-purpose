
/* ==========================================
   LEARN WITH PURPOSE
   Voice-First Educational Guidance Platform
   Languages: English, Telugu, Hindi
   ========================================== */

// 1. BACKEND CONNECTION
// Replace this URL after deploying your backend.
const BACKEND_URL = "https://YOUR-BACKEND-URL";

// 2. CONNECT HTML ELEMENTS
const language = document.getElementById("language");
const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const speakButton = document.getElementById("speakButton");
const question = document.getElementById("question");
const chatHistory = document.getElementById("chatHistory");
const status = document.getElementById("status");

// 3. WELCOME MESSAGES
const welcomeMessages = {
    "en-IN": "Hello! Welcome to Learn With Purpose. What would you like to understand today?",
    "te-IN": "నమస్కారం! Learn With Purpose కు స్వాగతం. ఈరోజు మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?",
    "hi-IN": "नमस्ते! Learn With Purpose में आपका स्वागत है। आज आप क्या समझना चाहते हैं?"
};

// 4. APPLICATION VARIABLES
let lastAnswer = "";
let recognition = null;

// 5. GET SELECTED LANGUAGE
function getLanguage() {
    return language ? language.value : "en-IN";
}

// 6. DISPLAY MESSAGE
function showMessage(message) {
    if (chatHistory) {
        chatHistory.textContent = message;
    }
}

// 7. UPDATE STATUS
function updateStatus(message) {
    if (status) {
        status.textContent = message;
    }
}

// 8. TEXT-TO-SPEECH
function speakText(message) {
    if (!("speechSynthesis" in window)) {
        updateStatus("Speech output is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = getLanguage();
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}

// 9. SHOW WELCOME MESSAGE
function showWelcome() {
    const message =
        welcomeMessages[getLanguage()] || welcomeMessages["en-IN"];

    showMessage(message);
    updateStatus("Ready");
}

// 10. SEND QUESTION TO BACKEND
async function askQuestion() {
    if (!question) {
        return;
    }

    const userQuestion = question.value.trim();

    if (!userQuestion) {
        showMessage("Please enter or speak a question.");
        return;
    }

    if (BACKEND_URL === "https://YOUR-BACKEND-URL") {
        showMessage(
            "Your question is ready. The backend URL has not been configured yet."
        );
        updateStatus("Backend URL required");
        return;
    }

    const selectedLanguage = getLanguage();

    updateStatus("Getting your answer...");

    if (sendButton) {
        sendButton.disabled = true;
    }

    try {
        const response = await fetch(
            BACKEND_URL + "/ask",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: userQuestion,
                    language: selectedLanguage
                })
            }
        );

        if (!response.ok) {
            throw new Error("Backend returned an error.");
        }

        const data = await response.json();

        lastAnswer =
            data.answer || "No answer was received from the backend.";

        showMessage(
            "You asked: " + userQuestion +
            "\n\nExplanation:\n" + lastAnswer
        );

        updateStatus("Answer received successfully.");

        question.value = "";

        speakText(lastAnswer);

    } catch (error) {
        showMessage(
            "Unable to connect to the backend.\n\n" +
            "Please check your internet connection and backend URL."
        );

        updateStatus("Connection failed.");
        console.error("Backend error:", error);

    } finally {
        if (sendButton) {
            sendButton.disabled = false;
        }
    }
}

// 11. SEND BUTTON
if (sendButton) {
    sendButton.addEventListener("click", askQuestion);
}

// 12. ENTER KEY SUPPORT
if (question) {
    question.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            askQuestion();
        }
    });
}

// 13. CHANGE LANGUAGE
if (language) {
    language.addEventListener("change", function() {
        showWelcome();
    });
}

// 14. SPEAK ANSWER BUTTON
if (speakButton) {
    speakButton.addEventListener("click", function() {
        if (lastAnswer) {
            speakText(lastAnswer);
        } else {
            showWelcome();
        }
    });
}

// 15. VOICE INPUT
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function() {
        updateStatus("Listening...");
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;

        if (question) {
            question.value = transcript;
        }

        updateStatus(
            "Speech recognized. Press Send to get your answer."
        );
    };

    recognition.onerror = function() {
        updateStatus(
            "Voice recognition failed. Please type your question."
        );
    };

    recognition.onend = function() {
        if (status && status.textContent === "Listening...") {
            updateStatus("Ready");
        }
    };

    if (micButton) {
        micButton.addEventListener("click", function() {
            try {
                recognition.lang = getLanguage();
                recognition.start();
            } catch (error) {
                updateStatus("Microphone is already active.");
            }
        });
    }

} else {
    updateStatus(
        "Voice recognition is not supported in this browser."
    );
}

// 16. TOPIC BUTTONS
document.querySelectorAll(".topic").forEach(function(button) {
    button.addEventListener("click", function() {
        if (question) {
            question.value =
                button.dataset.question || button.textContent.trim();

            askQuestion();
        }
    });
});

// 17. START APPLICATION
showWelcome();

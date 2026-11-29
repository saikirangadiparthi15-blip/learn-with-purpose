
/* =========================================================
   LEARN WITH PURPOSE
   Voice-First Educational Guidance Platform
   PART 1: CONFIGURATION, SUBJECTS AND HELPER FUNCTIONS
   ========================================================= */

// 1. HTML ELEMENTS

const language = document.getElementById("language");
const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const speakButton = document.getElementById("speakButton");
const question = document.getElementById("question");
const status = document.getElementById("status");
const chatHistory = document.getElementById("chatHistory");

// 2. BACKEND API URL

const API_URL = "https://learn-with-purpose-2.onrender.com/ask";

let lastAnswer = "";

// 3. ALL 33 SUBJECTS

const subjects = [
    {
        name: "Mathematics",
        keywords: ["math", "mathematics", "addition", "subtraction", "multiplication", "division", "algebra", "geometry", "calculus"],
        why: "Mathematics develops logical thinking and problem-solving skills.",
        uses: "Banking, shopping, construction, engineering, science and technology.",
        learn: "Start with arithmetic, understand formulas and solve practical problems."
    },
    {
        name: "Physics",
        keywords: ["physics", "force", "motion", "energy", "gravity", "electricity", "light", "sound"],
        why: "Physics helps us understand how the natural world works.",
        uses: "Vehicles, electricity, mobile phones, satellites and machines.",
        learn: "Understand concepts through experiments and real-life examples."
    },
    {
        name: "Chemistry",
        keywords: ["chemistry", "chemical", "atom", "molecule", "reaction", "acid", "base"],
        why: "Chemistry explains the materials and substances around us.",
        uses: "Medicines, food production, agriculture, batteries and industries.",
        learn: "Understand atoms, elements, compounds and chemical reactions."
    },
    {
        name: "Biology",
        keywords: ["biology", "human body", "plants", "animals", "cell", "living things"],
        why: "Biology helps us understand living organisms.",
        uses: "Medicine, healthcare, farming, biotechnology and environmental protection.",
        learn: "Study cells, organs, plants, animals and ecosystems."
    },
    {
        name: "Computer Science",
        keywords: ["computer science", "computer", "programming", "coding", "software", "algorithm"],
        why: "Computer Science teaches us how computers solve problems.",
        uses: "Software, websites, applications, automation and artificial intelligence.",
        learn: "Start with programming basics, algorithms and problem-solving."
    },
    {
        name: "English",
        keywords: ["english", "grammar", "speaking", "writing", "communication", "vocabulary"],
        why: "English helps us communicate ideas clearly.",
        uses: "Education, interviews, workplaces, business and international communication.",
        learn: "Practice grammar, reading, writing, listening and speaking daily."
    },
    {
        name: "History",
        keywords: ["history", "historical", "past", "freedom struggle", "civilization"],
        why: "History helps us understand past events and human development.",
        uses: "Cultures, societies, governments and historical decisions.",
        learn: "Study events chronologically and understand their causes and results."
    },
    {
        name: "Geography",
        keywords: ["geography", "earth", "continents", "oceans", "climate", "maps"],
        why: "Geography helps us understand the Earth and its environments.",
        uses: "Agriculture, transport, weather forecasting, urban planning and disaster management.",
        learn: "Study maps, locations, climate, landforms and natural resources."
    },
    {
        name: "Economics",
        keywords: ["economics", "economy", "demand", "supply", "money", "inflation"],
        why: "Economics explains how people use limited resources.",
        uses: "Banking, business, government planning and financial decisions.",
        learn: "Understand demand, supply, production, markets and money."
    },
    {
        name: "Statistics",
        keywords: ["statistics", "data", "mean", "median", "mode", "probability"],
        why: "Statistics helps us understand information using numbers.",
        uses: "Research, business, healthcare, sports and artificial intelligence.",
        learn: "Practice data collection, averages, graphs and probability."
    },
    {
        name: "Psychology",
        keywords: ["psychology", "human behavior", "mind", "memory", "emotions"],
        why: "Psychology helps us understand human thoughts, feelings and behaviour.",
        uses: "Education, counselling, workplaces and research.",
        learn: "Study memory, learning, emotions and human behaviour."
    },
    {
        name: "Sociology",
        keywords: ["sociology", "society", "social", "culture", "community"],
        why: "Sociology explains how people interact in society.",
        uses: "Social research, education, public policy and community development.",
        learn: "Study families, communities, cultures and social institutions."
    },
    {
        name: "Political Science",
        keywords: ["political science", "politics", "government", "democracy", "election"],
        why: "Political Science helps us understand governments and political systems.",
        uses: "Public administration, law, policy-making and international relations.",
        learn: "Understand government systems, elections, constitutions and political ideas."
    },
    {
        name: "Civics",
        keywords: ["civics", "citizen", "citizenship", "rights", "duties"],
        why: "Civics teaches us about citizens, rights and responsibilities.",
        uses: "Responsible participation in society and democracy.",
        learn: "Study fundamental rights, duties, laws and public institutions."
    },
    {
        name: "Environmental Science",
        keywords: ["environment", "environmental science", "pollution", "ecosystem", "climate change"],
        why: "Environmental Science helps us understand and protect nature.",
        uses: "Waste management, conservation, pollution control and sustainability.",
        learn: "Study ecosystems, biodiversity, pollution and conservation."
    },
    {
        name: "Commerce",
        keywords: ["commerce", "trade", "business", "buying", "selling"],
        why: "Commerce explains how goods and services move between people and businesses.",
        uses: "Trade, banking, marketing, transport and business management.",
        learn: "Understand trade, markets, business activities and financial systems."
    },
    {
        name: "Accountancy",
        keywords: ["accountancy", "accounting", "accounts", "balance sheet", "profit", "loss"],
        why: "Accountancy teaches us to record and understand financial transactions.",
        uses: "Companies, banks, shops, government offices and personal finance.",
        learn: "Practice journal entries, ledgers, trial balances and financial statements."
    },
    {
        name: "Business Studies",
        keywords: ["business studies", "management", "entrepreneur", "entrepreneurship"],
        why: "Business Studies explains how organisations are created and managed.",
        uses: "Startups, companies, marketing and business management.",
        learn: "Study planning, organising, leadership, marketing and business operations."
    },
    {
        name: "Agriculture",
        keywords: ["agriculture", "farming", "crops", "soil", "irrigation"],
        why: "Agriculture teaches us how food and useful crops are produced.",
        uses: "Farming, food production, irrigation and agricultural technology.",
        learn: "Understand soil, seeds, crop production, irrigation and modern farming."
    },
    {
        name: "Artificial Intelligence",
        keywords: ["artificial intelligence", "ai", "machine learning", "generative ai", "chatgpt"],
        why: "Artificial Intelligence teaches computers to perform tasks requiring human-like intelligence.",
        uses: "Education, healthcare, banking, robotics and language tools.",
        learn: "Start with AI basics, Python, data and machine learning."
    },
    {
        name: "Cybersecurity",
        keywords: ["cybersecurity", "cyber security", "hacking", "online safety", "network security"],
        why: "Cybersecurity teaches us how to protect computers, networks and information.",
        uses: "Banks, companies, government systems and online services.",
        learn: "Study computer networks, operating systems and safe security practices."
    },
    {
        name: "Data Science",
        keywords: ["data science", "data analysis", "data scientist", "big data"],
        why: "Data Science helps us find useful information from large amounts of data.",
        uses: "Business decisions, healthcare, research and technology.",
        learn: "Learn Python, statistics, data analysis and data visualisation."
    },
    {
        name: "Electrical Engineering",
        keywords: ["electrical engineering", "electrical", "circuits", "power systems"],
        why: "Electrical Engineering teaches us how electrical energy is generated and used.",
        uses: "Power stations, buildings, motors and electrical equipment.",
        learn: "Study circuits, voltage, current, power and electrical machines."
    },
    {
        name: "Electronics Engineering",
        keywords: ["electronics engineering", "electronics", "transistor", "semiconductor", "microcontroller"],
        why: "Electronics Engineering explains how electronic devices and circuits work.",
        uses: "Mobile phones, computers, communication systems and embedded devices.",
        learn: "Study electronic components, circuits, digital systems and microcontrollers."
    },
    {
        name: "Mechanical Engineering",
        keywords: ["mechanical engineering", "mechanical", "machines", "engine", "thermodynamics"],
        why: "Mechanical Engineering teaches us how machines and mechanical systems work.",
        uses: "Vehicles, manufacturing, robotics and industrial machines.",
        learn: "Study mechanics, thermodynamics, materials and machine design."
    },
    {
        name: "Civil Engineering",
        keywords: ["civil engineering", "civil", "buildings", "bridges", "construction"],
        why: "Civil Engineering teaches us how infrastructure is planned and constructed.",
        uses: "Roads, bridges, buildings, dams and water systems.",
        learn: "Study engineering drawing, construction materials, structures and surveying."
    },
    {
        name: "Web Development",
        keywords: ["web development", "website", "html", "css", "javascript", "frontend", "backend"],
        why: "Web Development teaches us how to create websites and web applications.",
        uses: "Online shopping, education platforms, business websites and web services.",
        learn: "Start with HTML, CSS and JavaScript, then learn backend development."
    },
    {
        name: "Cloud Computing",
        keywords: ["cloud computing", "cloud", "aws", "azure", "server", "hosting"],
        why: "Cloud Computing teaches us how computing services are provided over the internet.",
        uses: "Online storage, websites, applications and business systems.",
        learn: "Understand servers, storage, networking and cloud platforms."
    },
    {
        name: "Robotics",
        keywords: ["robotics", "robot", "automation", "sensors", "actuators"],
        why: "Robotics combines engineering and programming to create machines.",
        uses: "Factories, healthcare, agriculture, research and space exploration.",
        learn: "Study electronics, programming, sensors and mechanical systems."
    },
    {
        name: "Number System",
        keywords: ["number system", "binary", "decimal", "octal", "hexadecimal"],
        why: "Number systems help us represent numbers in different ways.",
        uses: "Computer memory, digital electronics and programming.",
        learn: "Practice decimal, binary, octal and hexadecimal conversions."
    },
    {
        name: "Logical Reasoning",
        keywords: ["logical reasoning", "reasoning", "logic", "puzzles", "patterns"],
        why: "Logical Reasoning develops clear thinking and problem-solving ability.",
        uses: "Programming, competitive exams, decision-making and daily life.",
        learn: "Practice patterns, puzzles, sequences and logical questions."
    },
    {
        name: "Quantitative Aptitude",
        keywords: ["quantitative aptitude", "aptitude", "percentage", "ratio", "profit and loss"],
        why: "Quantitative Aptitude develops the ability to solve numerical problems.",
        uses: "Competitive exams, banking, business and everyday calculations.",
        learn: "Practice arithmetic, percentages, ratios, averages and time-based problems."
    },
    {
        name: "Indian Polity",
        keywords: ["indian polity", "indian constitution", "constitution of india", "parliament", "fundamental rights"],
        why: "Indian Polity helps us understand India's Constitution and government.",
        uses: "Citizenship, laws, elections and public administration.",
        learn: "Study the Constitution, Parliament, President, courts and fundamental rights."
    }
];

// 4. GET SELECTED LANGUAGE

function getLanguage() {
    return language?.value || "en-IN";
}

// 5. DISPLAY MESSAGE

function showMessage(message) {
    if (chatHistory) {
        chatHistory.textContent = message;
    }
}

// 6. DISPLAY STATUS

function showStatus(message) {
    if (status) {
        status.textContent = message;
    }
}

// 7. SPEAK ANSWER

function speakText(text) {
    if (!("speechSynthesis" in window)) {
        showStatus("Speech output is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = getLanguage();
    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// 8. FIND MATCHING SUBJECT

function findSubject(userQuestion) {
    const searchText = userQuestion.toLowerCase();

    return subjects.find(subject =>
        subject.keywords.some(keyword =>
            searchText.includes(keyword.toLowerCase())
        )
    ) || null;
}

// 9. BACKUP EXPLANATION

function createBackupAnswer(subject) {
    const labels = {
        "en-IN": {
            why: "Why should you learn it?",
            uses: "Real-life applications",
            learn: "How to start learning",
            note: "AI is temporarily unavailable. This is a saved backup explanation."
        },
        "te-IN": {
            why: "దీన్ని ఎందుకు నేర్చుకోవాలి?",
            uses: "నిజ జీవితంలో ఉపయోగాలు",
            learn: "ఎలా నేర్చుకోవడం ప్రారంభించాలి?",
            note: "AI ప్రస్తుతం అందుబాటులో లేదు. ఇది సేవ్ చేసిన వివరణ."
        },
        "hi-IN": {
            why: "इसे क्यों सीखना चाहिए?",
            uses: "वास्तविक जीवन में उपयोग",
            learn: "सीखना कैसे शुरू करें?",
            note: "AI अभी उपलब्ध नहीं है। यह सुरक्षित रखा गया स्पष्टीकरण है।"
        }
    };

    const words = labels[getLanguage()] || labels["en-IN"];

    return (
        "SUBJECT: " + subject.name +
        "\n\n" + words.why +
        "\n" + subject.why +
        "\n\n" + words.uses +
        "\n" + subject.uses +
        "\n\n" + words.learn +
        "\n" + subject.learn +
        "\n\n" + words.note
    );
}

/* =========================================================
   LEARN WITH PURPOSE
   PART 2: BACKEND, AI, VOICE AND EVENT HANDLERS
   ========================================================= */

// 10. ASK QUESTION TO BACKEND

async function askQuestion() {

    if (!question) return;

    const userQuestion = question.value.trim();
    const selectedLanguage = getLanguage();

    if (!userQuestion) {
        showMessage("Please enter or speak a question.");
        showStatus("Waiting for your question.");
        return;
    }

    showMessage(
        "YOUR QUESTION:\n" + userQuestion +
        "\n\nThinking... Please wait."
    );

    showStatus("Connecting to Learn With Purpose AI...");

    if (sendButton) {
        sendButton.disabled = true;
    }

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: userQuestion,
                language: selectedLanguage
            })
        });

        if (!response.ok) {
            throw new Error(
                "Backend error: HTTP " + response.status
            );
        }

        const data = await response.json();

        // Accept only an actual AI answer.
        if (
            data &&
            data.status === "success" &&
            typeof data.answer === "string" &&
            data.answer.trim() !== ""
        ) {

            lastAnswer = data.answer.trim();

            showMessage(
                "YOUR QUESTION:\n" + userQuestion +
                "\n\nLEARN WITH PURPOSE AI:\n\n" +
                lastAnswer
            );

            showStatus("AI answer received successfully.");

            speakText(lastAnswer);

            question.value = "";

        } else {

            throw new Error(
                data?.message || "Valid AI answer was not received."
            );
        }

    } catch (error) {

        console.error("AI connection problem:", error);

        const matchedSubject = findSubject(userQuestion);

        if (matchedSubject) {

            lastAnswer = createBackupAnswer(matchedSubject);

            showMessage(
                "YOUR QUESTION:\n" + userQuestion +
                "\n\nBACKUP EXPLANATION:\n\n" +
                lastAnswer
            );

            showStatus(
                "Showing saved subject information. AI connection needs checking."
            );

            speakText(lastAnswer);

        } else {

            const messages = {
                "en-IN": "The AI service is temporarily unavailable. Please check your internet connection or try again later.",
                "te-IN": "AI సేవ ప్రస్తుతం అందుబాటులో లేదు. దయచేసి ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
                "hi-IN": "AI सेवा अभी उपलब्ध नहीं है। कृपया इंटरनेट कनेक्शन जाँचें और बाद में फिर से प्रयास करें।"
            };

            lastAnswer =
                messages[selectedLanguage] || messages["en-IN"];

            showMessage(lastAnswer);

            showStatus("AI connection unavailable.");

            speakText(lastAnswer);
        }

    } finally {

        if (sendButton) {
            sendButton.disabled = false;
        }
    }
}


// 11. MICROPHONE VOICE INPUT

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function () {

        showStatus("Listening... Please speak your question.");

        if (micButton) {
            micButton.textContent = "Listening...";
        }
    };

    recognition.onresult = function (event) {

        const transcript =
            event.results[0][0].transcript;

        if (question) {
            question.value = transcript;
        }

        showStatus(
            "Voice captured. Press Send to get your answer."
        );
    };

    recognition.onerror = function (event) {

        console.error("Microphone error:", event.error);

        showStatus(
            "Microphone problem. Please try again or type your question."
        );
    };

    recognition.onend = function () {

        if (micButton) {
            micButton.textContent = "🎤 Speak";
        }
    };

} else {

    showStatus(
        "Voice input is not supported in this browser. You can type your question."
    );
}


// 12. START MICROPHONE

function startListening() {

    if (!recognition) {

        showStatus(
            "Please use a browser that supports voice recognition."
        );

        return;
    }

    recognition.lang = getLanguage();

    try {

        recognition.start();

    } catch (error) {

        console.error("Recognition start error:", error);

        showStatus(
            "Microphone is already active. Please try again."
        );
    }
}


// 13. SEND BUTTON

if (sendButton) {

    sendButton.addEventListener("click", function () {

        askQuestion();

    });
}


// 14. ENTER KEY TO SEND QUESTION

if (question) {

    question.addEventListener("keydown", function (event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            askQuestion();
        }

    });
}


// 15. MICROPHONE BUTTON

if (micButton) {

    micButton.addEventListener("click", function () {

        startListening();

    });
}


// 16. SPEAK BUTTON

if (speakButton) {

    speakButton.addEventListener("click", function () {

        if (lastAnswer) {

            speakText(lastAnswer);

        } else {

            showStatus("Please ask a question first.");

        }

    });
}


// 17. SUBJECT BUTTONS

const topicButtons =
    document.querySelectorAll(".topic");

topicButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const topicQuestion =
            button.getAttribute("data-question") ||
            button.textContent.trim();

        if (question) {

            question.value =
                "Explain " + topicQuestion +
                ". Why should students learn it, " +
                "what are its real-life applications, " +
                "and how can I start learning it?";

            askQuestion();
        }

    });

});


// 18. CHANGE LANGUAGE

if (language) {

    language.addEventListener("change", function () {

        if (recognition) {

            recognition.lang = getLanguage();

        }

        const languageNames = {
            "en-IN": "English",
            "te-IN": "Telugu",
            "hi-IN": "Hindi"
        };

        showStatus(
            "Selected language: " +
            (languageNames[getLanguage()] || "English")
        );

    });

}


// 19. STOP SPEECH WHEN PAGE IS CLOSED

window.addEventListener("beforeunload", function () {

    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

    }

    if (recognition) {

        recognition.abort();

    }

});


// 20. WELCOME MESSAGE

showMessage(
    "Welcome to Learn With Purpose!\n\n" +

    "Choose a subject, type your question, " +
    "or use the microphone.\n\n" +

    "Learn why subjects matter and how " +
    "they are used in real life."
);

showStatus(
    "Learn With Purpose is ready. " +
    "Select a language and ask a question."
);

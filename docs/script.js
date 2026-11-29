
/* ==================================================
   LEARN WITH PURPOSE
   Voice-First Educational Guidance Platform
   Languages: English, Telugu, Hindi
   ================================================== */

// 1. CONNECT HTML ELEMENTS

const language = document.getElementById("language");
const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const speakButton = document.getElementById("speakButton");

const question = document.getElementById("question");
const chatHistory = document.getElementById("chatHistory");
const status = document.getElementById("status");


// 2. WELCOME MESSAGES

const welcomeMessages = {
    "en-IN": "Hello! Welcome to your learning guide. What would you like to understand today?",
    "te-IN": "హలో! మీ లెర్నింగ్ గైడ్‌కు స్వాగతం. ఈరోజు మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?",
    "hi-IN": "नमस्ते! आपके लर्निंग गाइड में स्वागत है। आज आप क्या समझना चाहते हैं?"
};


// 3. ACADEMIC SUBJECT DATABASE

const subjects = [

    {
        name: "Mathematics",
        keywords: ["mathematics", "math", "algebra", "calculus", "గణితం", "गणित"],
        answers: {
            "en-IN": "Mathematics helps us calculate money, measure distances, manage budgets and solve problems. It is used in engineering, banking, data science and artificial intelligence.",
            "te-IN": "గణితం డబ్బు లెక్కించడం, దూరాలను కొలవడం, బడ్జెట్ నిర్వహించడం మరియు సమస్యలను పరిష్కరించడంలో సహాయపడుతుంది. ఇది ఇంజనీరింగ్, బ్యాంకింగ్ మరియు సాంకేతికతలో ఉపయోగపడుతుంది.",
            "hi-IN": "गणित हमें पैसे की गणना, दूरी मापने, बजट बनाने और समस्याओं को हल करने में मदद करता है। इसका उपयोग इंजीनियरिंग, बैंकिंग और तकनीक में होता है।"
        }
    },

    {
        name: "Physics",
        keywords: ["physics", "electricity", "motion", "force", "భౌతికశాస్త్రం", "भौतिक विज्ञान"],
        answers: {
            "en-IN": "Physics explains energy, motion, electricity, light and forces. It is used in engineering, robotics, automobiles, electronics and space technology.",
            "te-IN": "భౌతికశాస్త్రం శక్తి, చలనం, విద్యుత్, కాంతి మరియు బలాలను వివరిస్తుంది. ఇది ఇంజనీరింగ్, రోబోటిక్స్ మరియు ఎలక్ట్రానిక్స్‌లో ఉపయోగపడుతుంది.",
            "hi-IN": "भौतिक विज्ञान ऊर्जा, गति, बिजली, प्रकाश और बल को समझाता है। इसका उपयोग इंजीनियरिंग, रोबोटिक्स और इलेक्ट्रॉनिक्स में होता है।"
        }
    },

    {
        name: "Chemistry",
        keywords: ["chemistry", "chemical reaction", "chemical", "రసాయనశాస్త్రం", "रसायन विज्ञान"],
        answers: {
            "en-IN": "Chemistry studies substances and their reactions. It is useful in medicines, agriculture, batteries, food production and material development.",
            "te-IN": "రసాయనశాస్త్రం పదార్థాలు మరియు వాటి రసాయన చర్యలను అధ్యయనం చేస్తుంది. ఇది మందులు, వ్యవసాయం మరియు బ్యాటరీల తయారీలో ఉపయోగపడుతుంది.",
            "hi-IN": "रसायन विज्ञान पदार्थों और उनकी अभिक्रियाओं का अध्ययन करता है। इसका उपयोग दवाओं, कृषि और बैटरी बनाने में होता है।"
        }
    },

    {
        name: "Biology",
        keywords: ["biology", "human body", "plants", "cells", "జీవశాస్త్రం", "जीव विज्ञान"],
        answers: {
            "en-IN": "Biology studies living organisms, cells, plants, animals and the human body. It connects to medicine, biotechnology, agriculture and environmental science.",
            "te-IN": "జీవశాస్త్రం జీవులు, కణాలు, మొక్కలు, జంతువులు మరియు మానవ శరీరాన్ని అధ్యయనం చేస్తుంది. ఇది వైద్యం మరియు బయోటెక్నాలజీలో ఉపయోగపడుతుంది.",
            "hi-IN": "जीव विज्ञान जीवों, कोशिकाओं, पौधों, जानवरों और मानव शरीर का अध्ययन करता है। इसका संबंध चिकित्सा और जैव प्रौद्योगिकी से है।"
        }
    },

    {
        name: "Computer Science",
        keywords: ["computer science", "computer", "programming", "coding", "software", "కంప్యూటర్ సైన్స్", "प्रोग्रामिंग"],
        answers: {
            "en-IN": "Computer Science teaches us how computers process information. Programming helps us build websites, applications, software, games and AI systems.",
            "te-IN": "కంప్యూటర్ సైన్స్ కంప్యూటర్లు సమాచారాన్ని ఎలా ప్రాసెస్ చేస్తాయో నేర్పుతుంది. ప్రోగ్రామింగ్‌తో వెబ్‌సైట్లు, యాప్‌లు మరియు సాఫ్ట్‌వేర్ తయారు చేయవచ్చు.",
            "hi-IN": "कंप्यूटर विज्ञान हमें सिखाता है कि कंप्यूटर जानकारी को कैसे संसाधित करते हैं। प्रोग्रामिंग से वेबसाइट, ऐप और सॉफ्टवेयर बनाए जा सकते हैं।"
        }
    },

    {
        name: "English",
        keywords: ["english", "english grammar", "communication skills", "writing skills", "ఇంగ్లీష్", "अंग्रेज़ी"],
        answers: {
            "en-IN": "English improves communication, reading, writing and presentation skills. It is useful in education, interviews, teamwork and international careers.",
            "te-IN": "ఆంగ్ల భాష కమ్యూనికేషన్, చదవడం, రాయడం మరియు మాట్లాడే నైపుణ్యాలను మెరుగుపరుస్తుంది.",
            "hi-IN": "अंग्रेज़ी भाषा संचार, पढ़ने, लिखने और प्रस्तुति कौशल को बेहतर बनाती है।"
        }
    },

    {
        name: "History",
        keywords: ["history", "historical events", "చరిత్ర", "इतिहास"],
        answers: {
            "en-IN": "History helps us understand past events, civilizations, cultures and societies. It teaches us how the past influences our present.",
            "te-IN": "చరిత్ర గత సంఘటనలు, నాగరికతలు, సంస్కృతులు మరియు సమాజాల గురించి తెలియజేస్తుంది.",
            "hi-IN": "इतिहास हमें पिछली घटनाओं, सभ्यताओं और संस्कृतियों को समझने में मदद करता है।"
        }
    },

    {
        name: "Geography",
        keywords: ["geography", "climate", "earth", "rivers", "భూగోళశాస్త్రం", "भूगोल"],
        answers: {
            "en-IN": "Geography explains Earth, climate, rivers, mountains and natural resources. It is useful in agriculture, urban planning and environmental protection.",
            "te-IN": "భూగోళశాస్త్రం భూమి, వాతావరణం, నదులు, పర్వతాలు మరియు సహజ వనరులను వివరిస్తుంది.",
            "hi-IN": "भूगोल पृथ्वी, जलवायु, नदियों, पहाड़ों और प्राकृतिक संसाधनों को समझाता है।"
        }
    },

    {
        name: "Economics",
        keywords: ["economics", "economy", "budget", "ఆర్థికశాస్త్రం", "अर्थशास्त्र"],
        answers: {
            "en-IN": "Economics explains how people use money and resources. It helps us understand markets, businesses, budgets, employment and national development.",
            "te-IN": "ఆర్థికశాస్త్రం డబ్బు మరియు వనరులను ప్రజలు ఎలా ఉపయోగిస్తారో వివరిస్తుంది.",
            "hi-IN": "अर्थशास्त्र समझाता है कि लोग पैसे और संसाधनों का उपयोग कैसे करते हैं।"
        }
    },

    {
        name: "Statistics",
        keywords: ["statistics", "data analysis", "గణాంకశాస్త్రం", "सांख्यिकी"],
        answers: {
            "en-IN": "Statistics helps us collect, analyse and understand data. It is used in business, healthcare, research, sports and artificial intelligence.",
            "te-IN": "గణాంకశాస్త్రం డేటాను సేకరించడం, విశ్లేషించడం మరియు అర్థం చేసుకోవడంలో సహాయపడుతుంది.",
            "hi-IN": "सांख्यिकी हमें डेटा एकत्र करने, उसका विश्लेषण करने और समझने में मदद करती है।"
        }
    },

    {
        name: "Psychology",
        keywords: ["psychology", "human behaviour", "మనస్తత్వశాస్త్రం", "मनोविज्ञान"],
        answers: {
            "en-IN": "Psychology studies human behaviour, emotions and thinking. It is useful in education, healthcare, counselling and workplace management.",
            "te-IN": "మనస్తత్వశాస్త్రం మానవ ప్రవర్తన, భావోద్వేగాలు మరియు ఆలోచనలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "मनोविज्ञान मानव व्यवहार, भावनाओं और सोच का अध्ययन करता है।"
        }
    },

    {
        name: "Sociology",
        keywords: ["sociology", "society", "సామాజిక శాస్త్రం", "समाजशास्त्र"],
        answers: {
            "en-IN": "Sociology studies society, social relationships, communities and human interactions. It helps us understand social problems and social development.",
            "te-IN": "సామాజిక శాస్త్రం సమాజం, సంబంధాలు మరియు మానవ పరస్పర చర్యలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "समाजशास्त्र समाज, सामाजिक संबंधों और मानवीय व्यवहार का अध्ययन करता है।"
        }
    },

    {
        name: "Political Science",
        keywords: ["political science", "politics", "రాజకీయ శాస్త్రం", "राजनीति विज्ञान"],
        answers: {
            "en-IN": "Political Science studies governments, political systems, democracy and public policies. It helps us understand how countries are governed.",
            "te-IN": "రాజకీయ శాస్త్రం ప్రభుత్వాలు, ప్రజాస్వామ్యం మరియు ప్రజా విధానాలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "राजनीति विज्ञान सरकार, लोकतंत्र और सार्वजनिक नीतियों का अध्ययन करता है।"
        }
    },

    {
        name: "Civics",
        keywords: ["civics", "citizenship", "పౌరశాస్త్రం", "नागरिक शास्त्र"],
        answers: {
            "en-IN": "Civics teaches us about citizenship, rights, duties, government and democracy. It helps us become responsible citizens.",
            "te-IN": "పౌరశాస్త్రం పౌరుల హక్కులు, బాధ్యతలు, ప్రభుత్వం మరియు ప్రజాస్వామ్యం గురించి నేర్పుతుంది.",
            "hi-IN": "नागरिक शास्त्र हमें नागरिकों के अधिकारों, कर्तव्यों, सरकार और लोकतंत्र के बारे में सिखाता है।"
        }
    },

    {
        name: "Environmental Science",
        keywords: ["environmental science", "environment", "pollution", "పర్యావరణ శాస్త్రం", "पर्यावरण विज्ञान"],
        answers: {
            "en-IN": "Environmental Science studies nature, pollution, ecosystems and conservation. It helps us protect natural resources and develop sustainable solutions.",
            "te-IN": "పర్యావరణ శాస్త్రం ప్రకృతి, కాలుష్యం, పర్యావరణ వ్యవస్థలు మరియు సంరక్షణ గురించి వివరిస్తుంది.",
            "hi-IN": "पर्यावरण विज्ञान प्रकृति, प्रदूषण, पारिस्थितिकी और संरक्षण का अध्ययन करता है।"
        }
    },

    {
        name: "Commerce",
        keywords: ["commerce", "trade", "వాణిజ్యం", "वाणिज्य"],
        answers: {
            "en-IN": "Commerce studies trade, business activities and the exchange of goods and services. It connects to banking, marketing and entrepreneurship.",
            "te-IN": "వాణిజ్యం వ్యాపారం, వస్తువులు మరియు సేవల మార్పిడి గురించి అధ్యయనం చేస్తుంది.",
            "hi-IN": "वाणिज्य व्यापार, वस्तुओं और सेवाओं के आदान-प्रदान का अध्ययन करता है।"
        }
    },

    {
        name: "Accountancy",
        keywords: ["accountancy", "accounting", "accounts", "ఖాతాల నిర్వహణ", "लेखांकन"],
        answers: {
            "en-IN": "Accountancy records and analyses financial transactions. It is useful in business, banking, taxation and financial management.",
            "te-IN": "అకౌంటెన్సీ ఆర్థిక లావాదేవీలను నమోదు చేసి విశ్లేషిస్తుంది.",
            "hi-IN": "लेखांकन वित्तीय लेन-देन को दर्ज करने और उनका विश्लेषण करने में मदद करता है।"
        }
    },

    {
        name: "Business Studies",
        keywords: ["business studies", "business management", "వ్యాపార అధ్యయనాలు", "व्यवसाय अध्ययन"],
        answers: {
            "en-IN": "Business Studies teaches management, marketing, planning and entrepreneurship. It helps students understand how organisations operate.",
            "te-IN": "బిజినెస్ స్టడీస్ నిర్వహణ, మార్కెటింగ్, ప్రణాళిక మరియు వ్యాపార ప్రారంభం గురించి నేర్పుతుంది.",
            "hi-IN": "व्यवसाय अध्ययन प्रबंधन, विपणन, योजना और उद्यमिता के बारे में सिखाता है।"
        }
    },

    {
        name: "Agriculture",
        keywords: ["agriculture", "farming", "crops", "వ్యవసాయం", "कृषि"],
        answers: {
            "en-IN": "Agriculture teaches us about farming, crops, soil and irrigation. It connects to agricultural engineering, biotechnology, food technology and rural development.",
            "te-IN": "వ్యవసాయ శాస్త్రం పంటలు, నేల, నీటిపారుదల మరియు వ్యవసాయ పద్ధతులను అర్థం చేసుకోవడానికి సహాయపడుతుంది.",
            "hi-IN": "कृषि विज्ञान हमें फसल, मिट्टी, सिंचाई और खेती की तकनीकों के बारे में सिखाता है।"
        }
    },

    {
        name: "Artificial Intelligence",
        keywords: ["artificial intelligence", "machine learning", "deep learning", "కృత్రిమ మేధస్సు", "कृत्रिम बुद्धिमत्ता"],
        answers: {
            "en-IN": "Artificial Intelligence enables computers to perform tasks such as understanding language, recognising images and making predictions. It is used in healthcare, education and robotics.",
            "te-IN": "కృత్రిమ మేధస్సు కంప్యూటర్లకు భాషను అర్థం చేసుకోవడం, చిత్రాలను గుర్తించడం మరియు అంచనాలు వేయడం వంటి పనుల్లో సహాయపడుతుంది.",
            "hi-IN": "कृत्रिम बुद्धिमत्ता कंप्यूटर को भाषा समझने, तस्वीरें पहचानने और अनुमान लगाने में मदद करती है।"
        }
    },

    {
        name: "Cybersecurity",
        keywords: ["cybersecurity", "cyber security", "network security", "సైబర్ సెక్యూరిటీ", "साइबर सुरक्षा"],
        answers: {
            "en-IN": "Cybersecurity protects computers, networks and information from digital attacks. It is important in banking, government, business and digital services.",
            "te-IN": "సైబర్ సెక్యూరిటీ కంప్యూటర్లు, నెట్‌వర్క్‌లు మరియు సమాచారాన్ని డిజిటల్ దాడుల నుండి రక్షిస్తుంది.",
            "hi-IN": "साइबर सुरक्षा कंप्यूटर, नेटवर्क और जानकारी को डिजिटल हमलों से बचाती है।"
        }
    },

    {
        name: "Data Science",
        keywords: ["data science", "data scientist", "డేటా సైన్స్", "डेटा साइंस"],
        answers: {
            "en-IN": "Data Science uses mathematics, statistics and programming to understand data and discover useful patterns. It is used in healthcare, business and technology.",
            "te-IN": "డేటా సైన్స్ గణితం, గణాంకాలు మరియు ప్రోగ్రామింగ్ ఉపయోగించి డేటాను విశ్లేషిస్తుంది.",
            "hi-IN": "डेटा साइंस गणित, सांख्यिकी और प्रोग्रामिंग की मदद से डेटा का विश्लेषण करता है।"
        }
    },

    {
        name: "Electrical Engineering",
        keywords: ["electrical engineering", "electric circuits", "electrical machines", "ఎలక్ట్రికల్ ఇంజనీరింగ్"],
        answers: {
            "en-IN": "Electrical Engineering studies electricity, circuits, motors and power systems. It is used in power stations, electric vehicles and industrial machines.",
            "te-IN": "ఎలక్ట్రికల్ ఇంజనీరింగ్ విద్యుత్, సర్క్యూట్లు, మోటార్లు మరియు విద్యుత్ వ్యవస్థలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "इलेक्ट्रिकल इंजीनियरिंग बिजली, सर्किट, मोटर और पावर सिस्टम का अध्ययन करती है।"
        }
    },

    {
        name: "Electronics Engineering",
        keywords: ["electronics engineering", "electronics", "electronic circuits", "ఎలక్ట్రానిక్స్"],
        answers: {
            "en-IN": "Electronics Engineering studies electronic circuits, semiconductors, sensors and communication systems. It is used in smartphones, computers and medical devices.",
            "te-IN": "ఎలక్ట్రానిక్స్ ఇంజనీరింగ్ సర్క్యూట్లు, సెమీకండక్టర్లు, సెన్సార్లు మరియు కమ్యూనికేషన్ వ్యవస్థలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "इलेक्ट्रॉनिक्स इंजीनियरिंग सर्किट, सेमीकंडक्टर, सेंसर और संचार प्रणालियों का अध्ययन करती है।"
        }
    },

    {
        name: "Mechanical Engineering",
        keywords: ["mechanical engineering", "thermodynamics", "mechanical machines"],
        answers: {
            "en-IN": "Mechanical Engineering deals with machines, motion, engines and manufacturing. It is used in automobiles, robotics, aircraft and industrial equipment.",
            "te-IN": "మెకానికల్ ఇంజనీరింగ్ యంత్రాలు, ఇంజిన్లు మరియు తయారీ ప్రక్రియలను అధ్యయనం చేస్తుంది.",
            "hi-IN": "मैकेनिकल इंजीनियरिंग मशीनों, इंजनों और निर्माण प्रक्रियाओं का अध्ययन करती है।"
        }
    },

    {
        name: "Civil Engineering",
        keywords: ["civil engineering", "construction engineering", "structural engineering"],
        answers: {
            "en-IN": "Civil Engineering focuses on buildings, roads, bridges, dams and infrastructure. It uses mathematics, physics and engineering design.",
            "te-IN": "సివిల్ ఇంజనీరింగ్ భవనాలు, రహదారులు, వంతెనలు మరియు ఆనకట్టల నిర్మాణంపై దృష్టి పెడుతుంది.",
            "hi-IN": "सिविल इंजीनियरिंग इमारतों, सड़कों, पुलों और बांधों के निर्माण से संबंधित है।"
        }
    },

    {
        name: "Web Development",
        keywords: ["web development", "html", "css", "javascript", "web design"],
        answers: {
            "en-IN": "Web Development teaches us how to create websites using HTML, CSS and JavaScript. It is useful for building educational platforms, business websites and online services.",
            "te-IN": "వెబ్ డెవలప్‌మెంట్ ద్వారా HTML, CSS మరియు JavaScript ఉపయోగించి వెబ్‌సైట్లు తయారు చేయవచ్చు.",
            "hi-IN": "वेब डेवलपमेंट में HTML, CSS और JavaScript से वेबसाइट बनाई जाती हैं।"
        }
    },

    {
        name: "Cloud Computing",
        keywords: ["cloud computing", "cloud storage", "cloud services"],
        answers: {
            "en-IN": "Cloud Computing allows us to store data and use computing services over the internet. It is used by businesses, applications and online platforms.",
            "te-IN": "క్లౌడ్ కంప్యూటింగ్ ద్వారా ఇంటర్నెట్ సహాయంతో డేటాను నిల్వ చేయవచ్చు మరియు కంప్యూటింగ్ సేవలను ఉపయోగించవచ్చు.",
            "hi-IN": "क्लाउड कंप्यूटिंग इंटरनेट के माध्यम से डेटा संग्रह और कंप्यूटिंग सेवाओं का उपयोग करने की सुविधा देता है।"
        }
    },

    {
        name: "Robotics",
        keywords: ["robotics", "robot", "రోబోటిక్స్", "रोबोटिक्स"],
        answers: {
            "en-IN": "Robotics combines programming, electronics and mechanical engineering to design and control robots. It is used in manufacturing, healthcare and space exploration.",
            "te-IN": "రోబోటిక్స్ ప్రోగ్రామింగ్, ఎలక్ట్రానిక్స్ మరియు మెకానికల్ ఇంజనీరింగ్‌ను కలిపి రోబోలను తయారు చేయడంలో సహాయపడుతుంది.",
            "hi-IN": "रोबोटिक्स प्रोग्रामिंग, इलेक्ट्रॉनिक्स और मैकेनिकल इंजीनियरिंग को जोड़कर रोबोट बनाने में मदद करती है।"
        }
    },

    {
        name: "Number System",
        keywords: ["number system", "number series", "divisibility rules", "సంఖ్యా వ్యవస్థ", "संख्या प्रणाली"],
        answers: {
            "en-IN": "Number System is important in mathematics and competitive examinations. It covers integers, fractions, factors, multiples and divisibility rules.",
            "te-IN": "నంబర్ సిస్టమ్ గణితం మరియు పోటీ పరీక్షల్లో ముఖ్యమైన అంశం. ఇందులో పూర్ణాంకాలు, భిన్నాలు, గుణిజాలు మరియు భాగహార నియమాలు ఉంటాయి.",
            "hi-IN": "संख्या प्रणाली गणित और प्रतियोगी परीक्षाओं का महत्वपूर्ण विषय है। इसमें पूर्णांक, भिन्न, गुणनखंड और विभाज्यता के नियम शामिल हैं।"
        }
    },

    {
        name: "Logical Reasoning",
        keywords: ["logical reasoning", "reasoning", "analytical reasoning", "తార్కిక ఆలోచన", "तार्किक क्षमता"],
        answers: {
            "en-IN": "Logical Reasoning develops problem-solving and analytical thinking. It is useful in banking, SSC, RRB and other competitive examinations.",
            "te-IN": "లాజికల్ రీజనింగ్ సమస్యలను పరిష్కరించే మరియు తార్కికంగా ఆలోచించే సామర్థ్యాన్ని పెంచుతుంది.",
            "hi-IN": "तार्किक क्षमता समस्या समाधान और विश्लेषणात्मक सोच को विकसित करती है।"
        }
    },

    {
        name: "Quantitative Aptitude",
        keywords: ["quantitative aptitude", "quantitative ability", "aptitude mathematics"],
        answers: {
            "en-IN": "Quantitative Aptitude develops numerical problem-solving skills. It covers percentages, ratios, profit and loss, time and work, and averages. It is useful in banking, SSC and RRB exams.",
            "te-IN": "క్వాంటిటేటివ్ ఆప్టిట్యూడ్ సంఖ్యా సమస్యలను పరిష్కరించే సామర్థ్యాన్ని పెంచుతుంది. ఇది బ్యాంకింగ్ మరియు ఇతర పోటీ పరీక్షల్లో ఉపయోగపడుతుంది.",
            "hi-IN": "मात्रात्मक योग्यता संख्यात्मक समस्याओं को हल करने की क्षमता विकसित करती है। यह बैंकिंग और अन्य प्रतियोगी परीक्षाओं में उपयोगी है।"
        }
    },

            "hi-IN": "भारतीय राजव्यवस्था संविधान, सरकार, संसद, मौलिक अधिकारों और कर्तव्यों के बारे में बताती है। यह भारतीय लोकतंत्र और सिविल सेवा परीक्षाओं को समझने में मदद करती है।"
        }
    }
];

// =====================================
// LEARN WITH PURPOSE - MAIN FUNCTIONS
// =====================================

(function () {
    const language = document.getElementById("language");
    const micButton = document.getElementById("micButton");
    const sendButton = document.getElementById("sendButton");
    const speakButton = document.getElementById("speakButton");
    const question = document.getElementById("question");
    const chatHistory = document.getElementById("chatHistory");
    const status = document.getElementById("status");

    let recognition = null;
    let lastAnswer = "";

    const welcomeMessages = {
        "en-IN": "Hello! Welcome to your learning guide. What would you like to understand today?",
        "te-IN": "నమస్కారం! మీ లెర్నింగ్ గైడ్‌కు స్వాగతం. ఈరోజు మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?",
        "hi-IN": "नमस्ते! आपके लर्निंग गाइड में स्वागत है। आज आप क्या सीखना चाहते हैं?"
    };

    function getLanguage() {
        return language ? language.value : "en-IN";
    }

    function showMessage(message) {
        if (chatHistory) {
            chatHistory.textContent = message;
        }
    }

    function speakText(message) {
        if (!("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);
        speech.lang = getLanguage();
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    }

    function showWelcome() {
        const message = welcomeMessages[getLanguage()];
        showMessage(message);
        speakText(message);
    }

    function askQuestion() {
        if (!question) return;

        const userQuestion = question.value.trim();

        if (!userQuestion) {
            showMessage("Please enter or speak a question.");
            return;
        }

        const searchText = userQuestion.toLowerCase();
        const selectedLanguage = getLanguage();

        let matchedSubject = null;

        for (const subject of subjects) {
            const found = subject.keywords.some(keyword =>
                searchText.includes(keyword.toLowerCase())
            );

            if (found) {
                matchedSubject = subject;
                break;
            }
        }

        if (!matchedSubject) {
            const messages = {
                "en-IN": "I could not understand your question clearly. Please mention the subject or topic you want to learn.",
                "te-IN": "మీ ప్రశ్నను స్పష్టంగా అర్థం చేసుకోలేకపోయాను. దయచేసి సబ్జెక్ట్ లేదా అంశాన్ని మళ్లీ చెప్పండి.",
                "hi-IN": "मैं आपका प्रश्न स्पष्ट रूप से नहीं समझ पाया। कृपया विषय का नाम दोबारा बताएं।"
            };

            showMessage(messages[selectedLanguage]);
            speakText(messages[selectedLanguage]);
            return;
        }

        lastAnswer =
            matchedSubject.answers[selectedLanguage] ||
            matchedSubject.answers["en-IN"];

        showMessage(
            "You asked: " + userQuestion +
            "\n\nSubject: " + matchedSubject.name +
            "\n\nExplanation:\n" + lastAnswer +
            "\n\nWhat would you like to do next?\n" +
            "1. Explore more\n" +
            "2. Practise questions\n" +
            "3. Learn practical applications"
        );

        speakText(lastAnswer);

        question.value = "";
    }

    // Send question
    if (sendButton) {
        sendButton.addEventListener("click", askQuestion);
    }

    // Enter key support
    if (question) {
        question.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                askQuestion();
            }
        });
    }

    // Change language
    if (language) {
        language.addEventListener("change", function() {
            showWelcome();
        });
    }

    // Voice output button
    if (speakButton) {
        speakButton.addEventListener("click", function() {
            if (lastAnswer) {
                speakText(lastAnswer);
            } else {
                showWelcome();
            }
        });
    }

    // Speech recognition
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = function() {
            if (status) {
                status.textContent = "Listening...";
            }
        };

        recognition.onresult = function(event) {
            const transcript =
                event.results[0][0].transcript;

            if (question) {
                question.value = transcript;
            }

            if (status) {
                status.textContent = "Speech recognized. Check your text and press Send.";
            }
        };

        recognition.onerror = function() {
            if (status) {
                status.textContent =
                    "Voice recognition failed. Please type your question.";
            }
        };

        recognition.onend = function() {
            if (status && status.textContent === "Listening...") {
                status.textContent = "Ready";
            }
        };

        if (micButton) {
            micButton.addEventListener("click", function() {
                recognition.lang = getLanguage();
                recognition.start();
            });
        }

    } else if (status) {
        status.textContent =
            "Speech recognition is not supported in this browser.";
    }

    // Subject topic buttons
    document.querySelectorAll(".topic").forEach(function(button) {
        button.addEventListener("click", function() {
            if (question) {
                question.value =
                    button.textContent.trim();
                askQuestion();
            }
        });
    });

    // Start application
    showWelcome();

})();

    {
        name: "Indian Polity",
        keywords: ["indian polity", "indian constitution", "fundamental rights", "భారత రాజ్యాంగం", "भारतीय संविधान"],
        answers: {
            "en-IN": "Indian Polity explains the Constitution, government, Parliament, fundamental rights and duties. It is important for understanding Indian democracy and civil services examinations.",
            "te-IN": "భారత రాజ్యాంగం, ప్రభుత్వం, పార్లమెంట్, ప్రాథమిక హక్కులు మరియు విధుల గురించి భారత రాజకీయ వ్యవస్థ వివరిస్తుంది.",

         
            "hi-IN": "भारतीय राजव्यवस्था संविधान, सरकार, संसद, मौलिक अधिकारों और कर्तव्यों के बारे में बताती है। यह भारतीय लोकतंत्र और सिविल सेवा परीक्षाओं को समझने में मदद करती है।"
        }
    }
];

// =====================================
// LEARN WITH PURPOSE - MAIN FUNCTIONS
// =====================================

(function () {
    const language = document.getElementById("language");
    const micButton = document.getElementById("micButton");
    const sendButton = document.getElementById("sendButton");
    const speakButton = document.getElementById("speakButton");
    const question = document.getElementById("question");
    const chatHistory = document.getElementById("chatHistory");
    const status = document.getElementById("status");

    let recognition = null;
    let lastAnswer = "";

    const welcomeMessages = {
        "en-IN": "Hello! Welcome to your learning guide. What would you like to understand today?",
        "te-IN": "నమస్కారం! మీ లెర్నింగ్ గైడ్‌కు స్వాగతం. ఈరోజు మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?",
        "hi-IN": "नमस्ते! आपके लर्निंग गाइड में स्वागत है। आज आप क्या सीखना चाहते हैं?"
    };

    function getLanguage() {
        return language ? language.value : "en-IN";
    }

    function showMessage(message) {
        if (chatHistory) {
            chatHistory.textContent = message;
        }
    }

    function speakText(message) {
        if (!("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);
        speech.lang = getLanguage();
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    }

    function showWelcome() {
        const message = welcomeMessages[getLanguage()];
        showMessage(message);
        speakText(message);
    }

    function askQuestion() {
        if (!question) return;

        const userQuestion = question.value.trim();

        if (!userQuestion) {
            showMessage("Please enter or speak a question.");
            return;
        }

        const searchText = userQuestion.toLowerCase();
        const selectedLanguage = getLanguage();

        let matchedSubject = null;

        for (const subject of subjects) {
            const found = subject.keywords.some(keyword =>
                searchText.includes(keyword.toLowerCase())
            );

            if (found) {
                matchedSubject = subject;
                break;
            }
        }

        if (!matchedSubject) {
            const messages = {
                "en-IN": "I could not understand your question clearly. Please mention the subject or topic you want to learn.",
                "te-IN": "మీ ప్రశ్నను స్పష్టంగా అర్థం చేసుకోలేకపోయాను. దయచేసి సబ్జెక్ట్ లేదా అంశాన్ని మళ్లీ చెప్పండి.",
                "hi-IN": "मैं आपका प्रश्न स्पष्ट रूप से नहीं समझ पाया। कृपया विषय का नाम दोबारा बताएं।"
            };

            showMessage(messages[selectedLanguage]);
            speakText(messages[selectedLanguage]);
            return;
        }

        lastAnswer =
            matchedSubject.answers[selectedLanguage] ||
            matchedSubject.answers["en-IN"];

        showMessage(
            "You asked: " + userQuestion +
            "\n\nSubject: " + matchedSubject.name +
            "\n\nExplanation:\n" + lastAnswer +
            "\n\nWhat would you like to do next?\n" +
            "1. Explore more\n" +
            "2. Practise questions\n" +
            "3. Learn practical applications"
        );

        speakText(lastAnswer);

        question.value = "";
    }

    // Send question
    if (sendButton) {
        sendButton.addEventListener("click", askQuestion);
    }

    // Enter key support
    if (question) {
        question.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                askQuestion();
            }
        });
    }

    // Change language
    if (language) {
        language.addEventListener("change", function() {
            showWelcome();
        });
    }

    // Voice output button
    if (speakButton) {
        speakButton.addEventListener("click", function() {
            if (lastAnswer) {
                speakText(lastAnswer);
            } else {
                showWelcome();
            }
        });
    }

    // Speech recognition
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = function() {
            if (status) {
                status.textContent = "Listening...";
            }
        };

        recognition.onresult = function(event) {
            const transcript =
                event.results[0][0].transcript;

            if (question) {
                question.value = transcript;
            }

            if (status) {
                status.textContent = "Speech recognized. Check your text and press Send.";
            }
        };

        recognition.onerror = function() {
            if (status) {
                status.textContent =
                    "Voice recognition failed. Please type your question.";
            }
        };

        recognition.onend = function() {
            if (status && status.textContent === "Listening...") {
                status.textContent = "Ready";
            }
        };

        if (micButton) {
            micButton.addEventListener("click", function() {
                recognition.lang = getLanguage();
                recognition.start();
            });
        }

    } else if (status) {
        status.textContent =
            "Speech recognition is not supported in this browser.";
    }

    // Subject topic buttons
    document.querySelectorAll(".topic").forEach(function(button) {
        button.addEventListener("click", function() {
            if (question) {
                question.value =
                    button.textContent.trim();
                askQuestion();
            }
        });
    });

    // Start application
    showWelcome();

})();

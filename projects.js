const projects = [
  {
    "repo": "wildlens",
    "title": "WildLens",
    "category": "Computer vision · Image classification",
    "stack": "MobileNetV3 / Python / Gemini / n8n",
    "image": "wildlens.webp",
    "mediaLabel": "WildLens / original artwork",
    "demo": "https://wildlens-qutab.vercel.app/",
    "demoLabel": "Open scanner",
    "description": "Upload an animal photo to see a predicted class, a confidence score or an “Other” result.",
    "aliases": "wild lens|animal|scanner|animal classifier",
    "filter": [
      "ai",
      "web"
    ]
  },
  {
    "repo": "machinecare-predictive-maintenance",
    "title": "MachineCare",
    "category": "Predictive maintenance · Automation",
    "stack": "Python / FastAPI / n8n / Gemini",
    "image": "machinecare.webp",
    "mediaLabel": "MachineCare / dashboard preview",
    "demo": "https://muhammadqutab.github.io/machinecare-predictive-maintenance/",
    "demoLabel": "Open dashboard",
    "description": "Turn six machine readings into a failure probability, maintenance suggestions and plain-language warnings.",
    "aliases": "machine care|maintenance|predictive maintenance",
    "filter": [
      "ai",
      "web"
    ]
  },
  {
    "repo": "qau-atlas-campus-ai",
    "title": "QAU Atlas",
    "category": "Conversational AI · Campus guide",
    "stack": "TypeScript / React / n8n",
    "image": "atlas.svg",
    "mediaLabel": "QAU Atlas / project cover",
    "demo": "https://qau-atlas.lovable.app/",
    "demoLabel": "Explore campus guide",
    "description": "Help students and visitors find information about Quaid-i-Azam University, from hostels and fees to campus directions.",
    "aliases": "qau|atlas|campus|campus guide",
    "filter": [
      "ai",
      "web"
    ]
  },
  {
    "repo": "vitalscope-health-agent",
    "title": "VitalScope",
    "category": "AI agents · Health and fitness",
    "stack": "LangGraph / FastAPI / Gemini / n8n",
    "image": "vitalscope.png",
    "mediaLabel": "VitalScope / application screenshot",
    "demo": "https://vitalscope-health-agent-web.vercel.app/",
    "demoLabel": "Try the assistant",
    "description": "Explore a fitness topic, check current research and save notes from one conversation.",
    "aliases": "vital scope|fitness|health agent",
    "filter": [
      "ai",
      "web"
    ]
  },
  {
    "repo": "urdu-speech-study",
    "title": "Urdu Speech Recognition",
    "category": "Speech AI · Model evaluation",
    "stack": "Whisper / CallRolin / Python",
    "image": "speech.svg",
    "mediaLabel": "Urdu speech study / project cover",
    "demo": "",
    "demoLabel": "",
    "description": "Compare how Whisper and CallRolin transcribe the same seven Urdu recordings.",
    "aliases": "whisper|callrolin|speech recognition|urdu speech|speech to text",
    "filter": [
      "ai",
      "web"
    ],
    "hideCode": true
  },
  {
    "repo": "citymate-mobile",
    "title": "CityMate AI Mobile",
    "category": "Mobile AI · Android preview",
    "stack": "Expo / React Native / TypeScript",
    "image": "assets/citymate-portfolio.jpeg",
    "mediaLabel": "CityMate AI / promotional artwork",
    "demo": "https://citymate-ai.vercel.app/",
    "demoLabel": "Explore web version",
    "description": "Bring local service discovery and newcomer guidance to an Android app for five pilot cities in Pakistan.",
    "aliases": "citymate mobile|mobile app|android|citymate ai mobile",
    "filter": [
      "ai",
      "web"
    ],
    "hideCode": true
  },
  {
    "repo": "agency-site",
    "title": "Shopshark Solution",
    "category": "Agency website · Web development",
    "stack": "Next.js / TypeScript / Tailwind CSS",
    "image": "shopshark.svg",
    "mediaLabel": "Shopshark Solution / project cover",
    "demo": "https://shopshark-solution.pages.dev/",
    "demoLabel": "Visit agency",
    "description": "Give prospective clients one place to explore the agency’s services, meet the team and review project examples.",
    "aliases": "shopshark website|shopshark solution|agency website",
    "filter": [
      "ai",
      "web"
    ],
    "hideCode": true
  },
  {
    "title": "CityMate AI",
    "repo": "citymate-ai",
    "category": "AI city assistant · Hackathon winner",
    "filter": [
      "ai",
      "web"
    ],
    "description": "A bilingual AI companion helping travellers and new residents find everyday essentials, discover local services and settle into Pakistani cities.",
    "stack": "Next.js / TypeScript / Gemini / OpenStreetMap / Tailwind CSS",
    "glyph": "✦",
    "tone": "#bdcbd7",
    "image": "assets/citymate-portfolio.jpeg",
    "mediaLabel": "CityMate AI / promotional artwork",
    "demo": "https://citymate-ai.vercel.app/",
    "demoLabel": "Explore live app",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab6_citymateai-nylphackathon2026-artificialintelligence-ugcPost-7518287984388009985-_Znr/"
  },
  {
    "title": "Churn Intelligence",
    "repo": "Churn-Intelligence-App",
    "image": "assets/churn-screenshot.png",
    "mediaLabel": "Original application screenshot",
    "category": "Research mentorship",
    "filter": [
      "ai",
      "data"
    ],
    "description": "Student-led MSc research prototype combining churn prediction, SHAP explanations, customer value segmentation, and retention scenarios. My role: research guidance, technical mentorship, ML pipeline support, and documentation assistance.",
    "stack": "XGBoost / SHAP / Streamlit / Predictive analytics",
    "glyph": "↺",
    "tone": "#c2cebc",
    "demo": "https://churn-intelligence-app-ujvv4vdpe9qbhszfzwffd4.streamlit.app/",
    "demoLabel": "Open prototype",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab6_dataanalytics-machinelearning-customerchurn-ugcPost-7515129143332810752-PfnG/"
  },
  {
    "title": "Student Risk Prediction",
    "repo": "student-risk-streamlit-app",
    "image": "assets/student-screenshot.png",
    "mediaLabel": "Original application screenshot",
    "category": "Research mentorship",
    "filter": [
      "ai",
      "data"
    ],
    "description": "Student-led MSc early-warning prototype using Logistic Regression and SHAP explanations. My role: research guidance, technical mentorship, ML pipeline support, and documentation assistance.",
    "stack": "Logistic Regression / SHAP / Streamlit",
    "glyph": "∑",
    "tone": "#d6c8dd",
    "demo": "https://student-risk-app-app-qhoos73nutyj3gut6aftjm.streamlit.app/",
    "demoLabel": "Open prototype",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab6_machinelearning-explainableai-xai-ugcPost-7514745049298149376-t-5V/"
  },
  {
    "title": "Threat Detection Dashboard",
    "repo": "ids-threat-detection-dashboard",
    "image": "assets/threat-screenshot.png",
    "mediaLabel": "Original application screenshot",
    "category": "Research mentorship",
    "filter": [
      "ai",
      "data"
    ],
    "description": "Student-led MSc prototype for classifying prepared network traffic with contextual geo-enrichment. My role: research guidance, technical mentorship, ML pipeline support, and documentation assistance.",
    "stack": "XGBoost / Streamlit / Intrusion detection",
    "glyph": "⌘",
    "tone": "#bdcbd7",
    "demo": "https://ids-threat-detection-dashboard-gv4uxcbmbj8zbkxqjfak4m.streamlit.app",
    "demoLabel": "Open prototype",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab6_cybersecurity-machinelearning-academicmentorship-ugcPost-7514357213625499648-X4Pn/"
  },
  {
    "title": "RoboTechArm",
    "repo": "RoboTechArm",
    "category": "Robotics · Final year project",
    "filter": [
      "robotics",
      "ai"
    ],
    "description": "A vision-assisted robotic arm that detects and picks commanded fruits. YOLOv8 detection connects with a Flask control app through Firebase.",
    "stack": "Python / YOLOv8 / OpenCV / Flask / Firebase / Arduino",
    "glyph": "⌁",
    "tone": "#c9bce2",
    "image": "assets/robot.jpg",
    "demo": "https://github.com/user-attachments/assets/147a7aa0-bd0e-40b1-a19c-c66cf07a9600",
    "demoLabel": "Watch video"
  },
  {
    "title": "Online Retail Intelligence",
    "repo": "online-retail-business-intelligence-dashboard",
    "category": "Data & business intelligence",
    "filter": [
      "data"
    ],
    "description": "A multi-page Power BI report exploring sales, customer behaviour, markets, and returns. Button-based navigation connects three focused analytical views.",
    "stack": "Power BI / Power Query / DAX / Data modelling",
    "glyph": "▥",
    "tone": "#cbd9b5",
    "image": "assets/retail.png"
  },
  {
    "title": "Istanbul Travel Guide",
    "repo": "istanbul-travel-site",
    "image": "assets/istanbul-original.jpg",
    "mediaLabel": "Original project image",
    "category": "Web design & development",
    "filter": [
      "web"
    ],
    "description": "A responsive travel guide for international visitors and students, with destination pages, attractions, practical travel tips, and an image gallery.",
    "stack": "HTML / CSS / Responsive design / GitHub Pages",
    "glyph": "↗",
    "tone": "#c8d2bd",
    "demo": "https://muhammadqutab.github.io/istanbul-travel-site/",
    "demoLabel": "Visit website"
  },
  {
    "title": "Gemini Engagement App",
    "repo": "Gemini_Engagement_App",
    "image": "assets/gemini-ai-cover.png",
    "coverArt": true,
    "category": "Machine learning & generative AI",
    "filter": [
      "ai",
      "data"
    ],
    "description": "Combines engagement prediction with Gemini-generated explanations, caption improvements, and hashtag suggestions. Built as a remote internship project.",
    "stack": "Python / Random Forest / Gemini / Streamlit",
    "glyph": "✳",
    "tone": "#dfc8af"
  },
  {
    "title": "Ads Engagement Predictor",
    "repo": "Ads_Performance_Predictor",
    "category": "Predictive analytics",
    "filter": [
      "ai",
      "data"
    ],
    "description": "A Streamlit application that predicts Instagram and Facebook ad engagement with XGBoost and compares estimates with competitor benchmarks.",
    "stack": "Python / XGBoost / Streamlit / Feature engineering",
    "glyph": "↗",
    "tone": "#c9c0d7",
    "image": "assets/ads.png"
  },
  {
    "title": "University Recommender",
    "repo": "university-recommender-system",
    "category": "AI-powered web app",
    "filter": [
      "ai",
      "web"
    ],
    "description": "University recommendations based on academic marks, interests, and affordability, with Gemini-generated career suggestions and a personalised user history.",
    "stack": "Python / Flask / Scikit-learn / Gemini / SQLAlchemy",
    "glyph": "↗",
    "tone": "#d8c9b0",
    "image": "assets/university.png",
    "demo": "https://www.linkedin.com/posts/muhammadqutab03_flask-machinelearning-generativeai-activity-7386554628060102656-g4DL",
    "demoLabel": "Watch demo on LinkedIn",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab03_flask-machinelearning-generativeai-activity-7386554628060102656-g4DL"
  },
  {
    "title": "ThumbGestureServo",
    "repo": "ThumbGestureServo",
    "category": "Computer vision & hardware",
    "filter": [
      "robotics",
      "ai"
    ],
    "description": "A thumb-gesture interface using hand landmarks to toggle an Arduino servo between 0° and 180°. A practical exploration of human–machine interaction.",
    "stack": "Python / MediaPipe / OpenCV / Arduino",
    "glyph": "↔",
    "tone": "#d7ccbe",
    "image": "assets/gesture.png",
    "demo": "https://www.linkedin.com/posts/muhammadqutab03_arduino-python-opencv-activity-7386505275572215808-iWU1",
    "demoLabel": "Watch demo on LinkedIn",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab03_arduino-python-opencv-activity-7386505275572215808-iWU1"
  },
  {
    "title": "Fake News Detector",
    "repo": "fake-news-detector",
    "image": "assets/fake-news-original.png",
    "mediaLabel": "Original model evaluation",
    "category": "Natural language processing",
    "filter": [
      "ai"
    ],
    "description": "A text classification project pairing a TF-IDF baseline with DistilBERT and an interactive Streamlit interface for text and CSV predictions.",
    "stack": "Python / NLP / DistilBERT / Streamlit",
    "glyph": "Aa",
    "tone": "#bbccd2",
    "demo": "https://www.linkedin.com/posts/muhammadqutab03_python-nlp-transformers-activity-7384967969140891648-dyit",
    "demoLabel": "Watch demo on LinkedIn",
    "linkedin": "https://www.linkedin.com/posts/muhammadqutab03_python-nlp-transformers-activity-7384967969140891648-dyit"
  }
];

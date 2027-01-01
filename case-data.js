const caseDetails = {
  "wildlens": {
    "theme": "#18382d",
    "purpose": "Upload an animal photo to see a predicted class, a confidence score or an “Other” result.",
    "role": "Model integration and web app",
    "approach": "The browser resizes large photos before sending them to the model. MobileNetV3 classifies the image, while an optional n8n workflow can send follow-up questions to Gemini.",
    "features": [
      "Photo upload and resizing",
      "Pet, bird and ocean animal classes",
      "Confidence threshold",
      "Optional image questions"
    ],
    "note": "Predictions below 70% return “Other”. An unfamiliar image can still produce a confident mistake."
  },
  "machinecare-predictive-maintenance": {
    "theme": "#203344",
    "purpose": "Turn six machine readings into a failure probability, maintenance suggestions and plain-language warnings.",
    "role": "Machine learning and application development",
    "approach": "An operator sets machine quality, air and process temperatures, speed, torque and tool wear. A saved model estimates failure risk, and the assistant uses the current readings to answer follow-up questions.",
    "features": [
      "Interactive sensor controls",
      "Failure probability",
      "Maintenance schedule",
      "Contextual follow-up chat"
    ],
    "note": "This demonstration uses synthetic data and is not a substitute for an equipment inspection."
  },
  "qau-atlas-campus-ai": {
    "theme": "#18382e",
    "purpose": "Help students and visitors find information about Quaid-i-Azam University, from hostels and fees to campus directions.",
    "role": "Campus chat interface and workflow integration",
    "approach": "The chat interface passes each question and a session identifier to an n8n workflow. Students can ask a follow-up about a department or scholarship without repeating their first question.",
    "features": [
      "Campus and hostel information",
      "Fee and scholarship questions",
      "Saved conversations",
      "Light and dark themes"
    ],
    "note": "The assistant is a student project. Confirm admissions requirements with the university."
  },
  "vitalscope-health-agent": {
    "theme": "#213445",
    "purpose": "Explore a fitness topic, check current research and save notes from one conversation.",
    "role": "Agent development and tool integration",
    "approach": "Two implementations share the same six tools and prompt rules. A common chat interface lets users compare how LangGraph and n8n handle the same multi-step request.",
    "features": [
      "Switchable agent backends",
      "News and reference search",
      "Date calculations",
      "Saved research notes"
    ],
    "note": "A research and task assistant for general information, not a diagnostic tool."
  },
  "urdu-speech-study": {
    "theme": "#342c49",
    "purpose": "Compare how Whisper and CallRolin transcribe the same seven Urdu recordings.",
    "role": "Experiment design and evaluation",
    "approach": "I compared each transcript with a reference, checking script choice, spacing and punctuation. I then separated the recordings where both systems used the same script to see how script choice affected the comparison.",
    "features": [
      "Seven shared recordings",
      "Urdu and Devanagari script checks",
      "Transcript error analysis",
      "Same-script comparison"
    ],
    "note": "Whisper used automatic language detection while CallRolin was set to Urdu. These examples illustrate behaviour on a small sample, not a general ranking."
  },
  "citymate-mobile": {
    "theme": "#233b40",
    "purpose": "Bring local service discovery and newcomer guidance to an Android app for five pilot cities in Pakistan.",
    "role": "Mobile application development",
    "approach": "The Android client uses the same backend as the website. It handles connection loss with an offline screen and returns to the app when the network recovers.",
    "features": [
      "Five-city preview",
      "Local service discovery",
      "New resident guidance",
      "Offline recovery"
    ],
    "note": "The Android preview is separate from the public web demo. The source code is private."
  },
  "agency-site": {
    "theme": "#192e44",
    "purpose": "Give prospective clients one place to explore the agency’s services, meet the team and review project examples.",
    "role": "Agency manager and website contributor",
    "approach": "The website brings together team profiles, service information and examples of dashboard work. A static Next.js export runs on Cloudflare Pages.",
    "features": [
      "Team profiles",
      "Service overview",
      "Project case studies",
      "Responsive layouts"
    ],
    "note": "The public website is available below. Its source repository is private."
  },
  "RoboTechArm": {
    "purpose": "Detect the requested fruit and connect that recognition to a physical pick-and-place action.",
    "role": "Final-year project / developer",
    "approach": "The vision pipeline uses YOLOv8 and OpenCV to identify fruit. A Flask interface sends commands, while Firebase links application state with the robotic workflow.",
    "features": [
      "Command-based fruit detection",
      "Flask control interface and history",
      "Firebase communication",
      "Fruit-specific pick-and-place behaviour"
    ],
    "note": "The public repository focuses on the software pipeline; hardware and Arduino firmware are not included.",
    "theme": "#273c31"
  },
  "online-retail-business-intelligence-dashboard": {
    "purpose": "Make retail performance easier to explore across revenue, customer behaviour, markets and returns.",
    "role": "Dashboard developer",
    "approach": "Power Query preparation, data modelling and DAX measures support three dedicated report views. Button-based navigation connects the pages so users can move between business questions.",
    "features": [
      "Executive overview and revenue KPIs",
      "Time and behaviour analysis",
      "Market and returns analysis",
      "Button navigation and report filters"
    ],
    "note": "The repository includes the Power BI file, screenshots and project documentation.",
    "theme": "#2c3930"
  },
  "university-recommender-system": {
    "purpose": "Help students explore university options using their academic marks, interests and fee affordability.",
    "role": "Application developer",
    "approach": "A Flask application combines a Scikit-learn recommendation model with Gemini-generated career suggestions. Authentication and history tracking support a personalised experience.",
    "features": [
      "Academic marks and affordability inputs",
      "University recommendations",
      "Career suggestions through Gemini",
      "Accounts and recommendation history"
    ],
    "note": "Recommendations support exploration; admission decisions remain with the relevant institutions.",
    "theme": "#453029"
  },
  "fake-news-detector": {
    "purpose": "Explore text classification for distinguishing real and fake news within a trained model’s scope.",
    "role": "ML application developer",
    "approach": "The project includes a TF-IDF and Logistic Regression baseline, a DistilBERT workflow, and a Streamlit interface for individual text or CSV predictions.",
    "features": [
      "Text-based classification",
      "CSV prediction workflow",
      "Baseline and transformer approaches",
      "Interactive Streamlit interface"
    ],
    "note": "A model prediction is not independent verification of a claim.",
    "theme": "#243c3b"
  },
  "ThumbGestureServo": {
    "purpose": "Connect a simple hand gesture to a physical servo response.",
    "role": "Computer vision / robotics developer",
    "approach": "MediaPipe hand landmarks and OpenCV locate the thumb relative to the palm. Python sends commands over serial to an Arduino, toggling the servo between 0° and 180°.",
    "features": [
      "Real-time hand landmark tracking",
      "Palm-relative thumb detection",
      "Arduino serial communication",
      "Debounce and neutral re-arm logic"
    ],
    "note": "A prototype exploring low-cost human–machine interaction.",
    "theme": "#3b3429"
  },
  "istanbul-travel-site": {
    "purpose": "Help international students and visitors explore Istanbul through an accessible travel website.",
    "role": "Website developer",
    "approach": "A responsive HTML and CSS website organises destination information, attractions, practical tips and a gallery into clear navigation paths.",
    "features": [
      "Destination and attraction pages",
      "Practical travel tips",
      "Image gallery",
      "Responsive layouts"
    ],
    "note": "The project is available as a live GitHub Pages website.",
    "theme": "#493021"
  },
  "Ads_Performance_Predictor": {
    "purpose": "Explore predicted engagement for Instagram and Facebook advertising captions.",
    "role": "ML application developer",
    "approach": "Engineered caption and platform features feed an XGBoost regressor. A Streamlit interface displays predicted engagement and comparisons with a competitor benchmark.",
    "features": [
      "Caption and platform inputs",
      "Feature-based engagement prediction",
      "Competitor benchmarking",
      "Interactive prediction dashboard"
    ],
    "note": "Predicted engagement is an estimate, not a guaranteed advertising outcome.",
    "theme": "#303749"
  },
  "Gemini_Engagement_App": {
    "purpose": "Combine social-media engagement prediction with practical, AI-generated content suggestions.",
    "role": "Remote internship project",
    "approach": "A Random Forest model estimates engagement from post metadata. Gemini adds explanations, refined captions and hashtag suggestions inside a Streamlit application.",
    "features": [
      "ML engagement prediction",
      "Performance explanations",
      "Caption refinement",
      "Hashtag suggestions"
    ],
    "note": "The project explores combining predictive and generative AI in one workflow.",
    "theme": "#313f36"
  },
  "Churn-Intelligence-App": {
    "purpose": "Support exploration of customer churn risk, value and retention priorities.",
    "role": "Research guidance / technical mentorship",
    "approach": "The student-led MSc prototype combines XGBoost predictions with SHAP explanations, customer segmentation and financial scenario analysis. My contribution included guidance, technical mentoring, ML pipeline support and documentation assistance.",
    "features": [
      "Churn risk prediction",
      "SHAP-based explanation",
      "Customer value segmentation",
      "Retention scenario exploration"
    ],
    "note": "This is a student-led academic prototype. My contribution is mentorship and technical support, rather than sole project authorship.",
    "theme": "#333b24"
  },
  "ids-threat-detection-dashboard": {
    "purpose": "Explore how machine learning can help interpret prepared network-traffic records.",
    "role": "Research guidance / technical mentorship",
    "approach": "The student-led MSc dashboard uses XGBoost to classify selected traffic categories. Streamlit presents predictions, confidence, severity and contextual geo-enrichment. My contribution included research guidance, mentoring, ML pipeline support and documentation assistance.",
    "features": [
      "CSV-based traffic input",
      "Single and bulk predictions",
      "Confidence and severity views",
      "Contextual geo-aware enrichment"
    ],
    "note": "An academic prototype using prepared data, not live packet capture. Geo-enrichment is contextual and does not confirm an attacker’s location.",
    "theme": "#233a37"
  },
  "student-risk-streamlit-app": {
    "purpose": "Explore early-warning predictions and explanations for student academic risk.",
    "role": "Research guidance / technical mentorship",
    "approach": "The student-led MSc prototype uses tuned Logistic Regression and SHAP explanations to make student-risk predictions interpretable. My contribution included research guidance, mentoring, ML pipeline support and documentation assistance.",
    "features": [
      "Academic-risk prediction",
      "At-risk probability",
      "SHAP feature explanations",
      "Support-action and progress views"
    ],
    "note": "An academic prototype. Predictions should support human understanding rather than determine educational outcomes on their own.",
    "theme": "#40352e"
  },
  "citymate-ai": {
    "purpose": "Help travellers and new residents solve everyday needs in unfamiliar cities.",
    "role": "Solo developer & product owner",
    "approach": "CityMate interprets requests in English, Urdu and Roman Urdu, then searches OpenStreetMap data through a bounded backend. Its AI City Assistant, Home Services and New Resident Assistant connect practical needs with local discovery.",
    "features": [
      "Problem-based AI city assistance",
      "Home-service discovery with labelled alternatives",
      "New-resident essentials and settling-in checklist",
      "English and Urdu experience across pilot Pakistani cities"
    ],
    "note": "Non-commercial prototype built with AI-assisted development. Local map coverage varies; missing service-provider data is clearly identified. First place in the Public Service category at the GEN_II Virtual Hackathon 2026.",
    "theme": "#243c3b"
  }
};

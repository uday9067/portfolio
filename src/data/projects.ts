export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  featured: boolean;
  problemStatement?: string;
  challenges?: string[];
  learnings?: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "quick-mentor",
    title: "Quick Mentor",
    category: "AI + Education",
    description: "AI-powered student assistant platform that helps students access attendance, fees, timetables, academic records, and college information through an intelligent chatbot.",
    features: [
      "AI chatbot for instant academic queries",
      "Real-time attendance management & tracking",
      "Fee payment status and tracking",
      "Timetable access integration",
      "Secure student record management"
    ],
    techStack: ["Python", "Flask", "NLP", "Machine Learning", "MySQL"],
    githubUrl: "https://github.com/uday9067/quick-mentor",
    liveUrl: "https://github.com/uday9067/quick-mentor",
    image: "/images/quick-mentor.png",
    featured: true,
    problemStatement: "Students often struggle to find immediate answers to administrative queries like attendance and fee status. Traditional portals are clunky, slow, and lack conversational ease, making administrative tasks a bottleneck for student success.",
    challenges: [
      "Integrating multiple disparate university databases into a single queryable chatbot interface.",
      "Ensuring the NLP model correctly parses varied, typo-filled, and colloquial student queries in real-time."
    ],
    learnings: [
      "Enhanced understanding of dialog management and slot filling in conversational interfaces.",
      "Improved skills in designing robust and secure RESTful database APIs with Flask."
    ]
  },
  {
    id: "2",
    slug: "foodbot",
    title: "FoodBot",
    category: "NLP + Web Application",
    description: "AI-powered food ordering platform with natural language ordering capabilities and chatbot assistance.",
    features: [
      "NLP chatbot for natural language ordering",
      "Menu browsing via conversational interface",
      "User authentication and profile management",
      "Real-time order tracking"
    ],
    techStack: ["Python", "NLTK", "Flask", "JavaScript", "PostgreSQL"],
    githubUrl: "https://github.com/uday9067/Oniline-food-ordaring-using-AI-chatbot-",
    liveUrl: "https://github.com/uday9067/Oniline-food-ordaring-using-AI-chatbot-",
    image: "/images/foodbot.png",
    featured: true,
    problemStatement: "Traditional food ordering systems require users to navigate complex hierarchies of menus. A natural language interface enables immediate orders through text, dramatically speeding up the checkout process.",
    challenges: [
      "Handling ambiguous food orders and extracting correct entities such as quantity, item names, and custom preferences.",
      "Managing context and state across multi-turn chatbot conversation sessions."
    ],
    learnings: [
      "Gained deep insights into Named Entity Recognition (NER) and syntax tree parsing.",
      "Learned how to construct interactive conversational states connected with relational databases."
    ]
  },
  {
    id: "3",
    slug: "air-canvas",
    title: "Air Canvas",
    category: "Computer Vision",
    description: "Gesture-controlled application using MediaPipe and OpenCV for real-time hand tracking and interaction.",
    features: [
      "Real-time hand tracking and landmarker identification",
      "Gesture recognition for touchless drawing and painting",
      "Computer vision controls (color selection, erase, clear canvas)",
      "Low-latency rendering pipeline"
    ],
    techStack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    githubUrl: "https://github.com/uday9067/canvas",
    liveUrl: "https://github.com/uday9067/canvas",
    image: "/images/air-canvas.png",
    featured: true,
    problemStatement: "Standard graphics applications rely on physical touchpads, mouse devices, or touchscreens. Air Canvas implements a contactless interface using webcams, assisting interactive displays and improving accessibility for physically challenged users.",
    challenges: [
      "Maintaining smooth, jitter-free hand tracking across various ambient lighting configurations.",
      "Optimizing the rendering loop to ensure low latency and real-time response on average consumer webcams."
    ],
    learnings: [
      "Mastered advanced computer vision, frame thresholding, and color masks using OpenCV.",
      "Acquired deep knowledge of real-time pose estimation and keypoint detection using MediaPipe."
    ]
  },
  {
    id: "4",
    slug: "yolo-object-detection",
    title: "YOLO Object Detection",
    category: "Computer Vision",
    description: "Custom-trained YOLO model for object detection and localization.",
    features: [
      "High-speed bounding box inference",
      "Custom dataset curation and annotations",
      "Real-time video stream and image processing capabilities",
      "High mAP (Mean Average Precision) evaluation"
    ],
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Roboflow"],
    githubUrl: "https://github.com/uday9067/advanced-ml-pipeline",
    liveUrl: "https://github.com/uday9067/advanced-ml-pipeline",
    image: "/images/yolo.png",
    featured: true,
    problemStatement: "Generic pre-trained object detectors struggle to locate and classify domain-specific target items. Custom YOLO model training bridges this gap by tailoring network weights to localized target classes.",
    challenges: [
      "Handling and annotating sparse visual training datasets for custom objects.",
      "Preventing overfitting during training and managing transfer learning hyper-parameters."
    ],
    learnings: [
      "Mastered dataset augmentation techniques and state-of-the-art YOLO network architecture.",
      "Gained practical experience with deep learning framework evaluation pipelines and confusion matrices."
    ]
  },
  {
    id: "5",
    slug: "smartstore",
    title: "SmartStore",
    category: "Full Stack Development",
    description: "E-commerce platform with inventory management, product listings, and order processing.",
    features: [
      "Dynamic product listings, filtering, and search functionality",
      "Real-time database-driven inventory tracking",
      "Secure checkout flow and session-based cart management",
      "Admin dashboard for editing products and viewing invoices"
    ],
    techStack: ["Node.js", "Express", "React", "MongoDB", "CSS Modules"],
    githubUrl: "https://github.com/uday9067",
    liveUrl: "https://github.com/uday9067",
    image: "/images/smartstore.png",
    featured: true,
    problemStatement: "Local business owners need access to lightweight, customizable, and high-performance digital storefronts without heavy platform subscription overheads.",
    challenges: [
      "Designing a flexible, normalized database schema handling complex product variants and historical order records.",
      "Synchronizing inventory levels across parallel user purchases."
    ],
    learnings: [
      "Gained comprehensive experience designing secure full-stack REST architectures.",
      "Understood complex state synchronization between client and server layers."
    ]
  },
  {
    id: "6",
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    description: "Predictive machine learning model for customer retention analysis.",
    features: [
      "Robust data preprocessing and feature engineering pipelines",
      "Comparison evaluations across Random Forest, Logistic Regression, and XGBoost models",
      "Feature importance calculations and visual analytics",
      "Actionable retention strategy recommendations based on churn probabilities"
    ],
    techStack: ["Python", "Scikit-Learn", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/uday9067/churn_prediction",
    liveUrl: "https://github.com/uday9067/churn_prediction",
    image: "/images/churn.png",
    featured: true,
    problemStatement: "Customer acquisition is significantly more expensive than customer retention. Businesses require early warnings to identify at-risk client segments and formulate targeted retention plans.",
    challenges: [
      "Handling highly imbalanced customer churn datasets without creating predictive bias.",
      "Explaining model predictions (interpretability) to business stakeholders rather than treating the classifier as a black box."
    ],
    learnings: [
      "Mastered complex resampling techniques (SMOTE) and evaluation metrics such as ROC-AUC and Precision-Recall curves.",
      "Learned to use SHAP/feature-importance tools to yield interpretability."
    ]
  }
];

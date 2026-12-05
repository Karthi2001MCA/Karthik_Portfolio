export type Metric = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  desc: string;
  image: string;
  tags: string[];
  featured: boolean;
  links: { view?: string; code?: string };
  caseStudy?: {
    problem: string;
    approach: string[];
    metrics: Metric[];
    stack: string[];
    outcome: string;
  };
};

export type RepoCategory =
  | "AI & ML"
  | "Data Analytics"
  | "Full-Stack & APIs"
  | "Academic & CS";

export type GitHubRepo = {
  name: string;
  title: string;
  description: string;
  url: string;
  language: string;
  category: RepoCategory;
  updatedAt: string;
};

export const projects: Project[] = [
  {
    slug: "sakshi-ai",
    name: "Sakshi.AI — Video Analytics System",
    tagline: "Real-time CCTV intelligence with zero new hardware",
    desc: "AI-powered CCTV analytics solution for footfall analysis, heatmaps, and security monitoring. Enabled real-time insights without requiring additional hardware.",
    image: "/images/projects/sakshi.png",
    tags: ["Computer Vision", "Video Analytics", "Real-time"],
    featured: true,
    links: {
      view: "https://thinkneural.ai/sakshi.html",
      code: "https://thinkneural.ai/sakshi.html",
    },
    caseStudy: {
      problem:
        "Retailers wanted footfall, dwell-time and security insights from their existing camera infrastructure — without buying new sensors or hardware.",
      approach: [
        "Built computer-vision pipelines that ingest existing CCTV streams and detect, track, and count people in real time.",
        "Generated heatmaps and footfall analytics to reveal high-traffic zones and customer dwell patterns.",
        "Optimised inference to run on multiple concurrent streams with minimal latency.",
      ],
      metrics: [
        { label: "New hardware required", value: "0" },
        { label: "Streams processed", value: "Multi-cam, real-time" },
        { label: "Use cases", value: "Footfall · Heatmaps · Security" },
      ],
      stack: ["Python", "OpenCV", "Deep Learning", "Object Tracking"],
      outcome:
        "Delivered actionable retail intelligence on top of cameras clients already owned, removing the cost barrier to video analytics.",
    },
  },
  {
    slug: "spacezap-ai",
    name: "SpaceZap.AI (ThinkNeural)",
    tagline: "From raw 3D scans to CAD-ready layouts, automatically",
    desc: "Engineered ML pipelines for an AI-driven spatial platform that automates retail site surveys and 3D fit-out designs. Built computer vision models for boundary detection and automated conversion of raw scan data into structured 2D/3D layouts.",
    image: "/images/projects/spacezapp.jpg",
    tags: ["Computer Vision", "3D", "ML Pipelines"],
    featured: true,
    links: {
      view: "https://thinkneural.ai/spacezap.html",
      code: "https://thinkneural.ai/spacezap.html",
    },
    caseStudy: {
      problem:
        "Retail site surveys and fit-out designs were slow and manual, requiring experts to translate raw scans into usable CAD layouts.",
      approach: [
        "Engineered ML pipelines to process raw spatial scan data end-to-end.",
        "Developed computer-vision models for boundary and structure detection.",
        "Automated conversion of raw scans into structured, CAD-ready 2D/3D layouts.",
      ],
      metrics: [
        { label: "Survey workflow", value: "Automated" },
        { label: "Output", value: "CAD-ready 2D/3D" },
        { label: "Input", value: "Raw 3D scans" },
      ],
      stack: ["Python", "Computer Vision", "3D Geometry", "ML Pipelines"],
      outcome:
        "Cut manual effort in spatial surveys by turning raw scans directly into structured layouts designers could use.",
    },
  },
  {
    slug: "breast-cancer-detection",
    name: "Breast Cancer Detection",
    tagline: "Logistic Regression classifier for tumor diagnosis",
    desc: "Built a Logistic Regression classification model using Scikit-learn for tumor detection. Performed rigorous preprocessing, feature scaling, and evaluation to ensure high accuracy.",
    image: "/images/projects/breast_cancer.png",
    tags: ["Classification", "Scikit-Learn", "Healthcare"],
    featured: true,
    links: { code: "https://github.com/Karthi2001MCA" },
    caseStudy: {
      problem:
        "Distinguishing malignant from benign tumors reliably from diagnostic measurements, where false negatives carry serious cost.",
      approach: [
        "Performed rigorous data preprocessing and feature scaling.",
        "Trained a Logistic Regression classifier with Scikit-learn.",
        "Evaluated with accuracy, precision, recall and confusion-matrix analysis.",
      ],
      metrics: [
        { label: "Model", value: "Logistic Regression" },
        { label: "Focus", value: "High recall" },
        { label: "Library", value: "Scikit-Learn" },
      ],
      stack: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
      outcome:
        "A reliable, interpretable baseline classifier with strong evaluation discipline suited to a sensitive medical use case.",
    },
  },
  {
    slug: "air-quality-index-prediction",
    name: "Air Quality Index Prediction",
    tagline: "Random Forest regression for environmental monitoring",
    desc: "Developed a Random Forest regression model to predict AQI using environmental data. Identified key pollutants using feature importance techniques to aid environmental monitoring.",
    image: "/images/projects/aqi_prediction.png",
    tags: ["Regression", "Random Forest", "Environmental"],
    featured: true,
    links: { code: "https://github.com/Karthi2001MCA" },
    caseStudy: {
      problem:
        "Predicting the Air Quality Index from environmental sensor data and understanding which pollutants drive it.",
      approach: [
        "Cleaned and engineered features from environmental data.",
        "Trained a Random Forest regression model to predict AQI.",
        "Used feature-importance analysis to identify the most influential pollutants.",
      ],
      metrics: [
        { label: "Model", value: "Random Forest" },
        { label: "Task", value: "Regression" },
        { label: "Insight", value: "Key pollutant ranking" },
      ],
      stack: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
      outcome:
        "Accurate AQI predictions plus an interpretable ranking of pollutants to support environmental monitoring decisions.",
    },
  },
];

/**
 * Complete catalog of public repositories on https://github.com/Karthi2001MCA
 */
export const githubRepos: GitHubRepo[] = [
  {
    name: "spendwise-expense-tracker",
    title: "SpendWise Expense Tracker",
    description:
      "A full-stack personal expense management application built using Python, Flask, SQLite, HTML, CSS and Vanilla JavaScript.",
    url: "https://github.com/Karthi2001MCA/spendwise-expense-tracker",
    language: "Python",
    category: "Full-Stack & APIs",
    updatedAt: "2026",
  },
  {
    name: "fin-sight-ai",
    title: "FinSight AI",
    description:
      "AI-driven financial insights and intelligent analytics application built with Python.",
    url: "https://github.com/Karthi2001MCA/fin-sight-ai",
    language: "Python",
    category: "AI & ML",
    updatedAt: "2026",
  },
  {
    name: "task-management-api",
    title: "Task Management REST API",
    description:
      "Task Management REST API built with FastAPI, PostgreSQL and Docker.",
    url: "https://github.com/Karthi2001MCA/task-management-api",
    language: "Python",
    category: "Full-Stack & APIs",
    updatedAt: "2026",
  },
  {
    name: "Cold-Chain_Logistics_AI-FDE-Project",
    title: "Cold-Chain Logistics AI",
    description:
      "AI Forward-Deployed Engineering project focused on cold-chain logistics monitoring and predictive analytics.",
    url: "https://github.com/Karthi2001MCA/Cold-Chain_Logistics_AI-FDE-Project",
    language: "Python",
    category: "AI & ML",
    updatedAt: "2026",
  },
  {
    name: "TEXT-TO-SQL",
    title: "Text-to-SQL Analytics",
    description:
      "Natural-language to SQL analytics pipeline examining Year-over-Year (YoY) sales growth by country.",
    url: "https://github.com/Karthi2001MCA/TEXT-TO-SQL",
    language: "Python",
    category: "AI & ML",
    updatedAt: "2026",
  },
  {
    name: "AI-NEWS-AGGREGATOR",
    title: "AI News Aggregator",
    description:
      "Automated AI news aggregation and curation workflow for tracking emerging AI updates.",
    url: "https://github.com/Karthi2001MCA/AI-NEWS-AGGREGATOR",
    language: "Python",
    category: "AI & ML",
    updatedAt: "2026",
  },
  {
    name: "ai-study-buddy",
    title: "AI Study Buddy",
    description:
      "AI-powered study companion designed to assist with interactive learning and concept revision.",
    url: "https://github.com/Karthi2001MCA/ai-study-buddy",
    language: "Python",
    category: "AI & ML",
    updatedAt: "2026",
  },
  {
    name: "Regional-Sales-Analysis-Python-Sql-Power-Bi-",
    title: "Regional Sales Analysis",
    description:
      "End-to-end Regional Sales Analysis combining Python data cleaning, SQL querying, and Power BI dashboards.",
    url: "https://github.com/Karthi2001MCA/Regional-Sales-Analysis-Python-Sql-Power-Bi-",
    language: "Jupyter Notebook",
    category: "Data Analytics",
    updatedAt: "2026",
  },
  {
    name: "Customer_Behavior_Analysis",
    title: "Customer Behavior Analysis",
    description:
      "Data analytics project showcasing customer behavior analysis using Python, SQL, and Power BI.",
    url: "https://github.com/Karthi2001MCA/Customer_Behavior_Analysis",
    language: "Jupyter Notebook",
    category: "Data Analytics",
    updatedAt: "2026",
  },
  {
    name: "Karthik_Portfolio",
    title: "Karthik Portfolio",
    description:
      "Personal portfolio website built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and TensorFlow.js.",
    url: "https://github.com/Karthi2001MCA/Karthik_Portfolio",
    language: "TypeScript",
    category: "Full-Stack & APIs",
    updatedAt: "2026",
  },
  {
    name: "Karthi2001MCA",
    title: "GitHub Profile (Karthi2001MCA)",
    description:
      "Profile README and overview for Karthik Babu — Aspiring Data Scientist & MCA Graduate.",
    url: "https://github.com/Karthi2001MCA/Karthi2001MCA",
    language: "Markdown",
    category: "Academic & CS",
    updatedAt: "2026",
  },
  {
    name: "MAIN-PROJECT",
    title: "MCA Main Project",
    description:
      "Postgraduate MCA main capstone web application project.",
    url: "https://github.com/Karthi2001MCA/MAIN-PROJECT",
    language: "HTML",
    category: "Full-Stack & APIs",
    updatedAt: "2024",
  },
  {
    name: "MINI_PROJECT",
    title: "MCA Mini Project",
    description:
      "Postgraduate MCA mini web application project.",
    url: "https://github.com/Karthi2001MCA/MINI_PROJECT",
    language: "HTML",
    category: "Full-Stack & APIs",
    updatedAt: "2024",
  },
  {
    name: "NETWORK-LAB",
    title: "Network Lab",
    description:
      "Computer Networks laboratory programs and shell scripting exercises.",
    url: "https://github.com/Karthi2001MCA/NETWORK-LAB",
    language: "Shell",
    category: "Academic & CS",
    updatedAt: "2023",
  },
  {
    name: "ADBMS",
    title: "Advanced DBMS",
    description:
      "Advanced Database Management Systems coursework and SQL/PLSQL implementations.",
    url: "https://github.com/Karthi2001MCA/ADBMS",
    language: "SQL",
    category: "Data Analytics",
    updatedAt: "2023",
  },
  {
    name: "JAVA",
    title: "Java Programming Lab",
    description:
      "Object-oriented programming, data handling, and Java coursework.",
    url: "https://github.com/Karthi2001MCA/JAVA",
    language: "Java",
    category: "Academic & CS",
    updatedAt: "2023",
  },
  {
    name: "WEB-PROGRAMMING",
    title: "Web Programming Lab",
    description:
      "Core web technologies, responsive layouts, and interactive frontend exercises.",
    url: "https://github.com/Karthi2001MCA/WEB-PROGRAMMING",
    language: "HTML",
    category: "Academic & CS",
    updatedAt: "2023",
  },
  {
    name: "PYTHON",
    title: "Python Foundations",
    description:
      "Python programming exercises, algorithms, and scripting fundamentals.",
    url: "https://github.com/Karthi2001MCA/PYTHON",
    language: "Python",
    category: "Academic & CS",
    updatedAt: "2023",
  },
  {
    name: "DATA-STRUCTURE",
    title: "Data Structures in C",
    description:
      "Foundational data structures and algorithms implemented in C.",
    url: "https://github.com/Karthi2001MCA/DATA-STRUCTURE",
    language: "C",
    category: "Academic & CS",
    updatedAt: "2023",
  },
];

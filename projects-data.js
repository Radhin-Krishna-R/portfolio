const projectsData = [
  {
    "title": "Maven Fuzzy Factory: E-Commerce BI Audit",
    "category": "Business Intelligence & SQL",
    "description": "End-to-end e-commerce Business Intelligence audit in MySQL 8.0 and Python across 472K+ sessions: funnel drop-off, A/B testing, unit economics, defect detection, and customer LTV.",
    "tags": [
      "SQL",
      "MySQL",
      "Business Intelligence",
      "A/B Testing",
      "Python",
      "Unit Economics"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/maven factory.html",
    "image": "thumbnails/maven factory.jpeg"
  },
  {
    "title": "Telecom Churn Dashboard",
    "category": "BI & Tableau",
    "description": "An interactive Tableau dashboard for understanding, predicting, and reducing customer churn in telecom, with views for KPIs, customer profiles, contracts, and product performance.",
    "tags": [
      "Tableau",
      "Churn Analysis",
      "Telecom",
      "Dashboard"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/telecom-churn.html",
    "image": "thumbnails/telecom.jpeg"
  },
  {
    "title": "Market Performance: Indian Luggage & Apparel Industry",
    "category": "Quantitative Finance & Python",
    "description": "An end-to-end quantitative study of 11 NSE-listed Indian luggage, apparel, and textile brands (2021–2026), testing CAPM via OLS regression and Weak-Form EMH via Ljung-Box and ACF diagnostics.",
    "tags": [
      "Python",
      "Quantitative Finance",
      "CAPM",
      "EMH",
      "yfinance",
      "Econometrics"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/luggage industry analysis.html",
    "image": "thumbnails/luggage.jpeg"
  },
  {
    "title": "Ground Truth: What 42 Business Owners Taught Me About India's MSME Credit Gap",
    "category": "BI & Tableau",
    "description": "An interactive Tableau dashboard for exploring survey responses, uncovering demographic trends, and turning qualitative and quantitative feedback into actionable insights.",
    "tags": [
      "Tableau",
      "Survey Analysis",
      "Data Visualization",
      "Dashboard"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/Survey Analysis.html",
    "image": "thumbnails/msme.jpeg"
  },
  {
    "title": "Offline Image Captioning & Object Detection",
    "category": "Deep Learning & Computer Vision",
    "description": "My final-year undergraduate capstone project: a lightweight, fully offline object detection and image captioning system using YOLOv11n, EfficientNet, and Attention-based Encoder-Decoder models, built for sub-200ms edge deployment.",
    "tags": [
      "Deep Learning",
      "Computer Vision",
      "YOLOv11",
      "TensorFlow",
      "Streamlit"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/image Captioning.html",
    "image": "thumbnails\\image caption.jpeg"
  },
  {
    "title": "Customer Complaint Analysis",
    "category": "Machine Learning & EDA",
    "description": "End-to-end data cleaning, exploratory data analysis, PCA feature selection, and multi-model classification to predict consumer financial disputes.",
    "tags": [
      "Python",
      "Scikit-Learn",
      "Machine Learning",
      "EDA",
      "PCA"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/Customer compliant.html",
    "image": "thumbnails/customer compliant.jpeg"
  },
  {
    "title": "Music App Database: SQL Project",
    "category": "SQL & Database Analytics",
    "description": "PostgreSQL 16.2 relational analysis of an 11-table music store database covering regional revenue, high-value customers, rock concert city selection, and CTE-driven genre insights.",
    "tags": [
      "PostgreSQL",
      "SQL",
      "Database Schema",
      "CTEs",
      "Data Analysis"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/Music Store SQL.html",
    "image": "thumbnails/music.jpeg"
  },
  {
    "title": "EPL 2022–23: Evaluating Attacking Indices",
    "category": "BI & Tableau",
    "description": "Web-scraped FBref data and an interactive Tableau dashboard evaluating English Premier League 2022–23 attacking metrics—Goals vs. xG, Assists vs. xA, and Ball Progression.",
    "tags": [
      "Tableau",
      "Python",
      "Web Scraping",
      "Sports Analytics",
      "FBref"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/epl.html",
    "image": "thumbnails/epl.jpeg"
  },
  {
    "title": "Indian Super League: Playmakers & Goals",
    "category": "BI & Tableau",
    "description": "A dual-dashboard Tableau study of the Indian Super League (ISL), analyzing creative playmaking metrics alongside league-wide goal-scoring patterns.",
    "tags": [
      "Tableau",
      "Sports Analytics",
      "ISL",
      "Football",
      "Dashboard"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/isl.html",
    "image": "thumbnails/isl.jpeg"
  },
  {
    "title": "Tableau & BI Learning Collection",
    "category": "BI & Tableau",
    "description": "A curated collection of eight interactive Tableau dashboards and custom chart experiments—covering AMD stock trends, Veranda analytics, Assassin's Creed, Billie Eilish, Circular Sankey, Jitter Bar, Dendrogram, and Sunburst charts.",
    "tags": [
      "Tableau",
      "Business Intelligence",
      "Data Visualization",
      "Custom Charts"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/learning tableau.html",
    "image": "thumbnails/learning tableau.jpeg"
  },
  {
    "title": "Women in Indian Cinema: Bechdel Test Analysis",
    "category": "BI & Tableau",
    "description": "An editorial Tableau dashboard evaluating female representation in Indian cinema through the Bechdel Test—tracking historical pass rates, box-office profitability, and genre-level disparities.",
    "tags": [
      "Tableau",
      "Data Storytelling",
      "Cinema Analytics",
      "Bechdel Test",
      "Dashboard"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/women in indian cinema.html",
    "image": "thumbnails/women in indian cinema.jpeg"
  },
  {
    "title": "Macro, Climate & Infrastructure Dashboards",
    "category": "BI & Tableau",
    "description": "Four interactive Tableau data stories spanning a century of Kerala rainfall, global subsea optical cables, Brunei's economic profile, and India's 2024 pre-election macroeconomic landscape.",
    "tags": [
      "Tableau",
      "Geospatial",
      "Macroeconomics",
      "Climate Data",
      "Long-Form Viz"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/extra.html",
    "image": "thumbnails/extra.jpeg"
  },
  {
    "title": "JPMorgan Chase Quantitative Research Simulation",
    "category": "Quantitative Finance & ML",
    "description": "End-to-end quantitative research prototypes from the JPMorgan Chase & Co. simulation: natural gas seasonal price extrapolation, storage contract valuation, Random Forest credit default modeling (99.6% accuracy), and FICO score quantization.",
    "tags": [
      "Python",
      "Quantitative Finance",
      "Time Series",
      "Credit Risk",
      "Random Forest",
      "SciPy"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/credit.html",
    "image": "thumbnails/credit.jpeg"
  },
  {
    "title": "Lok Sabha Election Analysis 2024",
    "category": "SQL & Database Analytics",
    "description": "End-to-end SQL Server analysis of the 2024 Indian General Elections across 543 constituencies—covering alliance seat shares, party-wise breakdowns, EVM vs. postal votes, and state-level KPIs.",
    "tags": [
      "SQL Server",
      "T-SQL",
      "Data Analysis",
      "CTEs",
      "Window Functions"
    ],
    "actionLabel": "Read Case Study",
    "link": "projects/election.html",
    "image": "thumbnails/election.jpeg"
  }
];

export const siteConfig = {
  name: "Vignesh   Batchu",
  role: "Full Stack & AI Engineer",
  email: "dhanasaivenkatavigneshbatchu@gmail.com",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/Saivigneshb15", // Update with your actual GitHub link
    linkedin: "https://www.linkedin.com/in/vignesh-batchu-b00a3b1a4/", // Update with your actual LinkedIn link
  },
  navItems: [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ],
  hero: {
    title: "Building the Future of Scalable AI Systems",
    description: "Professional Full Stack & AI Engineer with 4+ years of experience architecting production-grade computer vision pipelines, autonomous systems, and distributed platforms at scale.",
    image: "/profile.png"
  },
  research: {
    title: "All-In-One Data Cleansing Tool (AIODCT)",
    authors: "Vignesh Batchu, et al.",
    platform: "NeurIPS Platform",
    pdf: "/research.pdf",
    link: "https://neurips.cc/",
    abstract: "With the rise of data-centric AI, the quality of data plays a key role in building effective deep learning models. However, real-world data often contains noise, especially in applications like autonomous driving. In this work, we propose a modular tool that uses deep learning to detect and remove noisy data. The tool includes pipelines for data curation and provides useful insights, reducing manual effort. Integrating this tool into the model development process can improve data quality, simplify annotation, and enhance overall model performance.",
    specs: [
      { label: "Domain", value: "Computer Vision - Deep Learning" },
      { label: "Architecture", value: "Modular AI Pipeline" },
      { label: "Framework", value: "PyTorch / CUDA" }
    ]
  },
  skillCategories: [
    {
      title: "AI / Machine Learning",
      icon: "Brain",
      skills: ["Generative AI", "LLMs", "NLP", "TensorFlow", "PyTorch", "Detectron2", "Scikit-learn", "Hugging Face", "OpenAI API", "RAG", "Vector Embeddings", "ChromaDB", "Fine Tuning", "Transfer Learning", "Prompt Engineering", "LSTM", "RNN", "CNN"]
    },
    {
      title: "Computer Vision",
      icon: "ShieldCheck",
      skills: ["YOLO", "Faster R-CNN", "Mask R-CNN", "ResNet", "Segmentation (Semantic/Instance/Panoptic)", "3D Point Cloud (Lidar)", "OpenCV", "Baslor/Gocator Sensors"]
    },
    {
      title: "Programming Languages",
      icon: "Code2",
      skills: ["Python", "JavaScript", "TypeScript", "Java", "C", "C++", "SQL", "PL/SQL", "Bash", "PLCnext Engineer"]
    },
    {
      title: "Backend & APIs",
      icon: "Server",
      skills: ["FastAPI", "Flask", "AsyncIO", "WebSocket", "REST APIs", "Node.js", "SQLAlchemy ORM", "Pydantic"]
    },
    {
      title: "Frontend",
      icon: "Globe",
      skills: ["React.js", "HTML5", "CSS3", "JavaScript", "XML", "npm", "pywebview"]
    },
    {
      title: "Cloud & DevOps",
      icon: "Cloud",
      skills: ["AWS (EC2, Lambda, SageMaker, S3, RDS)", "Azure", "Docker", "Docker Compose", "Kubernetes", "CI/CD (Github Actions)", "Terraform", "Prometheus", "Grafana", "Agile/Scrum"]
    },
    {
      title: "Database",
      icon: "Database",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "ChromaDB", "SQLite", "Oracle"]
    },
    {
      title: "Messaging & Tools",
      icon: "Zap",
      skills: ["MQTT", "RabbitMQ", "Kafka", "Debezium", "Pub/Sub", "Git", "Playwright", "Selenium", "Postman", "Swagger", "Jupyter"]
    },
    {
      title: "Core Competencies",
      icon: "Cpu",
      skills: ["Data Structures", "Algorithms", "System Design Patterns", "System Interface Integration"]
    }
  ],
  experiences: [
    {
      company: "Universal Robotics",
      role: "Machine Learning Engineer",
      period: "Dec 2024 – Present",
      location: "Nashville, TN",
      points: [
        "Architected and deployed an end to end MLOps pipeline for Universal’s DeepEye, reducing manual inspection effort by 80% and enabling automated Pallet/SKU classification.",
        "Integrated and fine-tuned high throughput inference systems for pallet inspection and defect detection with Basler and Gocator sensor feeds.",
        "Attained 94.2% detection accuracy for daily inferences on edge devices; engineered production-grade CV models (ResNet-50, Mask R-CNN, YOLOv8).",
        "Engineered full MLOps lifecycle on AWS (EC2/S3) for robot guidance, automated model rollout, and optimized inference.",
        "Built 3D object detection pipelines fusing RGB + depth data for Fanuc Robot sorting and Canister bin-picking operations.",
        "Orchestrated scalable model deployment across client edge hardware via blue-green strategy using NSSM wrappers."
      ]
    },
    {
      company: "Universal Robotics",
      role: "Full Stack Engineer",
      period: "Dec 2024 – Present",
      location: "Nashville, TN",
      points: [
        "Designed and delivered Automated Control Systems (ACS) for robotics deployments as microservices using FastAPI and AsyncIO.",
        "Integrated protocols across REST API, Redis Pub/Sub, MQTT, and WebSockets for coordination across Gantry and PLCNext protocols.",
        "Developed Diagnostic (NeoDiag) and Analytics (Neolytics) tools with React.js frontend for real-time monitoring and operational insights.",
        "Led zero-data-loss cloud migration from on-prem to AWS using Debezium CDC, RabbitMQ, and CloudFormation.",
        "Established CI/CD pipelines using Jenkins for backend (FastAPI) and frontend (React) automation."
      ]
    },
    {
      company: "Your Passion 1st, NGO",
      role: "Data Analyst",
      period: "Jul 2024 – Dec 2024",
      location: "USA",
      points: [
        "Centralized fragmented program data into PostgreSQL via robust Python (Pandas) ETL pipelines, eliminating 50% of manual Excel work.",
        "Built Power BI/Tableau dashboards for volunteer activity and funding trends, increasing stakeholder engagement by 25%.",
        "Optimized SQL queries and reporting tables, improving dashboard latency by 60%.",
        "Built simple REST endpoints for internal data access and automated daily/weekly reporting workflows using cron."
      ]
    },
    {
      company: "California State University Long Beach",
      role: "Graduate Research Assistant",
      period: "Sep 2022 – May 2024",
      location: "Long Beach, CA",
      points: [
        "Built a scalable web data extraction pipeline using Python (Selenium/BS4), reducing end-to-end extraction time by 66%.",
        "Optimized ingestion workflows by improving HTML/DOM traversal logic, cutting data extraction time from 3 hours to 1 hour.",
        "Engineered data storage solutions using MongoDB and Postgres SQL, improving system capacity and reliability.",
        "Supported academic instruction by providing one-on-one guidance on technical concepts and assignments."
      ]
    },
    {
      company: "TCS (Waymo)",
      role: "Deep Learning Engineer",
      period: "July 2021 – Aug 2022",
      location: "Hyderabad, India",
      points: [
        "Improved data annotation efficiency by 50% by redesigning and scaling DAS workflows for TCS Autoscape.",
        "Leveraged semi-supervised annotation pipelines using AWS SageMaker and Supervisely, improving labeling consistency by 50%+.",
        "Developed and deployed computer vision models (YOLO, Faster R-CNN) achieving 95% precision for object detection.",
        "Pioneered image clustering method for segmentation models, cutting annotation time by ~50% and lowering operational costs.",
        "Collaborated with cross-functional teams to integrate ML pipelines with AWS/Azure for scalable ingestion and deployment."
      ]
    },
    {
      company: "TCS (Waymo)",
      role: "Software Development Engineer",
      period: "Jan 2021 – July 2021",
      location: "Hyderabad, India",
      points: [
        "Developed DAS (Data Annotation Studio), an internal ML platform, reducing experiment setup time by 76%.",
        "Built React.js UI components for job configuration, experiment tracking, and results monitoring.",
        "Developed backend services in Python (REST APIs) to handle job creation, input validation, and pipeline triggering.",
        "Integrated S3-based datasets with model configurations, improving reproducibility and end-to-end flow.",
        "Migrated ad-hoc scripts into the core platform, reducing manual setup time by 60%."
      ]
    },
    {
      company: "Make A Difference, NGO",
      role: "Software Developer",
      period: "June 2019 – Dec 2020",
      location: "India",
      points: [
        "Analyzed data using Python and SQL, enhancing program effectiveness and operational efficiency by 20%.",
        "Managed databases of volunteer information, ensuring data accuracy and improving volunteer retention.",
        "Analyzed children's progress data using regression models to identify trends and inform program strategies.",
        "Created detailed reports and visualizations using Tableau and Matplotlib, increasing stakeholder engagement by 25%."
      ]
    }
  ],
  projects: [
    {
      title: "AJAS - Distributed Agentic AI",
      subtitle: "Agentic AI Automated Job Application System",
      problem: "Applying for jobs manually takes 40+ hours/week with low conversion.",
      contribution: "Architected sub-second RAG scoring engine and multi-platform desktop agents.",
      tech: ["Agentic AI", "FastAPI", "ChromaDB", "LLMs"],
      impact: "100% lifecycle job application automation with 95% semantic match accuracy.",
      links: { github: "https://github.com/Saivigneshb15/AJAS", demo: undefined },
      architecture: "Microservices backend + Vector DB + Nuitka-compiled Desktop Agents."
    },
    {
      title: "DeepEye MLOps",
      subtitle: "Enterprise AI & Robotic Control",
      problem: "Required real-time pallet inspection and defect detection across distributed edge hardware with ACS integration.",
      contribution: "Built an ML pipeline with AWS infra, inference tool 'DeepEye' with UI, and Integrated with Automated Control System (ACS).",
      tech: ["AWS", "PyTorch", "React.js", "FastAPI", "NSSM"],
      impact: "80% manual effort reduction with 94.2% detection accuracy across 15 distribution centers.",
      links: { github: undefined, demo: undefined },
      architecture: "Cloud training hub with blue-green model rollout to edge executables and real-time ACS coordination."
    },
    {
      title: "Data Annotation Studio",
      subtitle: "Ground Truth Automation for AV",
      problem: "Manual annotation systems for Autonomous Vehicles were too slow to meet the demands of state-of-the-art models.",
      contribution: "Developed the core ML platform (DAS) for TCS Autoscape, integrating S3 datasets and model registry.",
      tech: ["React.js", "Python", "AWS SageMaker", "S3", "Docker"],
      impact: "Reduces experiment setup time by 76% and improved labeling efficiency by 50%+.",
      links: { github: undefined, demo: undefined },
      architecture: "Centralized internal platform for managing training/testing jobs with hyperparameter configuration and evaluation metrics."
    }
  ]
};

export type SiteConfig = typeof siteConfig;

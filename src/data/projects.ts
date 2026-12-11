export const projects = [
  {
    "number": "01",
    "name": "CloudML Ops",
    "category": "Cloud & Machine Learning",
    "description": "End-to-end customer churn prediction platform integrating reproducible training, experiment tracking, REST inference and operational monitoring.",
    "technologies": "Python / Scikit-learn / MLflow / FastAPI / Docker / Kubernetes / Terraform / Prometheus / Grafana",
    "metrics": [
      {
        "value": "58",
        "label": "Automated tests"
      },
      {
        "value": "70.02%",
        "label": "Code coverage"
      },
      {
        "value": "0.8434",
        "label": "Test ROC-AUC"
      }
    ],
    "images": [
      {
        "src": "/images/projects/grafana-dashboard.png",
        "caption": "Local Kubernetes monitoring under synthetic traffic."
      },
      {
        "src": "/images/projects/mlflow-experiments.png",
        "caption": "MLflow experiment tracking."
      },
      {
        "src": "/images/projects/fastapi-swagger.png",
        "caption": "REST API documentation."
      },
      {
        "src": "/images/projects/kubernetes-workloads.png",
        "caption": "Local Kubernetes workloads."
      }
    ],
    "architecture": [
      "Customer data",
      "Preprocessing",
      "Training & MLflow",
      "FastAPI inference",
      "Kubernetes",
      "Prometheus & Grafana"
    ],
    "implementation": [
      "Prepared 7,043 customer records and compared three models using five-fold stratified cross-validation.",
      "Implemented single and batch inference, health checks and metrics.",
      "Validated two API replicas, persistent storage and pod replacement.",
      "Automated tests and public container publishing with GitHub Actions."
    ],
    "findings": "Gradient Boosting achieved 80.62% holdout accuracy and 0.8434 ROC-AUC.",
    "limitations": "Local deployment; production authentication, TLS and drift detection are not implemented.",
    "url": "https://github.com/1kab1/cloudml-ops",
    "links": [
      {
        "label": "Release v1.0.0",
        "url": "https://github.com/1kab1/cloudml-ops/releases/tag/v1.0.0"
      }
    ]
  },
  {
    "number": "02",
    "name": "Network Traffic Classifier",
    "category": "Machine Learning & Cybersecurity",
    "description": "Experimental intrusion detection using CIC-IDS2017 and Random Forest to classify benign, DDoS, PortScan and Web Attack flows.",
    "technologies": "Python / Scikit-learn / Pandas / NumPy / Streamlit / Joblib",
    "metrics": [
      {
        "value": "~2.8M",
        "label": "Source dataset flows"
      },
      {
        "value": "439,002",
        "label": "Prepared flows"
      },
      {
        "value": "99.94%",
        "label": "Random-split accuracy"
      }
    ],
    "images": [
      {
        "src": "/images/projects/network-confusion-matrix.png",
        "caption": "Four-class Random Forest confusion matrix."
      },
      {
        "src": "/images/projects/network-feature-importance.png",
        "caption": "Feature importance from the earlier binary experiment."
      },
      {
        "src": "/images/projects/network-traffic-visualization.png",
        "caption": "Network traffic visualization."
      }
    ],
    "architecture": [
      "CIC-IDS2017",
      "Cleaning",
      "78 numerical features",
      "Random Forest",
      "Evaluation",
      "Streamlit"
    ],
    "implementation": [
      "Compared binary, three-class and four-class models.",
      "Investigated class imbalance, duplicates and potential leakage.",
      "Evaluated benign traffic from different capture days.",
      "Built CSV upload, prediction and evaluation dashboard."
    ],
    "findings": "Web Attack recall was 91.61%. Removing class weighting reduced Monday false alarms from 625 to 138 (0.0261% false-positive rate).",
    "limitations": "Source dataset size is approximate. Random-split accuracy may overestimate generalization; independent attack-containing capture validation is missing. Monday was used for model selection.",
    "url": "https://github.com/1kab1/network-traffic-classifier",
    "links": [
      {
        "label": "Interactive demo",
        "url": "https://network-traffic-classifier-1kab1.streamlit.app/"
      },
      {
        "label": "Evaluation report",
        "url": "https://github.com/1kab1/network-traffic-classifier/blob/HEAD/EVALUATION.md"
      }
    ]
  },
  {
    "number": "03",
    "name": "Voice FAQ Assistant",
    "category": "Applied AI & Cloud Deployment",
    "description": "Voice-enabled question answering combining cloud speech recognition, FAQ retrieval and AI responses in a Flask application.",
    "technologies": "Python / Flask / Groq Whisper / GroqCloud / SQLite / Docker / Gunicorn / Render",
    "metrics": [
      {
        "value": "3",
        "label": "Input methods"
      },
      {
        "value": "2",
        "label": "Primary answer paths"
      },
      {
        "value": "Render",
        "label": "Cloud hosting"
      }
    ],
    "images": [
      {
        "src": "/images/projects/voice-assistant-demo.png",
        "caption": "Application demonstration."
      },
      {
        "src": "/images/projects/voice-assistant-full-page.jpeg",
        "caption": "Full application interface."
      }
    ],
    "architecture": [
      "Text / microphone / upload",
      "Whisper for audio",
      "Flask",
      "FAQ or GroqCloud",
      "SQLite history",
      "Browser speech playback"
    ],
    "implementation": [
      "Integrated microphone, text and audio upload inputs.",
      "Implemented FAQ matching and AI fallback, with optional Ollama support.",
      "Stored conversation history and added browser speech synthesis.",
      "Moved local Whisper inference to a cloud API to reduce memory requirements."
    ],
    "findings": "Cloud transcription enabled deployment on Render free-tier infrastructure.",
    "limitations": "Cold starts and API limits apply. History lacks per-user isolation; do not submit sensitive information.",
    "url": "https://github.com/1kab1/voice-faq-assistant",
    "links": [
      {
        "label": "Interactive demo",
        "url": "https://voice-faq-assistant.onrender.com"
      }
    ]
  },
  {
    "number": "04",
    "name": "CloudOps CI/CD",
    "category": "Cloud Infrastructure & DevOps",
    "description": "Automated testing and container publishing combined with declarative local Kubernetes infrastructure.",
    "technologies": "Python / FastAPI / Pytest / Docker / GitHub Actions / GHCR / Kubernetes / Terraform",
    "metrics": [
      {
        "value": "2",
        "label": "API replicas"
      },
      {
        "value": "2",
        "label": "Image tag types"
      },
      {
        "value": "IaC",
        "label": "Terraform infrastructure"
      }
    ],
    "images": [],
    "architecture": [
      "GitHub repository",
      "Actions: test & build",
      "GHCR image",
      "Manual Terraform apply",
      "Local Kubernetes: two replicas",
      "Kubernetes Service"
    ],
    "implementation": [
      "Automated tests, Docker builds and GHCR publishing.",
      "Tagged images with latest and commit SHA.",
      "Managed namespace, deployment and service using Terraform.",
      "Demonstrated readiness, liveness and automatic pod replacement."
    ],
    "findings": "Kubernetes maintains two API replicas and replaces deleted pods.",
    "limitations": "CI and image publishing are automated; local Kubernetes deployment is manual.",
    "url": "https://github.com/1kab1/cloudops-cicd",
    "links": [
      {
        "label": "CI pipeline",
        "url": "https://github.com/1kab1/cloudops-cicd/actions"
      }
    ]
  },
  {
    "number": "05",
    "name": "MiniLang",
    "category": "Software Engineering & Systems",
    "description": "A handwritten C++17 interpreter with recursive descent parsing, abstract syntax trees and the Visitor pattern.",
    "technologies": "C++17 / STL / RAII / GoogleTest / CMake / GitHub Actions",
    "metrics": [
      {
        "value": "16/16",
        "label": "Tests passed"
      },
      {
        "value": "3",
        "label": "CI platforms"
      },
      {
        "value": "0.26s",
        "label": "Local test time"
      }
    ],
    "images": [],
    "architecture": [
      "Source code",
      "Lexer",
      "Token stream",
      "Recursive descent parser",
      "Abstract syntax tree",
      "Evaluator / AST Printer"
    ],
    "implementation": [
      "Used std::string_view for lexical analysis and std::unique_ptr for AST ownership.",
      "Implemented precedence, associativity, variables and integer arithmetic.",
      "Separated evaluation and AST printing with visitors.",
      "Detected overflow, division by zero and syntax errors."
    ],
    "findings": "All 16 tests passed locally; CI passed on Windows, Linux and macOS.",
    "limitations": "Integer-only educational language with global scope; no functions, loops or recursion-depth protection.",
    "url": "https://github.com/1kab1/MiniLang",
    "links": [
      {
        "label": "Release v1.0.0",
        "url": "https://github.com/1kab1/MiniLang/releases/tag/v1.0.0"
      },
      {
        "label": "Cross-platform CI",
        "url": "https://github.com/1kab1/MiniLang/actions"
      }
    ]
  }
]

export const additionalProjects = [
  {
    name: 'StudentTaskManager',
    description:
      'A Java Swing desktop application for managing student tasks and deadlines.',
    technologies: 'Java / Swing',
    url: 'https://github.com/1kab1/StudentTaskManager',
  },
  {
    name: 'C++ Snake Game',
    description:
      'A cross-platform console game featuring real-time keyboard controls, collision detection and persistent high scores.',
    technologies: 'C++ / Object-Oriented Programming',
    url: 'https://github.com/1kab1/cpp-snake-game',
  },
]

# Anonymized Resume Dataset
# All personally identifiable information has been removed

resumes = [
    {
        "id": "resume_001",
        "title": "Senior Machine Learning Engineer",
        "summary": "Senior ML Engineer with 7 years of experience building production-grade ML systems. Specialized in NLP, computer vision, and large-scale model deployment. Strong background in Python, PyTorch, and cloud infrastructure.",
        "skills": {
            "languages": ["Python", "Scala", "SQL", "C++"],
            "frameworks": ["PyTorch", "TensorFlow", "Hugging Face Transformers", "LangChain", "FastAPI", "Spark"],
            "tools": ["Docker", "Kubernetes", "MLflow", "Airflow", "Git", "Terraform"],
            "cloud": ["AWS SageMaker", "GCP Vertex AI", "Azure ML"],
            "specializations": ["NLP", "Computer Vision", "LLMs", "MLOps", "Distributed Training"]
        },
        "experience": [
            {
                "role": "Senior ML Engineer",
                "company": "[Tech Company - ANONYMIZED]",
                "duration": "3 years",
                "description": "Led development of a real-time recommendation system serving 50M+ users. Fine-tuned LLMs for domain-specific tasks. Built MLOps pipeline reducing deployment time by 70%. Mentored junior engineers."
            },
            {
                "role": "ML Engineer",
                "company": "[AI Startup - ANONYMIZED]",
                "duration": "2.5 years",
                "description": "Developed computer vision models for object detection (YOLO, Faster R-CNN). Built NLP pipeline for sentiment analysis and entity recognition. Achieved 94% accuracy on benchmark datasets."
            },
            {
                "role": "Data Scientist",
                "company": "[Financial Firm - ANONYMIZED]",
                "duration": "1.5 years",
                "description": "Built predictive models for fraud detection. Developed time-series forecasting for risk assessment. Reduced false positives by 40%."
            }
        ],
        "education": [
            {
                "degree": "M.S. Computer Science (Machine Learning)",
                "institution": "[University - ANONYMIZED]",
                "year": "2017"
            }
        ],
        "certifications": ["AWS Certified Machine Learning Specialty", "Google Professional ML Engineer", "Deep Learning Specialization (Coursera)"],
        "projects": [
            "Open-source LLM fine-tuning toolkit (2k+ GitHub stars)",
            "Real-time video analytics platform using YOLO and DeepSORT",
            "Distributed training framework for large language models"
        ]
    },
    {
        "id": "resume_002",
        "title": "Computer Vision Engineer",
        "summary": "Computer Vision Engineer with 5 years of experience in medical imaging, autonomous driving, and industrial inspection. Expert in deep learning architectures and real-time inference optimization.",
        "skills": {
            "languages": ["Python", "C++", "CUDA"],
            "frameworks": ["PyTorch", "OpenCV", "TensorRT", "ONNX", "Detectron2", "MMDetection"],
            "tools": ["Docker", "Weights & Biases", "DVC", "Git", "Jenkins"],
            "cloud": ["AWS", "GCP"],
            "specializations": ["Object Detection", "Image Segmentation", "3D Vision", "Edge Deployment", "Medical Imaging"]
        },
        "experience": [
            {
                "role": "Computer Vision Engineer",
                "company": "[Autonomous Vehicles Company - ANONYMIZED]",
                "duration": "2 years",
                "description": "Developed perception stack for self-driving vehicles. Implemented LIDAR-camera fusion. Optimized inference pipeline achieving 30fps on embedded hardware. Worked with 3D point cloud processing."
            },
            {
                "role": "ML Research Engineer",
                "company": "[Medical AI Company - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built CNN models for tumor detection in radiology scans. Achieved AUC of 0.97 on validation set. Worked with FDA submission process for AI medical devices. Implemented uncertainty quantification."
            },
            {
                "role": "Junior CV Engineer",
                "company": "[Manufacturing Company - ANONYMIZED]",
                "duration": "1 year",
                "description": "Developed defect detection system for quality control. Reduced inspection time by 80%. Built real-time anomaly detection pipeline."
            }
        ],
        "education": [
            {
                "degree": "M.S. Electrical Engineering (Signal Processing)",
                "institution": "[University - ANONYMIZED]",
                "year": "2019"
            }
        ],
        "certifications": ["NVIDIA Deep Learning Institute Certificate", "TensorRT Optimization Specialist"],
        "projects": [
            "Real-time lane detection system using semantic segmentation",
            "3D human pose estimation from monocular video",
            "Edge-optimized object detection for IoT cameras"
        ]
    },
    {
        "id": "resume_003",
        "title": "NLP / LLM Engineer",
        "summary": "NLP Engineer specializing in large language models, conversational AI, and information retrieval. 6 years building production NLP systems. Expert in transformer architectures, RAG systems, and LLM fine-tuning.",
        "skills": {
            "languages": ["Python", "JavaScript", "SQL"],
            "frameworks": ["Hugging Face", "LangChain", "LlamaIndex", "PyTorch", "spaCy", "NLTK", "FastAPI"],
            "tools": ["ChromaDB", "Pinecone", "Weaviate", "Redis", "Elasticsearch", "Docker"],
            "cloud": ["AWS", "GCP", "Azure"],
            "specializations": ["LLMs", "RAG", "Fine-tuning", "Chatbots", "Information Retrieval", "Embeddings"]
        },
        "experience": [
            {
                "role": "Senior NLP Engineer",
                "company": "[Enterprise AI Company - ANONYMIZED]",
                "duration": "2.5 years",
                "description": "Built enterprise RAG system processing 10M+ documents. Fine-tuned Llama 2 and Mistral for domain adaptation. Reduced hallucination rate by 60% using grounding techniques. Led team of 4 NLP engineers."
            },
            {
                "role": "NLP Engineer",
                "company": "[E-commerce Platform - ANONYMIZED]",
                "duration": "2 years",
                "description": "Developed multilingual product search using semantic embeddings. Built chatbot handling 100k+ daily queries. Implemented intent classification with 96% accuracy. Created automated text summarization pipeline."
            },
            {
                "role": "Data Scientist - NLP",
                "company": "[Research Institute - ANONYMIZED]",
                "duration": "1.5 years",
                "description": "Conducted NLP research on low-resource languages. Published 2 papers on cross-lingual transfer learning. Contributed to open-source NLP toolkit."
            }
        ],
        "education": [
            {
                "degree": "M.S. Computational Linguistics",
                "institution": "[University - ANONYMIZED]",
                "year": "2018"
            }
        ],
        "certifications": ["Hugging Face NLP Course Certificate", "DeepLearning.AI NLP Specialization", "AWS AI Practitioner"],
        "projects": [
            "Open-source RAG framework with hybrid search (vector + BM25)",
            "Multilingual sentiment analysis model supporting 50+ languages",
            "LLM evaluation benchmark for enterprise use cases"
        ]
    },
    {
        "id": "resume_004",
        "title": "MLOps / ML Platform Engineer",
        "summary": "MLOps Engineer with 4 years of experience building scalable ML infrastructure. Bridges gap between research and production. Expert in CI/CD for ML, model monitoring, and cloud-native ML platforms.",
        "skills": {
            "languages": ["Python", "Go", "Bash", "SQL"],
            "frameworks": ["MLflow", "Kubeflow", "Airflow", "Metaflow", "FastAPI", "Prometheus"],
            "tools": ["Kubernetes", "Docker", "Terraform", "Helm", "Git", "Jenkins", "GitHub Actions"],
            "cloud": ["AWS SageMaker", "GCP Vertex AI", "Azure ML"],
            "specializations": ["MLOps", "CI/CD for ML", "Model Serving", "Feature Stores", "Data Pipelines", "Model Monitoring"]
        },
        "experience": [
            {
                "role": "ML Platform Engineer",
                "company": "[Large Tech Company - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built internal ML platform serving 200+ data scientists. Implemented feature store reducing training data prep time by 60%. Created automated model deployment pipeline with A/B testing. Managed 500+ models in production."
            },
            {
                "role": "MLOps Engineer",
                "company": "[Fintech Startup - ANONYMIZED]",
                "duration": "2 years",
                "description": "Designed and implemented end-to-end ML pipelines. Set up model monitoring and drift detection. Reduced model deployment time from weeks to hours. Built automated retraining triggers."
            }
        ],
        "education": [
            {
                "degree": "B.S. Software Engineering",
                "institution": "[University - ANONYMIZED]",
                "year": "2020"
            }
        ],
        "certifications": ["CKA (Certified Kubernetes Administrator)", "AWS DevOps Engineer Professional", "MLflow Certified Practitioner"],
        "projects": [
            "Open-source model monitoring dashboard with drift detection",
            "Auto-scaling ML serving infrastructure on Kubernetes",
            "Feature store implementation using Redis and Feast"
        ]
    },
    {
        "id": "resume_005",
        "title": "AI Research Engineer",
        "summary": "AI Research Engineer with 5 years combining research and engineering. Focus on reinforcement learning, generative models, and novel training techniques. Published 4 papers at top venues (NeurIPS, ICML).",
        "skills": {
            "languages": ["Python", "Julia", "MATLAB"],
            "frameworks": ["PyTorch", "JAX", "Stable Baselines3", "Gymnasium", "Diffusers", "Triton"],
            "tools": ["Weights & Biases", "SLURM", "HPC clusters", "Git", "LaTeX"],
            "cloud": ["AWS", "GCP"],
            "specializations": ["Reinforcement Learning", "Generative Models", "Diffusion Models", "RLHF", "Multi-agent RL", "Optimization"]
        },
        "experience": [
            {
                "role": "AI Research Engineer",
                "company": "[AI Research Lab - ANONYMIZED]",
                "duration": "3 years",
                "description": "Conducted research on RLHF for LLM alignment. Implemented novel RL algorithms improving sample efficiency by 3x. Co-authored 3 papers. Maintained research codebase used by 20+ researchers."
            },
            {
                "role": "Research Scientist Intern",
                "company": "[Major AI Company - ANONYMIZED]",
                "duration": "6 months",
                "description": "Explored diffusion models for image synthesis. Developed training improvements reducing compute by 40%. Published work at NeurIPS workshop."
            },
            {
                "role": "Graduate Research Assistant",
                "company": "[University Lab - ANONYMIZED]",
                "duration": "1.5 years",
                "description": "Research on multi-agent reinforcement learning. Designed curriculum learning strategies. Published paper on emergent communication in MARL."
            }
        ],
        "education": [
            {
                "degree": "Ph.D. Computer Science (AI/ML)",
                "institution": "[University - ANONYMIZED]",
                "year": "2022"
            }
        ],
        "certifications": ["NeurIPS Reviewer", "ICML Program Committee Member"],
        "projects": [
            "JAX implementation of diffusion model training at scale",
            "Multi-agent RL benchmark environment (open-sourced)",
            "RLHF training pipeline compatible with multiple LLMs"
        ]
    },
    {
        "id": "resume_006",
        "title": "Data Scientist - Generalist",
        "summary": "Generalist Data Scientist with 4 years of industry experience across retail, healthcare, and logistics. Strong in statistical modeling, A/B testing, and building ML prototypes that become products.",
        "skills": {
            "languages": ["Python", "R", "SQL"],
            "frameworks": ["scikit-learn", "XGBoost", "LightGBM", "pandas", "Plotly", "Streamlit"],
            "tools": ["Jupyter", "dbt", "Tableau", "Power BI", "Snowflake", "BigQuery"],
            "cloud": ["AWS", "GCP"],
            "specializations": ["Statistical Modeling", "A/B Testing", "Forecasting", "Churn Prediction", "Recommendation Systems"]
        },
        "experience": [
            {
                "role": "Senior Data Scientist",
                "company": "[Retail Chain - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built demand forecasting models reducing overstock by 25%. Developed customer churn prediction model saving $2M annually. Led A/B testing framework for product decisions. Presented insights to C-suite executives."
            },
            {
                "role": "Data Scientist",
                "company": "[Healthcare Analytics - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built models for hospital readmission prediction. Developed drug interaction flagging system. Collaborated with clinical teams on data interpretation. Ensured HIPAA compliance in all data workflows."
            }
        ],
        "education": [
            {
                "degree": "M.S. Statistics",
                "institution": "[University - ANONYMIZED]",
                "year": "2020"
            }
        ],
        "certifications": ["Google Data Analytics Certificate", "Tableau Desktop Specialist", "dbt Analytics Engineering"],
        "projects": [
            "Time-series forecasting ensemble for supply chain optimization",
            "Customer segmentation using unsupervised learning",
            "Interactive Streamlit dashboard for real-time business metrics"
        ]
    },
    {
        "id": "resume_007",
        "title": "AI/ML Engineer - Full Stack",
        "summary": "Full Stack AI Engineer with 4 years building end-to-end AI applications. Strong in both ML modeling and software engineering. Experienced in shipping AI products from prototype to production.",
        "skills": {
            "languages": ["Python", "TypeScript", "SQL"],
            "frameworks": ["PyTorch", "FastAPI", "Next.js", "LangChain", "React", "Node.js"],
            "tools": ["Docker", "GitHub Actions", "Vercel", "Supabase", "Redis", "Stripe"],
            "cloud": ["AWS", "Vercel", "Railway"],
            "specializations": ["LLM Applications", "API Development", "Full Stack Development", "AI Product Development", "Vector Search"]
        },
        "experience": [
            {
                "role": "AI Software Engineer",
                "company": "[AI SaaS Startup - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built full-stack AI writing assistant serving 50k+ users. Implemented RAG-based document QA. Built streaming API for real-time LLM responses. Reduced API costs by 40% through prompt optimization."
            },
            {
                "role": "ML Engineer",
                "company": "[Growth-stage Startup - ANONYMIZED]",
                "duration": "2 years",
                "description": "Developed recommendation engine using collaborative filtering. Built A/B testing infrastructure. Created data pipeline processing 1M+ events/day. Led migration from monolith to microservices."
            }
        ],
        "education": [
            {
                "degree": "B.S. Computer Science",
                "institution": "[University - ANONYMIZED]",
                "year": "2020"
            }
        ],
        "certifications": ["Full Stack Open Certificate", "AWS Solutions Architect Associate", "LangChain Developer Certification"],
        "projects": [
            "AI-powered code review tool with GitHub integration",
            "Open-source chat UI component library for LLM apps",
            "SaaS boilerplate with built-in AI features"
        ]
    },
    {
        "id": "resume_008",
        "title": "Deep Learning Engineer - Vision & Language",
        "summary": "Deep Learning Engineer with 6 years focused on multimodal AI (vision + language). Expert in transformer architectures, model optimization, and scaling training. Experience at top-tier AI labs.",
        "skills": {
            "languages": ["Python", "C++", "CUDA"],
            "frameworks": ["PyTorch", "JAX", "Hugging Face", "TensorRT", "Triton", "vLLM"],
            "tools": ["SLURM", "Ray", "DeepSpeed", "FSDP", "Weights & Biases", "Docker"],
            "cloud": ["AWS", "GCP"],
            "specializations": ["Multimodal Models", "Vision-Language Models", "Model Optimization", "Distributed Training", "PEFT/LoRA", "Quantization"]
        },
        "experience": [
            {
                "role": "Research Engineer",
                "company": "[AI Research Organization - ANONYMIZED]",
                "duration": "3 years",
                "description": "Trained and fine-tuned large vision-language models. Implemented LoRA and QLoRA for efficient fine-tuning. Reduced training costs by 50% through mixed precision and gradient checkpointing. Worked on model safety and alignment."
            },
            {
                "role": "DL Engineer",
                "company": "[Computer Vision Company - ANONYMIZED]",
                "duration": "2 years",
                "description": "Built image captioning and visual QA systems. Developed model compression pipeline (pruning, quantization). Achieved 10x inference speedup with TensorRT optimization."
            },
            {
                "role": "ML Intern",
                "company": "[Social Media Company - ANONYMIZED]",
                "duration": "6 months",
                "description": "Worked on image content moderation using multimodal classifiers. Improved model accuracy by 8% using hard negative mining."
            }
        ],
        "education": [
            {
                "degree": "Ph.D. Computer Science (Deep Learning)",
                "institution": "[University - ANONYMIZED]",
                "year": "2021"
            }
        ],
        "certifications": ["NVIDIA DLI Certificate - Transformer-Based NLP", "DeepSpeed Training Certification"],
        "projects": [
            "Efficient vision transformer training with Flash Attention",
            "Multimodal retrieval system combining image and text search",
            "Quantization toolkit for LLM deployment on consumer hardware"
        ]
    }
]

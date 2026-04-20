import { NextRequest, NextResponse } from 'next/server'

// ─── Embedded Resume Database (RAG context) ───────────────────────────────────
const RESUME_DB = [
  {
    id: 'resume_001', title: 'Senior Machine Learning Engineer',
    summary: 'Senior ML Engineer with 7 years of experience. Specialized in NLP, computer vision, and large-scale model deployment.',
    skills: { languages: ['Python', 'Scala', 'SQL', 'C++'], frameworks: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'LangChain', 'FastAPI', 'Spark'], tools: ['Docker', 'Kubernetes', 'MLflow', 'Airflow', 'Git', 'Terraform'], cloud: ['AWS SageMaker', 'GCP Vertex AI', 'Azure ML'], specializations: ['NLP', 'Computer Vision', 'LLMs', 'MLOps', 'Distributed Training'] },
    experience: [
      { role: 'Senior ML Engineer', company: '[Tech Company - ANONYMIZED]', duration: '3 years', description: 'Led real-time recommendation system for 50M+ users. Fine-tuned LLMs for domain tasks. Built MLOps pipeline cutting deployment time by 70%.' },
      { role: 'ML Engineer', company: '[AI Startup - ANONYMIZED]', duration: '2.5 years', description: 'YOLO, Faster R-CNN for object detection. NLP pipeline for sentiment analysis. 94% accuracy on benchmarks.' },
      { role: 'Data Scientist', company: '[Financial Firm - ANONYMIZED]', duration: '1.5 years', description: 'Fraud detection models. Time-series forecasting. Reduced false positives by 40%.' }
    ],
    education: [{ degree: 'M.S. Computer Science (Machine Learning)', institution: '[University - ANONYMIZED]', year: '2017' }],
    certifications: ['AWS Certified Machine Learning Specialty', 'Google Professional ML Engineer', 'Deep Learning Specialization (Coursera)'],
    projects: ['Open-source LLM fine-tuning toolkit (2k+ GitHub stars)', 'Real-time video analytics with YOLO and DeepSORT', 'Distributed training framework for LLMs']
  },
  {
    id: 'resume_002', title: 'Computer Vision Engineer',
    summary: 'CV Engineer with 5 years in medical imaging, autonomous driving, and industrial inspection.',
    skills: { languages: ['Python', 'C++', 'CUDA'], frameworks: ['PyTorch', 'OpenCV', 'TensorRT', 'ONNX', 'Detectron2', 'MMDetection'], tools: ['Docker', 'Weights & Biases', 'DVC', 'Git', 'Jenkins'], cloud: ['AWS', 'GCP'], specializations: ['Object Detection', 'Image Segmentation', '3D Vision', 'Edge Deployment', 'Medical Imaging'] },
    experience: [
      { role: 'CV Engineer', company: '[Autonomous Vehicles Company - ANONYMIZED]', duration: '2 years', description: 'Perception stack for self-driving. LIDAR-camera fusion. 30fps inference on embedded hardware.' },
      { role: 'ML Research Engineer', company: '[Medical AI Company - ANONYMIZED]', duration: '2 years', description: 'CNN models for tumor detection. AUC 0.97. FDA submission process for AI medical devices.' },
      { role: 'Junior CV Engineer', company: '[Manufacturing - ANONYMIZED]', duration: '1 year', description: 'Defect detection for QC. Reduced inspection time 80%.' }
    ],
    education: [{ degree: 'M.S. Electrical Engineering (Signal Processing)', institution: '[University - ANONYMIZED]', year: '2019' }],
    certifications: ['NVIDIA Deep Learning Institute Certificate', 'TensorRT Optimization Specialist'],
    projects: ['Real-time lane detection with semantic segmentation', '3D human pose estimation from monocular video', 'Edge-optimized object detection for IoT']
  },
  {
    id: 'resume_003', title: 'NLP / LLM Engineer',
    summary: 'NLP Engineer specializing in LLMs, conversational AI, and RAG. 6 years building production NLP systems.',
    skills: { languages: ['Python', 'JavaScript', 'SQL'], frameworks: ['Hugging Face', 'LangChain', 'LlamaIndex', 'PyTorch', 'spaCy', 'NLTK', 'FastAPI'], tools: ['ChromaDB', 'Pinecone', 'Weaviate', 'Redis', 'Elasticsearch', 'Docker'], cloud: ['AWS', 'GCP', 'Azure'], specializations: ['LLMs', 'RAG', 'Fine-tuning', 'Chatbots', 'Information Retrieval', 'Embeddings'] },
    experience: [
      { role: 'Senior NLP Engineer', company: '[Enterprise AI Company - ANONYMIZED]', duration: '2.5 years', description: 'Enterprise RAG system for 10M+ documents. Fine-tuned Llama 2 and Mistral. Reduced hallucination 60%.' },
      { role: 'NLP Engineer', company: '[E-commerce - ANONYMIZED]', duration: '2 years', description: 'Multilingual search with semantic embeddings. Chatbot for 100k+ daily queries. Intent classification 96% accuracy.' }
    ],
    education: [{ degree: 'M.S. Computational Linguistics', institution: '[University - ANONYMIZED]', year: '2018' }],
    certifications: ['Hugging Face NLP Course', 'DeepLearning.AI NLP Specialization', 'AWS AI Practitioner'],
    projects: ['Open-source RAG framework with hybrid search (vector + BM25)', 'Multilingual sentiment model for 50+ languages', 'LLM evaluation benchmark for enterprise']
  },
  {
    id: 'resume_004', title: 'MLOps / ML Platform Engineer',
    summary: 'MLOps Engineer with 4 years building scalable ML infrastructure. Expert in CI/CD for ML, model monitoring.',
    skills: { languages: ['Python', 'Go', 'Bash', 'SQL'], frameworks: ['MLflow', 'Kubeflow', 'Airflow', 'Metaflow', 'FastAPI', 'Prometheus'], tools: ['Kubernetes', 'Docker', 'Terraform', 'Helm', 'GitHub Actions', 'Jenkins'], cloud: ['AWS SageMaker', 'GCP Vertex AI', 'Azure ML'], specializations: ['MLOps', 'CI/CD for ML', 'Model Serving', 'Feature Stores', 'Data Pipelines', 'Model Monitoring'] },
    experience: [
      { role: 'ML Platform Engineer', company: '[Large Tech - ANONYMIZED]', duration: '2 years', description: 'ML platform for 200+ data scientists. Feature store cutting data prep 60%. 500+ models in production.' },
      { role: 'MLOps Engineer', company: '[Fintech Startup - ANONYMIZED]', duration: '2 years', description: 'End-to-end ML pipelines. Model monitoring and drift detection. Deployment from weeks to hours.' }
    ],
    education: [{ degree: 'B.S. Software Engineering', institution: '[University - ANONYMIZED]', year: '2020' }],
    certifications: ['CKA (Certified Kubernetes Administrator)', 'AWS DevOps Engineer Professional', 'MLflow Certified'],
    projects: ['Model monitoring dashboard with drift detection', 'Auto-scaling ML serving on Kubernetes', 'Feature store with Redis and Feast']
  },
  {
    id: 'resume_005', title: 'AI Research Engineer',
    summary: 'AI Research Engineer with 5 years in reinforcement learning, generative models. Published at NeurIPS, ICML.',
    skills: { languages: ['Python', 'Julia', 'MATLAB'], frameworks: ['PyTorch', 'JAX', 'Stable Baselines3', 'Gymnasium', 'Diffusers'], tools: ['Weights & Biases', 'SLURM', 'HPC clusters', 'LaTeX'], cloud: ['AWS', 'GCP'], specializations: ['Reinforcement Learning', 'Generative Models', 'Diffusion Models', 'RLHF', 'Multi-agent RL'] },
    experience: [
      { role: 'AI Research Engineer', company: '[AI Research Lab - ANONYMIZED]', duration: '3 years', description: 'RLHF for LLM alignment. Novel RL algorithms improving sample efficiency 3x. 3 papers published.' }
    ],
    education: [{ degree: 'Ph.D. Computer Science (AI/ML)', institution: '[University - ANONYMIZED]', year: '2022' }],
    certifications: ['NeurIPS Reviewer', 'ICML Program Committee'],
    projects: ['JAX diffusion model training at scale', 'Multi-agent RL benchmark (open-sourced)', 'RLHF pipeline for multiple LLMs']
  },
  {
    id: 'resume_006', title: 'Data Scientist - Generalist',
    summary: 'Data Scientist with 4 years across retail, healthcare, logistics. Strong in A/B testing and statistical modeling.',
    skills: { languages: ['Python', 'R', 'SQL'], frameworks: ['scikit-learn', 'XGBoost', 'LightGBM', 'pandas', 'Plotly', 'Streamlit'], tools: ['Jupyter', 'dbt', 'Tableau', 'Snowflake', 'BigQuery'], cloud: ['AWS', 'GCP'], specializations: ['Statistical Modeling', 'A/B Testing', 'Forecasting', 'Churn Prediction', 'Recommendation Systems'] },
    experience: [
      { role: 'Senior Data Scientist', company: '[Retail Chain - ANONYMIZED]', duration: '2 years', description: 'Demand forecasting reducing overstock 25%. Churn model saving $2M annually.' },
      { role: 'Data Scientist', company: '[Healthcare Analytics - ANONYMIZED]', duration: '2 years', description: 'Hospital readmission prediction. Drug interaction flagging. HIPAA compliance.' }
    ],
    education: [{ degree: 'M.S. Statistics', institution: '[University - ANONYMIZED]', year: '2020' }],
    certifications: ['Google Data Analytics', 'Tableau Desktop Specialist', 'dbt Analytics Engineering'],
    projects: ['Time-series forecasting ensemble for supply chain', 'Customer segmentation unsupervised learning', 'Streamlit dashboard for real-time business metrics']
  },
  {
    id: 'resume_007', title: 'AI/ML Engineer - Full Stack',
    summary: 'Full Stack AI Engineer with 4 years building end-to-end AI applications. Strong in both ML modeling and software engineering.',
    skills: { languages: ['Python', 'TypeScript', 'SQL'], frameworks: ['PyTorch', 'FastAPI', 'Next.js', 'LangChain', 'React', 'Node.js'], tools: ['Docker', 'GitHub Actions', 'Vercel', 'Supabase', 'Redis', 'Stripe'], cloud: ['AWS', 'Vercel', 'Railway'], specializations: ['LLM Applications', 'API Development', 'Full Stack AI', 'Vector Search', 'AI Product'] },
    experience: [
      { role: 'AI Software Engineer', company: '[AI SaaS Startup - ANONYMIZED]', duration: '2 years', description: 'Full-stack AI writing assistant for 50k+ users. RAG document QA. Streaming LLM API. Cut API costs 40%.' },
      { role: 'ML Engineer', company: '[Growth Startup - ANONYMIZED]', duration: '2 years', description: 'Recommendation engine with collaborative filtering. A/B testing infra. 1M+ events/day pipeline.' }
    ],
    education: [{ degree: 'B.S. Computer Science', institution: '[University - ANONYMIZED]', year: '2020' }],
    certifications: ['Full Stack Open Certificate', 'AWS Solutions Architect', 'LangChain Developer'],
    projects: ['AI code review tool with GitHub integration', 'Open-source chat UI for LLM apps', 'SaaS boilerplate with AI features']
  },
  {
    id: 'resume_008', title: 'Deep Learning Engineer - Vision & Language',
    summary: 'DL Engineer with 6 years in multimodal AI. Expert in transformer architectures, optimization, and distributed training.',
    skills: { languages: ['Python', 'C++', 'CUDA'], frameworks: ['PyTorch', 'JAX', 'Hugging Face', 'TensorRT', 'Triton', 'vLLM'], tools: ['SLURM', 'Ray', 'DeepSpeed', 'FSDP', 'Weights & Biases'], cloud: ['AWS', 'GCP'], specializations: ['Multimodal Models', 'Vision-Language', 'Model Optimization', 'Distributed Training', 'PEFT/LoRA', 'Quantization'] },
    experience: [
      { role: 'Research Engineer', company: '[AI Research Org - ANONYMIZED]', duration: '3 years', description: 'Large vision-language model training. LoRA/QLoRA for efficient fine-tuning. Reduced training cost 50%.' },
      { role: 'DL Engineer', company: '[CV Company - ANONYMIZED]', duration: '2 years', description: 'Image captioning and visual QA. Model compression pipeline. 10x inference speedup with TensorRT.' }
    ],
    education: [{ degree: 'Ph.D. Computer Science (Deep Learning)', institution: '[University - ANONYMIZED]', year: '2021' }],
    certifications: ['NVIDIA DLI - Transformer NLP', 'DeepSpeed Certification'],
    projects: ['Flash Attention vision transformer training', 'Multimodal retrieval combining image + text', 'Quantization toolkit for consumer hardware LLMs']
  }
]

// ─── Simple keyword-based retrieval (simulates vector search) ─────────────────
function retrieveResumes(query: string) {
  const q = query.toLowerCase()
  const keywords = q.split(/\s+/).filter(w => w.length > 2)
  
  const scored = RESUME_DB.map(r => {
    const text = JSON.stringify(r).toLowerCase()
    let score = 0
    keywords.forEach(kw => {
      const count = (text.match(new RegExp(kw, 'g')) || []).length
      score += count
    })
    if (r.title.toLowerCase().split(' ').some(w => keywords.includes(w))) score += 10
    return { r, score }
  })
  
  const results = scored.filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.r)
  return results.length ? results : RESUME_DB.slice(0, 3)
}

// ─── Supervisor: keyword routing (mirrors the Python LangGraph supervisor) ────
function supervisorRoute(message: string): 'resume_rag' | 'general_ai' | 'clarify' {
  const q = message.toLowerCase()
  const resumeKw = ['resume', 'cv', 'career', 'job', 'skill', 'experience', 'certification', 'hire', 'role', 'salary', 'interview', 'linkedin', 'portfolio', 'what skills', 'what certif', 'what kind', 'projects do', 'typical', 'common in', 'engineer have', 'data scientist', 'ml engineer']
  const aiKw = ['ai', 'machine learning', 'deep learning', 'neural', 'transformer', 'model', 'algorithm', 'pytorch', 'tensorflow', 'llm', 'gpt', 'bert', 'attention', 'yolo', 'cnn', 'rnn', 'lstm', 'deployment', 'mlops', 'diffusion', 'rag system', 'embedding', 'gradient', 'fine-tun', 'quantiz', 'lora', 'langchain', 'langraph', 'vector database', 'how does', 'difference between', 'explain', 'best practice']
  
  const rScore = resumeKw.filter(k => q.includes(k)).length
  const aScore = aiKw.filter(k => q.includes(k)).length
  
  if (rScore > aScore) return 'resume_rag'
  if (aScore > 0) return 'general_ai'
  if (rScore > 0) return 'resume_rag'
  return 'general_ai' // default to helpful
}

// ─── Main handler ─────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, conversation_history = [] } = body

    const GROQ_API_KEY = process.env.GROQ_API_KEY
    if (!GROQ_API_KEY) {
      return NextResponse.json({ detail: 'GROQ_API_KEY not configured. Add it to Vercel environment variables.' }, { status: 500 })
    }

    // Step 1 — Supervisor routes the query
    const route = supervisorRoute(message)
    let systemPrompt = ''
    let agentUsed = ''
    let retrievedDocsCount = 0

    if (route === 'resume_rag') {
      // Step 2a — Resume RAG Agent
      const docs = retrieveResumes(message)
      retrievedDocsCount = docs.length
      agentUsed = 'Resume RAG Agent'
      
      const context = docs.map(r => `
=== ${r.title} ===
Summary: ${r.summary}
Languages: ${r.skills.languages.join(', ')}
Frameworks: ${r.skills.frameworks.join(', ')}
Tools: ${r.skills.tools.join(', ')}
Cloud: ${r.skills.cloud.join(', ')}
Specializations: ${r.skills.specializations.join(', ')}
Experience: ${r.experience.map(e => `${e.role} (${e.duration}): ${e.description}`).join(' | ')}
Education: ${r.education.map(e => e.degree).join(', ')}
Certifications: ${r.certifications.join(', ')}
Projects: ${r.projects.join(', ')}
      `.trim()).join('\n\n---\n\n')

      systemPrompt = `You are the Resume RAG Agent — a specialist career advisor with access to an anonymized AI/ML resume database.

You have retrieved ${retrievedDocsCount} relevant resume(s) as context:

<resume_context>
${context}
</resume_context>

Instructions:
- Answer ONLY using the retrieved resume context above
- Give specific, data-backed answers with examples from the resumes
- Cite which role type you're drawing from (e.g., "From the Senior ML Engineer profile...")
- Never reveal PII (companies are already anonymized)
- Use markdown formatting: **bold**, bullet lists, headers where helpful
- Be thorough but focused (150–350 words)`

    } else if (route === 'general_ai') {
      // Step 2b — General AI Agent
      agentUsed = 'General AI Agent'
      systemPrompt = `You are the General AI Knowledge Agent — an expert AI/ML educator and practitioner.

Your expertise covers:
- Deep Learning: CNNs, RNNs, Transformers, Diffusion Models, GANs, Vision Transformers
- NLP & LLMs: BERT, GPT, LLaMA, Mistral, RAG, fine-tuning, RLHF, prompt engineering
- Computer Vision: YOLO, Faster R-CNN, DETR, CLIP, SAM, image segmentation
- Reinforcement Learning: DQN, PPO, RLHF, multi-agent RL
- MLOps: deployment, monitoring, CI/CD for ML, feature stores, model serving
- Frameworks: PyTorch, TensorFlow, JAX, Hugging Face, LangChain, LangGraph
- Current trends: multimodal AI, LLM agents, efficient inference, quantization (LoRA, QLoRA)

Give accurate, technically precise answers with markdown formatting. For comparisons, use tables. Aim 150–400 words.`

    } else {
      agentUsed = 'Supervisor Agent'
      systemPrompt = `You are the AI Resume Assistant supervisor. Help the user understand what you can answer:
- Resume & career questions (skills, experience, certifications, career paths for AI/ML roles)
- AI/ML knowledge questions (concepts, architectures, frameworks, best practices)
Politely ask what they'd like help with.`
    }

    // Step 3 — Call Groq API (llama-3.1-8b-instant — same model as Python backend)
    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        max_tokens: 1024,
        temperature: 0.7,
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversation_history.map((m: { role: string; content: string }) => ({ role: m.role, content: m.content })),
          { role: 'user', content: message },
        ],
      }),
    })

    if (!groqResponse.ok) {
      const err = await groqResponse.json().catch(() => ({}))
      console.error('Groq API error:', err)
      return NextResponse.json({ detail: `Groq API error: ${groqResponse.status}` }, { status: 502 })
    }

    const groqData = await groqResponse.json()
    const aiResponse = groqData.choices?.[0]?.message?.content || 'No response generated.'

    return NextResponse.json({
      response: aiResponse,
      agent_used: agentUsed,
      route,
      reasoning: `Supervisor routed to ${agentUsed} based on query analysis.`,
      retrieved_docs_count: retrievedDocsCount,
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ detail: 'Internal server error. Please try again.' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', agents: ['supervisor', 'resume_rag', 'general_ai', 'clarify'], llm: 'llama-3.1-8b-instant (Groq)' })
}

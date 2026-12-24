export const EDTECH_META = {
  tagline:
    "Avien AI EdTech offers live online training in machine learning, deep learning, LLMs, RAG and agentic AI, focused on building working projects.",
  format: "Live online",
  nextBatch: "Not announced",
  fees: "On request",
  certificate: "None at present",
  phone: "+91 6353279323",
  phoneHref: "tel:+916353279323",
  whatsappHref:
    "https://wa.me/916353279323?text=Hello%20Avien%20AI%2C%20I%20would%20like%20to%20inquire%20about%20your%20EdTech%20programs.",
  emails: ["aavienai@gmail.com", "patelabhay6980@gmail.com"],
};

export const EDTECH_INQUIRY_OPTIONS = [
  "Track 1: Machine Learning and Deep Learning (8 weeks)",
  "Track 2: Building and Fine-Tuning LLMs (8 weeks)",
  "Track 3: RAG and Agentic AI (6 weeks)",
  "College Training / Custom Workshop",
  "Company Training / Custom Workshop",
];

export const EDTECH_AUDIENCE = [
  {
    title: "Students",
    detail: "College and postgraduate learners building practical AI/ML skills beyond theory.",
  },
  {
    title: "Developers",
    detail: "Software engineers transitioning into machine learning, LLMs, or RAG systems.",
  },
  {
    title: "Working professionals",
    detail: "Practitioners adding modern deep learning and agentic workflows to their toolkit.",
  },
  {
    title: "Colleges & company teams",
    detail: "Institutions and engineering teams requesting custom live workshops on these topics.",
  },
];

export const EDTECH_LEARNING_STEPS = [
  {
    title: "Concepts",
    detail: "Live sessions breaking down core algorithms, architectures, and engineering trade-offs.",
  },
  {
    title: "Hands-on coding",
    detail: "Guided implementation in Python using industry-standard libraries and workflows.",
  },
  {
    title: "Working project",
    detail: "Applying the track's tools end-to-end to build, evaluate, and present working projects.",
  },
];

export const EDTECH_TRACKS = [
  {
    id: "ml-dl",
    slug: "machine-learning-deep-learning",
    href: "/edtech/machine-learning-deep-learning",
    inquiryOption: EDTECH_INQUIRY_OPTIONS[0],
    code: "TRACK 01",
    title: "Machine Learning and Deep Learning",
    metaTitle: "Machine Learning & Deep Learning Live Course | Avien AI EdTech",
    metaDescription:
      "8-week live online training in Python for data, classical ML, neural networks, PyTorch, CNNs, and sequence models. Build a prediction model and image classifier.",
    duration: "8 weeks",
    level: "Beginner-friendly",
    format: "Live online",
    prerequisite: "None specified (starts with Python for data and essential maths)",
    overview:
      "An 8-week live online foundation track covering data preparation, classical machine learning, neural networks from backpropagation to PyTorch, and deep learning architectures for tabular, image, and sequence data.",
    whoItIsFor:
      "Students, developers, and working professionals who want a structured path from Python data fundamentals to training neural networks and deep learning models.",
    diagram: {
      title: "ML & Deep Learning workflow",
      steps: [
        { label: "01", name: "Data & Maths", detail: "Python, NumPy, pandas, cleaning" },
        { label: "02", name: "Classical ML", detail: "Regression, classification, clustering" },
        { label: "03", name: "Neural Nets", detail: "Backpropagation & PyTorch loops" },
        { label: "04", name: "Deep Models", detail: "CNNs, sequence models & evaluation" },
      ],
    },
    skills: [
      "Clean and prepare datasets using Python, NumPy, and pandas",
      "Train and evaluate regression, classification, and clustering models with scikit-learn",
      "Understand neural network mechanics, backpropagation, and PyTorch training loops",
      "Build convolutional neural networks (CNNs) and sequence models",
    ],
    tools: ["Python", "NumPy", "pandas", "scikit-learn", "PyTorch"],
    projects: ["Prediction model", "Image classifier"],
    projectDetails: [
      {
        title: "Prediction model",
        description:
          "End-to-end tabular machine learning pipeline covering data cleaning, feature handling, model training, and evaluation.",
        input: "Raw tabular dataset (mixed types, missing values)",
        built: "Data cleaning pipeline + scikit-learn regression/classification model",
        output: "Evaluated predictions with validation metrics",
      },
      {
        title: "Image classifier",
        description:
          "Deep learning computer vision model built with PyTorch and convolutional neural networks (CNNs) and evaluated on test data.",
        input: "Labeled image dataset",
        built: "PyTorch CNN architecture + training & backpropagation loop",
        output: "Trained classifier predicting image classes on held-out test data",
      },
    ],
    syllabus: [
      { period: "Week 1-2", topic: "Python for data, essential maths, data cleaning" },
      { period: "Week 3-4", topic: "Regression, classification, clustering, model evaluation" },
      { period: "Week 5-6", topic: "Neural networks, backpropagation, PyTorch" },
      { period: "Week 7-8", topic: "CNNs, sequence models, final project" },
    ],
  },
  {
    id: "llms",
    slug: "building-fine-tuning-llms",
    href: "/edtech/building-fine-tuning-llms",
    inquiryOption: EDTECH_INQUIRY_OPTIONS[1],
    code: "TRACK 02",
    title: "Building and Fine-Tuning LLMs",
    metaTitle: "Building and Fine-Tuning LLMs Live Course | Avien AI EdTech",
    metaDescription:
      "8-week live online course on transformers, training a small language model from scratch, LoRA/QLoRA fine-tuning, evaluation, quantization, and model serving.",
    duration: "8 weeks",
    level: "Intermediate",
    format: "Live online",
    prerequisite: "Python and deep learning basics",
    overview:
      "An 8-week live online track focused on how transformer language models work under the hood—moving from tokenization and attention to training a small language model from scratch, fine-tuning with LoRA/QLoRA, and serving quantized models.",
    whoItIsFor:
      "Developers, ML learners, and technical professionals who already know Python and deep learning basics and want to build, adapt, and serve language models.",
    diagram: {
      title: "LLM lifecycle",
      steps: [
        { label: "01", name: "Transformers", detail: "Tokenization, embeddings, attention" },
        { label: "02", name: "Pretraining", detail: "Small language model from scratch" },
        { label: "03", name: "Fine-Tuning", detail: "Dataset prep, LoRA & QLoRA (PEFT)" },
        { label: "04", name: "Deployment", detail: "Evaluation, quantization & serving" },
      ],
    },
    skills: [
      "Implement tokenization, embeddings, attention mechanisms, and transformer blocks",
      "Build and train a small language model from scratch in PyTorch",
      "Prepare instruction/domain datasets and run parameter-efficient fine-tuning (LoRA and QLoRA)",
      "Evaluate, quantize, and serve fine-tuned language models",
    ],
    tools: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT"],
    projects: ["Small language model", "Fine-tuned domain assistant"],
    projectDetails: [
      {
        title: "Small language model",
        description:
          "A transformer-based language model implemented and trained from scratch to understand tokenization, attention, and pretraining dynamics.",
        input: "Tokenized text corpus",
        built: "Transformer blocks with embeddings and attention in PyTorch",
        output: "Trained small language model generating next-token text",
      },
      {
        title: "Fine-tuned domain assistant",
        description:
          "A domain-adapted LLM fine-tuned using curated datasets and LoRA/QLoRA via Hugging Face Transformers and PEFT, then evaluated and quantized for serving.",
        input: "Prepared domain instruction dataset + base LLM",
        built: "LoRA/QLoRA adapter training with Hugging Face & PEFT",
        output: "Evaluated, quantized domain assistant ready to serve",
      },
    ],
    syllabus: [
      { period: "Week 1-2", topic: "Tokenization, embeddings, attention, transformers" },
      { period: "Week 3-4", topic: "Build and train a small language model from scratch" },
      { period: "Week 5-6", topic: "Dataset preparation, fine-tuning, LoRA and QLoRA" },
      { period: "Week 7-8", topic: "Evaluation, quantization, serving a model" },
    ],
  },
  {
    id: "rag-agentic",
    slug: "rag-agentic-ai",
    href: "/edtech/rag-agentic-ai",
    inquiryOption: EDTECH_INQUIRY_OPTIONS[2],
    code: "TRACK 03",
    title: "RAG and Agentic AI",
    metaTitle: "RAG and Agentic AI Live Course | Avien AI EdTech",
    metaDescription:
      "6-week live online training on prompting, structured outputs, chunking, embeddings, retrieval, reranking, LangChain, LangGraph, tool calling, and agentic workflows.",
    duration: "6 weeks",
    level: "Python basics",
    format: "Live online",
    prerequisite: "Python basics (can be taken separately from the ML/LLM sequence)",
    overview:
      "A 6-week live online track focused on building reliable LLM applications—covering structured prompting, retrieval-augmented generation (RAG) pipelines, evaluation, tool-calling agents, memory, and production safety/monitoring.",
    whoItIsFor:
      "Python developers, students, and engineering teams who want to build document QA systems and multi-step AI agents without needing to train models from scratch.",
    diagram: {
      title: "RAG & Agentic pipeline",
      steps: [
        { label: "01", name: "Ingest & Chunk", detail: "Documents → chunks & embeddings" },
        { label: "02", name: "Retrieve & Rerank", detail: "Vector database search & reranking" },
        { label: "03", name: "Agent Loop", detail: "Tool calling, memory, LangGraph" },
        { label: "04", name: "Ship & Monitor", detail: "RAG eval, safety & deployment" },
      ],
    },
    skills: [
      "Design prompts and structured outputs with LLM APIs",
      "Build RAG pipelines with chunking, embeddings, vector databases, retrieval, and reranking",
      "Evaluate retrieval and generation quality systematically",
      "Implement tool calling, memory, and multi-step agentic workflows using LangChain and LangGraph",
      "Apply safety checks, monitoring, and deployment practices",
    ],
    tools: ["Python", "LLM APIs", "LangChain", "LangGraph", "Vector database"],
    projects: ["Document question-answering assistant", "Task automation agent"],
    projectDetails: [
      {
        title: "Document question-answering assistant",
        description:
          "A RAG application using chunking, embeddings, vector search, reranking, and evaluation to answer questions grounded in source documents.",
        input: "Source documents + user question",
        built: "Chunking, vector indexing, retrieval & reranking pipeline",
        output: "Grounded answers evaluated for retrieval and response quality",
      },
      {
        title: "Task automation agent",
        description:
          "A multi-step agent built with tool calling, memory, LangGraph workflows, and safety/monitoring controls.",
        input: "User goal + available tools & memory state",
        built: "LangGraph multi-step workflow with tool calling & safety checks",
        output: "Executed task sequence with monitored, structured results",
      },
    ],
    syllabus: [
      { period: "Week 1", topic: "LLM basics, prompting, structured output" },
      { period: "Week 2-3", topic: "Chunking, embeddings, retrieval, reranking, RAG evaluation" },
      { period: "Week 4-5", topic: "Tool calling, agents, memory, multi-step workflows" },
      { period: "Week 6", topic: "Safety, monitoring, deployment, final project" },
    ],
  },
];

export const EDTECH_FAQS = [
  {
    question: "What are the prerequisites?",
    answer:
      "Track 1 (Machine Learning and Deep Learning) starts with Python for data and essential maths. Track 2 (Building and Fine-Tuning LLMs) requires Python and deep learning basics. Track 3 (RAG and Agentic AI) requires Python basics and can be taken separately.",
  },
  {
    question: "What is the format of the classes?",
    answer:
      "All tracks and custom workshops are delivered live online, combining concepts, hands-on coding, and project work.",
  },
  {
    question: "How long is each track?",
    answer:
      "Machine Learning and Deep Learning is 8 weeks, Building and Fine-Tuning LLMs is 8 weeks, and RAG and Agentic AI is 6 weeks. Custom college and company workshops are scoped to your schedule.",
  },
  {
    question: "What are the fees and next batch dates?",
    answer:
      "Fees are shared on request. The next batch date is currently not announced—submit an inquiry to be notified or discuss a custom workshop.",
  },
  {
    question: "Is a certificate provided?",
    answer: "None at present.",
  },
  {
    question: "How do I apply or request a workshop?",
    answer:
      "Submit the inquiry form on any EdTech page, email aavienai@gmail.com or patelabhay6980@gmail.com, or message us on WhatsApp at +91 6353279323.",
  },
];

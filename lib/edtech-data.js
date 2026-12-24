export const EDTECH_META = {
  format: "Live online",
  nextBatch: "Not announced",
  fees: "On request",
  phone: "+91 6353279323",
  phoneHref: "tel:+916353279323",
  whatsappHref:
    "https://wa.me/916353279323?text=Hello%20Avien%20AI%2C%20I%20would%20like%20to%20inquire%20about%20your%20EdTech%20programs.",
  emails: ["aavienai@gmail.com", "patelabhay6980@gmail.com"],
};

export const EDTECH_TRACKS = [
  {
    id: "ml-dl",
    code: "TRACK 01",
    title: "Machine Learning and Deep Learning",
    duration: "8 weeks",
    format: "Live online",
    prerequisite: null,
    tools: ["Python", "NumPy", "pandas", "scikit-learn", "PyTorch"],
    projects: ["Prediction model", "Image classifier"],
    syllabus: [
      { period: "Week 1-2", topic: "Python for data, essential maths, data cleaning" },
      { period: "Week 3-4", topic: "Regression, classification, clustering, model evaluation" },
      { period: "Week 5-6", topic: "Neural networks, backpropagation, PyTorch" },
      { period: "Week 7-8", topic: "CNNs, sequence models, final project" },
    ],
  },
  {
    id: "llms",
    code: "TRACK 02",
    title: "Building and Fine-Tuning LLMs",
    duration: "8 weeks",
    format: "Live online",
    prerequisite: "Python and deep learning basics",
    tools: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT"],
    projects: ["Small language model", "Fine-tuned domain assistant"],
    syllabus: [
      { period: "Week 1-2", topic: "Tokenization, embeddings, attention, transformers" },
      { period: "Week 3-4", topic: "Build and train a small language model from scratch" },
      { period: "Week 5-6", topic: "Dataset preparation, fine-tuning, LoRA and QLoRA" },
      { period: "Week 7-8", topic: "Evaluation, quantization, serving a model" },
    ],
  },
  {
    id: "rag-agentic",
    code: "TRACK 03",
    title: "RAG and Agentic AI",
    duration: "6 weeks",
    format: "Live online",
    prerequisite: "Python basics",
    tools: ["Python", "LLM APIs", "LangChain", "LangGraph", "Vector database"],
    projects: ["Document question-answering assistant", "Task automation agent"],
    syllabus: [
      { period: "Week 1", topic: "LLM basics, prompting, structured output" },
      { period: "Week 2-3", topic: "Chunking, embeddings, retrieval, reranking, RAG evaluation" },
      { period: "Week 4-5", topic: "Tool calling, agents, memory, multi-step workflows" },
      { period: "Week 6", topic: "Safety, monitoring, deployment, final project" },
    ],
  },
];

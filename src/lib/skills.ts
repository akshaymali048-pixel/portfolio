export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "generative-ai",
    title: "Generative & Agentic AI",
    skills: [
      "LLMs",
      "RAG",
      "Multi-Agent Systems",
      "Agentic AI",
      "Tool Calling",
      "Prompt Engineering",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    skills: [
      "LangChain",
      "LlamaIndex",
      "OpenAI APIs",
      "FastAPI",
      "Hugging Face",
      "TensorFlow",
      "PyTorch",
    ],
  },
  {
    id: "vector-dbs",
    title: "Vector DBs & Retrieval",
    skills: [
      "FAISS",
      "Pinecone",
      "ChromaDB",
      "Embedding Models",
      "Retrieval Optimization",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    skills: [
      "AWS Bedrock",
      "SageMaker",
      "Lambda",
      "Docker",
      "Kubernetes",
      "Vertex AI",
      "GCP Cloud Run",
    ],
  },
  {
    id: "mlops",
    title: "MLOps",
    skills: ["MLflow", "Model Evaluation", "Prompt Testing"],
  },
  {
    id: "databases",
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
];

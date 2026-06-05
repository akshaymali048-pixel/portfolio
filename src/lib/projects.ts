import { siteConfig } from "@/lib/site";

export type ProjectEntry = {
  id: string;
  title: string;
  description: string;
  impact: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export const featuredProjects: ProjectEntry[] = [
  {
    id: "enterprise-ai-automation",
    title: "Enterprise AI Workflow Automation Agent",
    description:
      "An Agentic AI workflow automation system executing multi-step enterprise tasks using LLM-driven orchestration, tool-calling architectures, and conversation memory.",
    impact:
      "Automated multi-step enterprise workflows with tool-calling, memory, and orchestrated LLM task execution.",
    stack: [
      "LangChain",
      "AWS Bedrock",
      "FastAPI",
      "Pinecone",
      "Docker",
      "Kubernetes",
    ],
    githubUrl: siteConfig.github,
  },
  {
    id: "voice-agent",
    title: "Voice-Enabled Conversational AI Agent",
    description:
      "Real-time voice system leveraging Speech-to-Text → LLM → Retrieval pipelines for context-aware response generation.",
    impact:
      "Delivered real-time voice Q&A with retrieval-augmented responses across speech and vector search pipelines.",
    stack: ["Whisper", "LLMs", "FAISS", "ChromaDB"],
    githubUrl: siteConfig.github,
  },
  {
    id: "visual-chatbot",
    title: "Gen AI-Powered Visual Chatbot",
    description:
      "Multimodal RAG pipeline built for document-to-video generation using semantic retrieval and video rendering automation.",
    impact:
      "Built multimodal RAG flows that connect document retrieval to automated video response generation.",
    stack: ["LlamaIndex", "Vector Databases", "Text-to-Speech APIs"],
    githubUrl: siteConfig.github,
  },
];

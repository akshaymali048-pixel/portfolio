export type ConsoleLineType = "user" | "agent" | "tool" | "response" | "system";

export type ConsoleLine = {
  type: ConsoleLineType;
  content: string;
};

export type AgentPrompt = {
  id: string;
  label: string;
  query: string;
  script: ConsoleLine[];
};

export const agentPrompts: AgentPrompt[] = [
  {
    id: "rag-experience",
    label: "Check RAG Experience",
    query: "Check RAG Experience",
    script: [
      { type: "user", content: '"Check RAG Experience"' },
      {
        type: "agent",
        content:
          "Thought: Need to scan vector stores and retrieval pipelines across project history.",
      },
      {
        type: "tool",
        content: 'Vector_DB_Search(query="RAG pipelines semantic retrieval")',
      },
      {
        type: "response",
        content:
          'Found 3 matches — "Enterprise AI Automation Agent", "Voice Agent", "Visual Chatbot".',
      },
      {
        type: "tool",
        content: 'Document_Retriever(source="experience", filter="RAG")',
      },
      {
        type: "response",
        content:
          "SDK Infotech — deployed RAG apps with Pinecone, FAISS, and ChromaDB. Improved retrieval efficiency and response accuracy.",
      },
      { type: "agent", content: "Synthesizing answer..." },
      {
        type: "agent",
        content:
          "Done. Akshay has 3+ years building production RAG systems — embedding optimization, multi-store retrieval, and LangChain/LlamaIndex orchestration.",
      },
    ],
  },
  {
    id: "cloud-skillset",
    label: "Review Cloud Skillset",
    query: "Review Cloud Skillset",
    script: [
      { type: "user", content: '"Review Cloud Skillset"' },
      {
        type: "agent",
        content:
          "Thought: Querying deployment infrastructure and cloud-native AI stack.",
      },
      {
        type: "tool",
        content: 'Skill_Matrix_Lookup(category="Cloud & Deployment")',
      },
      {
        type: "response",
        content:
          "AWS Bedrock, SageMaker, Lambda, Docker, Kubernetes, Vertex AI, GCP Cloud Run.",
      },
      {
        type: "tool",
        content: 'Experience_Search(keywords="AWS Bedrock orchestration")',
      },
      {
        type: "response",
        content:
          "SDK Infotech — implemented LangChain + AWS Bedrock multi-step pipelines in production environments.",
      },
      { type: "agent", content: "Generating summary..." },
      {
        type: "agent",
        content:
          "Done. Cloud-native AI deployment across AWS & GCP with containerized microservices and managed LLM APIs.",
      },
    ],
  },
  {
    id: "agentic-ai",
    label: "Analyze Agentic AI Experience",
    query: "Analyze Akshay's Agentic AI Experience",
    script: [
      {
        type: "user",
        content: '"Analyze Akshay\'s Agentic AI Experience"',
      },
      {
        type: "agent",
        content:
          "Thought: Need to retrieve project and professional history.",
      },
      {
        type: "tool",
        content: 'Vector_DB_Search(query="Agentic AI workflows")',
      },
      {
        type: "response",
        content:
          'Found "Enterprise AI Workflow Automation Agent" utilizing LangChain & AWS Bedrock.',
      },
      {
        type: "tool",
        content: 'Memory_Buffer_Read(session="workflow_context")',
      },
      {
        type: "response",
        content:
          "Tool-calling architecture with conversation memory and multi-step task execution enabled.",
      },
      { type: "agent", content: "Generating summary..." },
      {
        type: "agent",
        content:
          "Done. Akshay has built production-ready multi-agent pipelines with enterprise workflow automation.",
      },
    ],
  },
];

export const lineTypeLabels: Record<ConsoleLineType, string> = {
  user: "User",
  agent: "Agent",
  tool: "Tool Call",
  response: "Response",
  system: "System",
};

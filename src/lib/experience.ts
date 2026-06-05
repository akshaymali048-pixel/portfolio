export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "sdk-infotech",
    company: "SDK Infotech Pvt. Ltd.",
    role: "Generative AI Engineer",
    period: "Nov 2023 — Present",
    highlights: [
      "Designed and deployed LLM-powered and RAG-based applications improving response accuracy and retrieval efficiency.",
      "Built agent-based AI workflows integrating LLMs with APIs, enterprise data sources, and vector databases.",
      "Implemented orchestration pipelines for multi-step task execution using LangChain and AWS Bedrock.",
      "Developed memory-aware conversational systems supporting contextual workflow automation.",
    ],
  },
  {
    id: "globant",
    company: "Globant India Pvt. Ltd.",
    role: "Generative AI Engineer",
    period: "Jun 2023 — Oct 2023",
    highlights: [
      "Developed enterprise-grade LLM applications for automation and knowledge retrieval.",
      "Contributed to enterprise AI automation initiatives involving RAG pipelines and agentic orchestration patterns.",
      "Applied prompt engineering and NLP techniques to improve AI response quality and workflow efficiency.",
    ],
  },
  {
    id: "jdit",
    company: "JDIT Business Solutions Pvt. Ltd.",
    role: "AI/ML Engineer",
    period: "Sep 2022 — Jun 2023",
    highlights: [
      "Developed ML models for classification and prediction tasks.",
      "Built NLP-based applications including chatbots and text classification systems.",
    ],
  },
];

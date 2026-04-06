/** 应用配置管理模块 */
import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  ollama: {
    baseUrl: string;
    model: string;
    embeddingModel: string;
    temperature: number;
  };
  openaiApiKey: string;
  anthropicApiKey: string;
  googleApiKey: string;
  hunYuanApiKey: string;
  hunYuanApiBaseUrl: string;
  hunYuanApiModel: string;
  chroma: {
    host: string;
    port: number;
  };
  tavilyApiKey: string;
  langsmith: {
    tracing: boolean;
    apiKey: string;
    project: string;
  };
  app: {
    env: string;
    port: number;
    logLevel: string;
  };
}

export const config: AppConfig = {
  ollama: {
    baseUrl: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    model: process.env.OLLAMA_MODEL ?? "llama3.1",
    embeddingModel: process.env.OLLAMA_EMBEDDING_MODEL ?? "nomic-embed-text",
    temperature: parseFloat(process.env.DEFAULT_TEMPERATURE ?? "0.7"),
  },
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? "",
  googleApiKey: process.env.GOOGLE_API_KEY ?? "",
  hunYuanApiKey: process.env.HunYuan_API_KEY ?? "",
  hunYuanApiBaseUrl: process.env.HunYuan_API_BASE_URL ?? "",
  hunYuanApiModel: process.env.HunYuan_API_MODEL ?? "",
  chroma: {
    host: process.env.CHROMA_HOST ?? "localhost",
    port: parseInt(process.env.CHROMA_PORT ?? "8000", 10),
  },
  tavilyApiKey: process.env.TAVILY_API_KEY ?? "",
  langsmith: {
    tracing: process.env.LANGSMITH_TRACING === "true",
    apiKey: process.env.LANGSMITH_API_KEY ?? "",
    project: process.env.LANGSMITH_PROJECT ?? "my-langchain-app",
  },
  app: {
    env: process.env.APP_ENV ?? "development",
    port: parseInt(process.env.APP_PORT ?? "8000", 10),
    logLevel: process.env.LOG_LEVEL ?? "info",
  },
};

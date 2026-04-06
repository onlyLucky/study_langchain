/** 研究助手 Agent */
import { ChatOllama } from "@langchain/ollama";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { getTools } from "./tools.js";
import { config } from "../config.js";

export function createResearchAgent() {
  const llm = new ChatOllama({
    model: config.ollama.model,
    temperature: config.ollama.temperature,
    baseUrl: config.ollama.baseUrl,
  });

  const tools = getTools();
  return createReactAgent({ llm, tools });
}

/** 节点函数 */
import { ChatOllama } from "@langchain/ollama";
import { config } from "../config.js";
import { AgentState } from "./state.js";

export async function chatNode(state: typeof AgentState.State) {
  const llm = new ChatOllama({
    model: config.ollama.model,
    temperature: config.ollama.temperature,
    baseUrl: config.ollama.baseUrl,
  });

  const response = await llm.invoke(state.messages);
  return { messages: [response] };
}

export async function processNode(state: typeof AgentState.State) {
  const question = state.question ?? "";
  return { question };
}

/** 对话链 */
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOllama } from "@langchain/ollama";
import { config } from "../config.js";

export function createChatChain() {
  const llm = new ChatOllama({
    model: config.ollama.model,
    temperature: config.ollama.temperature,
    baseUrl: config.ollama.baseUrl,
  });

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", "你是一个有帮助的AI助手，请用中文回答问题。"],
    ["human", "{question}"],
  ]);

  return prompt.pipe(llm).pipe(new StringOutputParser());
}

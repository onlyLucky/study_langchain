/** RAG 检索链 */
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOllama } from "@langchain/ollama";
import { config } from "../config.js";

export function createRagChain(retriever?: unknown) {
  const llm = new ChatOllama({
    model: config.ollama.model,
    temperature: config.ollama.temperature,
    baseUrl: config.ollama.baseUrl,
  });

  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      `你是一个有帮助的助手。请根据以下上下文回答问题。
如果上下文中没有相关信息，请说"我不知道"。

上下文：
{context}`,
    ],
    ["human", "{question}"],
  ]);

  if (retriever) {
    const runnable = prompt.pipe(llm).pipe(new StringOutputParser());
    return runnable;
  }

  return prompt.pipe(llm).pipe(new StringOutputParser());
}

/** Embedding 配置 */
import { OllamaEmbeddings } from "@langchain/ollama";
import { config } from "../config.js";

export function getEmbeddings() {
  return new OllamaEmbeddings({
    model: config.ollama.embeddingModel,
    baseUrl: config.ollama.baseUrl,
  });
}

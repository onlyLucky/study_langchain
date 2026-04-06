/** 向量数据库配置 */
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { getEmbeddings } from "./embeddings.js";

export function getVectorstore(_persistDirectory: string = "data/vectorstore") {
  const embeddings = getEmbeddings();
  return new Chroma(embeddings, {
    collectionName: "langchain-docs",
    url: "http://localhost:8000",
  });
}

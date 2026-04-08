import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { config } from "../config.js";

export type ModelProvider = "ollama" | "openai" | "hunyuan" | "anthropic" | "google";


export function getOllamaModel(options?: any) {
  let modelOptions = {
    model: config.ollama.model,
    baseUrl: config.ollama.baseUrl,
    temperature: config.temperature,
  };
  if (options) {
    modelOptions = { ...modelOptions, ...options };
  }
  
  return new ChatOllama(modelOptions);
}

export function getOpenAIModel(options?: any) {
  return new ChatOpenAI({
    openAIApiKey: config.openaiApiKey,
    model: "gpt-4o-mini",
    temperature: options.temperature ?? 0.7,
    maxTokens: options.maxTokens,
    topP: options.topP,
  });
}

export function getHunYuanModel(options?: any) {
  let modelOptions = {
    openAIApiKey: config.HunYuan.apiKey,
    model: config.HunYuan.model || "hunyuan-lite",
    temperature: config.temperature,
    configuration: {
      baseURL: config.HunYuan.baseUrl,
      headers: {
        "Authorization": `Bearer ${config.HunYuan.apiKey}`,
      },
    },
  };
  if (options) {
    modelOptions = { ...modelOptions, ...options };
  }
  
  return new ChatOpenAI(modelOptions);
}

export async function getAnthropicModel(options?: any) {
  
}

export async function getGoogleModel(options?: any) {
  
}

export function getModel(provider: ModelProvider = "ollama", options?: any) {
  switch (provider) {
    case "ollama":
      return getOllamaModel(options);
    case "openai":
      return getOpenAIModel(options);
    case "hunyuan":
      return getHunYuanModel(options);
    case "anthropic":
      return getAnthropicModel(options);
    case "google":
      return getGoogleModel(options);
    default:
      return getOllamaModel(options);
  }
}


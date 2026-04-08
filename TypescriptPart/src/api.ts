// src/api.ts
import express, { Express } from "express";
import cors from "cors";
import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { getModel } from "./utils/model.js";

export async function createApiServer(): Promise<{ app: Express; port: number }> {
  const app = express();
  const port = parseInt(process.env.APP_PORT ?? "8000", 10);

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, system_prompt } = req.body;

      const llm = getModel("hunyuan",{temperature: 0.7}) as ChatOpenAI;
      const response = await llm.invoke([
        ["system", system_prompt ?? "你是一个友好的 AI 助手。"],
        ["human", message ?? "你好"],
      ]);

      res.json({ content: response.content });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  app.post("/api/chat/stream", async (req, res) => {
    try {
      const { message } = req.body;

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      const llm = getModel("hunyuan",{temperature: 0.7}) as ChatOpenAI;
      const stream = await llm.stream(message);

      for await (const chunk of stream) {
        res.write(`data: ${JSON.stringify({ content: chunk.content })}\n\n`);
      }
      res.write("data: [DONE]\n\n");
      res.end();
    } catch (error) {
      console.error("Stream error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  return { app, port };
}

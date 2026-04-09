// src/index.ts
/**
 * 应用入口 —— 最小可运行示例
 *
 * 运行方式：
 *   npm run dev          # 开发模式（热重载）
 *   npx tsx src/index.ts # 直接运行
 *   npm run build && npm start  # 编译后运行
 */
import dotenv from "dotenv";
import { getModel } from "./utils/model.js";
import { ChatOpenAI } from "@langchain/openai";
import { ChatOllama } from "@langchain/ollama";
import { createChatChain } from "./chains/index.js";

// 加载环境变量
dotenv.config();

async function runSimpleHunYuan() {
  const llm = getModel("hunyuan") as ChatOpenAI;
  const startTime = Date.now();
  const result = await llm.invoke("你好，请介绍一下 LangChain");
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log("🤖 AI:", result.content);
  console.log(`\n⏱️ 响应时长: ${elapsed} 秒`);
} 

// ===== 模式一：简单对话 =====
async function runSimpleChat() {
  const { ChatPromptTemplate } = await import("@langchain/core/prompts");
  const { StringOutputParser } = await import("@langchain/core/output_parsers");

  const llm = getModel("hunyuan") as ChatOpenAI;

  const chain = ChatPromptTemplate.fromMessages([
    ["system", "你是一个友好的 AI 助手。"],
    ["human", "{question}"],
  ])
    .pipe(llm)
    .pipe(new StringOutputParser());

  const result = await chain.invoke({ question: "你好，请介绍一下 LangChain" });
  console.log("🤖 AI:", result);
}

// ===== 模式二：流式对话 =====
async function runStreamingChat() {
  const llm = getModel("hunyuan") as ChatOpenAI;

  process.stdout.write("🤖 AI: ");
  const stream = await llm.stream("请写一首关于编程的短诗");
  for await (const chunk of stream) {
    process.stdout.write(chunk.content as string);
  }
  console.log();
}

// ===== 模式三：启动 API 服务 =====
async function runApiServer() {
  const { createApiServer } = await import("./api.js");

  const { app, port } = await createApiServer();
  app.listen(port, () => {
    console.log(`🚀 API 服务已启动: http://localhost:${port}`);
  });
}

// 模式选择
function modeToRun() {
  const mode = process.argv[2] || "chat";

  switch (mode) {
    case "chat":
      runSimpleChat().catch(console.error);
      // runSimpleHunYuan().catch(console.error);
      break;
    case "stream":
      runStreamingChat().catch(console.error);
      break;
    case "api":
      runApiServer().catch(console.error);
      break;
    default:
      console.log(`未知模式: ${mode}`);
      console.log("可用模式: chat | stream | api");
      process.exit(1);
  }
}

// ===== 主入口 =====
function main() {
  const startTime = Date.now();
  // =================================
  // modeToRun();
  createChatChain();
  
  // =================================
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`\n⏱️ 响应时长: ${elapsed} 秒`);
}

main();


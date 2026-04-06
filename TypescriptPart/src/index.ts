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

// 加载环境变量
dotenv.config();

async function runSimpleHunYuan() {
  const { ChatOpenAI } = await import("@langchain/openai");
  const llm = new ChatOpenAI({
    // openAIApiKey: process.env.HunYuan_API_KEY,
    model: process.env.HunYuan_API_MODEL || "hunyuan-lite",
    temperature: parseFloat(process.env.DEFAULT_TEMPERATURE || "0.7"),
    configuration: {
      baseURL: process.env.HunYuan_API_BASE_URL,
      headers: {
        "Authorization": `Bearer ${process.env.HunYuan_API_KEY}`,
      },
    } as any,
  });
  const startTime = Date.now();
  const result = await llm.invoke("你好，请介绍一下 LangChain");
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log("🤖 AI:", result.content);
  console.log(`\n⏱️ 响应时长: ${elapsed} 秒`);
} 

// ===== 模式一：简单对话 =====
async function runSimpleChat() {
  const { ChatOllama } = await import("@langchain/ollama");
  const { ChatPromptTemplate } = await import("@langchain/core/prompts");
  const { StringOutputParser } = await import("@langchain/core/output_parsers");

  const llm = new ChatOllama({ 
    model: process.env.OLLAMA_MODEL, 
    temperature: parseFloat(process.env.DEFAULT_TEMPERATURE || "0.7") 
  });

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
  const { ChatOllama } = await import("@langchain/ollama");

  const llm = new ChatOllama({ 
    model: process.env.OLLAMA_MODEL, 
    temperature: parseFloat(process.env.DEFAULT_TEMPERATURE || "0.7") 
  });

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

// ===== 主入口 =====
const mode = process.argv[2] || "chat";

switch (mode) {
  case "chat":
    // runSimpleChat().catch(console.error);
    runSimpleHunYuan().catch(console.error);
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
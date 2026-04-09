/**
 * 基础对话链 —— LCEL 入门示例
 * 演示如何使用管道操作符组合 Prompt、Model 和 OutputParser
 */
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from "@langchain/openai";
import { getModel } from "../utils/model.js";

export async function createChatChain() {
  // 1. 创建提示模板
  const prompt = ChatPromptTemplate.fromMessages([
    ["system", "你是一个专业的{role}，请用简洁专业的语言回答问题。"],
    ["human", "{question}"],
  ]);

  // 2. 初始化模型
  const model = getModel("hunyuan",{temperature: 0.7}) as ChatOpenAI;

  // 3. 创建输出解析器
  const outputParser = new StringOutputParser();

  // 4. 使用 LCEL 管道组合
  const chain = prompt.pipe(model).pipe(outputParser);

  // 5. 调用链
  const result = await chain.invoke({
    role: "前端技术专家",
    question: "请解释 React 和 Vue 的核心区别",
  });
  console.log(result);

}


/** 链测试 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { getModel } from "../src/utils/model.js";
import { ChatOpenAI } from "@langchain/openai";

// Mock 环境变量
beforeEach(() => {
  vi.stubEnv("LLM_PROVIDER", "hunyuan");
});

describe("ChatChain", () => {
  it("应该返回字符串响应", async () => {
    const { ChatPromptTemplate } = await import("@langchain/core/prompts");
    const { StringOutputParser } = await import("@langchain/core/output_parsers");

    const llm = getModel("hunyuan") as ChatOpenAI;

    const chain = ChatPromptTemplate.fromMessages([
      ["human", "说一个字：好"],
    ])
      .pipe(llm)
      .pipe(new StringOutputParser());

    const result = await chain.invoke({});
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
});

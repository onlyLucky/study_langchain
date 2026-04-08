/** 链测试 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock 环境变量
beforeEach(() => {
  vi.stubEnv("LLM_PROVIDER", "hunyuan");
});

describe("ChatChain", () => {
  it("应该返回字符串响应", async () => {
    const { ChatOllama } = await import("@langchain/ollama");
    const { ChatPromptTemplate } = await import("@langchain/core/prompts");
    const { StringOutputParser } = await import("@langchain/core/output_parsers");

    const llm = new ChatOllama({ model: "qwen3:8b", temperature: 0 });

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

/** 自定义工具 */
import { tool } from "@langchain/core/tools";
import { z } from "zod";

export const searchWeb = tool(
  async ({ query }: { query: string }) => {
    return `搜索结果: ${query} 的相关信息... (模拟)`;
  },
  {
    name: "search_web",
    description: "搜索网络获取信息",
    schema: z.object({
      query: z.string().describe("搜索查询词"),
    }),
  }
);

export const calculate = tool(
  async ({ expression }: { expression: string }) => {
    try {
      const result = Function(`"use strict"; return (${expression})`)();
      return String(result);
    } catch (e) {
      return `计算错误: ${e}`;
    }
  },
  {
    name: "calculate",
    description: "计算数学表达式",
    schema: z.object({
      expression: z.string().describe("数学表达式"),
    }),
  }
);

export const getCurrentTime = tool(
  async () => {
    return new Date().toLocaleString("zh-CN");
  },
  {
    name: "get_current_time",
    description: "获取当前时间",
    schema: z.object({}),
  }
);

export function getTools() {
  return [searchWeb, calculate, getCurrentTime];
}

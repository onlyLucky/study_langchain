/** 图构建 */
import { StateGraph, END } from "@langchain/langgraph";
import { AgentState } from "./state.js";
import { chatNode, processNode } from "./nodes.js";

const workflow = new StateGraph(AgentState)
  .addNode("process", processNode)
  .addNode("chat", chatNode)
  .setEntryPoint("process")
  .addEdge("process", "chat")
  .addEdge("chat", END);

export const graph = workflow.compile();

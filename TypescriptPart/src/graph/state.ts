/** 状态定义 */
import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

export const AgentState = Annotation.Root({
  ...MessagesAnnotation.spec,
  context: Annotation<string>,
  question: Annotation<string>,
  answer: Annotation<string>,
});

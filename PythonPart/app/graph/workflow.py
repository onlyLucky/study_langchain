"""图构建"""
from langgraph.graph import END, StateGraph

from app.graph.nodes import chat_node, process_node
from app.graph.state import AgentState

workflow = StateGraph(AgentState)

workflow.add_node("process", process_node)
workflow.add_node("chat", chat_node)

workflow.set_entry_point("process")
workflow.add_edge("process", "chat")
workflow.add_edge("chat", END)

graph = workflow.compile()

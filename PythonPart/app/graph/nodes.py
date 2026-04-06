"""节点函数"""
from langchain_ollama import ChatOllama

from app.config import config
from app.graph.state import AgentState


def chat_node(state: AgentState) -> dict:
    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )

    response = llm.invoke(state["messages"])
    return {"messages": [response]}


def process_node(state: AgentState) -> dict:
    question = state.get("question", "")
    return {"question": question}

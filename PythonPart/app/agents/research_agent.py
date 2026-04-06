"""研究助手 Agent"""
from langchain_ollama import ChatOllama
from langgraph.prebuilt import create_react_agent

from app.agents.tools import get_tools
from app.config import config


def create_research_agent():
    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )

    tools = get_tools()
    agent = create_react_agent(llm, tools)

    return agent

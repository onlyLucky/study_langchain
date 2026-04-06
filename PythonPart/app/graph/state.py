"""状态定义"""
from typing import Annotated, TypedDict

from langgraph.graph import add_messages


class AgentState(TypedDict):
    messages: Annotated[list, add_messages]
    context: str
    question: str
    answer: str

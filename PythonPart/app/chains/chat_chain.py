"""对话链"""
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama

from app.config import config


def create_chat_chain():
    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", "你是一个有帮助的AI助手，请用中文回答问题。"),
        ("human", "{question}"),
    ])

    chain = prompt | llm | StrOutputParser()
    return chain

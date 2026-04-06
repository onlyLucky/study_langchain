"""RAG 检索链"""
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama

from app.config import config


def create_rag_chain(retriever=None):
    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", """你是一个有帮助的助手。请根据以下上下文回答问题。
如果上下文中没有相关信息，请说"我不知道"。

上下文：
{context}"""),
        ("human", "{question}"),
    ])

    if retriever:
        chain = (
            {"context": retriever, "question": lambda x: x["question"]}
            | prompt
            | llm
            | StrOutputParser()
        )
    else:
        chain = prompt | llm | StrOutputParser()

    return chain

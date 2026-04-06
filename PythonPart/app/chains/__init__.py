"""链定义模块"""
from app.chains.rag_chain import create_rag_chain
from app.chains.chat_chain import create_chat_chain

__all__ = ["create_rag_chain", "create_chat_chain"]

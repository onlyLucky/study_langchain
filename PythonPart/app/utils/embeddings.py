"""Embedding 配置"""
from langchain_ollama import OllamaEmbeddings

from app.config import config


def get_embeddings():
    return OllamaEmbeddings(
        model=config.OLLAMA_EMBEDDING_MODEL,
        base_url=config.OLLAMA_BASE_URL,
    )

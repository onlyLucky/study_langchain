"""向量数据库配置"""
from langchain_chroma import Chroma

from app.config import config
from app.utils.embeddings import get_embeddings


def get_vectorstore(persist_directory: str = "data/vectorstore"):
    embeddings = get_embeddings()
    return Chroma(
        embedding_function=embeddings,
        persist_directory=persist_directory,
    )

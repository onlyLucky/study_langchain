"""文档加载器"""
from typing import List

from langchain_community.document_loaders import (
    DirectoryLoader,
    PyPDFLoader,
    TextLoader,
)
from langchain_core.documents import Document


class DocumentLoader:
    def __init__(self, documents_dir: str = "data/documents"):
        self.documents_dir = documents_dir

    def load_pdfs(self) -> List[Document]:
        loader = DirectoryLoader(
            self.documents_dir,
            glob="**/*.pdf",
            loader_cls=PyPDFLoader,
        )
        return loader.load()

    def load_texts(self) -> List[Document]:
        loader = DirectoryLoader(
            self.documents_dir,
            glob="**/*.txt",
            loader_cls=TextLoader,
        )
        return loader.load()

    def load_all(self) -> List[Document]:
        documents = []
        documents.extend(self.load_pdfs())
        documents.extend(self.load_texts())
        return documents

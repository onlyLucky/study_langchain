"""文档摄入脚本"""
from app.loaders.document_loader import DocumentLoader
from app.utils.vectorstore import get_vectorstore


def ingest_documents():
    loader = DocumentLoader()
    documents = loader.load_all()

    if not documents:
        print("没有找到文档")
        return

    vectorstore = get_vectorstore()
    vectorstore.add_documents(documents)

    print(f"已摄入 {len(documents)} 个文档")


if __name__ == "__main__":
    ingest_documents()

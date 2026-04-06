"""评估脚本"""
from app.chains import create_chat_chain


def evaluate_chain():
    chain = create_chat_chain()

    test_questions = [
        "什么是 LangChain?",
        "如何使用 RAG?",
    ]

    for question in test_questions:
        result = chain.invoke({"question": question})
        print(f"Q: {question}")
        print(f"A: {result}")
        print("-" * 50)


if __name__ == "__main__":
    evaluate_chain()

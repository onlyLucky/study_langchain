from app.config import config

def run_simple_chat_msg():
    import time
    from langchain_openai import ChatOpenAI
    from langchain_core.messages import HumanMessage

    llm = ChatOpenAI(
        model=config.HunYuan_API_MODEL,
        api_key=config.HunYuan_API_KEY,
        base_url=config.HunYuan_API_BASE_URL,
        temperature=config.DEFAULT_TEMPERATURE,
    )

    start_time = time.time()
    response = llm.invoke([HumanMessage(content="什么是 大模型RAG？")])
    elapsed_time = time.time() - start_time
    print(response.content)
    print(f"\n⏱️ 响应时长: {elapsed_time:.2f} 秒")

def run_simple_chat_ollama_msg():
    import time
    from langchain_ollama import ChatOllama
    from langchain_core.messages import HumanMessage

    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        base_url=config.OLLAMA_BASE_URL,
        temperature=config.DEFAULT_TEMPERATURE,
    )

    start_time = time.time()
    response = llm.invoke([HumanMessage(content="什么是 大模型RAG？")])
    elapsed_time = time.time() - start_time
    print(response.content)
    print(f"\n⏱️ 响应时长: {elapsed_time:.2f} 秒")
    

def run_simple_chat():
    """简单对话示例（同步）"""
    from langchain_ollama import ChatOllama
    from langchain_core.prompts import ChatPromptTemplate
    from langchain_core.output_parsers import StrOutputParser

    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )
    
    chain = ChatPromptTemplate.from_messages([
        ("system", "你是一个友好的 AI 助手。"),
        ("human", "{question}"),
    ]).pipe(llm).pipe(StrOutputParser())

    result = chain.invoke({"question": "你好，请介绍一下 LangChain"})
    print(result)


def run_streaming_chat():
    """流式对话示例"""
    from langchain_ollama import ChatOllama

    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
        think=False,
    )
    
    print("🤖 AI: ", end="", flush=True)
    for chunk in llm.stream("请写一首关于编程的短诗"):
        print(chunk.content, end="", flush=True)
    print()


async def run_async_chat():
    """异步对话示例"""
    from langchain_ollama import ChatOllama

    llm = ChatOllama(
        model=config.OLLAMA_MODEL,
        temperature=config.DEFAULT_TEMPERATURE,
        base_url=config.OLLAMA_BASE_URL,
    )
    response = await llm.ainvoke("什么是 RAG？")
    print(response.content)

def run_api_server():
    """FastAPI 应用入口"""
    import uvicorn
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware

    app = FastAPI(
        title="LangChain App",
        description="基于 LangChain 的 AI 应用",
        version="0.1.0",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )


    @app.get("/")
    async def root():
        return {"message": "LangChain App is running", "model": config.OLLAMA_MODEL}


    @app.get("/health")
    async def health():
        return {"status": "healthy"}

    uvicorn.run(app, host="0.0.0.0", port=config.APP_PORT)



if __name__ == "__main__":
    import sys

    # 通过命令行参数选择运行模式
    mode = sys.argv[1] if len(sys.argv) > 1 else "chat"

    match mode:
        case "msg":
            run_simple_chat_msg()
            # run_simple_chat_ollama_msg()
        case "chat":
            run_simple_chat()
        case "stream":
            run_streaming_chat()
        case "async":
            run_async_chat()
        case "api":
            run_api_server()
        case _:
            print(f"未知模式: {mode}")
            print("可用模式: chat | stream | async | api")

    

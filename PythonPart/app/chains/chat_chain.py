"""基础对话链 —— LCEL 入门示例"""
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI


def create_chat_chain():
    # 1. 创建提示模板（类似 React 组件的 props）
    prompt = ChatPromptTemplate.from_messages([
        ("system", "你是一个专业的{role}，请用简洁专业的语言回答问题。"),
        ("human", "{question}"),
    ])

    # 2. 初始化模型
    model = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)

    # 3. 创建输出解析器
    output_parser = StrOutputParser()

    # 4. 使用 LCEL 管道组合（类似 React 组件树）
    chain = prompt | model | output_parser

    # 5. 调用链
    result = chain.invoke({
        "role": "前端技术专家",
        "question": "请解释 React 和 Vue 的核心区别"
    })
    print(result)
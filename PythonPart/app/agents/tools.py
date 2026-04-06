"""自定义工具"""
from langchain_core.tools import tool


@tool
def search_web(query: str) -> str:
    """搜索网络获取信息。参数: query - 搜索查询词"""
    return f"搜索结果: {query} 的相关信息... (模拟)"


@tool
def calculate(expression: str) -> str:
    """计算数学表达式。参数: expression - 数学表达式"""
    try:
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"计算错误: {e}"


@tool
def get_current_time() -> str:
    """获取当前时间"""
    from datetime import datetime
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def get_tools():
    return [search_web, calculate, get_current_time]

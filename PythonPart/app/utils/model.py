"""模型加载工具模块 —— 支持多种 LLM 提供商"""
from typing import Literal
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI
from app.config import config

ModelProvider = Literal["ollama", "openai", "hunyuan", "anthropic", "google"]


def get_ollama_model(options: dict = None) -> ChatOllama:
    model_option = {
        "model": config.OLLAMA_MODEL,
        "base_url": config.OLLAMA_BASE_URL,
        "temperature": config.DEFAULT_TEMPERATURE,
    }
    if options:
        model_option = {**model_option, **options}
    return ChatOllama(**model_option)


def get_openai_model(options: dict = None):
    model_option = {
        "model": getattr(config, "OPENAI_API_MODEL", "gpt-4o-mini") or "gpt-4o-mini",
        "api_key": config.OPENAI_API_KEY,
        "temperature": config.DEFAULT_TEMPERATURE,
    }
    if options:
        model_option = {**model_option, **options}
    return ChatOpenAI(**model_option)


def get_hunyuan_model(options: dict = None) -> ChatOpenAI:
    model_option = {
        "model": config.HunYuan_API_MODEL or "hunyuan-lite",
        "api_key": config.HunYuan_API_KEY,
        "base_url": config.HunYuan_API_BASE_URL,
        "temperature": config.DEFAULT_TEMPERATURE,
    }
    if options:
        model_option = {**model_option, **options}
    return ChatOpenAI(**model_option)


def get_model(provider: ModelProvider, options: dict = None):
    if provider == "ollama":
        return get_ollama_model(options)
    elif provider == "openai":
        return get_openai_model(options)
    elif provider == "hunyuan":
        return get_hunyuan_model(options)
    else:
        return get_ollama_model(options)

# LangChain 全栈开发指南 —— 从入门到企业级落地

> **适用读者**：资深前端开发者，希望系统学习 LangChain 并在实际项目中落地
> **语言覆盖**：Python 3.11.8 + TypeScript
> **文档版本**：基于 LangChain 1.0+ / LangGraph 1.0+（2025-2026）

---

## 目录

- [LangChain 全栈开发指南 —— 从入门到企业级落地](#langchain-全栈开发指南--从入门到企业级落地)
  - [目录](#目录)
- [第一章 认识 LangChain —— LLM 应用开发的新范式](#第一章-认识-langchain--llm-应用开发的新范式)
  - [1.1 什么是 LangChain](#11-什么是-langchain)
  - [1.2 为什么前端开发者需要学习 LangChain](#12-为什么前端开发者需要学习-langchain)
  - [1.3 LangChain 生态全景图](#13-langchain-生态全景图)
  - [1.4 核心包结构详解](#14-核心包结构详解)
    - [Python 包依赖关系](#python-包依赖关系)
    - [TypeScript 包对应关系](#typescript-包对应关系)
    - [各模块职责速查表](#各模块职责速查表)
- [第二章 环境搭建与项目初始化](#第二章-环境搭建与项目初始化)
  - [2.1 Python 项目初始化](#21-python-项目初始化)
    - [2.1.1 环境准备](#211-环境准备)
    - [2.1.2 安装依赖](#212-安装依赖)
    - [2.1.3 pyproject.toml（推荐用于正式项目）](#213-pyprojecttoml推荐用于正式项目)
    - [2.1.4 Python 项目目录结构](#214-python-项目目录结构)
  - [2.2 TypeScript 项目初始化](#22-typescript-项目初始化)
    - [2.2.1 环境准备](#221-环境准备)
    - [2.2.2 安装依赖](#222-安装依赖)
    - [2.2.3 tsconfig.json](#223-tsconfigjson)
    - [2.2.4 TypeScript 项目目录结构](#224-typescript-项目目录结构)
  - [2.3 环境变量与 API Key 管理](#23-环境变量与-api-key-管理)
    - [2.3.1 .env 文件模板](#231-env-文件模板)
    - [2.3.2 Python 环境变量加载](#232-python-环境变量加载)
    - [2.3.3 TypeScript 环境变量加载](#233-typescript-环境变量加载)
    - [2.3.4 安全最佳实践](#234-安全最佳实践)
- [第2.5章 大模型环境配置 —— 本地 Ollama 与云端模型](#第25章-大模型环境配置--本地-ollama-与云端模型)
  - [2.5.1 大模型环境总览](#251-大模型环境总览)
    - [环境对比](#环境对比)
  - [2.5.2 本地 Ollama 安装与配置](#252-本地-ollama-安装与配置)
    - [2.5.2.1 安装 Ollama](#2521-安装-ollama)
    - [2.5.2.2 验证安装](#2522-验证安装)
    - [2.5.2.3 模型存储位置](#2523-模型存储位置)
    - [2.5.2.4 服务配置](#2524-服务配置)
  - [2.5.3 Ollama 模型管理](#253-ollama-模型管理)
    - [2.5.3.1 常用命令](#2531-常用命令)
    - [2.5.3.2 REST API 直接调用](#2532-rest-api-直接调用)
  - [2.5.4 Ollama + LangChain 集成（Python）](#254-ollama--langchain-集成python)
    - [2.5.4.1 安装依赖](#2541-安装依赖)
    - [2.5.4.2 基础对话](#2542-基础对话)
    - [2.5.4.3 工具调用（Tool Calling）](#2543-工具调用tool-calling)
    - [2.5.4.4 Ollama + LangGraph Agent](#2544-ollama--langgraph-agent)
    - [2.5.4.5 连接远程 Ollama 服务](#2545-连接远程-ollama-服务)
  - [2.5.5 Ollama + LangChain 集成（TypeScript）](#255-ollama--langchain-集成typescript)
    - [2.5.5.1 安装依赖](#2551-安装依赖)
    - [2.5.5.2 基础对话](#2552-基础对话)
    - [2.5.5.3 LCEL 管道组合](#2553-lcel-管道组合)
    - [2.5.5.4 工具调用](#2554-工具调用)
    - [2.5.5.5 结构化输出](#2555-结构化输出)
  - [2.5.6 Ollama Embedding 模型](#256-ollama-embedding-模型)
    - [2.5.6.1 Python 使用](#2561-python-使用)
    - [2.5.6.2 TypeScript 使用](#2562-typescript-使用)
    - [2.5.6.3 推荐 Embedding 模型](#2563-推荐-embedding-模型)
  - [2.5.7 云端大模型配置流程](#257-云端大模型配置流程)
    - [2.5.7.1 主流云服务对比](#2571-主流云服务对比)
    - [2.5.7.2 OpenAI 配置](#2572-openai-配置)
    - [2.5.7.3 Anthropic 配置](#2573-anthropic-配置)
    - [2.5.7.4 Google Gemini 配置](#2574-google-gemini-配置)
    - [2.5.7.5 统一初始化方式（LangChain 1.0+）](#2575-统一初始化方式langchain-10)
  - [2.5.8 本地 + 云端混合部署策略](#258-本地--云端混合部署策略)
    - [2.5.8.1 策略一：Fallback 回退模式](#2581-策略一fallback-回退模式)
    - [2.5.8.2 策略二：按复杂度路由](#2582-策略二按复杂度路由)
    - [2.5.8.3 策略三：本地 Embedding + 云端 LLM（混合 RAG）](#2583-策略三本地-embedding--云端-llm混合-rag)
  - [2.5.9 硬件选型与模型推荐](#259-硬件选型与模型推荐)
    - [2.5.9.1 硬件要求参考](#2591-硬件要求参考)
    - [2.5.9.2 模型选择指南](#2592-模型选择指南)
    - [2.5.9.3 .env 配置模板（完整）](#2593-env-配置模板完整)
    - [2.5.9.4 统一模型工厂（推荐项目实践）](#2594-统一模型工厂推荐项目实践)
- [第三章 核心概念精讲](#第三章-核心概念精讲)
  - [3.1 LCEL —— LangChain 表达式语言](#31-lcel--langchain-表达式语言)
    - [3.1.1 什么是 LCEL](#311-什么是-lcel)
    - [3.1.2 Python 示例](#312-python-示例)
    - [3.1.3 TypeScript 示例](#313-typescript-示例)
  - [3.2 Runnable 接口 —— 万物皆可运行](#32-runnable-接口--万物皆可运行)
    - [3.2.1 核心思想](#321-核心思想)
    - [3.2.2 Runnable 组合模式](#322-runnable-组合模式)
    - [3.2.3 Python 示例 —— 并行执行](#323-python-示例--并行执行)
    - [3.2.4 TypeScript 示例 —— 并行执行](#324-typescript-示例--并行执行)
  - [3.3 Models —— 模型层](#33-models--模型层)
    - [3.3.1 模型类型](#331-模型类型)
    - [3.3.2 统一模型初始化（LangChain 1.0+）](#332-统一模型初始化langchain-10)
  - [3.4 Prompt Templates —— 提示词模板](#34-prompt-templates--提示词模板)
    - [3.4.1 提示词模板类型](#341-提示词模板类型)
    - [3.4.2 TypeScript 示例](#342-typescript-示例)
  - [3.5 Output Parsers —— 输出解析器](#35-output-parsers--输出解析器)
    - [3.5.1 常用解析器](#351-常用解析器)
    - [3.5.2 Python 示例 —— 结构化输出](#352-python-示例--结构化输出)
    - [3.5.3 TypeScript 示例 —— 结构化输出](#353-typescript-示例--结构化输出)
  - [3.6 Tools —— 工具系统](#36-tools--工具系统)
    - [3.6.1 什么是工具](#361-什么是工具)
    - [3.6.2 Python 示例 —— 自定义工具](#362-python-示例--自定义工具)
    - [3.6.3 TypeScript 示例 —— 自定义工具](#363-typescript-示例--自定义工具)
  - [3.7 Memory —— 记忆系统](#37-memory--记忆系统)
    - [3.7.1 记忆类型](#371-记忆类型)
    - [3.7.2 Python 示例 —— 带记忆的聊天](#372-python-示例--带记忆的聊天)
    - [3.7.3 TypeScript 示例](#373-typescript-示例)
  - [3.8 Retrievers —— 检索器](#38-retrievers--检索器)
    - [3.8.1 检索器概述](#381-检索器概述)
- [第四章 LangGraph —— Agent 编排框架](#第四章-langgraph--agent-编排框架)
  - [4.1 什么是 LangGraph](#41-什么是-langgraph)
  - [4.2 核心概念：节点、边与状态](#42-核心概念节点边与状态)
    - [4.2.1 四大核心概念](#421-四大核心概念)
    - [4.2.2 状态定义](#422-状态定义)
  - [4.3 构建第一个 LangGraph 应用](#43-构建第一个-langgraph-应用)
    - [4.3.1 Python 示例 —— ReAct Agent](#431-python-示例--react-agent)
    - [4.3.2 TypeScript 示例 —— ReAct Agent](#432-typescript-示例--react-agent)
  - [4.4 多智能体系统](#44-多智能体系统)
    - [4.4.1 多智能体架构模式](#441-多智能体架构模式)
    - [4.4.2 Python 示例 —— 研究员 + 图表生成器](#442-python-示例--研究员--图表生成器)
  - [4.5 Human-in-the-Loop](#45-human-in-the-loop)
    - [4.5.1 什么是 Human-in-the-Loop](#451-什么是-human-in-the-loop)
- [第五章 RAG —— 检索增强生成](#第五章-rag--检索增强生成)
  - [5.1 RAG 架构全景](#51-rag-架构全景)
  - [5.2 文档加载与切分](#52-文档加载与切分)
    - [5.2.1 支持的文档加载器（160+）](#521-支持的文档加载器160)
    - [5.2.2 文本切分器选择](#522-文本切分器选择)
  - [5.3 向量数据库集成](#53-向量数据库集成)
    - [5.3.1 主流向量数据库对比](#531-主流向量数据库对比)
    - [5.3.2 Python 集成示例](#532-python-集成示例)
    - [5.3.3 TypeScript 集成示例](#533-typescript-集成示例)
  - [5.4 完整 RAG 实现](#54-完整-rag-实现)
    - [5.4.1 Python 完整实现](#541-python-完整实现)
    - [5.4.2 TypeScript 完整实现](#542-typescript-完整实现)
  - [5.5 高级 RAG 模式](#55-高级-rag-模式)
- [第六章 部署方案详解](#第六章-部署方案详解)
  - [6.1 LangServe（FastAPI）](#61-langservefastapi)
    - [6.1.1 快速部署](#611-快速部署)
    - [6.1.2 启动服务](#612-启动服务)
    - [6.1.3 自动生成的 API](#613-自动生成的-api)
  - [6.2 Docker 容器化部署](#62-docker-容器化部署)
    - [6.2.1 Dockerfile](#621-dockerfile)
    - [6.2.2 Docker Compose（完整 RAG 应用）](#622-docker-compose完整-rag-应用)
    - [6.2.3 构建与运行](#623-构建与运行)
  - [6.3 Kubernetes 生产部署](#63-kubernetes-生产部署)
    - [6.3.1 部署架构](#631-部署架构)
    - [6.3.2 关键配置](#632-关键配置)
  - [6.4 Serverless 部署](#64-serverless-部署)
    - [6.4.1 方案对比](#641-方案对比)
    - [6.4.2 Next.js API Route 示例（前端友好）](#642-nextjs-api-route-示例前端友好)
  - [6.5 LangSmith Deployment（托管部署）](#65-langsmith-deployment托管部署)
    - [6.5.1 langgraph.json 配置](#651-langgraphjson-配置)
    - [6.5.2 部署方式对比](#652-部署方式对比)
    - [6.5.3 部署工作流](#653-部署工作流)
- [第七章 可观测性与监控](#第七章-可观测性与监控)
  - [7.1 LangSmith 追踪](#71-langsmith-追踪)
    - [7.1.1 启用追踪](#711-启用追踪)
    - [7.1.2 LangSmith 核心功能](#712-langsmith-核心功能)
  - [7.2 日志与指标监控](#72-日志与指标监控)
    - [7.2.1 关键监控指标](#721-关键监控指标)
- [第八章 实战案例](#第八章-实战案例)
  - [8.1 智能客服系统（RAG + Memory）](#81-智能客服系统rag--memory)
    - [8.1.1 系统架构](#811-系统架构)
    - [8.1.2 Python 实现](#812-python-实现)
  - [8.2 多智能体研究助手](#82-多智能体研究助手)
  - [8.3 带工具调用的聊天机器人](#83-带工具调用的聊天机器人)
    - [8.3.1 Python 实现](#831-python-实现)
  - [8.4 流式响应 API 服务](#84-流式响应-api-服务)
    - [8.4.1 Python 实现（FastAPI + SSE）](#841-python-实现fastapi--sse)
    - [8.4.2 前端调用示例](#842-前端调用示例)
- [第九章 错误处理与生产最佳实践](#第九章-错误处理与生产最佳实践)
  - [9.1 Fallback 降级模式](#91-fallback-降级模式)
    - [9.1.1 Python 实现](#911-python-实现)
    - [9.1.2 TypeScript 实现](#912-typescript-实现)
  - [9.2 重试与超时控制](#92-重试与超时控制)
  - [9.3 安全加固](#93-安全加固)
  - [9.4 性能优化](#94-性能优化)
- [第十章 未来方向与探索](#第十章-未来方向与探索)
  - [10.1 Deep Agents —— 长期自主智能体](#101-deep-agents--长期自主智能体)
  - [10.2 MCP 协议集成](#102-mcp-协议集成)
  - [10.3 多模态 Agent](#103-多模态-agent)
  - [10.4 Agent 评估与自动化测试](#104-agent-评估与自动化测试)
  - [10.5 边缘计算与本地部署](#105-边缘计算与本地部署)
- [附录](#附录)
  - [A. 常用命令速查](#a-常用命令速查)
  - [B. Python 与 TypeScript API 对照表](#b-python-与-typescript-api-对照表)
  - [C. 学习资源](#c-学习资源)
  - [D. 版本信息](#d-版本信息)

---

# 第一章 认识 LangChain —— LLM 应用开发的新范式

## 1.1 什么是 LangChain

**一句话定义**：LangChain 是一个用于构建 LLM（大语言模型）应用的开源框架，它提供了一套标准化的抽象层和工具链，让开发者能够像搭积木一样组合 LLM 能力。

**类比理解**（面向前端开发者）：

| 前端概念 | LangChain 对应概念 | 说明 |
|---------|-------------------|------|
| React 组件 | Runnable | 基础可组合单元 |
| 组件树 / 组合 | Chain / LCEL 管道 | 组件的组合方式 |
| 状态管理 (Redux/Zustand) | State (TypedDict) | 图中流转的数据结构 |
| 路由 (React Router) | Conditional Edge | 条件分支控制 |
| 中间件 (Redux Middleware) | Agent Middleware | 在流程中插入自定义逻辑 |
| DevTools | LangSmith | 调试、追踪、评估 |
| Next.js / Vercel | LangServe / LangSmith Deployment | 部署平台 |

## 1.2 为什么前端开发者需要学习 LangChain

1. **AI-Native 应用是趋势**：从 ChatGPT 到 Copilot，AI 正在重塑所有软件
2. **全栈能力扩展**：前端 + AI = 全栈 2.0，掌握 LLM 应用开发是核心竞争力
3. **TypeScript 一等公民**：LangChain.js 完整支持 TypeScript，学习曲线平滑
4. **思维模型迁移**：组件化思维 → Runnable 组合思维，高度相似

## 1.3 LangChain 生态全景图

```
┌─────────────────────────────────────────────────────────────────┐
│                    LangChain 生态系统 (2025-2026)                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │  LangSmith   │  │  LangServe   │  │   Deep Agents        │   │
│  │  (可观测性)   │  │  (API 部署)  │  │  (长期自主智能体)     │   │
│  └──────┬──────┘  └──────┬───────┘  └──────────┬───────────┘   │
│         │                │                      │               │
│  ┌──────┴────────────────┴──────────────────────┴───────────┐   │
│  │                    LangGraph 1.0                         │   │
│  │              (有状态图编排 · Agent 运行时)                 │   │
│  └──────┬────────────────┬──────────────────────┬───────────┘   │
│         │                │                      │               │
│  ┌──────┴──────┐  ┌──────┴──────┐  ┌──────────┴───────────┐   │
│  │  langchain   │  │ langchain-  │  │  langchain-community  │   │
│  │  (高级组件)   │  │ {provider}  │  │  (200+ 第三方集成)    │   │
│  └──────┬──────┘  │ (模型集成)   │  └──────────┬───────────┘   │
│         │         └──────┬──────┘             │               │
│  ┌──────┴────────────────┴────────────────────┴───────────┐   │
│  │                  langchain-core                         │   │
│  │          (基础抽象 · Runnable · LCEL · 消息类型)         │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │
│  语言支持：Python (主) │ TypeScript/JavaScript (完整支持)       │
└─────────────────────────────────────────────────────────────────┘
```

**一个形象的比喻**：
- `langchain-core` 是 **地基**（定义所有基础接口）
- `langchain` 是 **砖块**（提供高级组件）
- `langgraph` 是 **钢筋框架**（编排复杂工作流）
- `langsmith` 是 **物业管理**（监控、调试、评估）
- `deep-agents` 是 **精装修**（开箱即用的高级智能体）

## 1.4 核心包结构详解

### Python 包依赖关系

```
langchain-core          ← 基础抽象层（零依赖，最稳定）
    │
    ├── langchain       ← 高级组件（依赖 core）
    │       │
    │       ├── langchain-openai       ← OpenAI 集成
    │       ├── langchain-anthropic    ← Anthropic 集成
    │       ├── langchain-google-genai ← Google 集成
    │       └── langchain-xxx         ← 其他提供商
    │
    ├── langchain-community  ← 社区集成（200+ 数据源）
    │
    ├── langchain-text-splitters  ← 文本切分
    │
    └── langgraph       ← 图编排框架（可独立使用）
            │
            └── deep-agents  ← 高级智能体（实验性）
```

### TypeScript 包对应关系

```
@langchain/core          ← 基础抽象层
    │
    ├── langchain         ← 高级组件
    │       │
    │       ├── @langchain/openai
    │       ├── @langchain/anthropic
    │       └── @langchain/xxx
    │
    ├── @langchain/community
    │
    ├── @langchain/textsplitters
    │
    └── @langchain/langgraph
```

### 各模块职责速查表

| 模块 | 职责 | 开源/商业 | 前端开发者关注度 |
|------|------|-----------|----------------|
| `langchain-core` | Runnable 接口、LCEL、消息类型 | 开源 (MIT) | ⭐⭐⭐⭐⭐ |
| `langchain` | Chains、Agents、Retrieval | 开源 (MIT) | ⭐⭐⭐⭐⭐ |
| `langchain-community` | 第三方集成 | 开源 (MIT) | ⭐⭐⭐ |
| `langgraph` | 有状态图编排 | 开源 (MIT) | ⭐⭐⭐⭐⭐ |
| `langsmith` | 追踪、评估、部署 | 商业 SaaS | ⭐⭐⭐⭐ |
| `langserve` | REST API 部署 | 开源 (MIT) | ⭐⭐⭐⭐ |
| `deep-agents` | 长期自主智能体 | 开源 | ⭐⭐⭐ |

---

# 第二章 环境搭建与项目初始化

## 2.1 Python 项目初始化

### 2.1.1 环境准备

```bash
# 确认 Python 版本（要求 3.10+，推荐 3.11.8）
python --version
# Python 3.11.8

# 创建虚拟环境
python -m venv venv

# 激活虚拟环境
# macOS / Linux
source venv/bin/activate
# Windows
# venv\Scripts\activate



# 初始化 pyproject.toml（直接复制空模版


# 安装依赖（从 pyproject）
pip install .

# 开发模式安装
pip install -e .

# 退出环境
deactivate

```

### 2.1.2 安装依赖

```bash
# 核心框架
pip install langchain langchain-core

# 模型集成（按需选择）
pip install langchain-openai        # OpenAI (GPT-4o, GPT-5 等)
pip install langchain-anthropic     # Anthropic (Claude 系列)
pip install langchain-google-genai  # Google (Gemini 系列)
pip install langchain-ollama        # Ollama (自定义模型)

# 社区集成
pip install langchain-community

# LangGraph（Agent 编排）
pip install langgraph

# 文本切分
pip install langchain-text-splitters

# 部署工具
pip install langserve

# 可观测性
pip install langsmith
```

### 2.1.3 pyproject.toml（推荐用于正式项目）

```toml
[build-system]
# 使用 hatchling 作为构建后端（官方推荐）
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "my-langchain-app"
version = "0.1.0"
description = "基于 LangChain 的 AI 应用"
authors = [
    { name = "Your Name", email = "you@example.com" }
]
license = { text = "MIT" }
readme = "README.md"
# Python 版本要求
requires-python = ">=3.11"
dependencies = [
    # 核心框架
    "langchain>=0.3.0",
    "langchain-core>=0.3.0",
    "langchain-community>=0.3.0",
    "langgraph>=1.0.0",
    # 模型集成
    "langchain-openai>=0.3.0",
    "langchain-anthropic>=0.3.0",
    # 文本处理
    "langchain-text-splitters>=0.3.0",
    # 部署
    "langserve[all]>=0.3.0",
    "fastapi>=0.115.0",
    "uvicorn>=0.32.0",
    # 向量数据库
    "chromadb>=0.5.0",
    # 工具
    "tavily-python>=0.5.0",
    # 可观测性
    "langsmith>=0.2.0",
    # 环境变量
    "python-dotenv>=1.0.0",
]

[project.optional-dependencies]
dev = [
    "pytest>=8.0.0",
    "pytest-asyncio>=0.24.0",
    "ruff>=0.8.0",
]
```

### 2.1.4 Python 项目目录结构

```
my-langchain-app/
├── pyproject.toml                  # 项目配置与依赖
├── requirements.txt                # 依赖清单（备选）
├── .env                            # 环境变量（绝不提交到 Git）
├── .env.example                    # 环境变量示例（提交到 Git）
├── .gitignore
├── README.md
├── langgraph.json                  # LangGraph 部署配置
│
├── app/                            # 应用主目录
│   ├── __init__.py
│   ├── main.py                     # FastAPI 入口
│   ├── config.py                   # 配置管理
│   │
│   ├── chains/                     # 链定义
│   │   ├── __init__.py
│   │   ├── rag_chain.py            # RAG 检索链
│   │   └── chat_chain.py           # 对话链
│   │
│   ├── agents/                     # Agent 定义
│   │   ├── __init__.py
│   │   ├── research_agent.py       # 研究助手 Agent
│   │   └── tools.py                # 自定义工具
│   │
│   ├── graph/                      # LangGraph 图定义
│   │   ├── __init__.py
│   │   ├── state.py                # 状态定义
│   │   ├── nodes.py                # 节点函数
│   │   └── workflow.py             # 图构建
│   │
│   ├── loaders/                    # 文档加载器
│   │   ├── __init__.py
│   │   └── document_loader.py
│   │
│   └── utils/                      # 工具函数
│       ├── __init__.py
│       ├── embeddings.py           # Embedding 配置
│       └── vectorstore.py          # 向量数据库配置
│
├── data/                           # 数据目录
│   ├── documents/                  # 原始文档
│   └── vectorstore/                # 向量数据库持久化
│
├── tests/                          # 测试目录
│   ├── __init__.py
│   ├── test_chains.py
│   └── test_agents.py
│
└── scripts/                        # 脚本工具
    ├── ingest.py                   # 文档摄入脚本
    └── evaluate.py                 # 评估脚本
```

## 2.2 TypeScript 项目初始化

### 2.2.1 环境准备

```bash
# 确认 Node.js 版本（要求 20+）
node --version
# v20.x.x

# 创建项目
mkdir my-langchain-app && cd my-langchain-app
npm init -y
```

### 2.2.2 安装依赖

```bash
# 核心框架
npm install langchain @langchain/core

# 模型集成（按需选择）
npm install @langchain/openai        # OpenAI
npm install @langchain/anthropic     # Anthropic
npm install @langchain/google-genai  # Google
npm install @langchain/ollama        # Ollama



# 社区集成
npm install @langchain/community

# LangGraph
npm install @langchain/langgraph

# 文本切分
npm install @langchain/textsplitters

# 工具库
npm install zod                      # Schema 验证（LangChain.js 必需）
npm install dotenv                   # 环境变量
npm install uuid                     # ID 生成
```

### 2.2.3 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Node16",
    "moduleResolution": "Node16",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 2.2.4 TypeScript 项目目录结构

```
my-langchain-app/
├── package.json
├── tsconfig.json
├── .env                            # 环境变量
├── .env.example
├── .gitignore
├── langgraph.json                  # LangGraph 部署配置
│
├── src/
│   ├── index.ts                    # 入口文件
│   ├── config.ts                   # 配置管理
│   │
│   ├── chains/                     # 链定义
│   │   ├── rag-chain.ts
│   │   └── chat-chain.ts
│   │
│   ├── agents/                     # Agent 定义
│   │   ├── research-agent.ts
│   │   └── tools.ts
│   │
│   ├── graph/                      # LangGraph 图定义
│   │   ├── state.ts
│   │   ├── nodes.ts
│   │   └── workflow.ts
│   │
│   ├── loaders/                    # 文档加载器
│   │   └── document-loader.ts
│   │
│   └── utils/                      # 工具函数
│       ├── embeddings.ts
│       └── vectorstore.ts
│
├── data/
│   ├── documents/
│   └── vectorstore/
│
└── tests/
    ├── chains.test.ts
    └── agents.test.ts
```

## 2.3 环境变量与 API Key 管理

### 2.3.1 .env 文件模板

```bash
# ===== LLM 提供商 API Key =====
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
GOOGLE_API_KEY=your-google-key

# ===== 向量数据库 =====
# Chroma（本地开发）
CHROMA_HOST=localhost
CHROMA_PORT=8000
# Pinecone（生产环境）
PINECONE_API_KEY=your-pinecone-key

# ===== 搜索工具 =====
TAVILY_API_KEY=tvly-your-tavily-key

# ===== LangSmith 可观测性 =====
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=lsv2_your-langsmith-key
LANGSMITH_PROJECT=my-project

# ===== 应用配置 =====
APP_ENV=development
APP_PORT=8000
LOG_LEVEL=info
```

### 2.3.2 Python 环境变量加载

```python
# app/config.py
"""应用配置管理模块"""
import os
from dotenv import load_dotenv

# 加载 .env 文件
load_dotenv()


class Config:
    """应用配置类，集中管理所有环境变量"""

    # LLM 配置
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    ANTHROPIC_API_KEY: str = os.getenv("ANTTHROPIC_API_KEY", "")

    # 默认模型选择
    DEFAULT_MODEL: str = os.getenv("DEFAULT_MODEL", "gpt-4o-mini")
    DEFAULT_TEMPERATURE: float = float(os.getenv("DEFAULT_TEMPERATURE", "0.7"))

    # 向量数据库配置
    CHROMA_HOST: str = os.getenv("CHROMA_HOST", "localhost")
    CHROMA_PORT: int = int(os.getenv("CHROMA_PORT", "8000"))

    # LangSmith 配置
    LANGSMITH_TRACING: bool = os.getenv("LANGSMITH_TRACING", "false").lower() == "true"
    LANGSMITH_API_KEY: str = os.getenv("LANGSMITH_API_KEY", "")
    LANGSMITH_PROJECT: str = os.getenv("LANGSMITH_PROJECT", "default")

    # 应用配置
    APP_ENV: str = os.getenv("APP_ENV", "development")
    APP_PORT: int = int(os.getenv("APP_PORT", "8000"))


# 全局配置实例
config = Config()
```

### 2.3.3 TypeScript 环境变量加载

```typescript
// src/config.ts
/**
 * 应用配置管理模块
 * 集中管理所有环境变量，提供类型安全的配置访问
 */
import dotenv from "dotenv";

// 加载 .env 文件
dotenv.config();

export interface AppConfig {
  // LLM 配置
  openaiApiKey: string;
  anthropicApiKey: string;
  defaultModel: string;
  defaultTemperature: number;

  // 向量数据库配置
  chromaHost: string;
  chromaPort: number;

  // LangSmith 配置
  langsmithTracing: boolean;
  langsmithApiKey: string;
  langsmithProject: string;

  // 应用配置
  appEnv: string;
  appPort: number;
}

export const config: AppConfig = {
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? "",
  defaultModel: process.env.DEFAULT_MODEL ?? "gpt-4o-mini",
  defaultTemperature: parseFloat(process.env.DEFAULT_TEMPERATURE ?? "0.7"),

  chromaHost: process.env.CHROMA_HOST ?? "localhost",
  chromaPort: parseInt(process.env.CHROMA_PORT ?? "8000", 10),

  langsmithTracing: process.env.LANGSMITH_TRACING === "true",
  langsmithApiKey: process.env.LANGSMITH_API_KEY ?? "",
  langsmithProject: process.env.LANGSMITH_PROJECT ?? "default",

  appEnv: process.env.APP_ENV ?? "development",
  appPort: parseInt(process.env.APP_PORT ?? "8000", 10),
};
```

### 2.3.4 安全最佳实践

> ⚠️ **绝对不要将 `.env` 文件提交到 Git 仓库！**

```gitignore
# .gitignore
.env
.env.local
.env.production
```

生产环境 API Key 管理方案：

| 方案 | 适用场景 | 说明 |
|------|---------|------|
| `.env` 文件 | 本地开发 | 开发阶段使用 |
| Docker Secrets | Docker 部署 | 通过 `docker secret` 注入 |
| K8s Secrets | Kubernetes | 通过环境变量注入 Pod |
| AWS Secrets Manager | AWS 云部署 | 托管密钥管理 |
| Vercel Environment | Vercel 部署 | 平台内置环境变量 |

---

# 第2.5章 大模型环境配置 —— 本地 Ollama 与云端模型

> 本章是连接「项目初始化」和「核心概念」的关键桥梁。在实际开发中，选择合适的大模型运行环境是第一步。

## 2.5.1 大模型环境总览

```
┌─────────────────────────────────────────────────────────────────┐
│                    大模型环境选择决策图                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  你的需求是什么？                                                │
│       │                                                         │
│       ├── 数据隐私 / 离线运行 / 零成本                           │
│       │   └──→ 🖥️ 本地部署（Ollama）                            │
│       │                                                         │
│       ├── 最强能力 / 快速迭代 / 无硬件要求                       │
│       │   └──→ ☁️ 云端调用（OpenAI / Anthropic / Google）        │
│       │                                                         │
│       ├── 简单任务本地 + 复杂任务云端                             │
│       │   └──→ 🔀 混合部署（本地 Ollama + 云端 API）             │
│       │                                                         │
│       └── 企业级 / 数据合规 / 高可用                             │
│           └──→ 🏢 私有化部署（自托管 + 云托管混合）               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 环境对比

| 维度 | 本地 Ollama | 云端 API | 混合部署 |
|------|------------|---------|---------|
| **成本** | 硬件一次性投入 | 按 Token 计费 | 中等 |
| **隐私** | 数据完全本地 | 数据上传第三方 | 敏感数据本地 |
| **延迟** | 取决于硬件 | 网络延迟 | 按需路由 |
| **模型能力** | 中小模型为主 | 最强模型可用 | 灵活选择 |
| **离线可用** | ✅ 是 | ❌ 否 | 部分可用 |
| **运维复杂度** | 中等 | 低 | 较高 |
| **适合场景** | 开发调试、隐私敏感 | 生产环境、复杂任务 | 企业级应用 |

## 2.5.2 本地 Ollama 安装与配置

### 2.5.2.1 安装 Ollama

```bash
# ===== macOS =====
# 方式一：Homebrew（推荐）
brew install ollama
brew services start ollama

# 方式二：下载 DMG 安装包
# 访问 https://ollama.com/download/Ollama.dmg

# ===== Windows =====
# 下载安装程序：https://ollama.com/download/OllamaSetup.exe
# 也支持 WSL2（Windows Subsystem for Linux）

# ===== Linux =====
curl -fsSL https://ollama.com/install.sh | sh

# ===== Docker（推荐用于服务器部署）=====
docker pull ollama/ollama
docker run -d \
  -v ollama:/root/.ollama \
  -p 11434:11434 \
  --name ollama \
  --gpus all \
  ollama/ollama
```

### 2.5.2.2 验证安装

```bash
# 启动 Ollama 服务（如果未自动启动）
ollama serve

# 验证服务是否运行（默认端口 11434）
curl http://localhost:11434/api/tags

# 拉取第一个模型并测试
ollama run llama3.1 "你好，请用中文介绍自己"
```

### 2.5.2.3 模型存储位置

| 平台 | 路径 |
|------|------|
| macOS | `~/.ollama/models` |
| Linux / WSL | `/usr/share/ollama/.ollama/models` |
| Windows | `C:\Users\<用户名>\.ollama\models` |
| Docker | 挂载卷 `/root/.ollama` |

### 2.5.2.4 服务配置

```bash
# 设置监听地址（允许局域网访问）
export OLLAMA_HOST=0.0.0.0:11434

# 设置模型存储路径
export OLLAMA_MODELS=/data/ollama/models

# 指定使用的 GPU（多 GPU 环境）
export CUDA_VISIBLE_DEVICES=0

# Linux systemd 持久化配置
# 编辑 /etc/systemd/system/ollama.service
# 添加 Environment="OLLAMA_HOST=0.0.0.0:11434"
```

## 2.5.3 Ollama 模型管理

### 2.5.3.1 常用命令

```bash
# ===== 模型下载 =====
ollama pull llama3.1              # 下载 Llama 3.1（默认 8B）
ollama pull deepseek-r1:7b        # 下载 DeepSeek-R1 7B
ollama pull qwen3:8b              # 下载 Qwen3 8B
ollama pull gemma3:4b             # 下载 Gemma 3 4B

# 指定精确版本和量化级别
ollama pull llama3.1:8b           # 8B 参数
ollama pull llama3.1:70b          # 70B 参数
ollama pull deepseek-r1:7b-q4_K_M # 7B 参数，Q4 量化

# ===== 模型运行 =====
ollama run llama3.1               # 交互式对话
ollama run gemma3 "什么是 AI？"   # 单次提问

# ===== 模型管理 =====
ollama list                       # 查看已下载的模型
ollama ps                         # 查看当前运行的模型
ollama show llama3.1              # 查看模型详细信息
ollama stop llama3.1              # 停止运行中的模型
ollama rm llama3.1                # 删除已下载的模型
ollama cp llama3.1 my-model       # 复制模型

# ===== 自定义模型 =====
# 创建 Modelfile
cat > ./Modelfile << 'EOF'
FROM llama3.2
PARAMETER temperature 0.7
SYSTEM """
你是一个专业的中文编程助手，请用中文回答所有问题。
"""
EOF

ollama create my-assistant -f ./Modelfile
ollama run my-assistant
```

### 2.5.3.2 REST API 直接调用

```bash
# 对话 API
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.1",
  "messages": [
    { "role": "user", "content": "你好" }
  ],
  "stream": false
}'

# 生成 API
curl http://localhost:11434/api/generate -d '{
  "model": "llama3.1",
  "prompt": "为什么天空是蓝色的？"
}'

# 查看已安装模型
curl http://localhost:11434/api/tags
```

## 2.5.4 Ollama + LangChain 集成（Python）

### 2.5.4.1 安装依赖

```bash
pip install langchain-ollama
```

### 2.5.4.2 基础对话

```python
# examples/ollama_basic.py
"""Ollama + LangChain 基础对话示例"""
from langchain_ollama import ChatOllama

# 初始化本地模型
llm = ChatOllama(
    model="llama3.1",
    temperature=0.7,
    # base_url="http://localhost:11434",  # 默认值，可省略
)

# 基础调用
response = llm.invoke("你好，请用中文介绍 LangChain")
print(response.content)

# 流式输出
for chunk in llm.stream("请写一首关于编程的诗"):
    print(chunk.content, end="", flush=True)
```

### 2.5.4.3 工具调用（Tool Calling）

```python
# examples/ollama_tools.py
"""Ollama 工具调用示例

注意：需要使用支持工具调用的模型，如 llama3-groq-tool-use
"""
from langchain_core.tools import tool
from langchain_ollama import ChatOllama


@tool
def get_weather(city: str) -> str:
    """查询指定城市的天气。

    Args:
        city: 城市名称
    """
    # 实际项目中接入天气 API
    weather_data = {"北京": "晴天 15°C", "上海": "多云 18°C"}
    return weather_data.get(city, f"{city}的天气数据暂不可用")


@tool
def calculate(expression: str) -> str:
    """计算数学表达式。

    Args:
        expression: 数学表达式
    """
    try:
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"计算错误: {e}"


# 使用支持工具调用的模型
llm = ChatOllama(
    model="llama3-groq-tool-use",
    temperature=0,
).bind_tools([get_weather, calculate])

# 测试工具调用
result = llm.invoke("北京今天天气怎么样？另外帮我算一下 123 * 456")
print(result.tool_calls)
# 输出: [{'name': 'get_weather', 'args': {'city': '北京'}, ...},
#         {'name': 'calculate', 'args': {'expression': '123 * 456'}, ...}]
```

### 2.5.4.4 Ollama + LangGraph Agent

```python
# examples/ollama_agent.py
"""使用 Ollama 构建 LangGraph Agent

完全本地运行，无需任何云端 API Key
"""
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage
from langchain_ollama import ChatOllama
from langgraph.prebuilt import create_react_agent


@tool
def search_knowledge(query: str) -> str:
    """搜索本地知识库。

    Args:
        query: 搜索关键词
    """
    knowledge = {
        "langchain": "LangChain 是构建 LLM 应用的开源框架",
        "ollama": "Ollama 用于在本地运行大语言模型",
        "langgraph": "LangGraph 是构建有状态 Agent 的编排框架",
    }
    for key, value in knowledge.items():
        if key in query.lower():
            return value
    return "未找到相关信息"


@tool
def get_current_time() -> str:
    """获取当前时间"""
    from datetime import datetime
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


# 初始化本地模型
llm = ChatOllama(model="llama3-groq-tool-use", temperature=0)

# 创建 ReAct Agent（完全本地运行）
agent = create_react_agent(
    model=llm,
    tools=[search_knowledge, get_current_time],
)

# 运行 Agent
result = agent.invoke({
    "messages": [HumanMessage(content="LangChain 是什么？现在几点了？")],
})

for msg in result["messages"]:
    if hasattr(msg, "content") and msg.content:
        print(f"{msg.type}: {msg.content}")
```

### 2.5.4.5 连接远程 Ollama 服务

```python
from langchain_ollama import ChatOllama

# 连接局域网内的 Ollama 服务（如 GPU 服务器）
llm_remote = ChatOllama(
    model="llama3.1",
    base_url="http://192.168.1.100:11434",
)

# 连接 Docker 部署的 Ollama
llm_docker = ChatOllama(
    model="deepseek-r1:7b",
    base_url="http://gpu-server:11434",
)
```

## 2.5.5 Ollama + LangChain 集成（TypeScript）

### 2.5.5.1 安装依赖

```bash
npm install @langchain/ollama @langchain/core
```

> ⚠️ 在 `package.json` 中确保启用 ES 模块：`{ "type": "module" }`

### 2.5.5.2 基础对话

```typescript
// examples/ollama-basic.ts
/**
 * Ollama + LangChain 基础对话示例
 */
import { ChatOllama } from "@langchain/ollama";

// 初始化本地模型
const llm = new ChatOllama({
  model: "llama3.1",
  temperature: 0.7,
  // baseUrl: "http://localhost:11434",  // 默认值，可省略
});

// 基础调用
const response = await llm.invoke("你好，请用中文介绍 LangChain");
console.log(response.content);

// 流式输出
const stream = await llm.stream("请写一首关于编程的诗");
for await (const chunk of stream) {
  process.stdout.write(chunk.content);
}
```

### 2.5.5.3 LCEL 管道组合

```typescript
// examples/ollama-chain.ts
/**
 * Ollama + LCEL 管道组合示例
 */
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOllama } from "@langchain/ollama";

const llm = new ChatOllama({ model: "qwen3:8b", temperature: 0.7 });

// 使用 LCEL 管道组合
const chain = ChatPromptTemplate.fromMessages([
  ["system", "你是一个专业的{role}，请用简洁的语言回答。"],
  ["human", "{question}"],
])
  .pipe(llm)
  .pipe(new StringOutputParser());

// 调用
const result = await chain.invoke({
  role: "前端技术专家",
  question: "React 和 Vue 的核心区别是什么？",
});
console.log(result);
```

### 2.5.5.4 工具调用

```typescript
// examples/ollama-tools.ts
/**
 * Ollama 工具调用示例（TypeScript）
 */
import { tool } from "@langchain/core/tools";
import { ChatOllama } from "@langchain/ollama";
import { z } from "zod";

const weatherTool = tool(
  async ({ city }: { city: string }) => {
    const weatherData: Record<string, string> = {
      北京: "晴天 15°C",
      上海: "多云 18°C",
    };
    return weatherData[city] ?? `${city}的天气数据暂不可用`;
  },
  {
    name: "get_weather",
    description: "查询指定城市的天气",
    schema: z.object({
      city: z.string().describe("城市名称"),
    }),
  }
);

const llm = new ChatOllama({ model: "llama3-groq-tool-use" });
const llmWithTools = llm.bindTools([weatherTool]);

const result = await llmWithTools.invoke("北京今天天气怎么样？");
console.log(result.tool_calls);
```

### 2.5.5.5 结构化输出

```typescript
// examples/ollama-structured.ts
/**
 * Ollama 结构化输出示例
 */
import { ChatOllama } from "@langchain/ollama";
import { z } from "zod";

const llm = new ChatOllama({ model: "llama3-groq-tool-use" });

// 使用 Zod Schema 定义输出结构
const schema = z.object({
  sentiment: z.enum(["positive", "negative", "neutral"]).describe("情感倾向"),
  score: z.number().min(0).max(1).describe("情感分数"),
  reason: z.string().describe("判断理由"),
});

const structuredLlm = llm.withStructuredOutput(schema, {
  name: "sentiment_analysis",
});

const result = await structuredLlm.invoke("这个产品真的太好用了！");
console.log(result);
// 输出: { sentiment: "positive", score: 0.95, reason: "用户表达了强烈的满意度" }
```

## 2.5.6 Ollama Embedding 模型

### 2.5.6.1 Python 使用

```python
# examples/ollama_embeddings.py
"""Ollama Embedding 模型使用示例"""
from langchain_ollama import OllamaEmbeddings
from langchain_core.vectorstores import InMemoryVectorStore

# 初始化 Embedding 模型
# 推荐使用专用 embedding 模型，效果远好于通用对话模型
embeddings = OllamaEmbeddings(
    model="nomic-embed-text",
    # base_url="http://localhost:11434",  # 默认值
)

# 单文本嵌入
vector = embeddings.embed_query("LangChain 是什么？")
print(f"向量维度: {len(vector)}")

# 多文本嵌入
vectors = embeddings.embed_documents([
    "LangChain 是一个 AI 应用框架",
    "Ollama 用于本地运行大模型",
])

# 用于 RAG —— 创建本地向量存储
vectorstore = InMemoryVectorStore.from_texts(
    [
        "LangChain 是构建 LLM 应用的开源框架",
        "LangGraph 用于构建有状态的多步骤 Agent",
        "Ollama 可以在本地运行各种开源大模型",
        "RAG 是检索增强生成技术",
    ],
    embedding=embeddings,
)

# 检索测试
retriever = vectorstore.asRetriever(k=2)
docs = retriever.invoke("什么是 LangChain？")
for doc in docs:
    print(doc.page_content)
```

### 2.5.6.2 TypeScript 使用

```typescript
// examples/ollama-embeddings.ts
/**
 * Ollama Embedding 模型使用示例
 */
import { OllamaEmbeddings } from "@langchain/ollama";
import { MemoryVectorStore } from "langchain/vectorstores/memory";

// 初始化 Embedding 模型
const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text",
  // baseUrl: "http://localhost:11434",
});

// 单文本嵌入
const vector = await embeddings.embedQuery("LangChain 是什么？");
console.log(`向量维度: ${vector.length}`);

// 用于 RAG —— 创建本地向量存储
const vectorstore = await MemoryVectorStore.fromTexts(
  [
    "LangChain 是构建 LLM 应用的开源框架",
    "LangGraph 用于构建有状态的多步骤 Agent",
    "Ollama 可以在本地运行各种开源大模型",
  ],
  {},
  embeddings
);

// 检索测试
const retriever = vectorstore.asRetriever(2);
const docs = await retriever.invoke("什么是 LangChain？");
docs.forEach((doc) => console.log(doc.pageContent));
```

### 2.5.6.3 推荐 Embedding 模型

| 模型 | 维度 | 特点 | 拉取命令 |
|------|------|------|----------|
| `nomic-embed-text` | 768 | 通用文本嵌入，轻量高效 | `ollama pull nomic-embed-text` |
| `mxbai-embed-large` | 1024 | 高质量嵌入，TS 默认 | `ollama pull mxbai-embed-large` |
| `all-minilm` | 384 | 极致轻量，资源受限环境 | `ollama pull all-minilm` |
| `snowflake-arctic-embed` | 1024 | Snowflake 出品，高质量 | `ollama pull snowflake-arctic-embed` |

## 2.5.7 云端大模型配置流程

### 2.5.7.1 主流云服务对比

```
┌─────────────────────────────────────────────────────────────────┐
│                    云端大模型服务全景                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │   OpenAI    │  │  Anthropic  │  │   Google    │             │
│  │  GPT-4o/5   │  │  Claude 4   │  │  Gemini 2.5 │             │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │
│         │                │                │                     │
│  langchain-openai  langchain-anthropic  langchain-google-genai  │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ Azure OpenAI│  │ AWS Bedrock │  │ 阿里云百炼   │             │
│  │ 企业级 GPT  │  │ 多模型托管  │  │ 通义千问     │             │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │
│         │                │                │                     │
│  langchain-openai  langchain-aws         langchain-community    │
│  (azure 端点)       (bedrock)            (dashscope)            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 2.5.7.2 OpenAI 配置

```bash
# 1. 获取 API Key
# 访问 https://platform.openai.com/api-keys
# 创建新的 API Key

# 2. 配置环境变量
echo 'OPENAI_API_KEY=sk-your-key-here' >> .env

# 3. 安装依赖
pip install langchain-openai        # Python
npm install @langchain/openai        # TypeScript
```

```python
# Python 使用
from langchain_openai import ChatOpenAI, OpenAIEmbeddings

# 对话模型
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)

# Embedding 模型
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

# Azure OpenAI（企业级）
llm_azure = ChatOpenAI(
    model="gpt-4o",
    azure_endpoint="https://your-resource.openai.azure.com/",
    api_key="your-azure-key",
    api_version="2024-12-01-preview",
)
```

```typescript
// TypeScript 使用
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";

// 对话模型
const llm = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0.7 });

// Embedding 模型
const embeddings = new OpenAIEmbeddings({ model: "text-embedding-3-small" });
```

### 2.5.7.3 Anthropic 配置

```bash
# 1. 获取 API Key
# 访问 https://console.anthropic.com/

# 2. 配置环境变量
echo 'ANTHROPIC_API_KEY=sk-ant-your-key-here' >> .env

# 3. 安装依赖
pip install langchain-anthropic     # Python
npm install @langchain/anthropic    # TypeScript
```

```python
# Python 使用
from langchain_anthropic import ChatAnthropic

llm = ChatAnthropic(
    model="claude-sonnet-4-20250514",
    temperature=0.7,
    max_tokens=4096,
)
```

```typescript
// TypeScript 使用
import { ChatAnthropic } from "@langchain/anthropic";

const llm = new ChatAnthropic({
  model: "claude-sonnet-4-20250514",
  temperature: 0.7,
  maxTokens: 4096,
});
```

### 2.5.7.4 Google Gemini 配置

```bash
# 1. 获取 API Key
# 访问 https://aistudio.google.com/apikey

# 2. 配置环境变量
echo 'GOOGLE_API_KEY=your-google-key' >> .env

# 3. 安装依赖
pip install langchain-google-genai  # Python
npm install @langchain/google-genai # TypeScript
```

```python
# Python 使用
from langchain_google_genai import ChatGoogleGenerativeAI

llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.7,
)
```

### 2.5.7.5 统一初始化方式（LangChain 1.0+）

```python
# LangChain 1.0+ 提供统一的模型初始化接口
from langchain.chat_models import init_chat_model

# 通过 model_provider 参数切换提供商
openai = init_chat_model("gpt-4o-mini", model_provider="openai")
anthropic = init_chat_model("claude-sonnet-4-20250514", model_provider="anthropic")
google = init_chat_model("gemini-2.0-flash", model_provider="google_genai")

# 所有模型共享相同的调用接口
result = openai.invoke("Hello!")
```

## 2.5.8 本地 + 云端混合部署策略

### 2.5.8.1 策略一：Fallback 回退模式

```
┌─────────────────────────────────────────────────────────────────┐
│              Fallback 回退模式                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  请求 → 本地 Ollama（主力）                                     │
│              │                                                  │
│              ├── 成功 → 返回结果 ✅                              │
│              │                                                  │
│              └── 失败 → 云端 API（回退）→ 返回结果 ✅             │
│                                                                 │
│  适用场景：本地为主，云端兜底                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

```python
# examples/hybrid_fallback.py
"""混合部署 —— Fallback 回退模式"""
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI

# 主力模型：本地 Ollama（零成本、低延迟）
primary_llm = ChatOllama(model="llama3.1", temperature=0, max_retries=1)

# 回退模型：云端 OpenAI（高可用、强能力）
fallback_llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

# 组合回退链
llm = primary_llm.with_fallbacks([fallback_llm])

# 正常情况使用本地模型
result = llm.invoke("你好")
# 本地模型出错时自动切换到云端
```

```typescript
// examples/hybrid-fallback.ts
import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";

const primaryLlm = new ChatOllama({ model: "llama3.1", temperature: 0, maxRetries: 1 });
const fallbackLlm = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0 });

const llm = primaryLlm.withFallbacks({ runnable: fallbackLlm });
const result = await llm.invoke("你好");
```

### 2.5.8.2 策略二：按复杂度路由

```
┌─────────────────────────────────────────────────────────────────┐
│              按复杂度路由模式                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  请求 → 复杂度判断                                              │
│              │                                                  │
│              ├── 简单任务 → 本地 Ollama（快速、免费）             │
│              │                                                  │
│              └── 复杂任务 → 云端 GPT-4o（更强能力）              │
│                                                                 │
│  适用场景：成本优化，简单任务不浪费云端 API 额度                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

```python
# examples/hybrid_router.py
"""混合部署 —— 按复杂度路由"""
from langchain_core.runnables import RunnablePassthrough, RunnableBranch
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI

local_llm = ChatOllama(model="llama3.1", temperature=0)
cloud_llm = ChatOpenAI(model="gpt-4o", temperature=0)


def route_by_complexity(input_data: dict) -> ChatOllama | ChatOpenAI:
    """根据输入复杂度路由到不同模型

    简单规则：短文本 + 无复杂关键词 → 本地；否则 → 云端
    生产环境可使用分类模型或规则引擎
    """
    text = input_data.get("input", "")
    complex_keywords = ["分析", "详细", "论文", "架构设计", "深度"]

    if len(text) < 50 and not any(kw in text for kw in complex_keywords):
        return local_llm
    return cloud_llm


# 构建路由链
chain = (
    {"input": RunnablePassthrough()}
    | RunnableBranch(
        # 条件路由
        (lambda x: len(x["input"]) < 50, local_llm),
        # 默认路由
        cloud_llm,
    )
)

# 简单问题 → 本地
result1 = chain.invoke("你好")
# 复杂问题 → 云端
result2 = chain.invoke("请详细分析微服务架构的优缺点和最佳实践")
```

### 2.5.8.3 策略三：本地 Embedding + 云端 LLM（混合 RAG）

```
┌─────────────────────────────────────────────────────────────────┐
│              混合 RAG 模式                                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  文档摄入阶段：                                                  │
│  文档 → 本地 Embedding → 本地向量存储（数据不出本地）            │
│                                                                 │
│  查询阶段：                                                      │
│  用户查询 → 本地 Embedding → 本地向量检索 → 云端 LLM 生成        │
│                                                                 │
│  优势：                                                          │
│  ├── 文档数据完全本地，隐私安全                                   │
│  ├── Embedding 免费，降低成本                                    │
│  └── 云端 LLM 生成质量更高                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

```python
# examples/hybrid_rag.py
"""混合部署 —— 本地 Embedding + 云端 LLM 的 RAG"""
from langchain_ollama import OllamaEmbeddings
from langchain_openai import ChatOpenAI
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

# 本地 Embedding（数据不出本地，零成本）
local_embeddings = OllamaEmbeddings(model="nomic-embed-text")

# 云端 LLM（更强的生成能力）
cloud_llm = ChatOpenAI(model="gpt-4o")

# 构建本地向量存储
documents = [
    "LangChain 是一个用于构建 LLM 应用的开源框架",
    "LangGraph 是 LangChain 生态中的有状态图编排框架",
    "Ollama 可以在本地运行各种开源大语言模型",
    "RAG（检索增强生成）结合了检索和生成两种技术",
]
vectorstore = InMemoryVectorStore.from_texts(documents, embedding=local_embeddings)
retriever = vectorstore.asRetriever(k=2)

# 构建 RAG 链
prompt = ChatPromptTemplate.from_template(
    "根据以下上下文回答问题。如果上下文中没有相关信息，请说明。\n\n"
    "上下文：\n{context}\n\n"
    "问题：{question}"
)

rag_chain = (
    {
        "context": retriever | (lambda docs: "\n".join(doc.page_content for doc in docs)),
        "question": RunnablePassthrough(),
    }
    | prompt
    | cloud_llm
    | StrOutputParser()
)

# 查询
result = rag_chain.invoke("LangChain 和 LangGraph 是什么关系？")
print(result)
```

## 2.5.9 硬件选型与模型推荐

### 2.5.9.1 硬件要求参考

| 模型规模 | 代表模型 | 最低 RAM | 推荐 RAM | 最低 GPU VRAM | 推荐 GPU |
|---------|---------|----------|----------|--------------|----------|
| **1B-3B** | Gemma3:1b, Qwen3:0.6b | 4GB | 8GB | 2GB | 集成显卡即可 |
| **7B-8B** | Llama3.1, Mistral, Qwen3:8b | 8GB | 16GB | 6GB | RTX 2060+ |
| **13B-14B** | Qwen2.5:14b | 16GB | 32GB | 10GB | RTX 3060 12GB+ |
| **32B-70B** | QwQ:32b, Llama3.3:70b | 32GB | 64GB | 24GB | RTX 4090 / A100 |
| **400B+** | DeepSeek-R1:671b | 256GB+ | 512GB+ | 多卡 80GB×N | A100/H100 集群 |

> 💡 **Apple Silicon (M1/M2/M3/M4)**：统一内存架构，可直接使用系统 RAM 作为显存，16GB 内存可流畅运行 7B-8B 模型。

### 2.5.9.2 模型选择指南

| 使用场景 | 推荐模型 | 理由 |
|---------|---------|------|
| **快速问答/分类** | `qwen3:0.6b`, `gemma3:1b` | 极快、资源占用极低 |
| **通用中文对话** | `qwen3:8b`, `deepseek-r1:7b` | 中文能力强 |
| **通用英文对话** | `llama3.1:8b`, `mistral:7b` | 性能与速度平衡 |
| **深度推理/数学** | `deepseek-r1:7b`, `qwq:32b` | 推理能力突出 |
| **代码生成** | `codellama:7b`, `deepseek-coder:6.7b` | 代码专精 |
| **工具调用** | `llama3-groq-tool-use` | 原生工具调用支持 |
| **多模态（图像）** | `llava`, `llama3.2-vision` | 支持图像理解 |
| **Embedding** | `nomic-embed-text` | 专用嵌入模型，效果好 |
| **本地开发调试** | `qwen3:4b` | 速度快、中文好、资源低 |

### 2.5.9.3 .env 配置模板（完整）

```bash
# ===== .env 完整模板 =====

# ---------- 本地 Ollama ----------
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_DEFAULT_MODEL=qwen3:8b
OLLAMA_EMBEDDING_MODEL=nomic-embed-text

# ---------- 云端 OpenAI ----------
OPENAI_API_KEY=sk-your-openai-key
OPENAI_DEFAULT_MODEL=gpt-4o-mini

# ---------- 云端 Anthropic ----------
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
ANTHROPIC_DEFAULT_MODEL=claude-sonnet-4-20250514

# ---------- 云端 Google ----------
GOOGLE_API_KEY=your-google-key

# ---------- LangSmith 可观测性 ----------
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=lsv2_your-key
LANGSMITH_PROJECT=my-project

# ---------- 应用配置 ----------
APP_ENV=development
APP_PORT=8000
LLM_PROVIDER=ollama          # ollama / openai / anthropic / hybrid
```

### 2.5.9.4 统一模型工厂（推荐项目实践）

```python
# utils/llm_factory.py
"""统一模型工厂 —— 根据环境变量自动选择模型提供商

支持：ollama / openai / anthropic / google_genai
"""
import os
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic


def create_llm(
    model: str | None = None,
    temperature: float = 0.7,
    **kwargs,
):
    """创建 LLM 实例（根据环境变量自动选择提供商）

    Args:
        model: 模型名称（不指定则使用环境变量默认值）
        temperature: 温度参数
        **kwargs: 传递给模型构造函数的额外参数

    Returns:
        BaseChatModel 实例
    """
    provider = os.getenv("LLM_PROVIDER", "ollama")

    if provider == "ollama":
        return ChatOllama(
            model=model or os.getenv("OLLAMA_DEFAULT_MODEL", "qwen3:8b"),
            base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"),
            temperature=temperature,
            **kwargs,
        )
    elif provider == "openai":
        return ChatOpenAI(
            model=model or os.getenv("OPENAI_DEFAULT_MODEL", "gpt-4o-mini"),
            temperature=temperature,
            **kwargs,
        )
    elif provider == "anthropic":
        return ChatAnthropic(
            model=model or os.getenv("ANTHROPIC_DEFAULT_MODEL", "claude-sonnet-4-20250514"),
            temperature=temperature,
            **kwargs,
        )
    else:
        raise ValueError(f"不支持的 LLM 提供商: {provider}")


def create_embeddings():
    """创建 Embedding 模型实例"""
    provider = os.getenv("LLM_PROVIDER", "ollama")

    if provider == "ollama":
        from langchain_ollama import OllamaEmbeddings
        return OllamaEmbeddings(
            model=os.getenv("OLLAMA_EMBEDDING_MODEL", "nomic-embed-text"),
            base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"),
        )
    elif provider == "openai":
        from langchain_openai import OpenAIEmbeddings
        return OpenAIEmbeddings(
            model=os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small"),
        )
    else:
        raise ValueError(f"不支持的 Embedding 提供商: {provider}")


# ===== 使用示例 =====
# 通过设置 LLM_PROVIDER 环境变量即可切换模型提供商，无需修改业务代码
# LLM_PROVIDER=ollama python app.py        → 使用本地 Ollama
# LLM_PROVIDER=openai python app.py        → 使用云端 OpenAI
# LLM_PROVIDER=anthropic python app.py     → 使用云端 Anthropic

llm = create_llm()
embeddings = create_embeddings()
```

```typescript
// src/utils/llm-factory.ts
/**
 * 统一模型工厂 —— 根据环境变量自动选择模型提供商
 *
 * 支持：ollama / openai / anthropic
 * 通过设置 LLM_PROVIDER 环境变量即可切换，无需修改业务代码
 */
import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";
import type { BaseChatModel } from "@langchain/core/language_models/chat_models";
import type { EmbeddingsInterface } from "@langchain/core/embeddings";

export function createLLM(options?: {
  model?: string;
  temperature?: number;
}): BaseChatModel {
  const provider = process.env.LLM_PROVIDER ?? "ollama";
  const temperature = options?.temperature ?? 0.7;

  switch (provider) {
    case "ollama":
      return new ChatOllama({
        model: options?.model ?? process.env.OLLAMA_DEFAULT_MODEL ?? "qwen3:8b",
        baseUrl: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
        temperature,
      });
    case "openai":
      return new ChatOpenAI({
        model: options?.model ?? process.env.OPENAI_DEFAULT_MODEL ?? "gpt-4o-mini",
        temperature,
      });
    case "anthropic":
      return new ChatAnthropic({
        model:
          options?.model ??
          process.env.ANTHROPIC_DEFAULT_MODEL ??
          "claude-sonnet-4-20250514",
        temperature,
      });
    default:
      throw new Error(`不支持的 LLM 提供商: ${provider}`);
  }
}

export async function createEmbeddings(): Promise<EmbeddingsInterface> {
  const provider = process.env.LLM_PROVIDER ?? "ollama";

  switch (provider) {
    case "ollama": {
      const { OllamaEmbeddings } = await import("@langchain/ollama");
      return new OllamaEmbeddings({
        model: process.env.OLLAMA_EMBEDDING_MODEL ?? "nomic-embed-text",
        baseUrl: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
      });
    }
    case "openai": {
      const { OpenAIEmbeddings } = await import("@langchain/openai");
      return new OpenAIEmbeddings({
        model: process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small",
      });
    }
    default:
      throw new Error(`不支持的 Embedding 提供商: ${provider}`);
  }
}
```

---

# 第三章 核心概念精讲

## 3.1 LCEL —— LangChain 表达式语言

### 3.1.1 什么是 LCEL

LCEL（LangChain Expression Language）是 LangChain 的声明式组合语法。它使用 **管道操作符 `|`** 将多个组件连接成一个处理链。

**前端类比**：就像 React 中用 JSX 组合组件，LCEL 用 `|` 组合 Runnable 组件。

```
┌──────────────┐    ┌──────────────┐    ┌──────────────────┐
│   Prompt     │ →  │    Model     │ →  │  Output Parser   │
│  (提示模板)   │    │  (LLM 模型)  │    │   (输出解析器)    │
└──────────────┘    └──────────────┘    └──────────────────┘
        │                   │                    │
        └───────────────────┼────────────────────┘
                            │
                    prompt | model | parser
                    （LCEL 管道表达式）
```

### 3.1.2 Python 示例

```python
# chains/chat_chain.py
"""基础对话链 —— LCEL 入门示例"""
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI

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
```

### 3.1.3 TypeScript 示例

```typescript
// src/chains/chat-chain.ts
/**
 * 基础对话链 —— LCEL 入门示例
 * 演示如何使用管道操作符组合 Prompt、Model 和 OutputParser
 */
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from "@langchain/openai";

// 1. 创建提示模板
const prompt = ChatPromptTemplate.fromMessages([
  ["system", "你是一个专业的{role}，请用简洁专业的语言回答问题。"],
  ["human", "{question}"],
]);

// 2. 初始化模型
const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.7,
});

// 3. 创建输出解析器
const outputParser = new StringOutputParser();

// 4. 使用 LCEL 管道组合
const chain = prompt.pipe(model).pipe(outputParser);

// 5. 调用链
const result = await chain.invoke({
  role: "前端技术专家",
  question: "请解释 React 和 Vue 的核心区别",
});
console.log(result);
```

## 3.2 Runnable 接口 —— 万物皆可运行

### 3.2.1 核心思想

LangChain 中所有组件都实现了 `Runnable` 接口。这意味着无论是一个 Prompt、一个 Model 还是一整条 Chain，它们都拥有统一的调用方式。

**前端类比**：就像 React 中所有组件都遵循 `Component` 接口（render 方法），LangChain 中所有组件都遵循 `Runnable` 接口。

```
┌─────────────────────────────────────────────────────────┐
│                    Runnable 接口                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  invoke(input)        → 同步执行，返回结果               │
│  ainvoke(input)       → 异步执行，返回 Promise           │
│  batch(inputs)        → 批量同步执行                    │
│  abatch(inputs)       → 批量异步执行                    │
│  stream(input)        → 同步流式输出                    │
│  astream(input)       → 异步流式输出                    │
│                                                         │
│  .pipe(other)         → 组合（LCEL 管道）               │
│  .withFallbacks(...)  → 降级策略                        │
│  .withRetry(...)      → 重试策略                        │
│  .pick(...)           → 选择输出字段                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 3.2.2 Runnable 组合模式

```
┌─────────────────────────────────────────────────────────┐
│                  Runnable 组合模式                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. RunnableSequence（顺序执行）                         │
│     chain = prompt | model | parser                     │
│     等价于: RunnableSequence([prompt, model, parser])   │
│                                                         │
│  2. RunnableParallel（并行执行）                         │
│     chain = {                                            │
│       "joke": joke_chain,                                │
│       "poem": poem_chain,                                │
│     }                                                   │
│     等价于: RunnableParallel({...})                      │
│                                                         │
│  3. RunnableLambda（自定义逻辑）                         │
│     from langchain_core.runnables import RunnableLambda  │
│     preprocess = RunnableLambda(lambda x: x.upper())    │
│                                                         │
│  4. RunnablePassthrough（数据透传）                      │
│     from langchain_core.runnables import RunnablePassthrough │
│     # 直接将输入传递到输出                                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 3.2.3 Python 示例 —— 并行执行

```python
# chains/parallel_chain.py
"""并行链示例 —— 同时生成多种风格的内容"""
from langchain_core.runnables import RunnableParallel, RunnablePassthrough
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)

# 定义两个并行的子链
joke_chain = (
    ChatPromptTemplate.from_template("讲一个关于{topic}的程序员笑话")
    | model
    | StrOutputParser()
)

summary_chain = (
    ChatPromptTemplate.from_template("用一句话总结{topic}的核心概念")
    | model
    | StrOutputParser()
)

# 使用 RunnableParallel 并行执行
parallel_chain = RunnableParallel(
    joke=joke_chain,
    summary=summary_chain,
    # RunnablePassthrough 直接透传原始输入
    original_topic=RunnablePassthrough(),
)

# 调用 —— 两个子链同时执行，结果合并为一个字典
result = parallel_chain.invoke("React Hooks")
# 输出:
# {
#   "joke": "为什么 React Hook 不需要相亲？因为它有 useState...",
#   "summary": "React Hooks 是 React 16.8 引入的函数组件状态管理方案...",
#   "original_topic": "React Hooks"
# }
```

### 3.2.4 TypeScript 示例 —— 并行执行

```typescript
// src/chains/parallel-chain.ts
/**
 * 并行链示例 —— 同时生成多种风格的内容
 * 使用 RunnableParallel 并行执行多个子链
 */
import { RunnableParallel, RunnablePassthrough } from "@langchain/core/runnables";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0.7 });

// 定义两个并行的子链
const jokeChain = ChatPromptTemplate.fromTemplate(
  "讲一个关于{topic}的程序员笑话"
)
  .pipe(model)
  .pipe(new StringOutputParser());

const summaryChain = ChatPromptTemplate.fromTemplate(
  "用一句话总结{topic}的核心概念"
)
  .pipe(model)
  .pipe(new StringOutputParser());

// 使用 RunnableParallel 并行执行
const parallelChain = new RunnableParallel({
  joke: jokeChain,
  summary: summaryChain,
  // RunnablePassthrough 直接透传原始输入
  originalTopic: new RunnablePassthrough(),
});

// 调用
const result = await parallelChain.invoke("React Hooks");
console.log(result);
```

## 3.3 Models —— 模型层

### 3.3.1 模型类型

```
┌─────────────────────────────────────────────────────────┐
│                    LangChain 模型层                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Language Models（语言模型）                             │
│  ├── LLMs（纯文本输入输出）                               │
│  │   例: OpenAI GPT-4o, Anthropic Claude                │
│  │                                                      │
│  └── Chat Models（对话模型，推荐使用）                     │
│      例: ChatOpenAI, ChatAnthropic                      │
│      特点: 接收消息列表，支持系统提示、工具调用             │
│                                                         │
│  Embedding Models（嵌入模型）                            │
│  ├── 用途: 文本向量化，用于检索和相似度计算                │
│  └── 例: OpenAIEmbeddings, HuggingFaceEmbeddings        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 3.3.2 统一模型初始化（LangChain 1.0+）

```python
# LangChain 1.0+ 推荐的统一初始化方式
from langchain.chat_models import init_chat_model

# 通过 provider 参数切换模型提供商
openai_model = init_chat_model("gpt-4o-mini", model_provider="openai")
anthropic_model = init_chat_model("claude-sonnet-4-20250514", model_provider="anthropic")
google_model = init_chat_model("gemini-2.0-flash", model_provider="google_genai")

# 所有模型共享相同的调用接口
result = openai_model.invoke("Hello!")
```

```typescript
// TypeScript 中直接实例化对应类
import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";

const openaiModel = new ChatOpenAI({ model: "gpt-4o-mini" });
const anthropicModel = new ChatAnthropic({ model: "claude-sonnet-4-20250514" });
```

## 3.4 Prompt Templates —— 提示词模板

### 3.4.1 提示词模板类型

```python
from langchain_core.prompts import (
    ChatPromptTemplate,       # 对话模板（推荐）
    PromptTemplate,           # 纯文本模板
    MessagesPlaceholder,      # 消息列表占位符
    SystemMessagePromptTemplate,
    HumanMessagePromptTemplate,
)

# 方式一：from_messages（推荐，最灵活）
prompt = ChatPromptTemplate.from_messages([
    # 系统消息 —— 定义 AI 的角色和行为
    ("system", "你是一个{role}，请用{style}的语气回答。"),
    # 对话历史占位符
    MessagesPlaceholder(variable_name="chat_history"),
    # 用户消息
    ("human", "{question}"),
])

# 方式二：from_template（简单场景）
prompt = PromptTemplate.from_template(
    "请将以下文本翻译为{language}：\n\n{text}"
)
```

### 3.4.2 TypeScript 示例

```typescript
import { ChatPromptTemplate } from "@langchain/core/prompts";

const prompt = ChatPromptTemplate.fromMessages([
  ["system", "你是一个{role}，请用{style}的语气回答。"],
  // 对话历史占位符
  new MessagesPlaceholder("chat_history"),
  ["human", "{question}"],
]);
```

## 3.5 Output Parsers —— 输出解析器

### 3.5.1 常用解析器

| 解析器 | 用途 | Python | TypeScript |
|--------|------|--------|------------|
| `StrOutputParser` | 提取纯文本 | ✅ | ✅ |
| `JsonOutputParser` | 解析 JSON | ✅ | ✅ |
| `PydanticOutputParser` | 解析为 Pydantic 模型 | ✅ | ❌ |
| `StructuredOutputParser` | 结构化输出 | ✅ | ✅ |
| `CommaSeparatedListOutputParser` | 逗号分隔列表 | ✅ | ✅ |

### 3.5.2 Python 示例 —— 结构化输出

```python
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

# 定义输出结构
class CodeReview(BaseModel):
    """代码审查结果"""
    score: int = Field(description="代码质量评分，1-10")
    issues: list[str] = Field(description="发现的问题列表")
    suggestions: list[str] = Field(description="改进建议列表")

# 创建解析器
parser = JsonOutputParser(pydantic_object=CodeReview)

# 在 Prompt 中注入格式说明
prompt = ChatPromptTemplate.from_messages([
    ("system", "你是一个资深代码审查专家。请审查以下代码并给出评价。\n{format_instructions}"),
    ("human", "{code}"),
]).partial(format_instructions=parser.get_format_instructions())

# 组合链
chain = prompt | model | parser

result = chain.invoke({
    "code": "const x = 1; console.log(x);"
})
# 输出: {"score": 7, "issues": [...], "suggestions": [...]}
```

### 3.5.3 TypeScript 示例 —— 结构化输出

```typescript
import { JsonOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";

// 使用 Zod 定义输出 Schema
const codeReviewSchema = z.object({
  score: z.number().describe("代码质量评分，1-10"),
  issues: z.array(z.string()).describe("发现的问题列表"),
  suggestions: z.array(z.string()).describe("改进建议列表"),
});

const parser = new JsonOutputParser<z.infer<typeof codeReviewSchema>>();

const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "你是一个资深代码审查专家。请审查以下代码并给出评价。\n{format_instructions}",
  ],
  ["human", "{code}"],
]).partial({
  format_instructions: parser.getFormatInstructions(),
});

const chain = prompt.pipe(model).pipe(parser);

const result = await chain.invoke({
  code: "const x = 1; console.log(x);",
});
```

## 3.6 Tools —— 工具系统

### 3.6.1 什么是工具

工具（Tool）是 Agent 可以调用的外部函数。通过工具，Agent 能够与外部世界交互：搜索信息、执行代码、访问数据库、调用 API 等。

```
┌─────────────────────────────────────────────────────────┐
│                    Agent 工具调用流程                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  用户输入 → LLM 思考 → 决定调用工具 → 执行工具           │
│                                              │          │
│  最终回答 ← LLM 总结 ← 工具返回结果 ←──────────┘          │
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │  内置工具库                                  │        │
│  │  ├── Tavily Search（网络搜索）               │        │
│  │  ├── Python REPL（代码执行）                 │        │
│  │  ├── Calculator（计算器）                    │        │
│  │  ├── SQL Database（数据库查询）              │        │
│  │  └── 200+ 社区工具                          │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │  自定义工具                                  │        │
│  │  Python: @tool 装饰器                       │        │
│  │  TypeScript: tool() 函数 + Zod Schema       │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 3.6.2 Python 示例 —— 自定义工具

```python
# agents/tools.py
"""自定义工具集合"""
from langchain_core.tools import tool
from datetime import datetime
import requests


@tool
def get_current_time(timezone: str = "Asia/Shanghai") -> str:
    """获取指定时区的当前时间。

    Args:
        timezone: 时区名称，如 'Asia/Shanghai'、'America/New_York'

    Returns:
        格式化的时间字符串
    """
    try:
        from zoneinfo import ZoneInfo
        tz = ZoneInfo(timezone)
        now = datetime.now(tz)
        return now.strftime("%Y-%m-%d %H:%M:%S %Z")
    except Exception as e:
        return f"获取时间失败: {e}"


@tool
def search_web(query: str, max_results: int = 5) -> str:
    """搜索互联网获取最新信息。

    Args:
        query: 搜索关键词
        max_results: 最大返回结果数

    Returns:
        搜索结果摘要
    """
    # 实际项目中使用 Tavily、SerpAPI 等专业搜索 API
    # 这里仅作演示
    return f"搜索 '{query}' 的结果（共 {max_results} 条）"


@tool
def calculate(expression: str) -> str:
    """计算数学表达式。

    Args:
        expression: 数学表达式，如 '2 + 3 * 4'

    Returns:
        计算结果
    """
    try:
        # 安全计算：仅允许数字和基本运算符
        allowed = set("0123456789+-*/(). ")
        if not all(c in allowed for c in expression):
            return "错误：包含不允许的字符"
        result = eval(expression)  # 生产环境请使用更安全的计算方式
        return f"计算结果: {expression} = {result}"
    except Exception as e:
        return f"计算错误: {e}"


# 导出所有工具
ALL_TOOLS = [get_current_time, search_web, calculate]
```

### 3.6.3 TypeScript 示例 —— 自定义工具

```typescript
// src/agents/tools.ts
/**
 * 自定义工具集合
 * 使用 @langchain/core/tools 的 tool 函数和 Zod Schema 定义
 */
import { tool } from "@langchain/core/tools";
import { z } from "zod";

/** 获取当前时间工具 */
export const getCurrentTime = tool(
  async ({ timezone }: { timezone: string }) => {
    // 使用 Intl API 获取时区时间
    const now = new Date();
    return now.toLocaleString("zh-CN", { timeZone: timezone });
  },
  {
    name: "get_current_time",
    description: "获取指定时区的当前时间",
    schema: z.object({
      timezone: z
        .string()
        .default("Asia/Shanghai")
        .describe("时区名称，如 'Asia/Shanghai'"),
    }),
  }
);

/** 计算数学表达式工具 */
export const calculate = tool(
  async ({ expression }: { expression: string }) => {
    try {
      // 安全检查：仅允许数字和基本运算符
      const allowed = /^[0-9+\-*/().\s]+$/;
      if (!allowed.test(expression)) {
        return "错误：包含不允许的字符";
      }
      // 使用 Function 构造器安全计算
      const result = new Function(`return (${expression})`)();
      return `计算结果: ${expression} = ${result}`;
    } catch (e) {
      return `计算错误: ${e}`;
    }
  },
  {
    name: "calculate",
    description: "计算数学表达式",
    schema: z.object({
      expression: z.string().describe("数学表达式，如 '2 + 3 * 4'"),
    }),
  }
);

/** 导出所有工具 */
export const ALL_TOOLS = [getCurrentTime, calculate];
```

## 3.7 Memory —— 记忆系统

### 3.7.1 记忆类型

```
┌─────────────────────────────────────────────────────────┐
│                    LangChain 记忆系统                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │  短期记忆（会话内）                           │        │
│  │  ├── 全量消息传递                            │        │
│  │  ├── 消息裁剪 (trimMessages)                 │        │
│  │  └── 滑动窗口                                │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │  长期记忆（跨会话）                           │        │
│  │  ├── 对话摘要 (Summarization)                │        │
│  │  ├── 向量存储记忆                            │        │
│  │  └── LangGraph 持久化 Checkpointer           │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
│  持久化后端：                                            │
│  ├── MemorySaver（内存，开发用）                         │
│  ├── SqliteSaver（SQLite，轻量持久化）                   │
│  ├── PostgresSaver（PostgreSQL，生产推荐）               │
│  └── Redis / MongoDB（分布式场景）                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 3.7.2 Python 示例 —— 带记忆的聊天

```python
# chains/memory_chat.py
"""带记忆的聊天机器人 —— 使用 LangGraph Checkpointer"""
from langchain.chat_models import init_chat_model
from langchain_core.messages import SystemMessage
from langgraph.graph import START, END, MessagesAnnotation, StateGraph
from langgraph.checkpoint.memory import MemorySaver

# 初始化模型
llm = init_chat_model("gpt-4o-mini", model_provider="openai")


def call_model(state: dict) -> dict:
    """模型调用节点：接收消息列表，返回 AI 回复"""
    system_prompt = SystemMessage(
        content="你是一个友好的 AI 助手。请记住之前的对话内容，保持上下文连贯。"
    )
    # 将系统提示 + 历史消息一起传给模型
    messages = [system_prompt] + state["messages"]
    response = llm.invoke(messages)
    return {"messages": response}


# 构建图
workflow = StateGraph(MessagesAnnotation)
workflow.add_node("model", call_model)
workflow.add_edge(START, "model")
workflow.add_edge("model", END)

# 使用 MemorySaver 启用记忆（开发环境）
# 生产环境替换为 PostgresSaver 或 RedisSaver
memory = MemorySaver()
app = workflow.compile(checkpointer=memory)

# 使用 thread_id 区分不同会话
config = {"configurable": {"thread_id": "user-session-001"}}

# 第一轮对话
result1 = app.invoke(
    {"messages": [{"role": "user", "content": "我叫张三，是一名前端开发者"}]},
    config,
)
print(result1["messages"][-1].content)

# 第二轮对话（AI 能记住之前的信息）
result2 = app.invoke(
    {"messages": [{"role": "user", "content": "我叫什么名字？我是做什么的？"}]},
    config,
)
print(result2["messages"][-1].content)
# 输出: "你叫张三，是一名前端开发者。"
```

### 3.7.3 TypeScript 示例

```typescript
// src/chains/memory-chat.ts
/**
 * 带记忆的聊天机器人 —— 使用 LangGraph Checkpointer
 */
import { ChatOpenAI } from "@langchain/openai";
import { SystemMessage } from "@langchain/core/messages";
import { START, END, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { MemorySaver } from "@langchain/langgraph";

const model = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0 });

/** 模型调用节点 */
const callModel = async (state: typeof MessagesAnnotation.State) => {
  const systemPrompt = new SystemMessage(
    "你是一个友好的 AI 助手。请记住之前的对话内容，保持上下文连贯。"
  );
  const messages = [systemPrompt, ...state.messages];
  const response = await model.invoke(messages);
  return { messages: response };
};

// 构建图
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("model", callModel)
  .addEdge(START, "model")
  .addEdge("model", END);

// 启用记忆
const memory = new MemorySaver();
const app = workflow.compile({ checkpointer: memory });

// 使用 thread_id 区分不同会话
const config = { configurable: { thread_id: "user-session-001" } };

// 第一轮对话
await app.invoke(
  { messages: [{ role: "user", content: "我叫张三，是一名前端开发者" }] },
  config
);

// 第二轮对话
const result2 = await app.invoke(
  { messages: [{ role: "user", content: "我叫什么名字？我是做什么的？" }] },
  config
);
console.log(result2.messages[result2.messages.length - 1].content);
```

## 3.8 Retrievers —— 检索器

### 3.8.1 检索器概述

检索器（Retriever）是 RAG 系统的核心组件，负责根据用户查询从知识库中检索相关文档。

```
┌─────────────────────────────────────────────────────────┐
│                    检索器类型                             │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  基础检索器                                              │
│  ├── VectorStoreRetriever（向量相似度检索）               │
│  ├── BM25Retriever（关键词检索）                         │
│  └── EnsembleRetriever（混合检索）                       │
│                                                         │
│  高级检索器                                              │
│  ├── MultiQueryRetriever（多查询变体检索）                │
│  ├── ParentDocumentRetriever（父文档检索）               │
│  ├── SelfQueryRetriever（自查询检索）                    │
│  └── ContextualCompressionRetriever（上下文压缩）        │
│                                                         │
│  检索流程：                                              │
│  用户查询 → Embedding → 向量数据库 → Top-K 结果          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

# 第四章 LangGraph —— Agent 编排框架

## 4.1 什么是 LangGraph

LangGraph 是 LangChain 生态中用于构建**有状态、多步骤 Agent 工作流**的底层框架。它使用**有向图**结构定义 Agent 的执行逻辑。

**前端类比**：
- LangGraph 的图 ≈ React 中的状态机（XState）
- 节点 ≈ 状态机中的状态/动作
- 边 ≈ 状态转换
- 条件边 ≈ XState 中的 guarded transitions

```
┌─────────────────────────────────────────────────────────┐
│              LangGraph vs 传统 Chain 对比                 │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  传统 Chain（LCEL 管道）：                                │
│  ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐             │
│  │Step A│ → │Step B│ → │Step C│ → │Step D│              │
│  └──────┘   └──────┘   └──────┘   └──────┘             │
│  特点：线性、无循环、无状态                                │
│                                                         │
│  LangGraph（有向图）：                                    │
│       ┌──────────┐                                      │
│       │  START   │                                      │
│       └────┬─────┘                                      │
│            ▼                                            │
│       ┌──────────┐         ┌──────────┐                 │
│  ┌──→ │  Agent   │ ──────→ │  Tools   │ ──┐             │
│  │    └──────────┘         └──────────┘   │             │
│  │         ▲                               │             │
│  │         └───────────────────────────────┘             │
│  │         │ (循环直到完成)                               │
│  │         ▼                                            │
│  │    ┌──────────┐                                      │
│  └────│   END    │                                      │
│       └──────────┘                                      │
│  特点：循环、条件分支、状态持久化、人工介入                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 4.2 核心概念：节点、边与状态

### 4.2.1 四大核心概念

| 概念 | 说明 | 前端类比 |
|------|------|---------|
| **State（状态）** | 通过 TypedDict 定义，在图中流转和更新 | Redux Store |
| **Node（节点）** | 执行具体逻辑的函数，接收并返回状态 | Reducer 函数 |
| **Edge（边）** | 定义节点间的流转方向 | 状态转换 |
| **Conditional Edge（条件边）** | 基于状态动态决定下一步 | Guarded Transition |

### 4.2.2 状态定义

```python
# graph/state.py
"""图状态定义"""
from typing import Annotated, TypedDict
from langchain_core.messages import BaseMessage
from langgraph.graph.message import add_messages


class AgentState(TypedDict, total=False):
    """Agent 状态定义

    Attributes:
        messages: 对话消息列表（使用 add_messages 自动追加）
        query: 用户原始查询
        documents: 检索到的文档列表
        answer: 最终回答
    """
    # messages 使用 add_messages 注解，自动处理消息追加
    messages: Annotated[list[BaseMessage], add_messages]
    query: str
    documents: list[str]
    answer: str
```

```typescript
// src/graph/state.ts
/**
 * 图状态定义
 * 使用 LangGraph 的 Annotation API 定义类型安全的状态
 */
import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

// 方式一：使用内置的 MessagesAnnotation（简单场景）
// 直接使用，无需自定义

// 方式二：自定义状态（复杂场景）
export const AgentState = Annotation.Root({
  messages: Annotation<BaseMessage[]>({
    reducer: (current, update) => [...current, ...update],
  }),
  query: Annotation<string>(),
  documents: Annotation<string[]>({
    reducer: (current, update) => [...current, ...update],
  }),
  answer: Annotation<string>(),
});
```

## 4.3 构建第一个 LangGraph 应用

### 4.3.1 Python 示例 —— ReAct Agent

```python
# graph/workflow.py
"""ReAct Agent 工作流 —— LangGraph 入门示例

ReAct (Reasoning + Acting) 模式：
1. Agent 思考（Reasoning）
2. 决定是否使用工具（Acting）
3. 执行工具并获取结果
4. 重复以上步骤直到得出最终答案
"""
from typing import Literal
from langchain.chat_models import init_chat_model
from langchain_core.messages import AIMessage
from langgraph.graph import START, END, MessagesAnnotation, StateGraph
from langgraph.prebuilt import ToolNode, tools_condition

# 导入自定义工具
from agents.tools import ALL_TOOLS

# 初始化模型
llm = init_chat_model("gpt-4o-mini", model_provider="openai")

# 绑定工具到模型
llm_with_tools = llm.bind_tools(ALL_TOOLS)


def call_model(state: dict) -> dict:
    """Agent 推理节点：让 LLM 决定下一步操作"""
    response = llm_with_tools.invoke(state["messages"])
    return {"messages": response}


# 构建工作流图
workflow = StateGraph(MessagesAnnotation)

# 添加节点
workflow.add_node("agent", call_model)           # Agent 推理节点
workflow.add_node("tools", ToolNode(ALL_TOOLS))  # 工具执行节点

# 添加边
workflow.add_edge(START, "agent")                # 开始 → Agent
workflow.add_conditional_edges(
    "agent",
    # 条件路由：如果 LLM 输出包含工具调用 → tools，否则 → END
    tools_condition,
    {"tools": "tools", END: END},
)
workflow.add_edge("tools", "agent")              # 工具执行完 → 回到 Agent

# 编译图
graph = workflow.compile()

# 执行
result = graph.invoke({
    "messages": [{"role": "user", "content": "现在北京时间几点？"}]
})

# 打印最终回复
for msg in result["messages"]:
    if hasattr(msg, "content") and msg.content:
        print(f"{msg.type}: {msg.content}")
```

### 4.3.2 TypeScript 示例 —— ReAct Agent

```typescript
// src/graph/workflow.ts
/**
 * ReAct Agent 工作流 —— LangGraph 入门示例
 *
 * ReAct (Reasoning + Acting) 模式：
 * 1. Agent 思考（Reasoning）
 * 2. 决定是否使用工具（Acting）
 * 3. 执行工具并获取结果
 * 4. 重复以上步骤直到得出最终答案
 */
import { ChatOpenAI } from "@langchain/openai";
import { START, END, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import type { AIMessage } from "@langchain/core/messages";
import { toolsCondition } from "@langchain/langgraph/prebuilt";

// 导入自定义工具
import { ALL_TOOLS } from "../agents/tools";

// 初始化模型
const model = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0 });

// 绑定工具到模型
const modelWithTools = model.bindTools(ALL_TOOLS);

/** Agent 推理节点 */
const callModel = async (state: typeof MessagesAnnotation.State) => {
  const response = await modelWithTools.invoke(state.messages);
  return { messages: response };
};

// 构建工作流图
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)           // Agent 推理节点
  .addNode("tools", new ToolNode(ALL_TOOLS))  // 工具执行节点
  .addEdge(START, "agent")               // 开始 → Agent
  .addConditionalEdges("agent", toolsCondition, {
    tools: "tools",
    [END]: END,
  })
  .addEdge("tools", "agent");            // 工具执行完 → 回到 Agent

// 编译图
export const graph = workflow.compile();

// 执行
const result = await graph.invoke({
  messages: [{ role: "user", content: "现在北京时间几点？" }],
});

// 打印最终回复
for (const msg of result.messages) {
  if (msg.content) {
    console.log(`${msg.getType()}: ${msg.content}`);
  }
}
```

## 4.4 多智能体系统

### 4.4.1 多智能体架构模式

```
┌─────────────────────────────────────────────────────────┐
│              多智能体协作架构模式                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  模式一：层级架构（Supervisor）                           │
│  ┌──────────────┐                                      │
│  │  Supervisor   │ ← 分配任务、协调子 Agent              │
│  └──┬─────┬─────┘                                      │
│     ▼     ▼                                            │
│  ┌────┐ ┌────┐ ┌────┐                                  │
│  │ A  │ │ B  │ │ C  │ ← 专业 Agent                     │
│  └────┘ └────┘ └────┘                                  │
│                                                         │
│  模式二：网络架构（Peer-to-Peer）                        │
│  ┌────┐ ←──→ ┌────┐                                   │
│  │ A  │ ←──→ │ B  │ ←──→ ┌────┐                       │
│  └────┘       └────┘       │ C  │                       │
│    ↑           ↑           └────┘                       │
│    └───────────┘                                      │
│  各 Agent 平等协作，通过消息传递                          │
│                                                         │
│  模式三：顺序架构（Pipeline）                            │
│  ┌────┐   ┌────┐   ┌────┐   ┌────┐                    │
│  │ A  │ → │ B  │ → │ C  │ → │ D  │                    │
│  └────┘   └────┘   └────┘   └────┘                    │
│  按固定顺序依次处理                                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 4.4.2 Python 示例 —— 研究员 + 图表生成器

```python
# agents/research_agent.py
"""多智能体协作示例 —— 研究员 + 图表生成器

架构模式：网络架构（Peer-to-Peer）
- Researcher Agent：负责搜索和研究
- Chart Generator Agent：负责生成图表
- 两个 Agent 通过消息传递协作完成任务
"""
from typing import Annotated, Literal
from langchain_core.messages import BaseMessage, HumanMessage
from langchain_core.tools import tool
from langchain.chat_models import init_chat_model
from langgraph.prebuilt import create_react_agent
from langgraph.graph import MessagesState, END, StateGraph, START
from langgraph.types import Command


# ===== 定义工具 =====

@tool
def web_search(query: str) -> str:
    """搜索互联网获取最新信息。

    Args:
        query: 搜索关键词
    """
    # 实际项目中使用 Tavily 或 SerpAPI
    return f"搜索结果: 关于 '{query}' 的最新信息..."


@tool
def generate_chart(code: str) -> str:
    """使用 Python 生成图表。

    Args:
        code: 用于生成图表的 Python 代码
    """
    try:
        from langchain_experimental.utilities import PythonREPL
        repl = PythonREPL()
        result = repl.run(code)
        return f"图表生成成功:\n{result}"
    except Exception as e:
        return f"图表生成失败: {e}"


# ===== 创建专业 Agent =====

llm = init_chat_model("gpt-4o-mini", model_provider="openai")

# 系统提示词模板
def make_system_prompt(suffix: str) -> str:
    return (
        "你是一个专业的 AI 助手，正在与其他助手协作完成任务。"
        "使用提供的工具来推进任务。"
        "如果你无法完全回答，也没关系，另一个拥有不同工具的助手会帮助你。"
        f"\n{suffix}"
    )

# 研究员 Agent —— 只能搜索
research_agent = create_react_agent(
    llm,
    tools=[web_search],
    prompt=make_system_prompt(
        "你只能进行搜索研究。你正在与一个图表生成器同事合作。"
        "当你完成研究后，请将数据整理好传递给图表生成器。"
        "如果你认为任务已完成，请在回复开头加上 'FINAL ANSWER'。"
    ),
)

# 图表生成 Agent —— 只能生成图表
chart_agent = create_react_agent(
    llm,
    tools=[generate_chart],
    prompt=make_system_prompt(
        "你只能生成图表。你正在与一个研究员同事合作。"
        "使用研究员提供的数据来生成图表。"
        "如果你认为任务已完成，请在回复开头加上 'FINAL ANSWER'。"
    ),
)


# ===== 定义节点与路由逻辑 =====

def research_node(state: MessagesState) -> Command[Literal["chart_generator", END]]:
    """研究员节点：执行搜索研究"""
    result = research_agent.invoke(state)

    # 判断是否完成
    last_message = result["messages"][-1]
    if "FINAL ANSWER" in last_message.content:
        return Command(update={"messages": result["messages"]}, goto=END)

    # 将结果传递给图表生成器
    result["messages"][-1] = HumanMessage(
        content=last_message.content,
        name="researcher",
    )
    return Command(update={"messages": result["messages"]}, goto="chart_generator")


def chart_node(state: MessagesState) -> Command[Literal["researcher", END]]:
    """图表生成节点：生成图表"""
    result = chart_agent.invoke(state)

    # 判断是否完成
    last_message = result["messages"][-1]
    if "FINAL ANSWER" in last_message.content:
        return Command(update={"messages": result["messages"]}, goto=END)

    # 将结果传回研究员
    result["messages"][-1] = HumanMessage(
        content=last_message.content,
        name="chart_generator",
    )
    return Command(update={"messages": result["messages"]}, goto="researcher")


# ===== 构建并编译图 =====

workflow = StateGraph(MessagesState)
workflow.add_node("researcher", research_node)
workflow.add_node("chart_generator", chart_node)
workflow.add_edge(START, "researcher")

# 编译（设置递归限制防止无限循环）
graph = workflow.compile()

# ===== 执行 =====
events = graph.stream(
    {"messages": [{"role": "user", "content": "获取过去5年的中国GDP数据，然后生成折线图"}]},
    {"recursion_limit": 50},
)

for event in events:
    print(event)
    print("---")
```

## 4.5 Human-in-the-Loop

### 4.5.1 什么是 Human-in-the-Loop

Human-in-the-Loop（人工介入）允许在 Agent 执行的关键节点暂停，等待人工确认后再继续。这在高风险场景（如金融交易、医疗诊断）中至关重要。

```python
# graph/human_in_the_loop.py
"""人工介入示例 —— Agent 在执行关键操作前等待人工确认"""
from langchain.chat_models import init_chat_model
from langchain_core.messages import SystemMessage, HumanMessage
from langgraph.graph import START, END, MessagesAnnotation, StateGraph
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import interrupt, Command


llm = init_chat_model("gpt-4o-mini", model_provider="openai")


def agent_node(state: dict) -> dict:
    """Agent 节点：分析用户需求并生成执行计划"""
    messages = [
        SystemMessage(content="你是一个数据分析助手。分析用户需求后，生成执行计划。"),
        *state["messages"],
    ]
    response = llm.invoke(messages)
    return {"messages": response}


def human_review_node(state: dict) -> dict:
    """人工审核节点：暂停等待人工确认"""
    # interrupt() 会暂停图执行，等待人工输入
    # 人工输入会作为 HumanMessage 追加到消息列表中
    human_feedback = interrupt("请审核以上执行计划，确认后继续：")
    return {"messages": [HumanMessage(content=human_feedback)]}


def execute_node(state: dict) -> dict:
    """执行节点：根据确认的计划执行任务"""
    messages = [
        SystemMessage(content="根据确认的计划执行任务。"),
        *state["messages"],
    ]
    response = llm.invoke(messages)
    return {"messages": response}


# 构建工作流
workflow = StateGraph(MessagesAnnotation)
workflow.add_node("agent", agent_node)
workflow.add_node("human_review", human_review_node)
workflow.add_node("execute", execute_node)

workflow.add_edge(START, "agent")
workflow.add_edge("agent", "human_review")
workflow.add_edge("human_review", "execute")
workflow.add_edge("execute", END)

# 使用 MemorySaver 持久化状态（支持暂停/恢复）
memory = MemorySaver()
graph = workflow.compile(checkpointer=memory, interrupt_before=["human_review"])

# 第一次调用 —— 会在 human_review 节点前暂停
config = {"configurable": {"thread_id": "review-001"}}
result1 = graph.invoke(
    {"messages": [{"role": "user", "content": "帮我删除所有测试数据"}]},
    config,
)
print("Agent 已暂停，等待人工审核...")

# 人工确认后继续执行
result2 = graph.invoke(
    Command(resume="确认执行"),
    config,
)
print("任务执行完成")
```

---

# 第五章 RAG —— 检索增强生成

## 5.1 RAG 架构全景

```
┌─────────────────────────────────────────────────────────┐
│                    RAG 完整架构                           │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ═══════ 离线阶段（索引管道）═══════                     │
│                                                         │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐            │
│  │ 数据源    │ → │ 文档加载  │ → │ 文本切分  │            │
│  │ PDF/网页  │   │ Loader   │   │ Splitter │            │
│  │ 数据库    │   │          │   │          │            │
│  └──────────┘   └──────────┘   └────┬─────┘            │
│                                      │                  │
│                                      ▼                  │
│                                ┌──────────┐            │
│                                │ Embedding│            │
│                                │ 向量化    │            │
│                                └────┬─────┘            │
│                                     │                  │
│                                     ▼                  │
│                                ┌──────────┐            │
│                                │ Vector   │            │
│                                │ Store    │            │
│                                │ 向量数据库│            │
│                                └──────────┘            │
│                                                         │
│  ═══════ 在线阶段（检索与生成）═══════                   │
│                                                         │
│  用户查询 → Embedding → 相似度检索 → 上下文组装 → LLM    │
│                                                         │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐            │
│  │ 用户查询  │ → │ 检索器    │ → │ LLM 生成  │            │
│  │          │   │ Retriever│   │          │            │
│  └──────────┘   └──────────┘   └──────────┘            │
│                       │                                 │
│                       ▼                                 │
│                 ┌──────────┐                            │
│                 │ Vector   │                            │
│                 │ Store    │                            │
│                 └──────────┘                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 5.2 文档加载与切分

### 5.2.1 支持的文档加载器（160+）

| 类别 | 加载器 | 说明 |
|------|--------|------|
| **网页** | `WebBaseLoader` | 加载网页内容 |
| **PDF** | `PyPDFLoader`, `PDFMinerLoader` | 加载 PDF 文档 |
| **Word** | `Docx2txtLoader` | 加载 Word 文档 |
| **CSV** | `CSVLoader` | 加载 CSV 数据 |
| **代码** | `GitHubLoader` | 加载 GitHub 仓库 |
| **数据库** | `SQLDatabaseLoader` | 加载数据库数据 |
| **Notion** | `NotionDBLoader` | 加载 Notion 页面 |
| **S3** | `S3FileLoader` | 加载 S3 文件 |

### 5.2.2 文本切分器选择

```python
from langchain_text_splitters import (
    RecursiveCharacterTextSplitter,  # 通用文本（推荐）
    MarkdownTextSplitter,             # Markdown 文档
    PythonCodeTextSplitter,           # Python 代码
    HTMLHeaderTextSplitter,           # HTML 按标题分割
    TokenTextSplitter,                # 按 Token 数分割
)

# 最常用的通用切分器
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,       # 每块最大字符数
    chunk_overlap=200,     # 块之间重叠字符数（保持语义连续）
    length_function=len,   # 长度计算函数
    add_start_index=True,  # 追踪原文位置
)
```

```typescript
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});
```

## 5.3 向量数据库集成

### 5.3.1 主流向量数据库对比

| 数据库 | 类型 | 删除 | 过滤 | 异步 | 适用场景 |
|--------|------|------|------|------|---------|
| **Chroma** | 嵌入式/服务 | ✅ | ✅ | ✅ | 本地开发、原型 |
| **FAISS** | 嵌入式 | ✅ | ✅ | ✅ | 高性能本地检索 |
| **Pinecone** | 托管服务 | ✅ | ✅ | ✅ | 生产环境 |
| **Weaviate** | 自托管/托管 | ✅ | ✅ | ✅ | 企业级 |
| **PGVector** | PostgreSQL 扩展 | ✅ | ✅ | ✅ | 已有 PG 基础设施 |
| **Milvus** | 分布式 | ✅ | ✅ | ✅ | 大规模数据 |

### 5.3.2 Python 集成示例

```python
# utils/vectorstore.py
"""向量数据库配置模块"""
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.vectorstores import InMemoryVectorStore


def get_embeddings():
    """获取 Embedding 模型"""
    return OpenAIEmbeddings(model="text-embedding-3-small")


def get_vector_store(persist_directory: str = "./data/vectorstore"):
    """获取 Chroma 向量数据库实例

    Args:
        persist_directory: 数据持久化目录

    Returns:
        Chroma 向量数据库实例
    """
    embeddings = get_embeddings()
    return Chroma(
        embedding_function=embeddings,
        persist_directory=persist_directory,
    )


def get_memory_vector_store():
    """获取内存向量数据库（开发/测试用）

    Returns:
        InMemoryVectorStore 实例
    """
    embeddings = get_embeddings()
    return InMemoryVectorStore(embeddings)
```

### 5.3.3 TypeScript 集成示例

```typescript
// src/utils/vectorstore.ts
/**
 * 向量数据库配置模块
 */
import { OpenAIEmbeddings } from "@langchain/openai";
import { MemoryVectorStore } from "langchain/vectorstores/memory";

/** 获取 Embedding 模型 */
export function getEmbeddings(): OpenAIEmbeddings {
  return new OpenAIEmbeddings({ model: "text-embedding-3-small" });
}

/** 获取内存向量数据库（开发/测试用） */
export async function getMemoryVectorStore(): Promise<MemoryVectorStore> {
  const embeddings = getEmbeddings();
  return new MemoryVectorStore(embeddings);
}
```

## 5.4 完整 RAG 实现

### 5.4.1 Python 完整实现

```python
# chains/rag_chain.py
"""RAG 检索增强生成 —— 完整实现

流程：
1. 加载文档 → 2. 文本切分 → 3. 向量化存储
4. 用户查询 → 5. 相似度检索 → 6. LLM 生成回答
"""
from typing import List
from langchain_core.documents import Document
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import TextLoader
from langgraph.graph import START, END, StateGraph
from typing_extensions import TypedDict


class RAGState(TypedDict):
    """RAG 应用状态"""
    question: str           # 用户问题
    context: List[Document] # 检索到的文档
    answer: str             # 最终回答


class RAGChain:
    """RAG 检索增强生成链"""

    def __init__(
        self,
        model_name: str = "gpt-4o-mini",
        embedding_model: str = "text-embedding-3-small",
        chunk_size: int = 1000,
        chunk_overlap: int = 200,
    ):
        # 初始化模型
        self.llm = ChatOpenAI(model=model_name, temperature=0)
        self.embeddings = OpenAIEmbeddings(model=embedding_model)

        # 初始化文本切分器
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            add_start_index=True,
        )

        # 初始化向量存储
        self.vector_store: InMemoryVectorStore | None = None

        # 定义提示模板
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "你是一个专业的问答助手。请根据以下上下文信息回答用户问题。"
             "如果上下文中没有相关信息，请如实说明，不要编造答案。\n\n"
             "上下文信息：\n{context}"),
            ("human", "{question}"),
        ])

    def ingest(self, file_path: str) -> int:
        """文档摄入：加载、切分、向量化存储

        Args:
            file_path: 文档文件路径

        Returns:
            切分后的文档块数量
        """
        # 1. 加载文档
        loader = TextLoader(file_path)
        docs = loader.load()

        # 2. 文本切分
        splits = self.text_splitter.split_documents(docs)

        # 3. 向量化存储
        self.vector_store = InMemoryVectorStore(self.embeddings)
        self.vector_store.add_documents(splits)

        return len(splits)

    def retrieve(self, state: RAGState) -> dict:
        """检索节点：根据问题检索相关文档"""
        retrieved_docs = self.vector_store.similarity_search(
            state["question"],
            k=4,  # 返回最相关的 4 个文档块
        )
        return {"context": retrieved_docs}

    def generate(self, state: RAGState) -> dict:
        """生成节点：基于检索结果生成回答"""
        # 将检索到的文档内容拼接为上下文
        docs_content = "\n\n---\n\n".join(
            doc.page_content for doc in state["context"]
        )
        # 调用 LLM 生成回答
        messages = self.prompt.invoke({
            "context": docs_content,
            "question": state["question"],
        })
        response = self.llm.invoke(messages)
        return {"answer": response.content}

    def build_graph(self) -> StateGraph:
        """构建 RAG 图"""
        workflow = StateGraph(RAGState)
        workflow.add_node("retrieve", self.retrieve)
        workflow.add_node("generate", self.generate)
        workflow.add_edge(START, "retrieve")
        workflow.add_edge("retrieve", "generate")
        workflow.add_edge("generate", END)
        return workflow.compile()

    def query(self, question: str) -> str:
        """查询接口

        Args:
            question: 用户问题

        Returns:
            AI 生成的回答
        """
        if self.vector_store is None:
            raise ValueError("请先调用 ingest() 方法加载文档")

        graph = self.build_graph()
        result = graph.invoke({"question": question})
        return result["answer"]


# ===== 使用示例 =====
if __name__ == "__main__":
    rag = RAGChain()

    # 摄入文档
    count = rag.ingest("./data/documents/knowledge_base.txt")
    print(f"已摄入 {count} 个文档块")

    # 查询
    answer = rag.query("LangChain 的核心组件有哪些？")
    print(f"回答: {answer}")
```

### 5.4.2 TypeScript 完整实现

```typescript
// src/chains/rag-chain.ts
/**
 * RAG 检索增强生成 —— 完整实现
 *
 * 流程：
 * 1. 加载文档 → 2. 文本切分 → 3. 向量化存储
 * 4. 用户查询 → 5. 相似度检索 → 6. LLM 生成回答
 */
import { Document } from "@langchain/core/documents";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { START, END, StateGraph } from "@langchain/langgraph";
import { Annotation, MessagesAnnotation } from "@langchain/langgraph";
import { readFile } from "fs/promises";

// 定义 RAG 状态
const RAGState = Annotation.Root({
  question: Annotation<string>(),
  context: Annotation<Document[]>({
    reducer: (_current, update) => update,
  }),
  answer: Annotation<string>(),
});

export class RAGChain {
  private llm: ChatOpenAI;
  private embeddings: OpenAIEmbeddings;
  private textSplitter: RecursiveCharacterTextSplitter;
  private vectorStore: MemoryVectorStore | null = null;
  private prompt: ChatPromptTemplate;

  constructor(options?: {
    modelName?: string;
    embeddingModel?: string;
    chunkSize?: number;
    chunkOverlap?: number;
  }) {
    this.llm = new ChatOpenAI({
      model: options?.modelName ?? "gpt-4o-mini",
      temperature: 0,
    });
    this.embeddings = new OpenAIEmbeddings({
      model: options?.embeddingModel ?? "text-embedding-3-small",
    });
    this.textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: options?.chunkSize ?? 1000,
      chunkOverlap: options?.chunkOverlap ?? 200,
    });
    this.prompt = ChatPromptTemplate.fromMessages([
      [
        "system",
        "你是一个专业的问答助手。请根据以下上下文信息回答用户问题。" +
          "如果上下文中没有相关信息，请如实说明，不要编造答案。\n\n" +
          "上下文信息：\n{context}",
      ],
      ["human", "{question}"],
    ]);
  }

  /** 文档摄入 */
  async ingest(filePath: string): Promise<number> {
    // 1. 加载文档
    const text = await readFile(filePath, "utf-8");
    const docs = [new Document({ pageContent: text, metadata: { source: filePath } })];

    // 2. 文本切分
    const splits = await this.textSplitter.splitDocuments(docs);

    // 3. 向量化存储
    this.vectorStore = await MemoryVectorStore.fromDocuments(
      splits,
      this.embeddings
    );

    return splits.length;
  }

  /** 查询接口 */
  async query(question: string): Promise<string> {
    if (!this.vectorStore) {
      throw new Error("请先调用 ingest() 方法加载文档");
    }

    // 检索相关文档
    const retriever = this.vectorStore.asRetriever({ k: 4 });
    const retrievedDocs = await retriever.invoke(question);

    // 生成回答
    const docsContent = retrievedDocs.map((doc) => doc.pageContent).join("\n\n---\n\n");
    const chain = this.prompt.pipe(this.llm).pipe(new StringOutputParser());

    return chain.invoke({ context: docsContent, question });
  }
}

// ===== 使用示例 =====
// const rag = new RAGChain();
// const count = await rag.ingest("./data/documents/knowledge_base.txt");
// console.log(`已摄入 ${count} 个文档块`);
// const answer = await rag.query("LangChain 的核心组件有哪些？");
// console.log(`回答: ${answer}`);
```

## 5.5 高级 RAG 模式

| 模式 | 说明 | 适用场景 |
|------|------|---------|
| **多查询检索** | LLM 生成多个查询变体，合并检索结果 | 提高召回率 |
| **父文档检索** | 检索小块但返回完整父文档 | 保持上下文完整性 |
| **自查询检索** | LLM 自动将自然语言转为结构化过滤条件 | 支持元数据过滤 |
| **混合检索** | BM25 关键词 + 向量语义检索 | 兼顾精确匹配和语义理解 |
| **重排序** | 使用 Cross-Encoder 对检索结果二次排序 | 提高精度 |

---

# 第六章 部署方案详解

## 6.1 LangServe（FastAPI）

### 6.1.1 快速部署

```python
# app/main.py
"""LangServe API 服务入口"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langserve import add_routes
from langchain_openai import ChatOpenAI
from chains.rag_chain import RAGChain

# 创建 FastAPI 应用
app = FastAPI(
    title="LangChain API Server",
    version="1.0.0",
    description="基于 LangChain 的 AI 应用 API",
)

# 添加 CORS 中间件（前端调用必需）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境请限制具体域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===== 添加 LangChain 路由 =====

# 1. 直接暴露 Chat 模型
add_routes(app, ChatOpenAI(model="gpt-4o-mini"), path="/chat")

# 2. 暴露 RAG 链
rag = RAGChain()
rag.ingest("./data/documents/knowledge_base.txt")
add_routes(app, rag.build_graph(), path="/rag")


# 健康检查端点
@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

### 6.1.2 启动服务

```bash
# 启动服务
python app/main.py

# 或使用 uvicorn（支持热重载）
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 6.1.3 自动生成的 API

LangServe 自动为每个路由生成以下端点：

| 端点 | 方法 | 说明 |
|------|------|------|
| `/chat/invoke` | POST | 同步调用 |
| `/chat/batch` | POST | 批量调用 |
| `/chat/stream` | POST | 流式调用 |
| `/chat/astream` | POST | 异步流式调用 |
| `/chat/playground` | GET | 交互式 Playground |
| `/chat/input_schema` | GET | 输入 JSON Schema |
| `/chat/output_schema` | GET | 输出 JSON Schema |

## 6.2 Docker 容器化部署

### 6.2.1 Dockerfile

```dockerfile
# ===== 多阶段构建（生产推荐） =====

# 阶段一：安装依赖
FROM python:3.11-slim AS builder

WORKDIR /app

# 复制依赖文件
COPY pyproject.toml ./

# 安装依赖到用户目录
RUN pip install --no-cache-dir --user -e .

# 阶段二：运行时镜像
FROM python:3.11-slim

WORKDIR /app

# 从构建阶段复制已安装的依赖
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH
ENV PYTHONPATH=/root/.local

# 复制应用代码
COPY . .

# 暴露端口
EXPOSE 8000

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"

# 启动命令
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### 6.2.2 Docker Compose（完整 RAG 应用）

```yaml
# docker-compose.yml
version: '3.8'

services:
  # 向量数据库
  chromadb:
    image: chromadb/chroma:latest
    ports:
      - "8001:8000"
    volumes:
      - chroma_data:/chroma/chroma
    environment:
      - IS_PERSISTENT=TRUE
      - ANONYMIZED_TELEMETRY=FALSE

  # LangChain 应用
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    depends_on:
      - chromadb
    env_file:
      - .env
    environment:
      - CHROMA_HOST=chromadb
      - CHROMA_PORT=8000
    volumes:
      - ./data:/app/data
    restart: unless-stopped

volumes:
  chroma_data:
```

### 6.2.3 构建与运行

```bash
# 构建镜像
docker compose build

# 启动服务
docker compose up -d

# 查看日志
docker compose logs -f app

# 停止服务
docker compose down
```

## 6.3 Kubernetes 生产部署

### 6.3.1 部署架构

```
┌─────────────────────────────────────────────────────────┐
│              Kubernetes 部署架构                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │            Ingress / API Gateway             │        │
│  └────────────────────┬────────────────────────┘        │
│                       │                                 │
│  ┌────────────────────┴────────────────────────┐        │
│  │         Service (ClusterIP)                  │        │
│  └────────────────────┬────────────────────────┘        │
│                       │                                 │
│       ┌───────────────┼───────────────┐                │
│       ▼               ▼               ▼                │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐             │
│  │  Pod 1  │    │  Pod 2  │    │  Pod 3  │             │
│  │ (App)   │    │ (App)   │    │ (App)   │             │
│  └─────────┘    └─────────┘    └─────────┘             │
│       │               │               │                │
│       └───────────────┼───────────────┘                │
│                       ▼                                 │
│  ┌─────────────────────────────────────────────┐        │
│  │    PersistentVolume (向量数据库持久化)        │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │    HPA (Horizontal Pod Autoscaler)           │        │
│  │    基于 CPU/内存/自定义指标自动扩缩容          │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 6.3.2 关键配置

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: langchain-app
spec:
  replicas: 2  # 初始副本数
  selector:
    matchLabels:
      app: langchain-app
  template:
    metadata:
      labels:
        app: langchain-app
    spec:
      containers:
        - name: app
          image: my-langchain-app:latest
          ports:
            - containerPort: 8000
          # 资源限制
          resources:
            requests:
              memory: "512Mi"
              cpu: "250m"
            limits:
              memory: "1Gi"
              cpu: "500m"
          # 健康检查
          livenessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 30
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 5
            periodSeconds: 5
          # 环境变量（从 Secret 注入）
          env:
            - name: OPENAI_API_KEY
              valueFrom:
                secretKeyRef:
                  name: langchain-secrets
                  key: openai-api-key
---
# HPA 自动扩缩容
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: langchain-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: langchain-app
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

## 6.4 Serverless 部署

### 6.4.1 方案对比

| 平台 | 冷启动 | 执行时间限制 | 适合场景 |
|------|--------|-------------|---------|
| **AWS Lambda** | 较高 | 15 分钟 | 简单 API、事件驱动 |
| **Google Cloud Run** | 低 | 60 分钟 | 容器化应用 |
| **Vercel** | 极低 | 10 秒 | Next.js API Route |
| **Cloudflare Workers** | 极低 | 30 秒 | 边缘计算、轻量 API |

### 6.4.2 Next.js API Route 示例（前端友好）

```typescript
// app/api/chat/route.ts
/**
 * Next.js API Route —— LangChain 流式聊天接口
 * 前端开发者最熟悉的部署方式
 */
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage } from "@langchain/core/messages";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const model = new ChatOpenAI({
      model: "gpt-4o-mini",
      temperature: 0.7,
      streaming: true,
    });

    // 创建流式响应
    const stream = await model.stream([new HumanMessage(message)]);

    // 返回 ReadableStream
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const data = JSON.stringify({ content: chunk.content });
          controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
```

## 6.5 LangSmith Deployment（托管部署）

### 6.5.1 langgraph.json 配置

```json
{
  "dependencies": ["./app"],
  "graphs": {
    "agent": "./app/graph/workflow.py:graph",
    "rag": "./app/chains/rag_chain.py:graph"
  },
  "env": ".env"
}
```

### 6.5.2 部署方式对比

| 方式 | 说明 | 适用场景 |
|------|------|---------|
| **Cloud** | 全托管，LangSmith 运行 | 快速上线，无需运维 |
| **Hybrid** | 混合部署，数据驻留在本地 | 合规要求（GDPR、HIPAA） |
| **Self-hosted** | 完全自托管 | 完全控制和数据隔离 |

### 6.5.3 部署工作流

```
本地开发 → LangGraph Studio 调试 → 推送 GitHub → LangSmith 自动部署 → 监控管理
```

---

# 第七章 可观测性与监控

## 7.1 LangSmith 追踪

### 7.1.1 启用追踪

```bash
# .env 文件
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=lsv2_your-key
LANGSMITH_PROJECT=my-project
```

```python
# 启用后，所有 LangChain 调用自动记录到 LangSmith
# 无需修改代码，只需设置环境变量
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")
result = llm.invoke("Hello")
# 这次调用会自动出现在 LangSmith Dashboard 中
```

### 7.1.2 LangSmith 核心功能

```
┌─────────────────────────────────────────────────────────┐
│                    LangSmith 功能矩阵                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Tracing    │  │  Evaluation  │  │  Deployment  │  │
│  │   追踪       │  │  评估        │  │  部署        │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                         │
│  追踪功能：                                              │
│  ├── 完整请求执行路径可视化                               │
│  ├── Agent 每步决策追踪                                  │
│  ├── Token 使用量统计                                    │
│  ├── 延迟分析                                            │
│  └── 错误追踪与调试                                      │
│                                                         │
│  评估功能：                                              │
│  ├── 定义评估数据集                                      │
│  ├── 自动化评估（精确匹配、语义相似度等）                 │
│  ├── 质量趋势追踪                                        │
│  └── A/B 测试对比                                        │
│                                                         │
│  部署功能：                                              │
│  ├── Agent Server 托管                                   │
│  ├── 自动扩缩容                                          │
│  ├── 版本管理                                            │
│  └── 团队协作                                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 7.2 日志与指标监控

### 7.2.1 关键监控指标

| 指标 | 说明 | 告警阈值 |
|------|------|---------|
| `request_duration_ms` | 请求延迟 | P99 > 5000ms |
| `token_usage` | Token 消耗量 | 超出预算 |
| `error_rate` | 错误率 | > 1% |
| `tool_call_success_rate` | 工具调用成功率 | < 95% |
| `cache_hit_rate` | 缓存命中率 | < 50% |

---

# 第八章 实战案例

## 8.1 智能客服系统（RAG + Memory）

### 8.1.1 系统架构

```
┌─────────────────────────────────────────────────────────┐
│                  智能客服系统架构                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  用户 ──→ API Gateway ──→ 客服 Agent                    │
│                              │                          │
│                    ┌─────────┼─────────┐                │
│                    ▼         ▼         ▼                │
│               ┌────────┐ ┌──────┐ ┌────────┐           │
│               │ RAG    │ │Memory│ │ Escalate│           │
│               │ 知识库  │ │ 记忆 │ │ 人工转接│           │
│               └────────┘ └──────┘ └────────┘           │
│                    │                                      │
│                    ▼                                      │
│              向量数据库                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 8.1.2 Python 实现

```python
# agents/customer_service.py
"""智能客服 Agent —— RAG + Memory + 人工转接

功能：
1. 基于知识库回答常见问题（RAG）
2. 记住用户的历史对话（Memory）
3. 复杂问题自动转接人工客服（Escalation）
"""
from typing import Literal
from langchain.chat_models import init_chat_model
from langchain_core.messages import SystemMessage, AIMessage
from langchain_core.tools import tool
from langgraph.graph import START, END, MessagesAnnotation, StateGraph
from langgraph.prebuilt import ToolNode, tools_condition
from langgraph.checkpoint.memory import MemorySaver
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter


# ===== 定义工具 =====

@tool
def search_knowledge_base(query: str) -> str:
    """搜索产品知识库，查找相关FAQ和文档。

    Args:
        query: 用户问题或搜索关键词
    """
    # 实际项目中连接向量数据库检索
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
    vectorstore = Chroma(
        embedding_function=embeddings,
        persist_directory="./data/vectorstore",
    )
    docs = vectorstore.similarity_search(query, k=3)
    if not docs:
        return "未找到相关信息。"
    return "\n\n".join(doc.page_content for doc in docs)


@tool
def escalate_to_human(reason: str, user_info: str = "") -> str:
    """将对话转接给人工客服。

    Args:
        reason: 转接原因
        user_info: 用户相关信息（可选）
    """
    return f"已转接人工客服。转接原因：{reason}。用户信息：{user_info}"


@tool
def check_order_status(order_id: str) -> str:
    """查询订单状态。

    Args:
        order_id: 订单编号
    """
    # 实际项目中连接订单系统 API
    return f"订单 {order_id} 状态：已发货，预计明天送达。"


# ===== 构建 Agent =====

llm = init_chat_model("gpt-4o-mini", model_provider="openai")

tools = [search_knowledge_base, escalate_to_human, check_order_status]
llm_with_tools = llm.bind_tools(tools)

SYSTEM_PROMPT = """你是一个专业的智能客服助手。请遵循以下规则：

1. 首先尝试从知识库中查找答案
2. 如果用户询问订单状态，使用订单查询工具
3. 如果知识库中没有答案且问题复杂，转接人工客服
4. 保持友好、专业的语气
5. 如果用户表达了不满情绪，优先转接人工
"""


def agent_node(state: dict) -> dict:
    """客服 Agent 节点"""
    messages = [SystemMessage(content=SYSTEM_PROMPT)] + state["messages"]
    response = llm_with_tools.invoke(messages)
    return {"messages": response}


# 构建工作流
workflow = StateGraph(MessagesAnnotation)
workflow.add_node("agent", agent_node)
workflow.add_node("tools", ToolNode(tools))
workflow.add_edge(START, "agent")
workflow.add_conditional_edges("agent", tools_condition, {"tools": "tools", END: END})
workflow.add_edge("tools", "agent")

# 启用记忆
memory = MemorySaver()
customer_service = workflow.compile(checkpointer=memory)


# ===== 使用示例 =====
if __name__ == "__main__":
    config = {"configurable": {"thread_id": "customer-001"}}

    # 模拟对话
    questions = [
        "你好，我想查询订单 ORD-20240101 的状态",
        "你们的退货政策是什么？",
        "我对你们的服务非常不满意！",
    ]

    for question in questions:
        result = customer_service.invoke(
            {"messages": [{"role": "user", "content": question}]},
            config,
        )
        print(f"用户: {question}")
        print(f"客服: {result['messages'][-1].content}")
        print("---")
```

## 8.2 多智能体研究助手

> 完整代码见 [4.4.2 节](#442-python-示例--研究员--图表生成器)

## 8.3 带工具调用的聊天机器人

### 8.3.1 Python 实现

```python
# agents/tool_chatbot.py
"""带工具调用的聊天机器人

功能：
1. 自然语言对话
2. 天气查询、计算、搜索等工具
3. 流式输出
"""
from langchain.chat_models import init_chat_model
from langchain_core.messages import SystemMessage
from langchain_core.tools import tool
from langgraph.graph import START, END, MessagesAnnotation, StateGraph
from langgraph.prebuilt import ToolNode, tools_condition
from langgraph.checkpoint.memory import MemorySaver


# ===== 定义工具 =====

@tool
def get_weather(city: str) -> str:
    """获取指定城市的天气信息。

    Args:
        city: 城市名称，如 "北京"、"上海"
    """
    # 模拟天气数据（实际项目中接入天气 API）
    weather_data = {
        "北京": "晴天，温度 15°C，空气质量良好",
        "上海": "多云，温度 18°C，有轻微雾霾",
        "深圳": "阵雨，温度 25°C，湿度较高",
    }
    return weather_data.get(city, f"{city}的天气信息暂不可用")


@tool
def calculate(expression: str) -> str:
    """计算数学表达式。

    Args:
        expression: 数学表达式，如 "2 + 3 * 4"
    """
    try:
        allowed = set("0123456789+-*/(). ")
        if not all(c in allowed for c in expression):
            return "错误：表达式包含不允许的字符"
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"计算错误: {e}"


@tool
def lookup_word(word: str) -> str:
    """查询单词释义。

    Args:
        word: 要查询的英文单词
    """
    # 模拟词典（实际项目中接入词典 API）
    dictionary = {
        "langchain": "LangChain 是一个用于构建 LLM 应用的开源框架",
        "agent": "Agent（智能体）是能够自主决策和执行任务的 AI 系统",
        "rag": "RAG（检索增强生成）是一种结合检索和生成的 AI 技术",
    }
    return dictionary.get(word.lower(), f"未找到 '{word}' 的释义")


# ===== 构建聊天机器人 =====

tools = [get_weather, calculate, lookup_word]
llm = init_chat_model("gpt-4o-mini", model_provider="openai")
llm_with_tools = llm.bind_tools(tools)

SYSTEM_PROMPT = """你是一个智能助手，拥有以下能力：
1. 查询天气
2. 数学计算
3. 单词释义查询

请根据用户的问题选择合适的工具来回答。如果不需要工具，直接回答即可。"""


def chatbot_node(state: dict) -> dict:
    """聊天机器人节点"""
    messages = [SystemMessage(content=SYSTEM_PROMPT)] + state["messages"]
    response = llm_with_tools.invoke(messages)
    return {"messages": response}


# 构建工作流
workflow = StateGraph(MessagesAnnotation)
workflow.add_node("chatbot", chatbot_node)
workflow.add_node("tools", ToolNode(tools))
workflow.add_edge(START, "chatbot")
workflow.add_conditional_edges("chatbot", tools_condition, {"tools": "tools", END: END})
workflow.add_edge("tools", "chatbot")

# 启用记忆
memory = MemorySaver()
chatbot = workflow.compile(checkpointer=memory)


# ===== 交互式对话 =====
if __name__ == "__main__":
    import sys

    config = {"configurable": {"thread_id": "chat-session-001"}}

    print("🤖 智能助手已启动（输入 'quit' 退出）")
    print("=" * 50)

    while True:
        user_input = input("\n👤 你: ").strip()
        if user_input.lower() in ("quit", "exit", "q"):
            print("👋 再见！")
            break

        if not user_input:
            continue

        result = chatbot.invoke(
            {"messages": [{"role": "user", "content": user_input}]},
            config,
        )

        # 打印 AI 回复
        ai_message = result["messages"][-1]
        print(f"\n🤖 助手: {ai_message.content}")
```

## 8.4 流式响应 API 服务

### 8.4.1 Python 实现（FastAPI + SSE）

```python
# app/streaming_api.py
"""流式响应 API 服务 —— Server-Sent Events (SSE)

前端可以通过 EventSource 或 fetch API 接收流式数据
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from langchain.chat_models import init_chat_model
from langchain_core.messages import SystemMessage
import json

app = FastAPI(title="Streaming Chat API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = init_chat_model("gpt-4o-mini", model_provider="openai")


class ChatRequest(BaseModel):
    """聊天请求体"""
    message: str
    system_prompt: str = "你是一个友好的 AI 助手。"


@app.post("/api/chat/stream")
async def chat_stream(request: ChatRequest):
    """流式聊天接口

    返回 Server-Sent Events (SSE) 格式的流式数据
    前端使用 EventSource 或 fetch + ReadableStream 接收
    """

    async def event_generator():
        """SSE 事件生成器"""
        messages = [
            SystemMessage(content=request.system_prompt),
            {"role": "user", "content": request.message},
        ]

        # 使用 astream 进行异步流式输出
        async for chunk in llm.astream(messages):
            if chunk.content:
                # SSE 格式: "data: {json}\n\n"
                data = json.dumps({"content": chunk.content}, ensure_ascii=False)
                yield f"data: {data}\n\n"

        # 发送结束信号
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",  # Nginx 禁用缓冲
        },
    )


@app.post("/api/chat/invoke")
async def chat_invoke(request: ChatRequest):
    """非流式聊天接口（简单场景）"""
    messages = [
        SystemMessage(content=request.system_prompt),
        {"role": "user", "content": request.message},
    ]
    response = await llm.ainvoke(messages)
    return {"content": response.content}
```

### 8.4.2 前端调用示例

```typescript
// 前端调用流式 API
async function streamChat(message: string) {
  const response = await fetch("/api/chat/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const text = decoder.decode(value);
    // 解析 SSE 数据
    const lines = text.split("\n").filter((line) => line.startsWith("data: "));

    for (const line of lines) {
      const data = line.slice(6); // 去掉 "data: " 前缀
      if (data === "[DONE]") break;

      const parsed = JSON.parse(data);
      // 将内容追加到页面
      process.stdout.write(parsed.content);
    }
  }
}
```

---

# 第九章 错误处理与生产最佳实践

## 9.1 Fallback 降级模式

### 9.1.1 Python 实现

```python
# utils/resilience.py
"""弹性与容错模块"""
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic
from langchain_core.output_parsers import StrOutputParser, JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate


def create_resilient_llm():
    """创建带降级策略的 LLM

    策略：OpenAI 失败 → Anthropic 降级
    """
    primary = ChatOpenAI(model="gpt-4o-mini", max_retries=2)
    fallback = ChatAnthropic(model="claude-3-haiku-20240307")
    return primary.with_fallbacks([fallback])


def create_resilient_chain():
    """创建带降级策略的完整链

    策略：短上下文模型失败 → 长上下文模型降级
    """
    prompt = ChatPromptTemplate.from_template("总结以下内容：\n\n{text}")

    short_context_chain = (
        prompt
        | ChatOpenAI(model="gpt-4o-mini", max_retries=0)
        | StrOutputParser()
    )

    long_context_chain = (
        prompt
        | ChatOpenAI(model="gpt-4o", max_retries=0)
        | StrOutputParser()
    )

    return short_context_chain.with_fallbacks([long_context_chain])
```

### 9.1.2 TypeScript 实现

```typescript
// src/utils/resilience.ts
/**
 * 弹性与容错模块
 */
import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";

/** 创建带降级策略的 LLM */
export function createResilientLLM() {
  const primary = new ChatOpenAI({ model: "gpt-4o-mini", maxRetries: 2 });
  const fallback = new ChatAnthropic({ model: "claude-3-haiku-20240307" });
  return primary.withFallbacks({ runnable: fallback });
}
```

## 9.2 重试与超时控制

```python
# 通过 max_retries 参数控制重试次数
llm = ChatOpenAI(model="gpt-4o-mini", max_retries=3)

# 通过 timeout 参数控制超时
llm = ChatOpenAI(model="gpt-4o-mini", timeout=30)

# 两者结合
llm = ChatOpenAI(model="gpt-4o-mini", max_retries=3, timeout=30)
```

## 9.3 安全加固

| 措施 | 说明 | 实现方式 |
|------|------|---------|
| **输入验证** | 验证用户输入，防止注入攻击 | Pydantic / Zod Schema |
| **输出过滤** | 过滤敏感信息（PII） | LangChain 中间件 |
| **API Key 保护** | 永远不硬编码 Key | 环境变量 + Secrets Manager |
| **速率限制** | 防止 API 滥用 | FastAPI 中间件 / Nginx |
| **TLS 加密** | 传输层加密 | HTTPS + mTLS |
| **RBAC** | 基于角色的访问控制 | API Gateway / 中间件 |

## 9.4 性能优化

| 策略 | 说明 | 效果 |
|------|------|------|
| **缓存** | 相同查询返回缓存结果 | 减少 40%+ API 调用 |
| **批处理** | 合并多个请求批量处理 | 减少网络开销 |
| **流式输出** | 逐 token 输出，降低首字延迟 | 用户体验提升显著 |
| **异步调用** | 使用 ainvoke / astream | 提高并发处理能力 |
| **模型选择** | 简单任务用小模型 | 降低成本和延迟 |
| **Prompt 优化** | 精简 Prompt，减少 Token | 直接降低成本 |

---

# 第十章 未来方向与探索

## 10.1 Deep Agents —— 长期自主智能体

Deep Agents 是构建在 LangGraph 之上的高级抽象层，代表 Agent 技术的下一个演进方向。

**四大关键能力**：

```
┌─────────────────────────────────────────────────────────┐
│                  Deep Agents 架构                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────┐        │
│  │           Deep Agent（长期自主智能体）         │        │
│  └─────────────────────────────────────────────┘        │
│                                                         │
│  四大核心能力：                                          │
│                                                         │
│  1. 🧠 规划工具 (Planning Tools)                        │
│     ├── 长期任务分解                                    │
│     ├── 子任务优先级排序                                 │
│     └── 动态调整计划                                    │
│                                                         │
│  2. 📁 虚拟文件系统 (Virtual File System)               │
│     ├── 读写文件                                        │
│     ├── 代码编辑                                        │
│     └── 项目管理                                        │
│                                                         │
│  3. 🤖 子 Agent 委托 (Sub-Agent Delegation)             │
│     ├── 动态创建专业子 Agent                            │
│     ├── 任务分发与结果汇总                               │
│     └── 并行执行                                        │
│                                                         │
│  4. 💾 持久记忆 (Persistent Memory)                     │
│     ├── 跨会话记忆                                      │
│     ├── 知识积累                                        │
│     └── 个性化适应                                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**可探索方向**：
- 构建能自主完成复杂编程任务的 AI 程序员
- 长周期研究助手（自动调研、分析、撰写报告）
- 自主运维 Agent（监控、诊断、修复）

## 10.2 MCP 协议集成

MCP（Model Context Protocol）是 Anthropic 推出的开放协议，用于标准化 AI 模型与外部工具/数据源的交互。

```
┌─────────────────────────────────────────────────────────┐
│              MCP (Model Context Protocol)                │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐     MCP 协议      ┌──────────────┐       │
│  │  LLM     │ ←──────────────→ │  MCP Server   │       │
│  │ (Agent)  │                    │              │       │
│  └──────────┘                    │  ┌────────┐  │       │
│                                  │  │ 工具 A │  │       │
│  ┌──────────┐                    │  ├────────┤  │       │
│  │  LLM     │ ←──────────────→ │  │ 工具 B │  │       │
│  │ (Agent)  │                    │  ├────────┤  │       │
│  └──────────┘                    │  │ 数据源  │  │       │
│                                  │  └────────┘  │       │
│                                  └──────────────┘       │
│                                                         │
│  优势：                                                  │
│  ├── 标准化工具接口（一次开发，多处使用）                  │
│  ├── LangChain 原生支持 MCP                             │
│  ├── 丰富的 MCP Server 生态                              │
│  └── 安全的沙箱执行环境                                  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**可探索方向**：
- 开发自定义 MCP Server，封装企业内部 API
- 使用 MCP 连接数据库、文件系统、第三方服务
- 构建标准化的企业 AI 工具市场

## 10.3 多模态 Agent

LangChain 已支持多模态输入（文本、图片、音频、视频），未来 Agent 将能同时理解和生成多种模态的内容。

**可探索方向**：
- 视觉问答 Agent（分析图片并回答问题）
- 文档理解 Agent（解析 PDF、表格、图表）
- 多模态创作 Agent（生成图文混排内容）

## 10.4 Agent 评估与自动化测试

随着 Agent 系统复杂度增加，质量保证变得至关重要。

**可探索方向**：
- 使用 LangSmith 构建自动化评估流水线
- 定义 Agent 行为的回归测试套件
- 基于人类反馈的强化学习（RLHF）优化
- A/B 测试不同 Prompt 和工具配置

## 10.5 边缘计算与本地部署

将 LLM 推理能力部署到边缘设备，实现低延迟、隐私保护的 AI 应用。

**可探索方向**：
- 使用 Ollama / llama.cpp 运行本地模型
- LangChain.js + Cloudflare Workers 边缘部署
- 端侧 RAG（在用户设备上运行完整的 RAG 系统）
- 模型量化与压缩优化

---

# 附录

## A. 常用命令速查

```bash
# ===== Python =====

# 安装核心包
pip install langchain langchain-core langgraph

# 安装模型集成
pip install langchain-openai langchain-anthropic

# 安装部署工具
pip install langserve "langserve[all]"

# 创建 LangChain 项目
langchain app new my-app --package pirate-speak

# ===== TypeScript =====

# 安装核心包
npm install langchain @langchain/core @langchain/langgraph

# 安装模型集成
npm install @langchain/openai @langchain/anthropic

# ===== Docker =====

# 构建镜像
docker build -t my-langchain-app .

# 运行容器
docker run -p 8000:8000 --env-file .env my-langchain-app

# Docker Compose
docker compose up -d
```

## B. Python 与 TypeScript API 对照表

| 功能 | Python | TypeScript |
|------|--------|------------|
| Chat Model | `ChatOpenAI()` | `new ChatOpenAI()` |
| Embeddings | `OpenAIEmbeddings()` | `new OpenAIEmbeddings()` |
| Prompt | `ChatPromptTemplate.from_messages()` | `ChatPromptTemplate.fromMessages()` |
| Output Parser | `StrOutputParser()` | `new StringOutputParser()` |
| Tool | `@tool` 装饰器 | `tool()` 函数 + Zod |
| Vector Store | `Chroma.from_documents()` | `Chroma.fromDocuments()` |
| Text Splitter | `RecursiveCharacterTextSplitter()` | `new RecursiveCharacterTextSplitter()` |
| Graph | `StateGraph(State)` | `new StateGraph(StateAnnotation)` |
| Memory | `MemorySaver()` | `new MemorySaver()` |
| Invoke | `chain.invoke()` | `await chain.invoke()` |
| Stream | `chain.stream()` | `await chain.stream()` |
| Batch | `chain.batch()` | `await chain.batch()` |

## C. 学习资源

| 资源 | 链接 | 说明 |
|------|------|------|
| 官方文档 | https://docs.langchain.com | 统一文档站（Python + JS） |
| Python 文档 | https://python.langchain.com | Python 版文档 |
| JS 文档 | https://js.langchain.com | TypeScript 版文档 |
| LangGraph 文档 | https://langchain-ai.github.io/langgraph/ | LangGraph 专项文档 |
| GitHub | https://github.com/langchain-ai/langchain | 源码仓库 |
| Cookbook | https://github.com/langchain-ai/langchain/tree/master/cookbook | 官方示例集 |
| LangSmith | https://smith.langchain.com | 可观测性平台 |
| LangGraph Studio | https://langchain-ai.github.io/langgraph/studio/ | 可视化 IDE |

## D. 版本信息

| 包名 | 当前稳定版 | 最低要求 |
|------|-----------|---------|
| Python | 3.10+ | 推荐 3.11.8 |
| Node.js | 20+ | 推荐 20 LTS |
| `langchain` | 0.3.x / 1.0+ | - |
| `langgraph` | 1.0+ | - |
| `@langchain/core` | 0.3.x | - |
| `@langchain/langgraph` | 0.2.x | - |

---

> 📝 **文档维护说明**：本文档基于 LangChain 1.0+ 和 LangGraph 1.0+ 编写。LangChain 生态更新频繁，建议关注官方文档获取最新信息。
>
> 🤝 **贡献与反馈**：如有错误或建议，欢迎提出 Issue 或 PR。

---

*最后更新：2026-04-03*

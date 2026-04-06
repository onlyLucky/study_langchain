# Python Part LangChain App

基于 LangChain 的 AI 应用 - Python 部分

## 项目结构

```
├── pyproject.toml                  # 项目配置与依赖
├── requirements.txt                # 依赖清单
├── .env                            # 环境变量
├── .env.example                    # 环境变量示例
├── .gitignore
├── langgraph.json                  # LangGraph 部署配置
│
├── app/                            # 应用主目录
│   ├── main.py                     # FastAPI 入口
│   ├── config.py                   # 配置管理
│   ├── chains/                     # 链定义
│   ├── agents/                     # Agent 定义
│   ├── graph/                      # LangGraph 图定义
│   ├── loaders/                    # 文档加载器
│   └── utils/                      # 工具函数
│
├── data/                           # 数据目录
├── tests/                          # 测试目录
└── scripts/                        # 脚本工具
```

## 快速开始

```bash
# 创建虚拟环境
python3 -m venv venv
source venv/bin/activate

# 安装依赖
pip install -e .

# 复制环境变量
cp .env.example .env

# 运行示例
python -m app.main
```

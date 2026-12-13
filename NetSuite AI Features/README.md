<div align="center">

![Banner](assets/banner.png)

![Series](https://img.shields.io/badge/NetSuite-AI%20Series-2F7FD6?style=for-the-badge&logo=oracle&logoColor=white)
![Published](https://img.shields.io/badge/Documents%20Published-5-14B8A6?style=for-the-badge)
![Focus](https://img.shields.io/badge/Focus-MCP%20%2B%20API%20%2B%20N%2Fllm-8B5CF6?style=for-the-badge)
![Updated](https://img.shields.io/badge/Updated-Dec%202026-F59E0B?style=for-the-badge)
![Built](https://img.shields.io/badge/Built-In%20Public-EF4444?style=for-the-badge)

### How AI is changing everyday NetSuite work, and how to connect AI tools like Claude and ChatGPT safely

**Short, clean documents. Real setup steps. Honest notes on what is live and what is only announced.**

[⚡ In one minute](#-in-one-minute) &nbsp;•&nbsp; [📚 All documents](#-all-documents) &nbsp;•&nbsp; [🚪 Three doors](#-three-doors-into-netsuite-ai) &nbsp;•&nbsp; [🧭 Where to start](#-where-to-start) &nbsp;•&nbsp; [🗺️ Roadmap](#%EF%B8%8F-series-roadmap) &nbsp;•&nbsp; [⬅️ Main repo](../README.md)

</div>

---

## ⚡ In one minute

> [!TIP]
> This series is my learning path through **AI in NetSuite**. It starts with what NetSuite has shipped, then covers the three ways to bring AI into NetSuite: connecting an outside AI client such as **Claude** or **ChatGPT** with **MCP**, calling the **Claude API** from a Suitelet, and using NetSuite's own **N/llm** module with **AI Units**. Every document is short, easy to follow, and written so you can try it in a Sandbox account.

| 🎯 You want to | 📖 Read |
|---|---|
| See what NetSuite AI offers and when it arrived | [Document 01: New AI Features](./Document-01-New-AI-Features/) |
| Connect Claude to NetSuite, step by step | [Document 02: Claude AI Integration](./Document-02-Claude-AI-Integration/) |
| Build a Claude-powered page inside NetSuite | [Document 03: Claude AI Inside NetSuite](./Document-03-Claude-AI-Inside-NetSuite/) |
| Use AI inside scripts and understand AI Units | [Document 04: NetSuite N/llm Module](./Document-04-NetSuite-Nllm-Module/) |
| Connect ChatGPT or other AI clients, and build custom tools | [Document 05: AI Connector Beyond Claude](./Document-05-AI-Connector-Beyond-Claude/) |
| Judge what is safe to enable | The security and checklist sections of each document |

--- 

## 📚 All documents

| # | Document | What you get | Status |
|---|---|---|---|
| 01 | **[New AI Features in NetSuite](./Document-01-New-AI-Features/)** | Release timeline from 2023 to SuiteWorld 2026, feature guide, adoption checklist | ✅ Published |
| 02 | **[Claude AI Integration with NetSuite](./Document-02-Claude-AI-Integration/)** | MCP explained, 6-step setup, role permissions, test prompts, common fixes | ✅ Published |
| 03 | **[Claude AI Inside NetSuite](./Document-03-Claude-AI-Inside-NetSuite/)** | Call the Claude API from a Suitelet, paid credits, prompt tips, speed and limits | ✅ Published |
| 04 | **[NetSuite N/llm Module](./Document-04-NetSuite-Nllm-Module/)** | Built-in generative AI for SuiteScript, AI Units (get, check, buy), benefits and limitations | ✅ Published |
| 05 | **[AI Connector Beyond Claude](./Document-05-AI-Connector-Beyond-Claude/)** | Connect ChatGPT, which AI clients can connect, custom tools | ✅ Published |
| FN 01 | Field Note: Connecting Claude AI to NetSuite | Lessons from real use | 🚧 In progress |
| 06 | ODBC and SuiteAnalytics reporting | Reporting outside NetSuite | 📝 Planned |

---

## 🚪 Three doors into NetSuite AI

| | 🔌 MCP connector | 🧩 Claude API from a Suitelet | 🧠 N/llm module |
|---|---|---|---|
| **Documents** | 02 and 05 | 03 | 04 |
| **Where AI runs** | In your AI client (Claude, ChatGPT and more) | Anthropic API | OCI Generative AI, through NetSuite |
| **Metered by** | Your AI client's plan | Prepaid Claude Console credits | NetSuite AI Units |
| **Models** | Whatever your client uses | Claude | Oracle-offered models only |
| **Best for** | Exploring data in plain language | Chat pages and dashboards inside NetSuite | AI inside scripts and workflows |

---

## 🧭 Where to start

```mermaid
flowchart LR
    A["📘 Doc 01<br/>What NetSuite AI offers"] --> B["🔌 Doc 02<br/>Claude with MCP"]
    B --> C["🧩 Doc 03<br/>Claude API"]
    C --> D["🧠 Doc 04<br/>N/llm and AI Units"]
    D --> E["🔗 Doc 05<br/>Connector and custom tools"]
    E --> F["🧪 Next<br/>Field Note and reporting"]
    classDef done fill:#EAF2FC,stroke:#2F7FD6,stroke-width:2px,color:#0F1B2D;
    classDef plan fill:#F3EEFF,stroke:#8B5CF6,stroke-width:2px,color:#0F1B2D;
    class A,B,C,D,E done;
    class F plan;
```

| 👤 If you are | 🚀 Start with |
|---|---|
| New to NetSuite AI | Document 01, then Document 02 |
| A NetSuite admin who wants to try Claude or ChatGPT | Document 02, then Document 05, in a Sandbox account |
| A developer or consultant | Documents 03 and 04, then the custom tools in Document 05 |
| Evaluating AI for your business | Document 01 timeline and checklist, plus the AI Units section of Document 04 |

---

## 📖 What each document covers

<details>
<summary><b>📘 Document 01: New AI Features in NetSuite</b></summary>

- How NetSuite AI grew from Text Enhance (2023) to SuiteWorld 2026
- Six categories of AI in NetSuite
- A before and now guide for writing, finance and close, reports, sales and service
- Developer and integration capabilities, including the AI Connector Service
- A quick adoption checklist

</details>

<details>
<summary><b>🔌 Document 02: Claude AI Integration with NetSuite</b></summary>

- How MCP connects Claude (client) to NetSuite (server)
- What you need before you start
- Six setup steps: enable features, install MCP Standard Tools, create the MCP role, assign it, add the connector in Claude, test
- The four role permissions and the MCP URL format
- Read-only test prompts and the five most common fixes

</details>

<details>
<summary><b>🧩 Document 03: Claude AI Inside NetSuite</b></summary>

- Two ways to use Claude with NetSuite: the MCP connector and the Claude API
- Paid API credits from Claude Console, and the API key in NetSuite API Secrets
- A short module that makes the Claude call from a Suitelet
- Why the prompt matters, and how to save your NetSuite context as a reusable system prompt
- Speed, cost, NetSuite limits and common fixes

</details>

<details>
<summary><b>🧠 Document 04: NetSuite N/llm Module</b></summary>

- What N/llm can do: text, streaming, Prompt Studio prompts, RAG, JSON output, tools, images, embeddings
- Supported models and how to use the module in 5 steps
- AI Units: where they come from, how to check them, how to buy more
- Benefits and limitations, and the six most common errors

</details>

<details>
<summary><b>🔗 Document 05: AI Connector Beyond Claude</b></summary>

- Which AI services can connect, and what cannot
- The four requirements an AI client must meet
- Connecting ChatGPT in 6 steps
- Custom tools: the 7-step workflow and the rules they follow
- Limits, safety and common fixes

</details>

---

## 🗺️ Series roadmap

<details>
<summary><b>What is planned next</b></summary>

- 🚧 **Field Note 01:** connecting Claude to NetSuite, with lessons from real use
- 📝 **Document 06:** ODBC and SuiteAnalytics reporting
- 📝 **Under consideration:** Prompt Studio and Text Enhance in practice, and the SuiteCloud Developer Assistant

Plans can change as NetSuite releases new features.

</details>

---

## 🧰 How this series is written

- **Short and clear.** Each document aims to be readable in a few minutes.
- **Announced is not the same as live.** I note when a feature depends on your release, region or licensing, and suggest confirming it in Oracle's release notes.
- **Sandbox first.** Every setup step is meant to be tried in a Sandbox account before Production.
- **Sanitized.** No client data, credentials or confidential logic appear anywhere in this series.

> [!WARNING]
> NetSuite and its AI features change often. Menu names, permission tabs, tool names and AI Unit amounts can differ by release, so check Oracle's current documentation before relying on any step in production.

---

## 📂 Folder structure

```text
AI-Series/
├── assets/                                  # series banner
├── Document-01-New-AI-Features/             # README, PDF, Word, assets
├── Document-02-Claude-AI-Integration/       # README, PDF, Word, assets
├── Document-03-Claude-AI-Inside-NetSuite/   # README, PDF, Word, assets
├── Document-04-NetSuite-Nllm-Module/        # README, PDF, Word, assets
├── Document-05-AI-Connector-Beyond-Claude/  # README, PDF, Word, assets
├── Field-Notes/                             # real-world notes
└── README.md                                # you are here
```

Each document folder has its own README, plus a downloadable **PDF** and **Word** file.

---

## 🤝 Connect

<div align="center">

**Built in public as part of my NetSuite learning journey** 🚀

[⬅️ Back to the main repository](../README.md)

[![GitHub](https://img.shields.io/badge/GitHub-NetSuite--Learning-181717?style=for-the-badge&logo=github)](https://github.com/ManojMohite2002/NetSuite-Learning)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/manojmohite2002/)

*Feedback, corrections and topic requests are always welcome.*

</div>

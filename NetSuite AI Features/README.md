![NetSuite AI series](../assets/banner_ai_series.png)

# NetSuite AI · From connectors to developer tools

## ⚡ In one minute

Start with the task. Do you want to ask a question from an external assistant, add a model call to a script, or help someone write text inside a record?

## 📚 All documents

<!-- ai:start -->

![AI & automation](../assets/guide/ai.svg)

[All tracks](../README.md) · [Chronological index](../resources/weeks.md) · [Glossary](../resources/glossary.md)

Compare connectors, APIs and tools inside NetSuite.

| Week | Read the lesson | Resources |
| :-- | :-- | :-- |
| 29 | [NetSuite AI features](../NetSuite%20AI%20Features/Week%2029%20NetSuite%20AI%20Features/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2029%20NetSuite%20AI%20Features/NetSuite_New_AI_Features_Document01.docx) · [PDF](../NetSuite%20AI%20Features/Week%2029%20NetSuite%20AI%20Features/NetSuite_New_AI_Features_Document01.pdf) |
| 30 | [Connecting Claude through MCP](../NetSuite%20AI%20Features/Week%2030%20NetSuite-Claude%20AI%20Integration%20%28MCP%29/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2030%20NetSuite-Claude%20AI%20Integration%20%28MCP%29/ClaudeMCPIntegration_NetSuite_Week30.docx) · [PDF](../NetSuite%20AI%20Features/Week%2030%20NetSuite-Claude%20AI%20Integration%20%28MCP%29/ClaudeMCPIntegration_NetSuite_Week30.pdf) |
| 31 | [Calling Claude through REST](../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/ClaudeAPIInsideNetSuite_Week31.docx) · [PDF](../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/ClaudeAPIInsideNetSuite_Week31.pdf) |
| 32 | [SuiteScript N/llm](../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/NllmModule_NetSuite_Week32.docx) · [PDF](../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/NllmModule_NetSuite_Week32.pdf) |
| 33 | [AI connectors beyond Claude](../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/AIConnectorBeyondClaude_NetSuite_Week33.docx) · [PDF](../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/AIConnectorBeyondClaude_NetSuite_Week33.pdf) |
| 34 | [Prompt Studio and Text Enhance](../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/PromptStudio_TextEnhance_NetSuite_Week34.docx) · [PDF](../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/PromptStudio_TextEnhance_NetSuite_Week34.pdf) |
| 35 | [SuiteCloud Developer Assistant](../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/README.md) | [DOCX](../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/SuiteCloudDeveloperAssistant_NetSuite_Week35.docx) · [PDF](../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/SuiteCloudDeveloperAssistant_NetSuite_Week35.pdf) |

<!-- ai:end -->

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
flowchart TD
 A[Where does the task begin?] --> B[External assistant]
 A --> C[NetSuite script]
 A --> D[User interface]
 B --> E[MCP · Weeks 30 and 33]
 C --> F[REST · Week 31]
 C --> G[N/llm · Week 32]
 D --> H[Prompt Studio · Week 34]
 D --> I[Developer Assistant · Week 35]
```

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


**06 · Prompt Studio and Text Enhance** — Follow the path from a reusable prompt to text in a record.

**07 · SuiteCloud Developer Assistant** — Review setup, development workflow and limitations.

## 🗺️ Series roadmap

Use the [weekly index](../resources/weeks.md) to see where AI fits into the wider ERP learning journey.

## 🧰 How this series is written

- **Short and clear.** Each document aims to be readable in a few minutes.
- **Announced is not the same as live.** I note when a feature depends on your release, region or licensing, and suggest confirming it in Oracle's release notes.
- **Sandbox first.** Every setup step is meant to be tried in a Sandbox account before Production.
- **Sanitized.** No client data, credentials or confidential logic appear anywhere in this series.

> [!WARNING]
> NetSuite and its AI features change often. Menu names, permission tabs, tool names and AI Unit amounts can differ by release, so check Oracle's current documentation before relying on any step in production.

---

## 📂 Folder structure

Each week has a README, its supporting artwork and links to available documents. The table above follows the actual folder names.

## 🤝 Connect

<div align="center">

**Built in public as part of my NetSuite learning journey** 🚀

[⬅️ Back to the main repository](../README.md)

[![GitHub](https://img.shields.io/badge/GitHub-NetSuite--Learning-181717?style=for-the-badge&logo=github)](https://github.com/ManojMohite2002/NetSuite-Learning)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/manojmohite2002/)

*Feedback, corrections and topic requests are always welcome.*

</div>

<!-- guide:start -->

![AI & automation](../../assets/guide/ai.svg)

[All tracks](../../README.md) &nbsp; / &nbsp; [AI & automation](../../NetSuite%20AI%20Features/README.md) &nbsp; / &nbsp; **Week 33**

[DOCX](../../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/AIConnectorBeyondClaude_NetSuite_Week33.docx) · [PDF](../../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/AIConnectorBeyondClaude_NetSuite_Week33.pdf) · [Glossary](../../resources/glossary.md)

<!-- guide:end -->

<div align="center">

![Banner](assets/banner.png)

![Series](https://img.shields.io/badge/NetSuite-AI%20Series-2F7FD6?style=for-the-badge&logo=oracle&logoColor=white)
![Document](https://img.shields.io/badge/Document-05-14B8A6?style=for-the-badge)
![Updated](https://img.shields.io/badge/Updated-Dec%202026-8B5CF6?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Learning%20%2B%20Hands--on%20Guide-F59E0B?style=for-the-badge)

### NetSuite AI Connector beyond Claude: ChatGPT, other AI clients and custom tools

[📄 Read the PDF](AIConnectorBeyondClaude_NetSuite_Week33.pdf) &nbsp;•&nbsp; [📝 Download the Word file](AIConnectorBeyondClaude_NetSuite_Week33.docx)

</div>

---

## ⚡ In one minute

> [!TIP]
> NetSuite's **AI Connector Service** is "bring your own AI". Any AI client that meets four technical requirements can connect, and Oracle documents **Claude** and **ChatGPT**. NetSuite's own AI features (Ask Oracle, Text Enhance, N/llm) are different: they use Oracle's models only. This week covers how to connect ChatGPT, which AI clients can or cannot connect, and how to build **custom tools** that give an AI client exactly the NetSuite actions you want. The connector and the MCP Standard Tools SuiteApp are free, but you may need a paid plan for the AI client.

| 🕰️ Before | ✨ Now |
|---|---|
| Only the standard tools, and only Claude in my notes | Claude, ChatGPT and any client that meets the requirements |
| Wondering which AI services can reach NetSuite | A clear map of the three routes |
| Standard tools for every task | Custom tools for specialized workflows |
| Text answers only | MCP Apps can show an interactive screen inside the AI client |

---

## 🔀 Which AI services can connect?

![AI routes](assets/ai-routes.png)

| Route | Which AI | Metered by | Watch out for |
|---|---|---|---|
| **AI Connector (MCP)** | Claude and ChatGPT are documented. Codex, Claude Code, Copilot Studio and Postman have guides in SuiteAnswers. Any client that meets the four requirements can work | Your AI client's plan. Oracle says the connector does not use AI Units | Non-admin role only. Client must meet the requirements |
| **NetSuite's own AI** (Ask Oracle, Text Enhance, Prompt Studio, N/llm) | Models chosen by Oracle only. You cannot bring your own model or provider | **AI Units** | No ChatGPT or Claude inside these features |
| **Your own build** (Week 31) | Any provider with a REST API that your company approves | The provider's credits or plan | You write and maintain the script |

> [!NOTE]
> Oracle does not publish a block list for the AI Connector. A client that misses any of the four requirements will not work, and the Administrator role and roles with full permissions cannot be used.

<details>
<summary><b>✅ The four client requirements</b></summary>

| The AI client must support | In plain words |
|---|---|
| **Remote MCP** | It can connect to a server on the internet, which is how NetSuite hosts the connector |
| **Protocol version 2025-06-18** | It speaks the MCP version NetSuite expects |
| **Streamable HTTP** | It uses the connection style NetSuite supports |
| **OAuth 2.0 Authorization Code Grant with PKCE** | Users sign in to NetSuite and pick a role, with no password shared |

</details>

<details>
<summary><b>🧑‍💻 What Oracle says about each client</b></summary>

| Client | What Oracle says |
|---|---|
| **Claude** | Needs the Pro plan or higher. Add the NetSuite connector from the Connectors list, or add a custom connector with your URL |
| **ChatGPT** | Add NetSuite from Apps in the sidebar. Some plans need **Developer Mode** first, so check your plan |
| **Codex, Claude Code, Copilot Studio, Postman** | Step-by-step guides exist in SuiteAnswers (a NetSuite login is needed to read them) |
| **Other clients** | Adjust the steps and read the AI Connector integration record notes. You may have to create the record yourself |

</details>

---

## 🗺️ Connect ChatGPT at a glance

![Connect ChatGPT](assets/connect-chatgpt.png)

<details>
<summary><b>🛠️ Click for the detailed steps</b></summary>

First complete the NetSuite side exactly as in Week 30: enable the features, install MCP Standard Tools, create the MCP role and assign it. Then in ChatGPT:

1. Go to **Apps** in the sidebar.
2. Search for **NetSuite** and select the NetSuite app.
3. Click **Connect**, then choose **Sign in to NetSuite**.
4. Sign in with your NetSuite credentials.
5. Choose your **MCP role** (not an administrator role) and click **Continue**.
6. When sign-in succeeds, the NetSuite connector is available in ChatGPT. Start with read-only questions.

> [!WARNING]
> To use **custom tools** with ChatGPT, Oracle says a **new integration record is needed for every new connection**. Plan for this if several people will connect.

</details>

---

## 🧰 Custom tools: build your own

The standard tools cover records, reports, saved searches and read-only SuiteQL. Build a custom tool when you need a specialized workflow, a faster single-step operation or custom automation.

<details>
<summary><b>🧩 The 7-step workflow</b></summary>

| Step | What to do |
|---|---|
| **1. Project** | Create a SuiteCloud project, either a SuiteApp project or an account customization project (ACP) |
| **2. Script** | Write a SuiteScript 2.1 script with the `@NScriptType CustomTool` tag. Make each tool entry point asynchronous, and return every method defined in the schema |
| **3. Schema** | Define each tool in a JSON-RPC schema file: name, description and input parameters. The name must match a method in the script. Write descriptions that say what the tool does and when to use it |
| **4. Toolset** | Create the SDF `toolset` object XML. Set the script and schema paths, tool exposure and the permission needed to see the tool |
| **5. Deploy** | Deploy the project with your SuiteCloud SDK tools |
| **6. Connect** | Connect your AI client. The deployed tools should now appear in its list |
| **7. Use** | Call the tools with natural language prompts |

</details>

<details>
<summary><b>📏 Rules every custom tool follows</b></summary>

- Tools run with the **user's role permissions only**. They cannot run as administrator, call external APIs or run elevated scripts.
- The URL decides which tools you see. `/suiteapp/<applicationid>` returns one SuiteApp's tools, and `/all` returns every tool in the account, including account customization projects.
- **MCP Apps** let a custom tool show an interactive HTML screen inside compatible AI clients.
- **Prerequisites:** Server SuiteScript, OAuth 2.0 and SDF enabled, SuiteCloud SDK tools set up, and an AI Connector role.
- **Manage them** at Customization > Scripting > Custom Tools. ACP toolsets can be deleted there, and SuiteApp toolsets are removed by uninstalling the SuiteApp.
- **After deployment** you cannot edit the script, schema or HTML files in the File Cabinet. Change them through SDF only.
- **Samples:** Oracle publishes examples in the `MCP-Sample-Tools` folder of its `netsuite-suitecloud-samples` repository on GitHub.

</details>

---

## 🧩 How the connection works

```mermaid
flowchart LR
    A["🤖 AI client<br/>Claude, ChatGPT, Codex and more"] -->|Remote MCP + OAuth 2.0 PKCE| B["🔌 AI Connector Service"]
    B --> C["🧰 Tools<br/>MCP Standard Tools + your custom tools"]
    C --> D[("🗄️ NetSuite data<br/>role permissions apply")]
    classDef ai fill:#EAF2FC,stroke:#2F7FD6,stroke-width:2px,color:#0F1B2D;
    classDef svc fill:#E6FAF6,stroke:#14B8A6,stroke-width:2px,color:#0F1B2D;
    classDef data fill:#F3EEFF,stroke:#8B5CF6,stroke-width:2px,color:#0F1B2D;
    class A ai;
    class B,C svc;
    class D data;
```

---

## 📚 What is inside

| | Section | You will learn |
|---|---|---|
| 1️⃣ | **Which AI services can connect** | The three routes and what cannot connect |
| 2️⃣ | **The four client requirements** | What an AI client must support, and client notes |
| 3️⃣ | **Connect ChatGPT in 6 steps** | The ChatGPT sign-in flow |
| 4️⃣ | **Custom tools** | The 7-step workflow, rules and management |
| 5️⃣ | **Limits and safety** | Concurrency, size, logs, data and HIPAA |
| 6️⃣ | **Common problems and fixes** | The five most frequent issues |

<details>
<summary><b>⏱️ Limits and safety</b></summary>

- **Concurrency:** limits are shared with other integrations. Too many requests give a "Too Many Requests" error. An admin can allocate part of the limit to the integration record.
- **Size:** AI clients usually handle up to about 5,000 rows per call, and token limits or timeouts can apply to large queries.
- **Monitoring:** the integration record's Execution Log shows each call. It is kept for 21 days in Production and 7 days in Sandbox.
- **Data:** data sent to a third-party AI follows that provider's privacy policy. Use only approved AI clients and tools.
- **HIPAA:** Oracle says the connector has not been assessed for HIPAA, so do not use it for health information unless you have checked your own obligations.

</details>

<details>
<summary><b>🧯 Quick fixes</b></summary>

- **Client says connected, but the connector shows disconnected:** check the URL (try `/all`), that the SuiteApp is installed and that the role is set up correctly.
- **No tools appear:** check you used the right role, the SuiteApp is installed, the role has the permissions and access to the SuiteApp folder is not restricted.
- **Cannot connect after adding permissions:** use **OAuth 2.0 Access Tokens**, not Access Tokens, and a non-administrator role.
- **Too Many Requests:** retry, then review the concurrency limit and what is allocated to the integration record.
- **ChatGPT with custom tools fails on a new connection:** create a new integration record for the connection.

</details>

---

## ✅ Quick checklist

- [ ] Confirm the AI client meets the **four requirements** and check its plan
- [ ] Complete the **Week 30** NetSuite setup in Sandbox first
- [ ] Connect with a **non-administrator MCP role** (never Administrator)
- [ ] Start with read-only prompts, then test any write
- [ ] Build a **custom tool** only when the standard tools are not enough
- [ ] Review the Execution Log and the concurrency limit
- [ ] Use only **approved** AI clients and tools

> [!WARNING]
> Client support and plan rules change. Oracle's help names Claude and ChatGPT, and other clients depend on meeting the requirements, so check each client's own documentation. Oracle also offers AI Agent Plug-ins (skills for ChatGPT, Codex and Claude) on GitHub. Test everything in Sandbox first.

---

## 🧭 Series navigation

[Return to the AI collection](../README.md) · Continue to the adjacent weeks below.

---

<div align="center">

**Built in public as part of my NetSuite learning journey** 🚀

[![GitHub](https://img.shields.io/badge/GitHub-NetSuite--Learning-181717?style=for-the-badge&logo=github)](https://github.com/ManojMohite2002/NetSuite-Learning)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/manojmohite2002/)

</div>

<!-- trail:start -->

---

← [SuiteScript N/llm](../../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/README.md) &nbsp; · &nbsp; [All weeks](../../resources/weeks.md) &nbsp; · &nbsp; [Prompt Studio and Text Enhance](../../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/README.md) →

<!-- trail:end -->

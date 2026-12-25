<!-- guide:start -->

![AI & automation](../../assets/guide/ai.svg)

[All tracks](../../README.md) &nbsp; / &nbsp; [AI & automation](../../NetSuite%20AI%20Features/README.md) &nbsp; / &nbsp; **Week 35**

[DOCX](../../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/SuiteCloudDeveloperAssistant_NetSuite_Week35.docx) · [PDF](../../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/SuiteCloudDeveloperAssistant_NetSuite_Week35.pdf) · [Glossary](../../resources/glossary.md)

<!-- guide:end -->

<div align="center">

![Banner](assets/banner.png)

![Series](https://img.shields.io/badge/NetSuite-AI%20Series-2F7FD6?style=for-the-badge&logo=oracle&logoColor=white)
![Document](https://img.shields.io/badge/Document-07-14B8A6?style=for-the-badge)
![Updated](https://img.shields.io/badge/Updated-Dec%202026-8B5CF6?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Learning%20%2B%20Developer%20Guide-F59E0B?style=for-the-badge)

### SuiteCloud Developer Assistant: AI coding help for SuiteScript inside VS Code

[📄 Read the PDF](SuiteCloudDeveloperAssistant_NetSuite_Week35.pdf) &nbsp;•&nbsp; [📝 Download the Word file](SuiteCloudDeveloperAssistant_NetSuite_Week35.docx)

</div>

---

## ⚡ In one minute

> [!TIP]
> **SuiteCloud Developer Assistant** is NetSuite's AI coding assistant for SuiteCloud developers. It runs inside Visual Studio Code through the **Cline** extension and helps you write **SuiteScript 2.1**, **SDF XML objects**, unit tests and documentation from plain-language prompts. A small local program called **SuiteCloud Proxy** links Cline to NetSuite's model with an API key and your auth ID. It needs an **SDF project**, and everything it writes is a **draft** to review and test in Sandbox.

| 🕰️ Before | ✨ With the Assistant |
|---|---|
| Write every script and XML object by hand | Describe the customization and get a first draft |
| Look up imports and boilerplate | Code completion recommends imports and dependencies |
| Write tests and README files last, or never | Starter unit tests, comments and README files on request |
| Debug syntax errors alone | Error detection with suggested fixes |

---

## 🗺️ Setup at a glance

![Setup steps](assets/setup-steps.png)

<details>
<summary><b>🛠️ Click for the detailed steps</b></summary>

**Before you start**

| You need | Details |
|---|---|
| SuiteCloud Extension for VS Code | A version that includes SuiteCloud Developer Assistant |
| Cline 4.1.0 or later | From the Visual Studio Marketplace |
| A SuiteCloud (SDF) project and an auth ID | Created in the SuiteCloud Extension. Use a non-production account first |
| Account features | OAuth 2.0 and SuiteCloud Development Framework enabled |

**Steps**

1. **Install or update** the SuiteCloud Extension for VS Code.
2. **Install Cline** (4.1.0 or later) from the Marketplace.
3. **Create a SuiteCloud project** and set up an **auth ID** for your Sandbox account.
4. Open the **SuiteCloud Developer Assistant** panel (**Try now**, or the SuiteCloud icon in the Activity Bar). Choose the **Auth ID**, keep or change the **Local port**, click **Generate** for the API key, then **Start** and accept the disclaimer. **SuiteCloud Proxy must keep running.**
5. In the Cline section of the panel, click **Configure**, then **Restart extensions**, then **Open Cline**.
6. **Raise the context window.** Cline defaults to 128,000 tokens for OpenAI-compatible providers, but the assistant works with models that support 1,000,000. In Cline, click the gear icon and set the context window size to `1000000`.

For a guided setup, go to **Help > Open Walkthrough > SuiteCloud Developer Assistant**.

</details>

<details>
<summary><b>⚙️ Manual provider details</b></summary>

If automatic configuration fails, enter these in Cline:

| Field | Value |
|---|---|
| API provider | OpenAI-compatible |
| Base URL | The URL shown by the SuiteCloud Developer Assistant panel |
| API key | The key you generated (keep it secret) |
| Model ID | `NetSuite` |

</details>

---

## 🔁 Write, review, test

![Workflow](assets/workflow.png)

<details>
<summary><b>✍️ Writing a good prompt</b></summary>

| | Weak prompt | Strong prompt |
|---|---|---|
| **Example** | Write a script for sales orders. | Generate a SuiteScript 2.1 User Event script that prevents editing Sales Orders when status is Closed. Include clear user-facing error messages, governance-safe patterns and brief assumptions. Record type: salesorder. Target: non-production. Also outline a unit testing approach. |

Good prompts state the **goal**, the **customizations** to include (custom fields, records), the **inputs and outputs**, and the **success criteria**. Include project context such as your SDF structure.

</details>

<details>
<summary><b>🧰 What it can do</b></summary>

| Task | What you get |
|---|---|
| **Code generation** | SuiteScript 2.1 files in JavaScript or TypeScript, for example Suitelets, user events and Map/Reduce scripts |
| **Custom objects** | SDF XML files created for you, and the manifest updated to include them |
| **Test automation** | Starter unit tests and dependency mocks. You still review them and check coverage |
| **Code completion** | Recommends imports and dependencies |
| **Documentation** | README files, code explanations and code comments |
| **Debugging help** | Finds syntax errors and suggests fixes |
| **Optimization** | Renames variables and functions, and removes duplicate code |
| **Dependency management** | Detects missing or outdated packages and suggests changes |

It is optimized for JavaScript and TypeScript in SuiteScript files, and works with XML and JSON. For other technologies it tells you they are not supported.

</details>

---

## 🔌 Beyond VS Code

```bash
suitecloud proxy:generatekey            # create the API key for the proxy
suitecloud proxy:start                  # start the proxy, then give auth ID and port
npx skills add oracle/netsuite-suitecloud-sdk -a cline   # install Agent Skills for Cline
```

- **Other tools:** SuiteCloud CLI users can start the same proxy and connect any IDE or CLI assistant that supports OpenAI-compatible providers, including WebStorm with Cline and Cline CLI.
- **SuiteCloud Agent Skills:** reusable skill packages for Codex, Claude Code and Cline. Oracle's help lists skills for the AI Connector, SDF roles and permissions, and UIF SPA components, and Oracle's own presentation adds more, such as secure coding and SuiteScript 1.0 to 2.1 upgrade.
- **AI Agent Plug-ins:** a NetSuite SuiteCloud Plug-in for Codex and Claude Code bundles development skills.

---

## 🧩 How it works

```mermaid
flowchart LR
    A["🙋 You<br/>prompt in VS Code"] --> B["🤖 Cline<br/>AI coding agent in the IDE"]
    B -->|OpenAI-compatible + API key| C["🔌 SuiteCloud Proxy<br/>local, uses your auth ID"]
    C --> D["📁 Your SDF project<br/>SuiteScript, XML objects, tests, docs"]
    D --> A
    classDef you fill:#EAF2FC,stroke:#2F7FD6,stroke-width:2px,color:#0F1B2D;
    classDef svc fill:#E6FAF6,stroke:#14B8A6,stroke-width:2px,color:#0F1B2D;
    classDef out fill:#F3EEFF,stroke:#8B5CF6,stroke-width:2px,color:#0F1B2D;
    class A you;
    class B,C svc;
    class D out;
```

---

## ⚖️ Benefits and limitations

| ✅ Benefits | ⚠️ Limitations |
|---|---|
| **Built for SuiteCloud.** Understands SuiteScript 2.1, SDF objects and the manifest | **SDF projects only.** It does not work with non-SDF projects |
| **Works where you code.** VS Code and Cline, with the proxy also reaching other tools | **Technology focus.** Best with JavaScript, TypeScript, XML and JSON, and it declines other technologies |
| **More than code.** XML objects, starter tests, comments and README files | **Drafts, not finished work.** Output can be incomplete or wrong. Never deploy it straight to Production |
| **You stay in control.** Actions follow your Cline approval settings | **Setup details matter.** The proxy must stay running, the context window needs raising and the API key must stay secret |
| **Large context** (up to 1,000,000 tokens) for bigger projects | **Data leaves your machine.** Prompts, files Cline reads and terminal results may be sent, so never include credentials or personal data |
| **Skills add NetSuite rules** for security, permissions and upgrades | **Usage limits may apply.** Oracle's help says so, without giving numbers |

---

## 📚 What is inside

| | Section | You will learn |
|---|---|---|
| 1️⃣ | **How it works** | Cline, SuiteCloud Proxy and the model |
| 2️⃣ | **What it can do** | Code, objects, tests, docs, debugging |
| 3️⃣ | **Setup in 6 steps** | Extension, Cline, project, proxy, configure, context window |
| 4️⃣ | **Use it: write, review, test** | Prompts, approvals and review |
| 5️⃣ | **Beyond VS Code** | CLI proxy, Agent Skills and plug-ins |
| 6️⃣ | **Benefits and limitations** | What it does well and where it falls short |
| 7️⃣ | **Common problems and fixes** | The six most frequent errors |

<details>
<summary><b>🧯 Quick fixes</b></summary>

- **"Unauthorized: Missing or invalid API key":** check the proxy is running and that Cline's Base URL, port and key match the panel. If the key changed, click Configure again.
- **"Proxy: stopped":** open the panel and click Start. Check the auth ID, port, network and logs.
- **"Port is already being used":** change the Local port (for example to 8182) and try again.
- **"Account unreachable":** check the VPN, host and port, and the firewall, and make sure the proxy is running.
- **"PROXY ERROR" on a VPN:** refresh your `http_proxy` setting to the proxy your network team gives you.
- **"ERR_INVALID_URL":** restart VS Code and click Configure in Cline, or enter the provider details manually.

</details>

---

## ✅ Quick checklist

- [ ] Set up with a **Sandbox** auth ID first, and a separate auth ID per environment
- [ ] Keep the **API key** out of prompts, logs, screenshots and source control
- [ ] Use a **least-privilege role** for deployment, never Administrator
- [ ] Give specific prompts with the goal, inputs, outputs and success criteria
- [ ] Review every generated file, and be careful with **Auto-approve**
- [ ] Test in non-production, get a **peer review**, and commit to version control
- [ ] Never include credentials or personal data in prompts

> [!WARNING]
> Oracle's AI Units estimates do not list the Developer Assistant, so how its usage is counted is not confirmed. Oracle only says usage limits may apply, so check with your NetSuite representative. The assistant, Cline and the extension are updated often, so confirm versions and menu names before you rely on a step.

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

← [Prompt Studio and Text Enhance](../../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/README.md) &nbsp; · &nbsp; [All weeks](../../resources/weeks.md)

<!-- trail:end -->

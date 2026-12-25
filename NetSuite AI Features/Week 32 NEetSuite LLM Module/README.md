<!-- guide:start -->

![AI & automation](../../assets/guide/ai.svg)

[All tracks](../../README.md) &nbsp; / &nbsp; [AI & automation](../../NetSuite%20AI%20Features/README.md) &nbsp; / &nbsp; **Week 32**

[DOCX](../../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/NllmModule_NetSuite_Week32.docx) · [PDF](../../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/NllmModule_NetSuite_Week32.pdf) · [Glossary](../../resources/glossary.md)

<!-- guide:end -->

<div align="center">

![Banner](assets/banner.png)

![Series](https://img.shields.io/badge/NetSuite-AI%20Series-2F7FD6?style=for-the-badge&logo=oracle&logoColor=white)
![Document](https://img.shields.io/badge/Document-04-14B8A6?style=for-the-badge)
![Updated](https://img.shields.io/badge/Updated-Dec%202026-8B5CF6?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Learning%20%2B%20Hands--on%20Guide-F59E0B?style=for-the-badge)

### NetSuite N/llm: built-in generative AI for SuiteScript, with AI Units explained

[📄 Read the PDF](NllmModule_NetSuite_Week32.pdf) &nbsp;•&nbsp; [📝 Download the Word file](NllmModule_NetSuite_Week32.docx)

</div>

---

## ⚡ In one minute

> [!TIP]
> **N/llm** is NetSuite's own SuiteScript 2.1 module for generative AI. Your script sends a prompt to a large language model and gets the answer back, with **no outside API key**, because NetSuite reaches the models through Oracle Cloud Infrastructure (OCI) Generative AI. Every call that reaches a model uses **NetSuite AI Units**, which come pooled with eligible licenses and can be topped up with add-on packs.

| 🕰️ Before | ✨ With N/llm |
|---|---|
| Write summaries, emails and notes by hand | Generate them from record data inside a script |
| Parse free text with fragile rules | Ask for structured JSON and save it to fields |
| Search by exact keywords | Use embeddings for semantic search and similar items |
| Wire up an outside AI vendor and key | Call a built-in module with no key |

---

## 🔀 Three ways to bring AI into NetSuite

| | MCP connector (Week 30) | Claude API (Week 31) | N/llm (this week) |
|---|---|---|---|
| **Where AI runs** | In Claude, which reaches into NetSuite | Anthropic API, called from a Suitelet | OCI Generative AI, called through NetSuite |
| **Metered by** | Your Claude plan (the AI Connector does not use AI Units) | Prepaid Claude Console credits | **NetSuite AI Units** |
| **Models** | Claude | Claude | Oracle-offered models only |
| **API key** | OAuth sign-in | Key stored in API Secrets | None needed |
| **Best for** | Exploring data in plain language | Chat pages and dashboards with Claude | AI inside scripts and workflows |

---

## 🗺️ Setup at a glance

![Setup steps](assets/setup-steps.png)

<details>
<summary><b>🛠️ Click for the detailed steps</b></summary>

| Step | Where | What to do |
|---|---|---|
| 1. Enable | Setup > Company > Enable Features > SuiteCloud | Tick **Server SuiteScript** and Save. N/llm works in server scripts only |
| 2. Check AI Units | Billing Information, usage dashboard or code | Make sure your account has units before you build |
| 3. Write the call | A SuiteScript 2.1 module | Keep it in a module and let the Suitelet or user event only call it |
| 4. Handle the answer | In the module | Use try/catch, validate the answer, use `responseFormat` for JSON, keep `maxTokens` small |
| 5. Test | Sandbox | Run small prompts, watch the usage dashboard and compare answers with your data |

</details>

<details>
<summary><b>🧩 The core of the module</b></summary>

```javascript
/** @NApiVersion 2.1 @NModuleScope SameAccount */
define(['N/llm'], (llm) => {
  const summarize = (text) => {
    const response = llm.generateText({
      preamble: 'You are a finance assistant. Be brief and factual.',
      prompt: 'Summarize in 3 bullet points:\n' + text,
      modelFamily: llm.ModelFamily.COHERE_COMMAND,
      modelParameters: { maxTokens: 300, temperature: 0.2 }
    });
    log.debug("tokens", response.usage.totalTokens);
    return response.text;
  };
  const unitsLeft = () => llm.getRemainingUsage();
  return { summarize, unitsLeft };
});
```

> [!WARNING]
> Test this in a Sandbox account first. If you leave out `modelFamily`, the default model (Cohere Command A) is used.

</details>

---

## 🧰 What N/llm can do

| Capability (method) | Use it for |
|---|---|
| **Generate text** (`generateText`, alias `chat`) | Drafts, summaries, classification, answers from record data |
| **Stream the answer** (`generateTextStreamed`) | Showing the reply as it is generated |
| **Use Prompt Studio prompts** (`evaluatePrompt`) | Reusing prompts that admins manage in one place |
| **Answer from your documents** (`documents`, citations) | RAG: the model uses the text you pass in and returns citations |
| **Structured JSON** (`responseFormat`) | A JSON schema forces a reply you can parse and save to fields |
| **Tools** (`createTool`) | Letting the model ask your script to run logic such as a SuiteQL query |
| **Images** (`image`) | Captions or questions about an image, using the Vision model |
| **Embeddings and re-ranking** (`embed`, `reRank`) | Semantic search, similar items and ranking by relevance |
| **Check balance** (`getRemainingUsage`) | Returns the AI Units remaining |

<details>
<summary><b>🤖 Supported models</b></summary>

| Model (`llm.ModelFamily`) | Notes |
|---|---|
| **Cohere Command A** (default) | General text. Supports documents (RAG) and tools |
| **Cohere Command A Vision** | The only model that accepts images. No documents and no tools |
| **Google Gemini Flash and Flash Lite** | Faster, lighter text generation |
| **OpenAI gpt-oss-120b** | The only model that supports `reasoningEffort` |

</details>

---

## 🪙 AI Units: get, check, buy

![AI Units](assets/ai-units.png)

<details>
<summary><b>🎁 Where AI Units come from</b></summary>

| License or environment | AI Units provisioned |
|---|---|
| General Access Cloud Service User | 1,000 per month of term, per user |
| Social Impact Cloud Service User | 1,000 per month of term, per user |
| Social Impact Donation SuiteSuccess 3-User Bundle | 3,000 per month of term |
| Sandbox environment | Separate pool, equal to the units licensed in the connected Production account |
| Development environment | Separate pool of 10,000 per month of term |

Everything is provisioned up front into a shared pool. Oracle's example: a 36-month term with 10 General Access users gives 360,000 AI Units for the whole term.

</details>

<details>
<summary><b>🔎 How to check your AI Units</b></summary>

1. **Total used:** Setup > Company > **View Billing Information** shows account-level use this month.
2. **Detailed use:** the **AI Units usage dashboard** (Setup > Company) shows use by date, name and AI feature. Both pages are for administrators, and menu labels can differ by release.
3. **In code:** `llm.getRemainingUsage()` returns the AI Units remaining. The older `getRemainingFreeUsage` methods are deprecated.
4. `response.usage` shows tokens, which are not AI Units.

</details>

<details>
<summary><b>🛒 How to buy more</b></summary>

- **Add-on packs:** NetSuite AI Units in packs of **10,000** or **25,000** pooled units. Oracle's help does not describe an in-product checkout, so ask your NetSuite account manager or partner.
- **Expiry:** units last for the subscription term. They do not carry over to a new term and are not refunded.
- **When they run out:** tasks already running finish, then further AI use is restricted until you buy more. NetSuite does not bill overage charges.
- **Sandbox:** use is counted separately and does not reset when the Sandbox is refreshed.
- **How much a call costs:** it varies. Oracle's estimate for a short generated email is about 5 to 25 AI Units, and longer prompts, bigger answers and multi-step requests cost more.

</details>

---

## ⚖️ Benefits and limitations

| ✅ Benefits | ⚠️ Limitations |
|---|---|
| **No outside key or vendor.** Calls go through NetSuite, and Oracle says the data is not used by third parties for model training | **Oracle-offered models only.** You cannot bring your own model or provider. For Claude, use MCP or the API |
| **Units are included** with eligible licenses, and usage is visible to admins | **AI Units are finite.** When the pool is empty, AI use is restricted. Units expire at the end of the term |
| **Rich features:** RAG with citations, tools, JSON output, images, embeddings, streaming | **Limits per call:** up to 5 concurrent generate calls and 5 embed calls, a default timeout of 30 seconds, and 100 governance units per `generateText` call |
| **Prompt Studio fit.** Admins manage prompts, and scripts run them with `evaluatePrompt` | **Model-specific features.** Documents need Cohere, images need Vision, reasoning effort needs gpt-oss, and JSON schema cannot be combined with documents or tools |
| **Several models** to match speed, cost and task | **Strict safety mode by default** can block some content, and N/llm works in server scripts only |
| **Works in any server script**, so it fits user events, Suitelets and Map/Reduce | **Privacy and accuracy.** Data may be processed globally under Oracle's privacy policy, embeddings are as sensitive as the source data, and answers must be validated |

---

## 🧩 How the call works

```mermaid
flowchart LR
    A["📜 Your script<br/>SuiteScript 2.1, server side"] --> B["🧠 N/llm<br/>generateText, evaluatePrompt, embed"]
    B --> C["☁️ OCI Generative AI<br/>Oracle-offered models"]
    C --> D["📊 Response<br/>text, JSON or citations"]
    D --> A
    classDef you fill:#EAF2FC,stroke:#2F7FD6,stroke-width:2px,color:#0F1B2D;
    classDef svc fill:#E6FAF6,stroke:#14B8A6,stroke-width:2px,color:#0F1B2D;
    classDef out fill:#F3EEFF,stroke:#8B5CF6,stroke-width:2px,color:#0F1B2D;
    class A you;
    class B,C svc;
    class D out;
```

---

## 📚 What is inside

| | Section | You will learn |
|---|---|---|
| 1️⃣ | **Three ways to bring AI into NetSuite** | MCP, Claude API and N/llm compared |
| 2️⃣ | **What N/llm can do** | Capabilities and supported models |
| 3️⃣ | **How to use it in 5 steps** | Enable, check units, write, handle, test |
| 4️⃣ | **AI Units** | Where they come from, how to check, how to buy |
| 5️⃣ | **Benefits and limitations** | What it does well and where it falls short |
| 6️⃣ | **Common problems and fixes** | The six most frequent errors |

<details>
<summary><b>🧯 Quick fixes</b></summary>

- **N/llm is not available:** check that Server SuiteScript is enabled and that the script is a server script.
- **`MAXIMUM_PARALLEL_REQUESTS_LIMIT_EXCEEDED`:** more than 5 calls ran at once. Send them in smaller batches.
- **Calls stop working:** check the AI Units dashboard. The pool may be empty, so buy a pack.
- **`INAPPROPRIATE_CONTENT_DETECTED`:** rephrase the prompt or review the safety mode.
- **`MODEL_1_DOES_NOT_ACCEPT_DOCUMENTS` or `_IMAGE`:** switch to the model that supports it (Cohere Command A or Command A Vision).
- **`MUTUALLY_EXCLUSIVE_ARGUMENTS`:** do not combine `responseFormat` with documents or tools.

</details>

---

## ✅ Quick checklist

- [ ] Enable **Server SuiteScript** in Sandbox first
- [ ] Check your **AI Units** balance before you build
- [ ] Put the N/llm call in a module, with try/catch
- [ ] Keep `maxTokens` small and validate every answer
- [ ] Use `responseFormat` when you need data, not prose
- [ ] Watch the **AI Units usage dashboard** while testing
- [ ] Plan for what happens when the pool runs out

> [!WARNING]
> Older articles describe a free monthly usage pool and your own OCI credentials. Oracle's current help uses **AI Units**, deprecates `getRemainingFreeUsage` and says `ociConfig` is no longer supported. AI Unit numbers are estimates, and menu names can differ by release, so confirm with your NetSuite representative and test in Sandbox.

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

← [Calling Claude through REST](../../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/README.md) &nbsp; · &nbsp; [All weeks](../../resources/weeks.md) &nbsp; · &nbsp; [AI connectors beyond Claude](../../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/README.md) →

<!-- trail:end -->

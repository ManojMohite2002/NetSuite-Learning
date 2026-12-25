<!-- guide:start -->

![AI & automation](../../assets/guide/ai.svg)

[All tracks](../../README.md) &nbsp; / &nbsp; [AI & automation](../../NetSuite%20AI%20Features/README.md) &nbsp; / &nbsp; **Week 31**

[DOCX](../../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/ClaudeAPIInsideNetSuite_Week31.docx) · [PDF](../../NetSuite%20AI%20Features/Week%2031%20Claude%20AI%20Integration%20through%20REST%20WEB%20Services/ClaudeAPIInsideNetSuite_Week31.pdf) · [Glossary](../../resources/glossary.md)

<!-- guide:end -->

<div align="center">

![Banner](assets/banner.png)

![Series](https://img.shields.io/badge/NetSuite-AI%20Series-2F7FD6?style=for-the-badge&logo=oracle&logoColor=white)
![Document](https://img.shields.io/badge/Document-03-14B8A6?style=for-the-badge)
![Updated](https://img.shields.io/badge/Updated-Nov%202026-8B5CF6?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Learning%20%2B%20Hands--on%20Setup-F59E0B?style=for-the-badge)

### Claude AI inside NetSuite: call the Claude API from a Suitelet in 5 steps

[📄 Read the PDF](ClaudeAPIInsideNetSuite_Week31.pdf) &nbsp;•&nbsp; [📝 Download the Word file](ClaudeAPIInsideNetSuite_Week31.docx)

</div>

---

## ⚡ In one minute

> [!TIP]
> In Week 30, I went to Claude and asked it to reach into NetSuite using MCP. This week NetSuite calls Claude itself. A **Suitelet or chatbot page** inside NetSuite sends your question and data to the **Claude API** (a REST call) and shows the answer on the page. It needs **paid API credits** from **Claude Console**, and it gives you summaries, reports and dashboards in **seconds to a few minutes**, depending on the complexity of the query.

| 🕰️ Before | ✨ Now |
|---|---|
| Open Claude, paste data, write the prompt every time | Ask inside NetSuite on a page you built |
| Every user needs to know how to prompt well | The saved system prompt carries your NetSuite context |
| Build a report or dashboard by hand | Ask for it and get it in seconds to minutes |
| Work in two places | Stay in NetSuite |

---

## 🔀 Two ways to use Claude with NetSuite

| | MCP connector (Week 30) | Claude API from a Suitelet (this week) |
|---|---|---|
| **Where you work** | In Claude, then Claude reaches into NetSuite | Inside NetSuite, on a page you build |
| **How it connects** | AI Connector Service, OAuth 2.0 and an MCP role | Suitelet calls the Claude REST API with an API key |
| **Cost** | Claude plan that supports connectors | **Paid, prepaid API credits** in Claude Console |
| **Best for** | Ad hoc questions and quick exploration | Built-in chatbots, reports and dashboards for your team |
| **Effort** | Configuration only | Some SuiteScript |

> [!NOTE]
> "REST" here means Claude's own REST API, not the NetSuite REST Web Services feature used in Week 30.

---

## 🗺️ Setup at a glance

![Setup steps](assets/setup-steps.png)

<details>
<summary><b>🛠️ Click for the detailed steps</b></summary>

| Step | Where | What to do |
|---|---|---|
| 1. Create the API key | Claude Console: Settings > Billing, then API keys | Buy credits, create a key named for the environment, copy it and keep it safe. Use a separate key for Production |
| 2. Store the key | NetSuite: Setup > Company > API Secrets > New | Use an ID such as `custsecret_claude_api_key`, paste the key and allow your Suitelet to use it. Never put the key in the script |
| 3. Write the call | A SuiteScript 2.1 module | Keep the Suitelet for routing and the module for the logic. See the code below |
| 4. Connect data and page | Suitelet, module and HTML | Run a SuiteQL query or saved search for only the data needed, send it with the question and your saved system prompt, then deploy to **only the roles** that should use it |
| 5. Test | The chat page | Start with small read-only questions and compare each answer with NetSuite |

</details>

<details>
<summary><b>🧩 The core of the module</b></summary>

The key is passed as a secure string, so the script never sees it.

```javascript
/** @NApiVersion 2.1 @NModuleScope SameAccount */
define(['N/https'], (https) => {
  const API_URL = 'https://api.anthropic.com/v1/messages';
  const MODEL = 'claude-sonnet-5-5'; // copy the current name from Console
  const askClaude = (systemPrompt, userPrompt) => {
    const res = https.post({
      url: API_URL,
      headers: {
        'x-api-key': https.createSecureString({ input: '{custsecret_claude_api_key}' }),
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL, max_tokens: 1500, system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    });
    if (res.code !== 200) throw new Error('Claude API ' + res.code + ': ' + res.body);
    return JSON.parse(res.body).content.filter(b => b.type === 'text')
      .map(b => b.text).join('');
  };
  return { askClaude };
});
```

> [!WARNING]
> Test this in a Sandbox account first. Check the Claude Console for the current model name before you deploy.

</details>

---

## 🧩 How the connection works

```mermaid
flowchart LR
    A["🙋 You<br/>(chat page in NetSuite)"] --> B["📄 Suitelet<br/>gets data, builds prompt"]
    B -->|REST + API key| C["🤖 Claude API<br/>api.anthropic.com"]
    C --> D["📊 Answer<br/>summary, report or dashboard"]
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
| 1️⃣ | **Two ways to use Claude** | MCP connector compared with the Claude API |
| 2️⃣ | **Before you start** | Claude Console account and paid API credits |
| 3️⃣ | **Setup in 5 steps** | Key, API Secret, Claude call, data and page, test |
| 4️⃣ | **The prompt is everything** | Weak and strong prompts, and a saved system prompt |
| 5️⃣ | **Speed, cost and limits** | What affects speed, credits and NetSuite call limits |
| 6️⃣ | **Common problems and fixes** | The five most frequent issues |

<details>
<summary><b>🎯 The prompt is everything</b></summary>

Claude does not know your NetSuite the way you do. It does not know your custom fields, statuses or naming.

| | Weak prompt | Strong prompt |
|---|---|---|
| **Example** | Show me sales. | Using the data below (columns: subsidiary, customer, invoice date, amount), summarize November sales by subsidiary, list the top 5 customers and flag invoices older than 60 days. Return an HTML table with totals. |

- **Teach it once, reuse it.** Write your account context (record names, custom field IDs, status meanings, output format) as a **system prompt** and store it in a script parameter or custom record.
- **Why it must be sent every time.** The API remembers nothing between calls, so your Suitelet sends that saved context with every request. Claude then behaves as if it already knows your system.
- **Improve it over time.** When an answer is off, add the missing rule to the saved prompt.

</details>

<details>
<summary><b>🧯 Quick fixes</b></summary>

- **Authentication error (401):** check the API key, the secret ID in the script, and that the Suitelet is allowed to use the secret.
- **Call fails after working before:** check the credit balance on the Console Billing page. Calls stop when credits run out.
- **SSS_REQUEST_TIME_EXCEEDED:** send less data, shorten the prompt or ask for a smaller output, then retry.
- **Answer is vague or off-target:** add data, field meanings and the exact output format to the prompt.
- **Answer is cut off:** increase `max_tokens`, or ask for one section at a time.

</details>

<details>
<summary><b>⏱️ Speed, cost and limits</b></summary>

- **Speed:** small summaries come back in seconds. Larger dashboards with several sections can take a few minutes.
- **Cost:** each call uses credits based on the amount of text sent and received. Send only the columns you need and set a sensible `max_tokens`.
- **NetSuite limits:** an outbound https call uses 10 governance units. NetSuite allows 5 seconds to connect and 45 seconds to send the request, so keep the data you send focused.

</details>

---

## ✅ Quick setup checklist

- [ ] Set up and test in **Sandbox** first
- [ ] Buy credits and create an API key in **Claude Console**
- [ ] Store the key in **NetSuite API Secrets**, not in the script
- [ ] Send only the data each question needs
- [ ] Save your NetSuite context as a reusable **system prompt**
- [ ] Deploy the Suitelet to **only the roles** that need it
- [ ] Review anything that affects financial data before acting on it

> [!WARNING]
> **Data you send goes from NetSuite to the Claude API.** Avoid sensitive fields and have a person review financial results. Model names and pricing change, so check the Console for current details.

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

← [Connecting Claude through MCP](../../NetSuite%20AI%20Features/Week%2030%20NetSuite-Claude%20AI%20Integration%20%28MCP%29/README.md) &nbsp; · &nbsp; [All weeks](../../resources/weeks.md) &nbsp; · &nbsp; [SuiteScript N/llm](../../NetSuite%20AI%20Features/Week%2032%20NEetSuite%20LLM%20Module/README.md) →

<!-- trail:end -->

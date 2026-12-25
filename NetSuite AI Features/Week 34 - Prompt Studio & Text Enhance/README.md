<!-- guide:start -->

![AI & automation](../../assets/guide/ai.svg)

[All tracks](../../README.md) &nbsp; / &nbsp; [AI & automation](../../NetSuite%20AI%20Features/README.md) &nbsp; / &nbsp; **Week 34**

[DOCX](../../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/PromptStudio_TextEnhance_NetSuite_Week34.docx) · [PDF](../../NetSuite%20AI%20Features/Week%2034%20-%20Prompt%20Studio%20%26%20Text%20Enhance/PromptStudio_TextEnhance_NetSuite_Week34.pdf) · [Glossary](../../resources/glossary.md)

<!-- guide:end -->

<div align="center">

![Week 34 banner](assets/banner.png)

![Week](https://img.shields.io/badge/Week-34-C9A227?style=for-the-badge)
![Series](https://img.shields.io/badge/NetSuite%20AI%20Series-Document%2006-1F3864?style=for-the-badge)
![SuiteScript](https://img.shields.io/badge/SuiteScript-2.1-2E75B6?style=for-the-badge)
![Module](https://img.shields.io/badge/Module-N%2Fllm-1F3864?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Published-2E8B57?style=for-the-badge)

**Managing generative AI prompts in NetSuite, without hard-coding them.**

[📄 Word document](PromptStudio_TextEnhance_NetSuite_Week34.docx) · [📕 PDF](PromptStudio_TextEnhance_NetSuite_Week34.pdf) · [🏠 Main repo](https://github.com/ManojMohite2002/NetSuite-Learning)

</div>

---

## 📌 Overview

Last week the focus was *how AI clients connect to NetSuite*. This week goes one level closer to the data: **where the prompts themselves live and who controls them.**

**Prompt Studio** is NetSuite's single place to create, test and manage generative AI prompts. It covers two things that look similar but behave differently:

| | Text Enhance prompts | Generic prompts |
|---|---|---|
| **Used by** | The Text Enhance menus in the NetSuite UI | Your SuiteScript |
| **You can** | Create custom actions, override standard ones | Reference a prompt by internal ID or script ID |
| **Variables** | Inserted from groups (User, Company, Special, Form, Sublist) | Written by hand as `${variableName}` |
| **Scoped by** | Record, field, language | Not tied to a record or field |

![Prompt Studio overview](assets/01-prompt-studio-overview.png)

---

## 🎯 What this week covers

- What Prompt Studio is, and where to find it
- Text Enhance actions: customizing and overriding system prompts
- System, custom and SuiteApp prompts: what you can and cannot change
- Building a prompt step by step, from basic settings to testing
- Template variables for both prompt types
- Calling a saved prompt from SuiteScript with `llm.evaluatePrompt()`
- AI Units: where testing consumes them
- SDF custom objects: `prompt` and `textenhanceaction`

---

## 🧩 Three kinds of prompts

![Prompt types](assets/02-prompt-types.png)

> **Override rule:** a customized Text Enhance prompt with the same record, field, language and action replaces the system prompt. Marking a prompt **Inactive** turns that action off.

---

## 🛠️ Building a prompt

![Prompt lifecycle](assets/03-prompt-lifecycle.png)

<details>
<summary><b>Field-by-field notes (click to expand)</b></summary>

<br>

| Step | What you set | Notes |
|---|---|---|
| **Basic settings** | Name, Script ID, Description, Inactive | Saving adds the `custprompt` prefix to the script ID. Leave it blank and NetSuite assigns an ID number. |
| **Select target** | Prompt type, Record, Field, Language, Language variant, Action | Prompt type is *Text Enhance* or *Generic*. Choosing **All** for record means you cannot narrow by field. |
| **Template** | Preamble (optional), Template | Use the preamble for role, context or tone. |
| **Test** | Variables in Template, Sublist Variables, Generate Preview | Each successful preview uses **AI Units**. |

</details>

---

## 🔤 Variables

![Template variables](assets/04-template-variables.png)

---

## 💻 Using a saved prompt from SuiteScript

![evaluatePrompt flow](assets/05-evaluateprompt-flow.png)

The idea: keep the wording in NetSuite, keep the logic in code.

```javascript
/**
 * @NApiVersion 2.1
 */
define(['N/llm', 'N/log'], (llm, log) => {

    const summarizePurchase = (description) => {
        // 'custprompt_purchase_summary' is a Generic prompt created in Prompt Studio.
        // Its template contains ${purchaseDescription}.
        const response = llm.evaluatePrompt({
            id: 'custprompt_purchase_summary',
            variables: { purchaseDescription: description }
        });

        log.debug('Prompt response', response.text);
        return response.text;
    };

    return { summarizePurchase };
});
```

> ⚠️ **Heads-up:** the script ID above is an example. Every variable used in the template must be supplied in `variables`, and deleting a Generic prompt that a script uses will break that script.

<details>
<summary><b>Why not hard-code the prompt in the script?</b></summary>

<br>

- An admin can refine the wording in Prompt Studio without touching or redeploying the script
- The same prompt can be reused across several scripts
- Prompts can be tested with sample values before any code runs
- Prompts can be handled as SDF objects alongside the rest of the project

</details>

---

## 📦 SDF and deployment

Prompt Studio supports two AI-related SDF custom object types, and both can be downloaded as XML definitions for SDF projects:

| Object type | Represents |
|---|---|
| `prompt` | A prompt (Generic or Text Enhance) |
| `textenhanceaction` | A custom Text Enhance action |

---

## ✅ Key takeaways

1. **Prompt Studio separates wording from logic.** Admins own the prompt, developers own the code that calls it.
2. **System prompts are never edited directly.** You customize or copy them, and a matching custom prompt overrides the system one.
3. **Generic prompts are an API contract.** The variables in the template are what your script must provide.
4. **Test before you ship.** Previews are quick, but they consume AI Units.
5. **Treat prompts like configuration.** They can live in SDF and move between accounts.

---

## 🗺️ AI series navigation

![AI series roadmap](assets/06-ai-series-roadmap.png)

| Week | Document | Topic |
|:--:|:--:|---|
| 29 | 01 | NetSuite AI features overview |
| 30 | 02 | Claude AI integration with NetSuite via MCP |
| 31 | 03 | Claude API inside NetSuite (REST, Suitelet chatbot) |
| 32 | 04 | The N/llm module, benefits, limitations and AI Units |
| 33 | 05 | AI Connector beyond Claude: ChatGPT and custom tools |
| **34** | **06** | **Prompt Studio & Text Enhance** ← *you are here* |

---

## 📚 References

- [Oracle NetSuite Help: Prompt Studio](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_160809601.html)
- [Oracle NetSuite Help: Manage Prompts](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_231233812.html)
- [Oracle NetSuite Help: AI-Powered Customizations](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1529089998.html)
- [Oracle NetSuite Help: Managing Prompts and Text Enhance Actions Using the N/llm Module](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0115105418.html)

---

## 📁 Folder structure

```text
Week34_PromptStudio_TextEnhance/
├── README.md
├── assets/
│   ├── banner.png
│   ├── 01-prompt-studio-overview.png
│   ├── 02-prompt-types.png
│   ├── 03-prompt-lifecycle.png
│   ├── 04-template-variables.png
│   ├── 05-evaluateprompt-flow.png
│   ├── 06-ai-series-roadmap.png
│   └── linkedin-post-image.png
└── PromptStudio_TextEnhance_NetSuite_Week34.docx
└──PromptStudio_TextEnhance_NetSuite_Week34.pdf

```

---

<div align="center">

**Mahesh** · NetSuite Developer
Part of the weekly [NetSuite-Learning](https://github.com/ManojMohite2002/NetSuite-Learning) series · Week 34 · 19 Dec 2026

</div>

<!-- trail:start -->

---

← [AI connectors beyond Claude](../../NetSuite%20AI%20Features/Week%2033%20-%20NetSuite%20AI%20Beyond%20Claude/README.md) &nbsp; · &nbsp; [All weeks](../../resources/weeks.md) &nbsp; · &nbsp; [SuiteCloud Developer Assistant](../../NetSuite%20AI%20Features/Week%2035%20-%20%20Suite%20Cloud%20Developer%20Assistant/README.md) →

<!-- trail:end -->

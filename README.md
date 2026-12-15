![Personal AI Assistant built with n8n by Muhammad Qutab](pseb/assistant/assets/cover.svg)

<p align="center">
  <a href="https://muhammadqutab.github.io/pseb/index.html#chat"><strong>Open the assistant ↗</strong></a> &nbsp; · &nbsp;
  <a href="pseb/assistant/workflow.json">Get the n8n starter</a> &nbsp; · &nbsp;
  <a href="pseb/assistant/Projects.pdf">Read the project notes</a> &nbsp; · &nbsp;
  <a href="https://muhammadqutab.github.io/">Main portfolio</a>
</p>

# Ask Muhammad’s AI assistant

I built this assistant so visitors can ask about my work and check the evidence behind an answer. The **n8n workflow** handles retrieval, model calls and web search. The [3D dashboard](https://muhammadqutab.github.io/pseb/index.html#work) gives each project a place to start a conversation.

> **Try this first**  
> “Which speech model made fewer errors when both systems wrote in Urdu?”

CallRolin had the lower word error rate across all seven clips. On the five where both systems produced Urdu script, **Whisper had fewer errors**. Ask the assistant to explain the difference, then switch between the two samples in the [speech lab](https://muhammadqutab.github.io/pseb/index.html#research). The systems used different language settings, so this small test cannot establish a general winner.

## Inside the workflow

[![n8n canvas showing the Ask webhook, Google Sheets profile lookup, passage retrieval, Gemini agent, Simple Memory, Tavily and Reply](pseb/assistant/assets/workflow.webp)](pseb/assistant/assets/workflow.webp)

| Stage | What happens to a question |
| --- | --- |
| **01 · Ask** | The page posts a question to the n8n webhook. |
| **02 · Retrieve** | Google Sheets supplies profile rows. A [JavaScript node](pseb/assistant/retrieve.js) ranks those rows and four embedded PDF passages by matching words. Up to nine rows and two passages reach the agent. |
| **03 · Answer** | Gemini follows its source rules and cites the profile or project notes. Missing personal details should stay unknown. |
| **04 · Search** | For supported software releases the agent selects one of 12 topics. Tavily receives a preset technical query, keeping the visitor’s original message and personal profile out of search. |
| **05 · Reply** | n8n returns an answer and, for contact requests, a WhatsApp draft link. The visitor reviews and sends the message. |

**Version note.** The canvas screenshot shows a Simple Memory node. The [seven-node starter](pseb/assistant/workflow.json) processes each question independently. Closing and reopening the chat preserves the visible conversation until the page reloads.

## See the agent at work

[![Live chat comparing Whisper and CallRolin with citations to Projects.pdf](pseb/assistant/assets/chat.jpg)](pseb/assistant/assets/chat.jpg)

| Ask the assistant | Check the result |
| --- | --- |
| What did Muhammad study and what does he do now? | A BS in Artificial Intelligence and current freelance work, grounded in the profile. |
| How did CityMate AI help new residents? | A project description with a PDF citation. |
| Find a recent Next.js release using Tavily. | An external link. Check its date against the official release source. |
| How can I contact Muhammad about a collaboration? | A clickable GitHub link and a WhatsApp draft. No message is sent automatically. |
| What is Muhammad’s favourite food? | An acknowledgement that the sources do not say. |

## Tools by role

![n8n, Gemini, Tavily, Google Sheets, PDF, WhatsApp, GitHub Pages, JavaScript, HTML5, CSS, JSON and Python](pseb/assistant/assets/tools.svg)

## Run your own copy

The public starter includes a fictional profile, an example prompt and a disabled WhatsApp field. The working assistant uses my own settings. The included project passages match the public project PDF.

1. **Import the workflow.** Download the raw [workflow JSON](pseb/assistant/workflow.json) and import it into n8n. It is inactive and contains no credential values.
2. **Connect the profile.** Import [Profile.csv](pseb/assistant/Profile.csv) into a private Google Sheet. Name the tab `Profile`, retain the header and replace the fictional rows with your public information. Set the spreadsheet ID and a Google Sheets credential in **Profile**.
3. **Configure Gemini and Tavily.** Select a tool-capable Gemini model and credential. In **Tavily**, use an HTTP Header Auth credential with header `Authorization` and value `Bearer YOUR_TAVILY_KEY`. Restrict it to `api.tavily.com`. Keep secrets in n8n.
4. **Personalize the answers.** Edit the agent instructions, the `docs` array in **Retrieve passages**, and the optional contact action in **Reply**. To enable contact, replace the null value with your approved WhatsApp draft URL for contact questions only. The PDF is a snapshot. Replacing the file alone does not refresh the passages or the copy embedded in the website.
5. **Connect the interface.** In the [website source](pseb/index.html), change the allowed live origin, webhook endpoint, contact links and project data. Use the same origin in **Ask**. Publish the workflow and serve the page over HTTPS. Opening the file locally uses the offline keyword preview.

<details>
<summary><strong>Test the webhook before deployment</strong></summary>

Select “Listen for test event” in the Ask node and use its test URL in the command below.

```bash
curl --request POST 'YOUR_N8N_TEST_URL' \
  --data-urlencode 'question=What did the Urdu speech comparison show?'
```

Expect a JSON object with an `answer` string and a nullable `whatsapp` field. If the published page still shows offline mode, check the origin in the HTML. If it cannot reach n8n, check the production URL and workflow status.

</details>

**Privacy and availability.** Questions go to n8n and Gemini. Use public questions only. The hosted assistant depends on n8n availability and provider quotas. The dashboard, charts and project download work independently of model calls.

[Artwork and icon credits](pseb/assistant/Credits.md) · [Muhammad Qutab](https://github.com/MuhammadQutab)

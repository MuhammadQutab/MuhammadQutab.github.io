![Muhammad Qutab’s personal AI assistant built with n8n](pseb/assistant/assets/cover.svg)

<p align="center">
  <a href="https://muhammadqutab.github.io/pseb/#chat"><strong>Ask Muhammad’s AI ↗</strong></a> &nbsp; · &nbsp;
  <a href="pseb/assistant/workflow.json">Import the n8n workflow</a> &nbsp; · &nbsp;
  <a href="pseb/assistant/Projects.pdf">Read the evidence</a> &nbsp; · &nbsp;
  <a href="https://muhammadqutab.github.io/pseb/#work">Explore CityMate AI</a>
</p>

# An n8n assistant that remembers the conversation

Try **“Tell me about CityMate AI”**, then **“Which award did it win?”** You can also ask for a CV or browse certificates. Every chat request reaches the same n8n webhook. The workflow decides whether to return a document or ask the AI agent.

| Ask about my work | Request the CV | Choose an area | Open the certificate |
| --- | --- | --- | --- |
| [![Answer citing the profile and PDF](pseb/assistant/assets/profile-answer.jpg)](pseb/assistant/assets/profile-answer.jpg) | [![CV reply with a PDF download](pseb/assistant/assets/cv-reply.jpg)](pseb/assistant/assets/cv-reply.jpg) | [![Six certificate topics](pseb/assistant/assets/choices.jpg)](pseb/assistant/assets/choices.jpg) | [![Workshop certificate with preview](pseb/assistant/assets/certificate.jpg)](pseb/assistant/assets/certificate.jpg) |

## Follow a live question through n8n

[![Published n8n workflow with document routing, Google Sheets, Gemini, Simple Memory and Tavily](pseb/assistant/assets/memory.jpg)](pseb/assistant/assets/memory.jpg)

The upper branch returns public files and topic choices. The lower branch reads the profile and uses a five-turn memory window for conversation. Both paths respond to the same web chat.

| Stage | What the workflow does |
| --- | --- |
| **Ask** | The website posts the question, a random chat ID and the current menu name when applicable. |
| **Route request → Document request?** | The [routing code](pseb/assistant/route.js) checks for file requests and resolves numbered choices. |
| **Return documents** | Returns approved file IDs, links or menu choices directly. This path skips Google Sheets and Gemini. |
| **Simple Memory** | The agent can use the previous five AI interactions for this chat. File requests do not consume those turns. |
| **Profile** | Google Sheets reads the private Profile tab. The public [sample CSV](pseb/assistant/Profile.csv) contains a small selection of published facts. |
| **Retrieve passages** | [JavaScript](pseb/assistant/retrieve.js) ranks rows and eight passages by matching words. It passes up to nine rows and three passages to the agent. Four passages describe projects and four summarize CV and award evidence. |
| **Profile agent + Gemini** | The model answers from the supplied evidence, cites the profile or project PDF, and should acknowledge missing facts. |
| **Tavily** | For release questions, the agent selects one of 12 preset software searches. The search service receives the preset query. Results can be dated, so check the linked source before relying on a version number. |
| **Reply** | The website displays the answer and links. A contact request can include a prefilled WhatsApp draft. The visitor decides whether to send it. |

The [project PDF](pseb/assistant/Projects.pdf) and the workflow contain matching snapshots. The workflow reads the Sheet for each AI question. Document text is reviewed and indexed in advance. Replacing a PDF alone does not refresh the index. Keyword matching can miss paraphrases.

## Find a document in chat

The [website](pseb/index.html) renders the options or attachments selected by n8n. Type a title directly or choose **Certificates**, then a topic or number. The workflow returns approved links to files already hosted with the site. Browser code handles previews and downloads.

| Area | Available evidence |
| --- | --- |
| AI fundamentals | AI For Everyone · DeepLearning.AI on Coursera |
| Cybersecurity × AI | SOCByte workshop participation |
| STEAM and entrepreneurship | LearnOBots training in STEAM, computer science and entrepreneurship |
| AI hackathons | GEN_II Innovation and Excellence, NYLP Building AI Products or CityMate AI appreciation |
| AWS community | AWS Student Community Day participation |
| GitHub Dev Days | Islamabad event participation |

The eight records include seven personal certificates and one project certificate. CityMate’s first-place trophy is displayed separately in the [gallery](https://muhammadqutab.github.io/pseb/#credentials). The public CV omits my personal email and phone number.

**Memory and privacy** · Each page creates a random 128-bit session ID. Clear and reload start a fresh conversation. The earlier messages can remain in n8n memory or execution logs. Simple Memory is temporary and can reset when the instance restarts. Session IDs provide continuity, not authentication. Avoid sharing sensitive information.

Try **“Remember the project nickname Cedar”** followed by **“Which nickname did I choose?”** in the same tab. Open another tab or select Clear and repeat the question to check separation. The chat needs a running n8n instance.

## Try the project dashboard

- [CityMate AI](https://muhammadqutab.github.io/pseb/#work) opens first. Enlarge the poster, then ask how the web and mobile prototypes help new residents. The project won first place in Public Service at the GEN_II Virtual Hackathon.
- [Urdu speech lab](https://muhammadqutab.github.io/pseb/#research) compares Whisper Large-v3 and CallRolin across seven recordings. Switch to the five same-script clips to see why the word error ranking reverses. The small sample and different language settings limit the conclusion.
- Select RoboTechArm or the prediction dashboards to prefill a question about that project.

[![Earlier chat example explaining the Urdu research](pseb/assistant/assets/chat.jpg)](pseb/assistant/assets/chat.jpg)

## Tools by role

![n8n, Gemini, Tavily, Google Sheets, PDF, WhatsApp, GitHub Pages, JavaScript, HTML5, CSS, JSON and Python](pseb/assistant/assets/tools.svg)

## Run your own copy

The [importable workflow](pseb/assistant/workflow.json) reproduces the active node layout and retrieval logic. It uses a public example prompt, sample webhook path, placeholder Sheet ID and disabled contact URL. Credentials and the private production settings stay out of the export.

1. Import [Profile.csv](pseb/assistant/Profile.csv) into a private Google Sheet. Name the tab `Profile`, keep the headers and replace the sample facts with your own.
2. Import the inactive JSON into n8n. Connect **Profile** to your Sheet and select a Google Sheets credential. Connect a tool-capable Gemini model. In **Tavily**, select Header Auth with `Authorization` and `Bearer YOUR_TAVILY_KEY`. Restrict it to `api.tavily.com`.
3. Replace the agent instructions and document passages together. Keep the Retrieve passages node and [retrieve.js](pseb/assistant/retrieve.js) identical. Update the PDF and its embedded copy in the page. Set the site root in Route request and keep it consistent with route.js. To enable WhatsApp, replace both `CONTACT_DRAFT_URL` placeholders in Reply and match the approved URL in the page.
4. Keep [index.html](pseb/index.html), [resume.js](pseb/resume.js) and [exhibits.js](pseb/exhibits.js) together. Replace the public files and contact links before deploying a fork. The three extra certificate images live under `/assets/recognitions/` at the site root. For a local file preview, provide them under `Sources/Certificates/` and `Sources/CityMate/` as specified in `documentSource`.
5. Set the allowed origin in **Ask** and update the page’s live origin and production endpoint to match your deployment. Publish the workflow and host over HTTPS. Local previews show the portfolio. Chat requires the hosted origin. Provider availability and quotas affect live responses.

<details>
<summary><strong>Verify the connection and run the checks</strong></summary>

Run from the repository root with Node.js installed.

```bash
node pseb/assistant/check.cjs
```

These 24 routing, four session and four retrieval checks run locally. They do not call a paid API. To test the backend, select **Listen for test event** in Ask, then substitute the n8n test URL below.

```bash
curl --request POST 'YOUR_N8N_TEST_URL' --data-urlencode 'question=What did the Urdu speech comparison show?'
```

AI replies include an `answer` and an optional `whatsapp` link. Document replies include `files`, `menu` and `options`. For follow-ups send the same `sessionId` (32 lowercase hex characters) with each POST and echo the returned menu name for a numbered selection. Missing or malformed session keys fall back to one execution only. A CV request should end at **Return documents** without running Gemini.

| Production check · 16 December 2026 | Observed result |
| --- | --- |
| Conversation memory | The assistant recalled “Cedar Finch” only in the original conversation. A separate tab and Clear both started fresh. |
| Document routing | “The second one” selected the SOCByte certificate. The CV request completed in n8n in 65 ms and the downloaded PDF matched the public copy. |
| University and Eahana tutoring | Both profile and document citations appeared. |
| Freelance collaboration | GitHub link and WhatsApp draft returned. No message was sent. |
| Next.js release lookup | Execution history showed Gemini → Tavily → Gemini. The response referenced October, so current freshness was unconfirmed. |
| CV and SOCByte certificate | Both downloaded files matched the source copies byte for byte. |

[Original workflow layout](pseb/assistant/assets/workflow.webp) · [Earlier Tavily execution](pseb/assistant/assets/execution.jpg) · [Current workflow](pseb/assistant/assets/memory.jpg)

</details>

[Artwork and icon credits](pseb/assistant/Credits.md) · [Muhammad Qutab](https://github.com/MuhammadQutab) · [Main portfolio](https://muhammadqutab.github.io/)

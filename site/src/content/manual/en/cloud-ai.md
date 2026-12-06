---
title: "Cloud AI"
description: "Luna can use Gemini or OpenAI with your own API key. Your key stays in Windows Credential Manager."
order: 10
group: "engines"
verifiedFor: "0.3.3"
---
## How do I set up the cloud AI?

Settings → Model & engine → Cloud AI:

1. Choose the provider (Gemini or OpenAI).
2. Paste your API key and press Save key. The key is kept only in Windows Credential Manager and is never shown again.
3. Press Test connection, then choose the model.

The "Where do I get a key?" link opens the provider's page in your browser after you confirm.

## What is sent to the cloud?

Your conversation text goes to the provider you chose. Under "What is sent to the cloud" you decide separately about your memories, "About you" and document parts; each is sent only if you turn it on. Before sending, Luna checks your message for things like passwords, codes or card numbers and asks you what to do. The [Privacy Policy](/legal/privacy/) describes what is sent and when. Pictures are a separate case: see "Can I send a picture to the cloud AI?" below. Luna cannot check a picture for secrets.

## Can I send a picture to the cloud AI?

Yes, but only when you allow it. A picture leaves your computer only when you send a message with pictures through the cloud: with Send while the cloud AI is chosen, or with ☁️ while Luna Engine is chosen. Luna asks first, and the answer is No unless you choose to allow it. The permission lasts for that conversation only. It ends when you close its tab, change the engine or the cloud provider, turn on 🔒 Private, or click "Images allowed" to withdraw it.

Only the pictures of the message you are sending go, at most 3, and the message is answered with text only, without tools. Pictures work only with a model Luna knows can read images; with any other model Luna does not send them. A private conversation never sends pictures. Luna cannot check a picture for secrets, and the provider handles it under its own data terms. After a send, a mark under your message names the provider.

No other button sends pictures: not 🧠, 🔎 or 🖥️, not a redo and not a suggestion (Quick Ask never sends pictures either). With a model on this computer, pictures stay on this computer.

## Quick Ask and the cloud

Quick Ask answers on your computer, or in the cloud if you chose the cloud engine, and sends only the question you type, as text. It takes no attachments, pictures, screen capture, PDF or web, and it does not use the cloud in a private conversation 🔒. Under a local answer in Quick Ask, press **Redo with the cloud** to send that one question to your cloud provider; Luna asks about your monthly cap each time.

## File tools with the cloud

When the cloud AI answers, Luna sends it the list of her tools (their names and a short description of each) so it can ask for one. No file content goes with that list. The first time the cloud AI wants a file tool in a conversation, Luna asks you: "Allow for this conversation" or "No, conversation only". A tool request and its result, and the names of the folders you allowed outside your workspace, reach the provider only after you allow tools for that conversation. Write, delete and memory confirmations stay as they are. Reading this user guide needs no permission: it holds no personal data.

## How much does it cost?

Each cloud reply shows an estimated cost and the number of tokens, and Settings show the estimate for this month. The real bill is the provider's. You can set a monthly cap: when it is reached, automatic cloud sends stop and manual sends ask you first. If your key is free, choose "My key is free — don't count a cost".

## Deep think and web search

🧠 Deep think and 🔎 Search the web send one message to the cloud, text only (no tools). Deep think is slower and costlier. Web search works with OpenAI and shows its sources. Luna's own web search, with a search key, is a different feature: see [Web search](/docs/desktop/web-search/).

## How do I go back to my computer?

Settings → Model & engine → Engine: choose Luna Engine. With the Local priority she never sends a message to the cloud automatically; Balanced and Cloud first can (see [Hybrid](/docs/desktop/hybrid/)).
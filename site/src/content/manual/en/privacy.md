---
title: "Privacy"
description: "Where your data is, what Luna checks before anything goes to the cloud, and where to read the full policy."
order: 13
group: "privacy"
verifiedFor: "0.3.4"
---
## Where is my data?

On this computer, in `%LOCALAPPDATA%\EinMM\LunaAI\data`: conversations, memories, "About you", settings and logs. Settings → Data & privacy → Open data folder opens it.

## What leaves my computer?

The [Privacy Policy](/legal/privacy/) lists every case. With Luna Engine, nothing is sent to answer you, unless you press **Redo with the cloud** under a Quick Ask answer. Private conversations 🔒 never go to the cloud. For web search and reading web pages, see [Web search](/docs/desktop/web-search/). The page [Privacy & Security](/privacy-security/) gives an overview.

File tools need your permission in each conversation: their short descriptions are sent so the cloud AI can ask for one, but a tool request, its result and the names of the folders you allowed go only after you allow them. Text you write, and what the AI writes in a tool request, is sent as written, including any file path in it; the result of opening a file or starting a program holds no path.

A picture leaves your computer only if you send a message with pictures through the cloud and allow it for that conversation; a private conversation never sends pictures. With Luna Engine, pictures stay on your PC. See [Cloud AI](/docs/desktop/cloud-ai/).

Quick Ask over the cloud sends only the question you type, as text, with no attachments, pictures, screen capture, PDF or web page. A private conversation never goes to the cloud. Quick Ask saves the exchange in a normal conversation only if you choose **Continue in Luna**. See [Cloud AI](/docs/desktop/cloud-ai/).

💡 Tip: for health, money or family matters, make the conversation private 🔒 before you start.

Your program list stays on this PC and is not sent to the AI model.

## Attached files

A file you attach from another folder is copied into Luna's workspace on this computer. In a message sent to the cloud AI, an attachment appears as its file name only, never its folder and never the folder it was copied from. The content of a file goes to the cloud only if you allowed file tools for that conversation and Luna reads the file (see What leaves my computer?). The folder each copy came from is kept in a small index file beside the copies, on your computer, and is shown only as the tooltip of your sent message.

A copy is deleted when you remove its chip before sending and when you delete its conversation from Chat History. Otherwise it stays in the workspace, in the Attachments folder: for example a copy you attached but never sent. You can delete it there yourself.

## Secrets

Before a cloud send, Luna checks your message for things like passwords, PINs, verification codes, API keys and card or ID numbers, and asks you what to do. In other content (memories, documents, tool results) such items are hidden before sending.

## Logs

The activity log records which tools ran (for a file Luna opened, only its name and type; for a program she started, only an internal code). The model error log keeps replies Luna could not understand, to help solve problems. Both stay on your computer and are never uploaded.

## Your API key

Kept only in Windows Credential Manager, never in a file. Web search keys are kept the same way.
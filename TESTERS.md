# Luna — Beta Tester Guide

> **Beta 0.3.4** · Recommended: Windows 11 (64-bit) · Not tested on Windows 10 · [العربية](TESTERS.ar.md)

Thank you for helping test Luna! Luna is a desktop AI assistant for Windows that runs **locally on your PC** unless you choose a cloud model, with optional cloud models (OpenAI / Google Gemini) and optional web search, using your own API keys.

This is an **early Beta**. Things will break — that is exactly why you are here. This guide explains how to install Luna, what to test, what to avoid, and how to report what you find.

---

## 1. Before you start — what to expect

- **It is a Beta.** Expect bugs, slow answers on weaker PCs, rough edges in the UI, and occasional wrong answers from the AI.
- **Windows SmartScreen warning.** The Beta installer is **not code-signed yet**, so Windows may show *"Windows protected your PC"*. Click **More info → Run anyway**. Only do this for installers downloaded from the official [Releases page](https://github.com/EinMM/lunaicore/releases).
- **Local AI needs resources.** The first model download is large, and answers depend on your CPU/GPU and RAM. A slow answer is not always a bug — but tell us about it (with your hardware).
- **Your data stays on your PC.** Conversations, settings and memory are stored only on your machine. Nothing is sent anywhere unless *you* choose a cloud model or allow Luna to read a web page or search the web — except the optional update check, which you can turn off in Settings.
- **Features may change** between Beta builds, and data from one Beta may not always carry over perfectly to the next.

### What this Beta does not do (please don't report these as missing)

- Pictures inside Word and Excel files are not read: these files are read as text only; pictures are attached to a message
- More than 3 pictures per message; pictures are not kept in saved chats
- Pictures with a cloud model Luna does not know can read images
- Quick Ask over the cloud takes typed text only (no attachments, pictures, screen capture, PDF or web) and does not use the cloud in a private conversation
- Scanned PDF pages without Windows text recognition for their language (Arabic or English); tables, columns and handwriting on scanned pages are not read reliably
- Costs shown for cloud answers are approximate estimates
- Linux and macOS versions

---

## 2. Installing Luna

1. Download [LunaSetup-0.3.4.exe](https://github.com/EinMM/lunaicore/releases/download/desktop-win-v0.3.4/LunaSetup-0.3.4.exe). SHA-256: `d3ed30f567625267423c51637812539191fcde3d6d10cc3bd74d6dd413efb99c`.
2. Run it and accept the Terms of Use and Privacy Policy pages. Luna installs **per user** (no administrator rights needed) into:
   `%LOCALAPPDATA%\Programs\Luna`
3. Start Luna and follow the **welcome / setup screen**.
4. Let Luna pick or download a local model suited to your PC.
5. *(Optional)* If you have an NVIDIA GPU, you can download the **CUDA** engine from Settings for faster answers. CPU and Vulkan engines are included with the installer.

**Where your data lives:** `%LOCALAPPDATA%\EinMM\LunaAI\data\` (logs are in the `logs\` folder inside it). You can open it from **Settings → Data & privacy → Open data folder**.

---

## 3. What to test

You don't have to do everything. Pick what you can, but **sections A and B matter most**.

### A. First run & basics ⭐
- [ ] Install, launch, and complete the welcome/setup screen.
- [ ] Send a few normal messages in **Arabic** and **English**.
- [ ] Use ⏹ **Stop** in the middle of a long answer. Does it stop right away?
- [ ] Edit your last message and resend it.
- [ ] Copy a code block and copy the whole conversation.
- [ ] Open a new tab ➕, switch between conversations, delete some from history.
- [ ] Close and reopen Luna — is everything still there?

### B. Local engine & performance ⭐
- [ ] How long did the first answer take? How fast are the following ones?
- [ ] Try **speed mode** (if your model supports it) on and off.
- [ ] Leave Luna idle, or run a game / full-screen app — does **sleep mode** kick in, and does Luna wake up correctly afterwards?
- [ ] Watch your PC: does GPU/CPU stay busy **after** you pressed Stop or after the answer finished? Please report this if it happens.

### C. Files & access
- [ ] Add a **test folder** (not your important files!) with **Read only** permission. Ask Luna to list, read or summarize files there.
- [ ] Switch the folder to **Full access**. Ask Luna to create, rename, copy or move a file. Luna must **ask you to confirm every action**.
- [ ] Try to add a forbidden location (e.g. your whole user folder `C:\Users\<you>`, a drive root like `C:\`, or a system folder). Luna should **refuse**.
- [ ] Ask Luna to delete a file. It should go to the **Recycle Bin**, not be deleted permanently.
- [ ] Attach a file from a folder you did **not** allow (for example Downloads). Luna should copy it into the Attachments folder of your workspace and read the copy; the original must stay unchanged.
- [ ] After a fresh install, verify **Let Luna open files** under **Settings → Files & access** and **Let Luna open programs** under **Settings → Programs and permissions** are both off.
- [ ] Turn on **Let Luna open files** and ask Luna to open a document from your test folder. She must **ask you each time**, naming the file and the app. Answer No once, then Yes.
- [ ] Turn on **Let Luna open programs**, add a program to your list, and ask Luna to open it. She must ask each time. A program outside the list must be refused.
- [ ] While Luna works with tools, find her icon in the notification area: it says "Luna · working…" and its menu has **Stop Luna**. Choose it: the turn ends.

### D. Cloud & Hybrid (only if you have your own API key)
- [ ] Add an OpenAI or Gemini key in Settings.
- [ ] Switch between **Local / Cloud / Hybrid** modes.
- [ ] Send one message to the cloud ☁️ and one locally 🖥️ in the same conversation.
- [ ] Check that the **cost / spending cap** display looks reasonable.
- [ ] Turn on **private 🔒** for a conversation — Luna must **never** use the cloud in it.

### D2. Web (only if you want to try it; search needs your own key)
- [ ] In **Settings → Data & privacy → Web** try Off, Ask first and Allowed. Write an https link in a message: does Luna read the page, and does she ask first only when set to Ask first?
- [ ] Turn on **private 🔒** and write a link: Luna must **never** read it.
- [ ] Add a key for one search service (Brave, Tavily or Mojeek, from the service's own site) and ask a question that needs fresh information. Do you see the search phrase before it is sent? Does the answer show a **Sources** box?
- [ ] Remove the key in the same card. Does the search stop?
- [ ] **Never paste a search key into a GitHub issue.**

### E. Settings & interface
- [ ] Change settings, then leave the page — do **Save / Discard / Cancel** work as expected?
- [ ] Resize the window to very narrow and very wide. Does anything overlap or get cut off?
- [ ] Check Arabic (right-to-left) and English text display.
- [ ] Open the **User guide** and check whether it answers your questions.

### F. Free exploration
Use Luna for your real daily tasks for a few days. Your honest impressions ("this felt confusing", "I expected X") are just as valuable as bug reports.

### G. Pictures (only if you want to try them)
- [ ] Attach a picture (up to 3) and ask about it. This needs a vision file that matches your chat model (Settings → Model & engine).
- [ ] Ask about a number or small text in the picture and check the answer yourself: small vision models can misread numbers.
- [ ] With a cloud model that can read images (your own key): the question appears and is answered No unless you allow it. Allow it only for a picture you are happy to send.
- [ ] Turn on **private 🔒**: Luna must **never** send a picture to the cloud in it.
- [ ] **Never put a private picture or a key in a GitHub issue.**

### H. Notification area and Quick Ask
- [ ] Find the Luna icon in the notification area, near the clock. Open Quick Ask from it.
- [ ] In Settings, turn on the optional global shortcut (Ctrl+Alt+Space unless you choose another) and open Quick Ask with it. You can also turn on hiding on close.
- [ ] Ask a question in Quick Ask. It answers on your computer, or in the cloud if you chose the cloud engine. Choose **Continue in Luna** and check that the exchange is saved as a normal conversation.
- [ ] Under a local answer, press **Redo with the cloud** (your own key). Luna must ask about your monthly cap each time.
- [ ] In a private 🔒 conversation, Quick Ask must not use the cloud. Over the cloud it takes typed text only.
- [ ] Select part of your screen from the composer and review it as an image attachment before sending.
- [ ] Open a PDF and review its text before inserting it into a draft. Check the numbers and the reading order. A page that is only a picture is read with Windows text recognition when it is installed; without it, Luna shows a notice.
- [ ] **Never put a key or a private picture in a GitHub issue.**

---

## 4. What to avoid ⚠️

- **Don't give Luna Full access to important folders.** Use a dedicated test folder with copies of files. This is a Beta.
- **Don't rely on Luna for anything critical** — work deadlines, legal/medical/financial decisions, or your only copy of a file.
- **Never post API keys, passwords or personal data in GitHub Issues.** Issues are **public**.
- **Don't post logs or files from your data folder** in an issue. They may contain file paths and parts of your conversations. We'll ask privately if we need them.
- **Don't run Luna as Administrator.** It doesn't need it.
- **Don't edit files inside the data folder by hand** unless we ask you to.
- **Don't paste search keys, links with private tokens or private page text into GitHub Issues.**
- **Don't set a high cloud spending cap.** Keep it low while testing — cloud usage costs real money on your own account.

---

## 5. How to report

All feedback goes to **[GitHub Issues](https://github.com/EinMM/lunaicore/issues)**. You can write in **Arabic or English**.

**Easiest way:** use the **Send feedback** button in the side bar (also in **Settings → About Luna**) — it opens the right form with your version and engine already filled in. Or use **Settings → About Luna → Copy system info** (versions only, no paths) and paste it into the form.

Choose one of two types:

### 🐞 Bug report — something doesn't work
The form will ask for:
1. **Title:** short and specific — e.g. *"Stop button doesn't stop cloud answer"*, not *"Bug"*.
2. **Luna version** and **Windows version**.
3. **Engine & model:** Local / Cloud / Hybrid, engine (CPU / Vulkan / CUDA), model name.
4. **Hardware** *(optional, but very helpful for speed or GPU problems)*: CPU, GPU, RAM — model names only.
5. **Steps to reproduce:** 1… 2… 3…
6. **What you expected** vs. **what actually happened** — error text and screenshots are welcome, but **hide any paths, names or conversation text first**.
7. **How often:** always / sometimes / once.
8. **Severity** *(optional)* — see the guide below.

> **Logs:** please don't paste log files or log lines into issues — they can contain file paths and parts of your conversations. If we need them, we'll ask you and explain how to share them privately.

### 💡 Feature request — an idea or improvement
Please include:
1. What you were trying to do.
2. What's missing or annoying today.
3. How you imagine it working.

### Before you post
- Search existing issues first — if someone already reported it, add a 👍 or a comment with your details instead of a new issue.
- **One problem per issue.**

### Severity guide (helps us prioritize)
| Level | Meaning |
|---|---|
| 🔴 Critical | Data loss, crash on start, Luna acted on files without confirmation, private data sent to the cloud |
| 🟠 High | A main feature doesn't work at all |
| 🟡 Medium | Works, but wrong or unreliable |
| 🟢 Low | Cosmetic, text, small UI issue |

> 🔴 **Security or privacy issue?** Please **don't** post it publicly — see **[SECURITY.md](SECURITY.md)** to report it privately.

---

## 6. Updates & leaving the Beta

- Luna checks for a new version **at most once a day** and only **notifies** you — it never installs anything by itself. You can turn this off in **Settings → General**.
- After updating, check **"What's new"** and re-test anything related to bugs you reported.
- To uninstall: Windows **Settings → Apps → Luna → Uninstall**. Your data folder (`%LOCALAPPDATA%\EinMM\LunaAI`) is kept unless you delete it yourself.

---

Thank you for testing Luna 💜 — every report makes her better.
**Hussain (EinMM)** · [support@lunaicore.com](mailto:support@lunaicore.com)

# Luna AI Desktop Assistant

### Your AI. Your PC. Your rules.

[English](README.md) · [العربية](README.ar.md)

Luna is a Windows desktop assistant that works with the files on your PC — and never changes them without asking you first. Chat in Arabic or English, and choose between local AI that runs on your own device and cloud AI from a provider you configure.

**[Download Luna Beta 0.3.5](https://github.com/EinMM/lunaicore/releases/download/desktop-win-v0.3.5/LunaSetup-0.3.5.exe)** · [Release notes](https://github.com/EinMM/lunaicore/releases/tag/desktop-win-v0.3.5) · [Project website](https://lunaicore.com/) · [Beta tester guide](TESTERS.md)

![Luna main chat window](assets/screenshots/Luna-AI-01-en.png)

## What Luna can do

- **Work with your files, safely:** ask Luna to read, create, or edit files inside a workspace you choose. Every change to a file needs your confirmation.
- Luna can open a document or picture in another app, and start programs from your program list (it begins with Notepad, Calculator, Paint and Snipping Tool; you can add your own), only when you turn those abilities on in Settings and confirm each time. She does not read the file she opens or watch the program. To add several programs, you can also press Scan installed programs and choose from your Start-menu shortcuts.
- **Choose your AI:** run a local model on your PC, or connect your own OpenAI or Gemini API key for cloud AI.
- **The web, only when you allow it:** Luna reads an https page whose link you write, and searches the web with your own Brave, Tavily or Mojeek key. Choose Off, Ask first or Allowed in **Settings → Data & privacy → Web**; a private conversation never uses the web. An answer that used a search shows a Sources box, kept only while the chat is open.
- **Look at pictures, when you ask:** attach up to 3 pictures to a message. With a vision file that matches your chat model, Luna Engine reads them on your PC; with a cloud model, a picture is sent only if you allow it for that conversation, and never in a private conversation.
- **Quick Ask from the notification area:** open it from the icon near the clock, or with an optional shortcut you turn on in Settings. It answers on your computer, or in the cloud if you chose the cloud engine, and sends only the question you type.
- **Chat in Arabic or English** through a modern desktop interface.
- **Keep a personal memory:** you decide what Luna remembers, and you can review or delete it in Settings.
- **Get help in the app:** type `/help` for the built-in guide.

![Luna asks for your confirmation before changing a file](assets/screenshots/Luna-AI-02-en.png)

## Privacy and AI modes

- **Local mode:** conversations, memories, and file content stay on your device.
- **Cloud mode:** your conversation is sent to the cloud provider you selected. Depending on your privacy settings, selected memories or profile details may also be included. A picture goes to the cloud only if you allow it for that conversation (see the Privacy Policy).
- **Quick Ask:** over the cloud it sends only the question you type, as text. Quick Ask never sends pictures.
- **You stay in control:** document excerpts are sent only when you enable that option and give file consent. Cloud file tools run only after you allow them for that conversation.
- **Your API keys** (cloud and web search keys) are stored in Windows Credential Manager, not in plain-text files.
- **Web (optional):** a page address or a search phrase leaves your PC only when you allow it; the site or service you chose receives it (the Privacy Policy lists each case).
- **Updates:** Luna checks for new versions and lets you know — it never installs anything by itself. You can turn off update checks in Settings.

![Luna settings: choose local or cloud AI and your privacy options](assets/screenshots/Luna-AI-03-en.png)

## Install Luna Beta 0.3.5

1. Download [LunaSetup-0.3.5.exe](https://github.com/EinMM/lunaicore/releases/download/desktop-win-v0.3.5/LunaSetup-0.3.5.exe).
2. **Recommended:** verify the download. Open PowerShell in your Downloads folder and run:

   ```powershell
   Get-FileHash .\LunaSetup-0.3.5.exe -Algorithm SHA256
   ```

   The result should match:

   ```
   18FE606E40DDFFDED9543F54F4718749A760E8EBBEB9B33B485B49AFB48BAC13
   ```

3. Run the installer and accept the Terms of Use and Privacy Policy pages. Administrator rights are not required.
4. Windows may show “Windows protected your PC” because the installer does not have a commercial code-signing certificate yet. If the file hash matches, select **More info → Run anyway**.
5. Follow Luna’s welcome steps to finish setup.

### Requirements

- Recommended operating system: Windows 11 (64-bit). Luna Beta 0.3.5 has not been tested on Windows 10.
- **For local AI:** a graphics card with at least 6 GB of its own memory is needed for the smallest local models, and about 10 GB for the larger Gemma 4 12B, plus several GB of free disk space for the model. Luna suggests a model that fits your hardware and downloads it only after you confirm.
- **For cloud AI:** an internet connection and your own OpenAI or Gemini API key. This works on lighter hardware.
- **For web search:** your own key from Brave, Tavily or Mojeek (optional).

## Share feedback

This is an early beta, and your experience can help shape what comes next. New to testing Luna? Start with the **[Beta tester guide](TESTERS.md)** — it covers what to test, what to avoid, and how to write a useful report.

- In Luna: the **Send feedback** button in the side bar (also in **Settings → About Luna**)
- [Report an issue or request a feature](https://github.com/EinMM/lunaicore/issues)
- Email: [contact@lunaicore.com](mailto:contact@lunaicore.com)

## About this repository

This repository contains Luna’s public website and release files. It does not contain the source code for the Luna desktop application.

- **Website:** built from the `site/` folder of this repository and served from Cloudflare.

### Project status

Luna Beta 0.3.5 is available for Windows 11. Features and availability may change as development continues.

---
title: "Files and permissions"
description: "Luna works with files only in her workspace and in folders you allow, and asks you before she changes anything."
order: 5
group: "use"
verifiedFor: "0.3.3"
---
## What is the workspace?

The workspace is Luna's own folder: `Documents\Luna Workspace`, or the folder you choose. Luna creates, edits and deletes files there, always after your confirmation. Change it in Settings → Files & access → Workspace. A new folder must be empty; on Save the current content is copied to it, and the old folder is not deleted.

If you tick the Desktop shortcut option during setup, Luna creates a shortcut to your workspace folder. If you later move the workspace in Settings, Luna keeps your old folder, so the shortcut keeps opening the old one; delete it, or create a new one yourself.

## How do I let Luna use another folder?

1. Settings → Files & access → External folder access: On.
2. Add folder…, then tick Enabled.
3. Choose the permission:
   - **Read only**: read, list, search and copy from it, nothing else.
   - **Full access**: create, edit, delete, rename, copy and move, each after your confirmation.
4. Press Save.

When external access is off, Luna works only inside her workspace.

## What happens when Luna deletes a file?

Luna asks first. A deleted file or folder goes to the Windows Recycle Bin, where you can restore it. An allowed folder itself can never be deleted, renamed or moved.

## Which folders cannot be added?

A whole drive, your user folder and anything above it, Windows, Program Files, ProgramData, AppData, and Luna's own folders. A main folder such as Documents or Downloads cannot be the workspace itself; choose a subfolder.

## What can Luna do with files?

- List a folder, show a folder tree, and show file, folder and workspace information.
- Read files: text, Word, Excel and PDF (text only, no images; pictures are attached to a message instead).
- Search for files by name or by text inside them, and show recent, large or empty items.
- Create, write, rename, copy, move and delete files and folders, after your confirmation.
- Convert, for example Excel to Word, by reading a file and creating a new one. It cannot write PDF files or images.
- Open a document or a picture, or start Notepad, Calculator, Paint or Snipping Tool, only when you turn it on and say Yes each time. See below.

## Reading image pages

Luna uses the text recognition built into Windows, on your PC. It needs the text recognition feature for the language of the page. To add it, open Settings, then Time & language, then Language & region, add the language (Arabic or English) and keep Optical character recognition selected. Then open the PDF again. Tables, pages with columns and handwriting are not read reliably: check the result.

## Attaching files

Use Attach files in the message box, drag files into it, or paste files you copied in File Explorer. Luna reads text files (up to 512 KB) and Word, Excel and PDF documents (up to 20 MB each), and you can attach up to 10 files to one message. Pictures are attached separately, as pictures.

A file Luna can already read (in the workspace, or in an allowed folder while external access is on) is read where it is. Any other file, even on a network folder, is **copied** into the workspace first, into a folder named Attachments (one folder for each conversation), and Luna reads the copy. The original is never changed, moved or deleted, and nothing else in its folder is touched. If the original has the Windows download mark (the "downloaded from the internet" mark), the copy keeps it; Luna never adds one. A text file must be UTF-8.

Only attaching a file lets Luna read it from outside her folders. A path you type or paste as text does not, and Luna still cannot read it.

## Open a file

Luna can open a document or a picture for you, in the app Windows has chosen for that file type (for example a PDF in your PDF reader). This ability is **off until you turn it on**, in Settings → Files & access → Let Luna open files. While it is off, Luna does not offer it and cannot use it. It exists on Windows only.

Before anything opens, Luna asks you. The question names the file, its folder and the app that will open it, and you answer Yes or No. Your Yes works once, for that file as it was when you saw the question: if the file changes before it opens, Luna refuses and asks again. With the cloud AI the request can come from the cloud model instead of from you, and your Yes each time is the safeguard: nothing opens without it.

What Luna opens: documents (PDF, Word, Excel, PowerPoint, text, Markdown, CSV, RTF) and pictures (PNG, JPG, GIF, BMP, WebP), only in her workspace or in a folder you allowed.

What Luna never opens: programs, scripts and shortcuts, archives, audio and video, files outside the folders you allowed, and network paths.

Stop: while Luna works with tools, the Luna icon in the notification area says "Luna · working…", and its menu has Stop Luna. Stop, or the Stop button in the chat, ends the turn: nothing new starts, and a question waiting for your answer counts as No. A file that Luna has already handed to Windows cannot be called back, so it may still open.

Limits: at most three actions of this kind in one reply, one file opened every five seconds, and about a minute of work for one turn. When a limit is reached Luna says so; ask again in a moment.

Good to know:

- Luna does not scan the opened file and does not run it in a protected box. The app Windows chooses handles it, as if you had double-clicked it.

- A Word or RTF file copied without the Windows download mark may open without Windows Protected View.

- Luna judges a file by its last extension only: report.exe.pdf is a PDF by design, and report.pdf.exe is refused.

## Open a program

Luna can start one of a few Windows programs for you when you ask for it by name, for example "open Notepad". The program starts empty. This ability is **off until you turn it on**, in Settings → Files & access → Let Luna open programs from a fixed list. While it is off, Luna does not offer it and cannot use it. It exists on Windows only.

The list is fixed: Notepad, Calculator, Paint and Snipping Tool. Luna starts nothing else, and a name that is not on the list is refused.

Before anything starts, Luna asks you. The question names the program, its publisher and where it comes from (part of Windows, or a Microsoft Store app), and you answer Yes or No. Your Yes works once. With the cloud AI the request can come from the cloud model instead of from you, and your Yes each time is the safeguard: nothing starts without it.

Luna passes the program no file, no option and no web address. To open a file, ask Luna to open that file (see "Open a file"): Windows chooses the app for it.

What Luna never starts: a terminal, scripts, installers, system tools, any program outside the list, and anything that asks for administrator rights. Windows refuses those, and Luna never asks for them.

After Luna has read an attached file, a web page or an image in the same request, she will not start a program at all, even if you would say Yes. Ask again in a new message.

Stop: Stop Luna in the tray icon's menu, or the Stop button in the chat, ends the turn: nothing new starts, and a question waiting for your answer counts as No. A program that has already started cannot be called back.

Limits, shared with opening files: at most three actions of this kind in one reply, one start every five seconds, and about a minute of work for one turn. When a limit is reached Luna says so; ask again in a moment.

If a program is not installed on your PC, Luna tells you so.

For how Luna reads a web page from a link you write, see [Web search](/docs/desktop/web-search/). For the policy on files, see the [Privacy Policy](/legal/privacy/).
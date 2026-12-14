---
title: "Files and permissions"
description: "Luna works with files only in her workspace and in folders you allow, and asks you before she changes anything."
order: 5
group: "use"
verifiedFor: "0.3.5"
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
- Starting a program from your program list or opening a document or picture, after you enable the relevant setting and confirm each use. See below.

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
Luna can start a program from your program list when you ask for it by one of its names, for example "open Notepad". The program starts empty. This ability is **off until you turn it on**, in Settings → Programs and permissions → Let Luna open programs. While it is off, Luna does not offer it and cannot use it. It exists on Windows only.

Before anything starts, Luna asks you. The question names the program, its publisher (or says that it is unsigned) and where it is, and you answer Yes or No. Your Yes works once. With the cloud AI the request can come from the cloud model instead of from you, and your Yes each time is the safeguard: nothing starts without it.

Luna passes the program no file, no option and no web address. To open a file, ask Luna to open that file (see "Open a file"): Windows chooses the app for it.

What Luna never starts: a terminal, scripts, installers, system tools, any program outside the list, and anything that asks for administrator rights. Windows refuses those, and Luna never asks for them.

After Luna has read an attached file, a web page or an image in the same request, she will not start a program at all, even if you would say Yes. Ask again in a new message.

Stop: Stop Luna in the tray icon's menu, or the Stop button in the chat, ends the turn: nothing new starts, and a question waiting for your answer counts as No. A program that has already started cannot be called back.

Limits, shared with opening files: at most three actions of this kind in one reply, one start every five seconds, and about a minute of work for one turn. When a limit is reached Luna says so; ask again in a moment.

If a program is not installed on your PC, Luna tells you so.

## Your program list
Settings → Programs and permissions shows the programs Luna may open, 50 at most. It begins with Notepad, Calculator, Paint and Snipping Tool. You can turn a program off or remove it, and Restore built-in programs brings the Windows ones back. Luna looks for installed programs only when you press Scan installed programs. The list stays on your PC and is not sent to the AI model or the cloud. A name you type in a message travels with that message. Windows 10, and editions without these four programs, have not been checked.

## Adding a program
Choose Add a program…, then pick the program file or a shortcut to it. Luna shows what it found and saves nothing until you choose Add. It refuses: system and command tools, and programs that can run commands; installers, updaters and uninstallers; programs that run in a command window; files that are not programs; an unsigned program in a folder any program can write to, or one too large to check; a shortcut that passes options or does not point to a readable program file (Store app shortcuts usually do not); and a file already in the list.

## Scan installed programs
Settings → Programs and permissions → Scan installed programs shows what your Start-menu shortcuts point to, so you can choose. Only Start-menu shortcuts are read: apps from the Microsoft Store do not appear. The list comes first, then each program is checked; Stop checking leaves the rest unchecked. Search finds a program or product name. One that cannot be added is greyed with its reason, under Cannot be added. The scan runs only when you press the button, on your PC only; its list is never sent and is gone when you close the window.

## Add from the scan
Tick the programs you want: nothing is ticked for you, and only as many as your list has room for (50 at most). Add selected opens one review screen with each program's name to show, names to use, publisher and location. Nothing is saved before you press Add. Each program is checked again as it is added; one that changed or cannot be added stays with its reason. If a name is shared the screen says so, and neither program opens by it until you choose on your list. The screen then lists what was added.

## Changed and unsigned programs
A signed program updated by the same publisher keeps working, and Luna's question says it was updated. If the publisher or product changes, or the signature stops being valid, the program shows Needs approval: choose Review, compare Stored with There now, and Approve only if you expected the change. An unsigned program can be added only from a protected folder such as Program Files; Luna keeps a fingerprint of its file and asks for approval again if it changes. A program that is gone shows Program not found.

## Program names
Names are the words you say to open a program, up to six each. Choose Names to change them. One word cannot mix two alphabets. If two programs answer to one name, Luna opens neither until you choose Open this one for that name. New names work from the next message. **If Luna already refused that name, start a new conversation.**

## A damaged list
If the list file is damaged or was changed outside Luna, Luna does not use it and the page says so. Choose Restore the last good copy, or Start a new list: it holds the Windows programs only, and the damaged file is kept aside.

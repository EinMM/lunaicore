<!-- luna-doc-version: 2026-12-14 -->
# Privacy Policy · سياسة الخصوصية

[English](#english) · [العربية](#arabic)

<a id="english"></a>

## English

**Applies to:** Luna AI Desktop Assistant for Windows, Beta 0.1 and later · **Effective:** 14 December 2026

### The short version

- Luna has **no account, no ads, no telemetry and no analytics**. The developer does **not** receive your conversations, files, memories or usage data.
- Your data is stored **on your PC**.
- Data leaves your PC only when **you** use a cloud feature, search the web or have Luna read a web page, or when Luna checks for updates or downloads a component you asked for. Each case is listed below.

### 1. What stays on your PC

| Data | Where |
|---|---|
| Conversations, memories, "About you", the knowledge store (`luna_data.db`), settings, your program list, logs, and a small record of which version of these documents you accepted (version dates, acceptance day, Luna version) | `%LOCALAPPDATA%\EinMM\LunaAI\data` |
| Luna Engine and the AI models you download | `%LOCALAPPDATA%\EinMM\LunaAI` |
| Your workspace files | `Documents\Luna Workspace`, or the folder you choose |
| Cloud API keys and web search keys | Windows Credential Manager (never written to a file) |

Luna reads or changes your files **only in the folders you allow**, with the permission you set for each folder (read only or full access), and asks you to confirm every file operation.

Luna can also, if you turn each ability on in Settings, open a document or picture in the app Windows has chosen for that file type (only a file in your workspace or in a folder you allow), or start a program from your program list. The list begins with four Windows programs (Notepad, Calculator, Paint and Snipping Tool); you can remove them, and add programs that you choose yourself. Both abilities are off until you turn them on, and Luna asks you before each use. Luna does not read the file it opens and does not observe a program it starts: it learns only whether the start worked. It passes a program no file and no option. Luna looks for installed programs only when you press Scan installed programs. It then reads the shortcuts in your Start menu, and the program files they point to, on your PC only, and shows you what it found so that you can choose. It starts and changes nothing and sends nothing. What it found is not saved: it is gone when you close that window. Only the programs you add are kept in your program list. Luna does not look for programs at any other time. Once Luna hands a file or a program to Windows, Windows and that app handle it, and Luna cannot call it back.

Your program list stays on your PC, in Luna's data folder, with a safety copy. For a program you add it holds the names you gave it, the location of its file (and of its shortcut, if it was added from one), and what Luna uses to recognise it again: publisher, product name, file size and time, and for an unsigned program a fingerprint of the file. Luna checks signatures with Windows on your PC, without going online. The list is not sent to the AI model or to any server. A program name that you type in a message travels with that message, like any other text. When you choose a file in the Windows file window, Windows may remember it in its own Recent items and last-used folder; Luna cannot prevent that.

In **Local** mode, AI processing runs on your PC. Luna Engine only accepts connections from your own computer (`127.0.0.1`).

Luna keeps a few technical log files on your PC to help solve problems. Some of them may contain parts of your messages. They are never sent anywhere automatically. The activity log, one of these files, records which tools ran: for opening a file it keeps only the file's name and type, never its folder, and for starting a program only an internal code: for the four Windows programs it is a fixed short code, and for a program you added it is a random code, never its name or folder. The diagnostic report does not include it.

### 2. What is sent to a cloud AI provider, and when

Luna can use **Google Gemini** or **OpenAI** with **your own API key**. Data is sent to the provider you chose only when:

- you use **Cloud** mode or **Hybrid** mode, or
- you send a single message to the cloud yourself (☁️), or
- you use **web search** (🔎).

What is sent: your message and the conversation context needed to answer it. Memories, "About you" and documents are sent **only if you turn on** the matching options in Settings. With the 🔎 web search, the provider's search service receives your question, plus your last two messages unless you choose "the question only" in Settings.

In an ordinary message that goes to a cloud provider, Luna also sends its own instructions to the model, the current date and time with your time difference from UTC (not the name of your time zone), and a list of Luna's tools with a short description of each, including the tools that open a file or start a program if you turned them on, so that the model can ask to use one. What you type is sent as written, including any file path in it.

Only after you allow tools for that conversation does Luna also send the names of the folders you allowed outside your workspace (names only, not their paths), and each tool request with its result. A request holds what the model wrote, as written, including any file name or path. The result of opening a file is the file's name without its folder, the result of starting a program says only that it started, and a refusal is a short reason: none of these holds a path. The results of other tools, such as searching your files outside the workspace, can hold full paths.

A request to open a file or start a program can come from the cloud model. Luna still asks you each time, and nothing opens or starts without your Yes. Quick Ask, messages sent with pictures, and the 🧠 and 🔎 buttons use no tools and send none of these tool details.

- **Pictures** you attach are sent only when you send a message with pictures through the cloud (Send in **Cloud** mode, or ☁️) **and** have allowed it for that conversation. The question is answered No unless you choose to allow it, and you can withdraw the permission at any time. At most 3 pictures, only those of that message, and only to a cloud model Luna knows can read images; the message is answered with text only, without tools. Luna cannot check a picture for secrets. The provider handles pictures under its own data terms. Private conversations never send pictures. With a model on your PC, pictures stay on your PC. Quick Ask never sends pictures.
- **Private conversations 🔒 are never sent to the cloud.**
- In Hybrid mode, messages Luna detects as sensitive stay on your PC. This detection helps, but it may not catch everything. Starting with version 0.3.3, when Luna answers on your PC and uses one of its tools, that turn is marked to stay on your PC, whether or not a cloud provider is set up at the time, including a turn that ends in an error or that you stop: it is left out of any later message to the cloud, apart from the newest message you choose to send yourself. Conversations saved by an earlier version may hold local tool turns that are not marked.
- **Quick Ask:** when the cloud is the engine you chose, Quick Ask sends **only the question you type** to your provider. It never sends attachments, pictures, screen captures, PDF summaries, web pages, memories or "About you", and it uses no tools. In Hybrid mode Quick Ask answers on your PC; it goes to the cloud only if you press **Redo with the cloud** under an answer. Luna checks the question for secrets first and does not send it if it finds one. The private lock stops Quick Ask from sending anything to the cloud. If you reached your monthly cap, Quick Ask asks you before sending.

The provider processes this data under **its own terms and privacy policy**, through your account with them, and may charge you for it. Luna shows approximate costs, but your provider's bill is what counts. See [Gemini API terms](https://ai.google.dev/gemini-api/terms) and [OpenAI policies](https://openai.com/policies/).

### 3. Web search and reading web pages

Luna can search the web, and can read a web page whose link you wrote. Neither works in a **private conversation 🔒**, and searching works only after you add a search key yourself.

**What is sent, to whom, and when**

- **A search phrase** goes to the search service you chose in Settings (Brave Search, Tavily or Mojeek), together with your key for that service, your IP address, and Luna's name and version. The developer receives nothing.
- It is sent only after Luna's checks. Luna refuses a phrase that looks like a secret (a password or key, for example), a local address, or text from an attached file, and searches at most 3 times for one message. With the Web setting on "Ask first" you also see the phrase and press Search before it is sent. With "Allowed", Luna still asks when your message looks sensitive, after she read a web page in the same message, when the phrase resembles text from a file she read, and for a second search in the same message.
- **Trying other services (off by default):** if you turn it on, then only after a service fails, Luna may send the same phrase to your other search services that have their own saved key. The preview names every service that may receive it.
- Each service handles the phrase under **its own privacy policy**, which Luna cannot change. Luna cannot promise that a service does not store the phrase. Settings shows a short note for each service, taken from the service's own pages, with a link to its policy.
- **A web page you point to:** Luna requests that page from its own site, which can see your IP address and the address you wrote. Luna reads one page as text and does not open the links inside it.

**What is kept, and where**

- **Search keys:** in Windows Credential Manager, one per service. They are never written to a file, to the settings, to the activity log or to a feedback message.
- **Results** (titles, links and snippets) are treated as untrusted text: information, not instructions. Luna keeps them in memory while the chat is open and does not save them: a saved chat keeps only one line with your search phrase. Luna does not remove results after a set time; it stops keeping them when you close the chat's tab or quit Luna.
- **The model** receives the results for the message that searched. For later messages it sees only that one line. If the cloud AI answers and you allowed tools, the results are sent to your cloud provider as part of the conversation (section 2).
- **The answer** Luna writes is saved like any other reply, and may repeat what the results said.
- **Sources** shown under an answer are kept in memory while the chat is open in its tab, are not saved, and are never given to a model. Luna no longer keeps them after you close the tab or quit Luna, and a chat opened from Chat History shows none. Switching to another chat does not remove them while the tab stays open. When you click a source, Luna shows the full link and asks before your browser opens it; the activity log then records the site name only.
- **The activity log** records a search by the search service's address only, never the phrase, the results or a link. The diagnostic report holds no conversations. Other technical logs may hold parts of your messages (section 1).
- **The 🔎 button works differently:** it sends your question, and by default your last two messages (you can choose the question only in Settings), to your cloud provider's web search, and its sources (title, link and site) are saved inside the chat on your PC.

### 4. Connections Luna makes for updates and downloads

| Purpose | Service | What is sent |
|---|---|---|
| Update check (at most once a day at startup; can be turned off in Settings → General) | `raw.githubusercontent.com` (GitHub) | Only Luna's version (`User-Agent: Luna/<version>`). No identifiers. |
| Downloading an update you approved | `github.com` (EinMM/lunaicore releases) | A normal file download |
| Downloading Luna Engine | `github.com` (llama.cpp releases) | A normal file download |
| Downloading AI models you choose | `huggingface.co` (Hugging Face) | A normal file download |

As with any download, these services can see your IP address. They handle it under their own privacy policies.

### 5. Feedback and bug reports

"Send feedback" lets you write a message and choose how to send it. Luna itself sends nothing: you see the text first, and you decide what to do with it.

- **Send by email:** Luna asks Windows to open your mail program with a prepared message to the project's contact address. The message contains what you typed plus three technical details: Luna's version, your Windows version and the engine you use. Luna adds nothing else: no file paths, no user name, no conversations, no memories and no keys (text that looks like an API key is replaced before the message is prepared). Nothing is sent until you press send in your mail program. If the message is too long for your mail program, Luna leaves out some of the technical details or, if your text alone is too long, copies the full message to your clipboard so you can paste it yourself. If no mail program opens, Luna copies the message to your clipboard as well.
- **Copy message:** places the same text on your clipboard, nothing more.
- **Open on GitHub:** opens **your browser** on a GitHub form with the same three details filled in. You can change the text there before submitting.

**GitHub issues are public.** Don't include personal data, keys or private files. Report security or privacy problems privately, as explained in [SECURITY.md](SECURITY.md).

### 6. Deleting your data

- **Uninstall:** Luna's uninstaller asks whether to remove your data, your downloaded models and engine, and your saved API keys. All three boxes are unchecked by default. Your workspace folder is never deleted. A silent uninstall never removes your data, models or keys.
- **Desktop shortcut:** if you ticked the option during setup, Luna creates one ordinary shortcut file to your workspace folder on your Desktop. Luna keeps no record of it and the uninstaller leaves it; delete it like any other file.
- **API keys:** delete them in Luna's settings (Model & engine), by ticking the API keys box in the uninstaller, or from Windows Credential Manager. The uninstaller box removes only the keys of the Windows user running it, and it does not cancel the keys at Google or OpenAI: to cancel a key, revoke it in the provider's dashboard.
- **Web search keys:** remove each one in Settings → Data & privacy → Web search → Remove key, by ticking the API keys box in the uninstaller, or from Windows Credential Manager. This does not cancel a key at the search service: revoke it in the service's dashboard.
- Data you sent to a cloud provider is managed in your account with that provider.

### 7. Children

Luna is not intended for children under 13.

### 8. Changes

If this policy changes, the new version will be published here with a new date. Important changes will also be mentioned in the release notes. This policy is written in Arabic and English; if the two versions differ, the **Arabic** version prevails.

### 9. Contact

Hussain (EinMM) · [contact@lunaicore.com](mailto:contact@lunaicore.com)

---

<a id="arabic"></a>

<div dir="rtl">

## العربية

**ينطبق على:** Luna AI Desktop Assistant لنظام Windows، الإصدار التجريبي 0.1 وما بعده · **سارية اعتبارًا من:** 14 ديسمبر 2026

### باختصار

- لا تحتوي لونا على **حساب أو إعلانات أو تتبّع أو إحصاءات استخدام**. ولا يستلم المطوّر محادثاتك أو ملفاتك أو ذكرياتك أو بيانات استخدامك.
- تُحفظ بياناتك **على جهازك**.
- لا تخرج البيانات من جهازك إلا عندما **تستخدم أنت** ميزة سحابية، أو تبحث في الويب، أو تطلب من لونا قراءة صفحة ويب، أو عندما تفحص لونا وجود تحديث، أو تنزّل مكوّنًا طلبته. وكل حالة موضّحة أدناه.

### 1. ما يبقى على جهازك

| البيانات | المكان |
|---|---|
| المحادثات، والذكريات، ومعلومات «عنك»، ومخزن المعرفة (`luna_data.db`)، والإعدادات، وقائمة برامجك، والسجلات، وسجل صغير بنسخة هذه الوثائق التي وافقت عليها (تواريخ النسخ، ويوم الموافقة، وإصدار لونا) | `%LOCALAPPDATA%\EinMM\LunaAI\data` |
| محرّك لونا ونماذج الذكاء الاصطناعي التي تنزّلها | `%LOCALAPPDATA%\EinMM\LunaAI` |
| ملفات مجلد العمل | `Documents\Luna Workspace` أو المجلد الذي تختاره |
| مفاتيح API للخدمات السحابية ومفاتيح البحث في الويب | مدير بيانات الاعتماد في Windows (ولا تُكتب في أي ملف) |

لا تقرأ لونا ملفاتك أو تعدّلها **إلا في المجلدات التي تسمح بها**، وبالصلاحية التي تحددها لكل مجلد (قراءة فقط أو وصول كامل)، وتطلب تأكيدك قبل كل عملية على الملفات.

وتستطيع لونا أيضًا، إذا فُعِّلت كل قدرة من الإعدادات، فتح مستند أو صورة بالتطبيق الذي اختاره Windows لنوع ذلك الملف (ولا تفتح إلا ملفًا في مساحة العمل أو في مجلد مسموح به)، أو تشغيل برنامج من قائمة برامجك. وتبدأ القائمة بأربعة برامج من Windows (المفكرة والآلة الحاسبة والرسام وأداة القطع)، ويمكن إزالة أي منها وإضافة برامج تختارها بنفسك. وكلتا القدرتين مغلقتان حتى تفعّلهما، وتسألك لونا قبل كل استخدام. ولا تقرأ لونا الملف الذي تفتحه، ولا تراقب البرنامج الذي تشغّله: كل ما تعرفه هو هل بدأ أم لا. ولا تمرّر إلى البرنامج أي ملف ولا أي خيار. ولا تبحث لونا عن البرامج المثبّتة إلا حين تضغط «مسح البرامج المثبّتة». عندها تقرأ اختصارات قائمة «ابدأ» وملفات البرامج التي تشير إليها، على جهازك فقط، وتعرض عليك ما وجدته لتختار منه. ولا تشغّل شيئًا ولا تغيّره ولا ترسل شيئًا. ولا يُحفظ ما وجدته: يزول حين تغلق تلك النافذة. ولا يُحفظ منه إلا ما تضيفه، في قائمة برامجك. ولا تبحث لونا عن البرامج في أي وقت آخر. وبعد أن تسلّم لونا الملف أو البرنامج إلى Windows يتولى Windows والتطبيق أمره، ولا تستطيع لونا استرجاعه.

تبقى قائمة برامجك على جهازك، في مجلد بيانات لونا، مع نسخة احتياطية. وهي تحفظ للبرنامج المضاف: الأسماء المعطاة له، وموضع ملفه (وموضع اختصاره إن أُضيف من اختصار)، وما تتعرف به لونا عليه من جديد: الناشر واسم المنتج وحجم الملف وتاريخه، وبصمة الملف إن كان البرنامج غير موقَّع. وتتحقق لونا من التوقيع بوساطة Windows على جهازك، دون اتصال بالإنترنت. ولا تُرسل القائمة إلى نموذج الذكاء الاصطناعي ولا إلى أي خادم. أما اسم البرنامج الذي يُكتب في رسالة فيُرسل مع الرسالة كأي نص آخر. وعند اختيار ملف في نافذة الملفات في Windows قد يحتفظ Windows به في «العناصر الأخيرة» وفي آخر مجلد استُخدم، ولا تستطيع لونا منع ذلك.

في الوضع **المحلي** تتم المعالجة على جهازك، ولا يقبل محرّك لونا الاتصال إلا من جهازك نفسه (`127.0.0.1`).

تحتفظ لونا ببعض السجلات التقنية على جهازك للمساعدة في حل المشكلات، وقد يحتوي بعضها على أجزاء من رسائلك. ولا تُرسل هذه السجلات إلى أي جهة تلقائيًا. ويسجّل سجل النشاط، وهو أحد هذه الملفات، الأدوات التي شُغّلت: فعند فتح ملف لا يحفظ إلا اسمه ونوعه دون مجلده، وعند تشغيل برنامج لا يحفظ إلا رمزًا داخليًا: للبرامج الأربعة من Windows رمز ثابت قصير، وللبرنامج المضاف رمز عشوائي، ولا يكون الرمز اسم البرنامج ولا مجلده أبدًا. ولا يتضمنه تقرير التشخيص.

### 2. ما يُرسل إلى مزوّد الذكاء الاصطناعي السحابي، ومتى

تستطيع لونا استخدام **Google Gemini** أو **OpenAI** بـ**مفتاح API الخاص بك**. ولا تُرسل البيانات إلى المزوّد الذي اخترته إلا عندما:

- تستخدم الوضع **السحابي** أو الوضع **الهجين**، أو
- ترسل رسالة واحدة إلى السحابة بنفسك (☁️)، أو
- تستخدم **البحث في الإنترنت** (🔎).

ما يُرسل: رسالتك وسياق المحادثة اللازم للإجابة عنها. أما الذكريات ومعلومات «عنك» والمستندات فلا تُرسل **إلا إذا فعّلت** الخيار الخاص بكل منها في الإعدادات. وعند البحث في الإنترنت بزر 🔎 تستلم خدمة البحث لدى المزوّد سؤالك، ومعه آخر رسالتين ما لم تختر «السؤال فقط» في الإعدادات.

وفي الرسالة العادية التي تذهب إلى مزوّد سحابي ترسل لونا أيضًا تعليماتها الخاصة إلى النموذج، والتاريخ والوقت الحاليين مع فرق توقيتك عن UTC (دون اسم منطقتك الزمنية)، وقائمة بأدوات لونا مع وصف قصير لكل أداة، ومنها أداتا فتح ملف وتشغيل برنامج إن فعّلتَهما، ليستطيع النموذج طلب استخدام إحداها. وما تكتبه أنت يُرسل كما هو، بما فيه أي مسار ملف.

ولا تُرسل أسماء المجلدات التي سمحتَ بها خارج مساحة العمل (الأسماء فقط دون مساراتها)، ولا طلبات الأدوات ونتائجها، إلا بعد أن تسمح بالأدوات في تلك المحادثة. ويحوي الطلب ما كتبه النموذج كما هو، بما فيه أي اسم ملف أو مسار. ونتيجة فتح الملف هي اسمه دون مجلده، ونتيجة تشغيل البرنامج تقول فقط إنه بدأ، والرفض يأتي بسبب قصير، ولا تحوي أي منها مسارًا. أما نتائج أدوات أخرى، مثل البحث في ملفاتك خارج مساحة العمل، فقد تحوي مسارات كاملة.

وقد يأتي طلب فتح ملف أو تشغيل برنامج من النموذج السحابي، وتسألك لونا عنه في كل مرة، ولا يُفتح شيء ولا يبدأ برنامج دون موافقتك. أما السؤال السريع، والرسائل المرسلة مع صور، وزرّا 🧠 و🔎، فلا تستخدم أدوات ولا ترسل شيئًا من تفاصيل الأدوات هذه.

- **الصور** التي ترفقها لا تُرسل إلا عندما ترسل رسالة فيها صور عبر السحابة (زر الإرسال في الوضع **السحابي**، أو ☁️)، **وبعد** أن تسمح بذلك في تلك المحادثة. وجواب السؤال «لا» ما لم تسمح بنفسك، ويمكنك سحب الإذن في أي وقت. وحدّها ثلاث صور، ولا تُرسل إلا صور تلك الرسالة، ولا تُرسل إلا إلى نموذج سحابي تعرف لونا أنه يقرأ الصور؛ ويُجاب عن الرسالة بالنص دون استخدام الأدوات. ولا تستطيع لونا فحص الصورة بحثًا عن بيانات سرية. ويعالج المزوّد الصور وفق شروطه الخاصة بالبيانات. والمحادثات الخاصة لا ترسل الصور أبدًا. ومع نموذج على جهازك تبقى الصور على جهازك. ولا يرسل السؤال السريع الصور أبدًا.
- **المحادثات الخاصة 🔒 لا تُرسل إلى السحابة أبدًا.**
- في الوضع الهجين، تبقى الرسائل التي تكتشف لونا أنها حساسة على جهازك. وهذا الاكتشاف يساعد، لكنه قد لا يلتقط كل شيء. ابتداءً من الإصدار 0.3.3، إذا أجابت لونا على جهازك واستخدمت إحدى أدواتها، يُعلَّم ذلك الدور بأنه يبقى على جهازك، سواء كان هناك مزوّد سحابي معدّ وقتها أم لا، بما فيه الدور الذي انتهى بخطأ أو أوقفتَه: فلا يدخل في أي رسالة لاحقة تُرسل إلى السحابة، عدا أحدث رسالة تقرر أنت إرسالها بنفسك. وقد تحوي المحادثات المحفوظة بإصدار أقدم أدوارًا محلية استخدمت أدوات ولم تُعلَّم.
- **السؤال السريع:** عندما تكون السحابة هي المحرّك الذي اخترته، يرسل السؤال السريع **السؤال الذي تكتبه فقط** إلى مزوّدك. ولا يرسل المرفقات ولا الصور ولا لقطات الشاشة ولا ملخصات PDF ولا صفحات الويب ولا الذكريات ولا معلومات «عنك»، ولا يستخدم الأدوات. وفي الوضع الهجين يجيب السؤال السريع على جهازك، ولا يذهب إلى السحابة إلا إذا ضغطت **أعد بالسحابة** تحت إجابة. وتفحص لونا السؤال بحثًا عن البيانات السرية قبل الإرسال، ولا ترسله إن وجدتها. ويمنع القفل الخاص السؤال السريع من إرسال أي شيء إلى السحابة. وإذا بلغت سقفك الشهري سألتك لونا قبل الإرسال.

يعالج المزوّد هذه البيانات وفق **شروطه وسياسة الخصوصية الخاصة به**، ومن خلال حسابك لديه، وقد يحتسب عليك تكلفة ذلك. تعرض لونا تكلفة تقريبية، لكن العبرة بفاتورة المزوّد. راجع [شروط Gemini API](https://ai.google.dev/gemini-api/terms) و[سياسات OpenAI](https://openai.com/policies/).

### 3. البحث في الويب وقراءة صفحات الويب

تستطيع لونا البحث في الويب، وقراءة صفحة ويب كتبتَ رابطها. ولا يعمل أي منهما في **المحادثة الخاصة 🔒**، ولا يعمل البحث إلا بعد أن تضيف مفتاح بحث بنفسك.

**ما يُرسل، ولمن، ومتى**

- **عبارة البحث** تذهب إلى خدمة البحث التي اخترتها في الإعدادات (Brave Search أو Tavily أو Mojeek)، ومعها مفتاحك لتلك الخدمة وعنوان IP الخاص بك واسم لونا ورقم إصدارها. ولا يستلم المطوّر شيئًا.
- ولا تُرسل العبارة إلا بعد فحوص لونا. ترفض لونا عبارة تبدو سرًّا (مثل كلمة مرور أو مفتاح)، أو عنوانًا محليًا، أو نصًّا من ملف مرفق، وتبحث 3 مرات كحدّ أقصى لكل رسالة. ومع إعداد الويب «اسأل أولًا» ترى العبارة وتضغط «ابحث» قبل إرسالها. ومع «مسموح» تسألك لونا مع ذلك عندما تبدو رسالتك حساسة، أو بعد قراءتها صفحة ويب في الرسالة نفسها، أو حين تشبه العبارة نصًّا من ملف قرأته، أو في بحث ثانٍ للرسالة نفسها.
- **تجربة الخدمات الأخرى (معطّلة افتراضيًا):** إن فعّلتها، فبعد تعذّر الرد من إحدى الخدمات فقط قد ترسل لونا العبارة نفسها إلى خدمات البحث الأخرى التي لها مفتاح محفوظ. وتسمّي المعاينة كل خدمة قد تستلمها.
- تعالج كل خدمة العبارة وفق **سياسة الخصوصية الخاصة بها**، ولا تستطيع لونا تغييرها. ولا تعدك لونا بأن الخدمة لا تخزّن العبارة. وتعرض الإعدادات ملاحظة قصيرة عن كل خدمة، مأخوذة من صفحات الخدمة نفسها، مع رابط سياستها.
- **صفحة ويب تحدّدها أنت:** تطلب لونا تلك الصفحة من موقعها، ويستطيع الموقع رؤية عنوان IP الخاص بك والعنوان الذي كتبته. وتقرأ لونا صفحة واحدة كنص، ولا تفتح الروابط التي بداخلها.

**ما يُحفظ، وأين**

- **مفاتيح البحث:** في مدير بيانات الاعتماد في Windows، مفتاح لكل خدمة. ولا تُكتب في ملف، ولا في الإعدادات، ولا في سجل النشاط، ولا في رسالة ملاحظات.
- **النتائج** (العناوين والروابط والمقتطفات) نص غير موثوق: معلومات لا أوامر. وتبقيها لونا في الذاكرة ما دامت المحادثة مفتوحة، ولا تحفظها: تحتفظ المحادثة المحفوظة بسطر واحد فيه عبارة بحثك. ولا تحذف لونا النتائج بعد مدة محددة؛ بل تتوقف عن الاحتفاظ بها عند إغلاق تبويب المحادثة أو الخروج من لونا.
- **النموذج** يتلقى النتائج للرسالة التي بحثت فيها، ويرى في الرسائل اللاحقة ذلك السطر الواحد فقط. وإذا أجاب الذكاء السحابي وكنت قد سمحت بالأدوات، فالنتائج جزء من المحادثة التي تُرسل إلى مزودك السحابي (القسم 2).
- **الجواب** الذي تكتبه لونا يُحفظ كأي رد، وقد يكرر ما قالته النتائج.
- **المصادر** المعروضة تحت الجواب تبقى في الذاكرة ما دامت المحادثة مفتوحة في تبويبها، ولا تُحفظ، ولا تُعطى لأي نموذج. ولا تحتفظ بها لونا بعد إغلاق التبويب أو الخروج من لونا، ولا يظهر مربع المصادر في محادثة تُفتح من «سجل المحادثات». والانتقال إلى محادثة أخرى لا يزيلها ما دام التبويب مفتوحًا. وعند الضغط على مصدر تعرض لونا الرابط الكامل وتسألك قبل أن يفتحه متصفحك، ثم يسجّل سجل النشاط اسم الموقع فقط.
- **سجل النشاط** يسجّل البحث بعنوان خدمة البحث فقط، لا العبارة ولا النتائج ولا الروابط. ولا يتضمن تقرير التشخيص أي محادثات. وقد تحتوي سجلات تقنية أخرى على أجزاء من رسائلك (القسم 1).
- **زر 🔎 يعمل بشكل مختلف:** يرسل سؤالك، ومعه آخر رسالتين افتراضيًا (يمكنك اختيار السؤال وحده في الإعدادات)، إلى البحث في الويب لدى مزودك السحابي، وتُحفظ مصادره (العنوان والرابط والموقع) داخل المحادثة على جهازك.

### 4. اتصالات لونا للتحديثات والتنزيلات

| الغرض | الخدمة | ما يُرسل |
|---|---|---|
| فحص التحديثات (مرة واحدة يوميًا على الأكثر عند التشغيل، ويمكن إيقافه من الإعدادات ← عام) | `raw.githubusercontent.com` (GitHub) | رقم إصدار لونا فقط (`User-Agent: Luna/<version>`)، دون أي معرّفات |
| تنزيل تحديث وافقت عليه | `github.com` (إصدارات EinMM/lunaicore) | تنزيل ملف عادي |
| تنزيل محرّك لونا | `github.com` (إصدارات llama.cpp) | تنزيل ملف عادي |
| تنزيل نماذج الذكاء الاصطناعي التي تختارها | `huggingface.co` (Hugging Face) | تنزيل ملف عادي |

وكما في أي تنزيل، تستطيع هذه الخدمات رؤية عنوان IP الخاص بك، وتتعامل معه وفق سياسات الخصوصية الخاصة بها.

### 5. الملاحظات والإبلاغ عن المشكلات

يتيح لك زر «إرسال ملاحظات» كتابة رسالة واختيار طريقة إرسالها. ولا ترسل لونا نفسها أي شيء: ترى النص أولًا، وأنت من يقرر ما يفعله به.

- **إرسال بالبريد:** تطلب لونا من Windows فتح برنامج البريد لديك برسالة معدّة سلفًا إلى عنوان التواصل الرسمي للمشروع. تتضمن الرسالة ما كتبته، إضافةً إلى ثلاث معلومات تقنية: إصدار لونا، وإصدار Windows، والمحرّك الذي تستخدمه. ولا تضيف لونا شيئًا غير ذلك: لا مسارات ملفات، ولا اسم المستخدم، ولا محادثات، ولا ذكريات، ولا مفاتيح (يُستبدل أي نص يشبه مفتاح API قبل تجهيز الرسالة). ولا يُرسل شيء حتى تضغط أنت على الإرسال في برنامج البريد. وإذا كانت الرسالة أطول مما يحتمله برنامج البريد، تحذف لونا بعض المعلومات التقنية، أو تنسخ الرسالة كاملة إلى الحافظة لتلصقها بنفسك إذا كان نصك وحده أطول من ذلك. وإذا لم يُفتح أي برنامج بريد، تنسخ لونا الرسالة إلى الحافظة أيضًا.
- **نسخ الرسالة:** يضع النص نفسه في الحافظة فقط.
- **فتح على GitHub:** يفتح **متصفحك** على نموذج في GitHub عُبّئت فيه المعلومات التقنية الثلاث نفسها، ويمكنك تعديل النص هناك قبل الإرسال.

**البلاغات في GitHub عامة.** لا تضع فيها بيانات شخصية أو مفاتيح أو ملفات خاصة. وأبلغ عن المشكلات الأمنية أو مشكلات الخصوصية بشكل خاص، كما هو موضّح في [SECURITY.md](SECURITY.md).

### 6. حذف بياناتك

- **إلغاء التثبيت:** يسألك برنامج إلغاء التثبيت عن حذف بياناتك، وعن حذف النماذج والمحرّك اللذين نزّلتهما، وعن حذف مفاتيح API المحفوظة، والخيارات الثلاثة غير محددة افتراضيًا. ولا يُحذف مجلد العمل أبدًا. ولا يحذف إلغاء التثبيت الصامت بياناتك ولا النماذج ولا المفاتيح أبدًا.
- **اختصار سطح المكتب:** إذا حدّدت هذا الخيار أثناء الإعداد، تنشئ لونا ملف اختصار عاديًا واحدًا لمجلد العمل على سطح المكتب. ولا تحتفظ لونا بأي سجل عنه، ويتركه برنامج إلغاء التثبيت؛ احذفه كما تحذف أي ملف آخر.
- **مفاتيح API:** احذفها من إعدادات لونا (النموذج والمحرّك)، أو بتحديد خيار المفاتيح في برنامج إلغاء التثبيت، أو من مدير بيانات الاعتماد في Windows. ويحذف خيار برنامج إلغاء التثبيت مفاتيح مستخدم Windows الذي يشغّله فقط، ولا يُلغي المفاتيح لدى Google أو OpenAI: لإلغاء مفتاح، ألغِه من لوحة تحكم المزوّد.
- **مفاتيح البحث في الويب:** أزل كل مفتاح من «الإعدادات ← البيانات والخصوصية ← البحث في الويب ← إزالة المفتاح»، أو بتحديد خيار المفاتيح في برنامج إلغاء التثبيت، أو من مدير بيانات الاعتماد في Windows. وهذا لا يُلغي المفتاح لدى خدمة البحث: لإلغائه، ألغِه من لوحة تحكم الخدمة.
- البيانات التي أرسلتها إلى مزوّد سحابي تُدار من خلال حسابك لدى ذلك المزوّد.

### 7. الأطفال

لونا غير موجّهة للأطفال دون 13 عامًا.

### 8. التغييرات

إذا تغيّرت هذه السياسة، تُنشر النسخة الجديدة هنا بتاريخ جديد، وتُذكر التغييرات المهمة أيضًا في ملاحظات الإصدار. وهذه السياسة محرّرة باللغتين العربية والإنجليزية، وعند الاختلاف بينهما **يُعتمد النص العربي**.

### 9. التواصل

حسين (EinMM) · [contact@lunaicore.com](mailto:contact@lunaicore.com)

</div>

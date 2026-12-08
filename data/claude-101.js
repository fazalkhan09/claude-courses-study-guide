window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "claude-101",
  title: "Claude 101",
  level: "Beginner",
  order: 2,
  summary: "Claude 101 teaches you how to use Claude for everyday work: how to talk to it, how to get better results, and how to use its main features such as projects, artifacts, skills, connectors and Research. It is for beginners who want a practical start with Claude.ai and a map of the other places where Claude can help.",
  modules: [
    {
      id: "meet-claude",
      title: "Meet Claude",
      lessons: [
        {
          title: "What is Claude?",
          source: "01-what-is-claude.md",
          html: "<p>Claude is an AI assistant for work and life. The course says it is <strong>more than a chatbot</strong>: think of it as a <em>thinking partner</em> that helps you work through hard problems, not only answer simple questions.</p><h4>How Claude is guided</h4><p>Claude is trained with a set of principles. This approach is called <strong>Constitutional AI</strong>. The goal is that Claude avoids toxic or discriminatory output, does not help with illegal or unethical activity, and behaves as a safe and helpful system.</p><p>Claude is also <strong>steerable</strong>. You can tell it what tone, personality and behaviour you want, so you get the result you need with less effort.</p><h4>What Claude is good at</h4><ul><li><strong>Writing</strong>: emails, posts, reports. You can work on tone and structure together.</li><li><strong>Research and analysis</strong>: you can upload documents. Claude has a large context window (200K+ tokens, about 500 pages), so it can consider a lot of material in one chat.</li><li><strong>Coding</strong>: writing, debugging and explaining code.</li><li><strong>Problem-solving</strong>: Claude can answer fast, or use <em>Thinking</em> to work step by step before answering.</li><li><strong>Learning</strong>: Learning mode guides your reasoning instead of just giving the answer.</li></ul><h4>Where you can use Claude</h4><p>Claude apps work on web, desktop and mobile, on all plan types. When you are signed in, your conversations, projects, memory and preferences sync across devices. This course focuses on <strong>Claude.ai</strong>. Other ways to use the same intelligence include Claude Code (for developers), Claude Tag (in Slack), Claude Design (interactive prototypes) and Claude for Microsoft 365 (Excel, PowerPoint, Word, Outlook).</p><p><em>Example:</em> a search box can tell you a fact. Claude is more useful when you paste a messy customer email and ask, “Help me work out what this person really wants before I reply.”</p>",
          keyPoints: [
            "Claude is an AI assistant and thinking partner, not just a chatbot.",
            "Constitutional AI means Claude is trained on principles to be safe and helpful.",
            "Claude is steerable: you can direct its tone, personality and behaviour.",
            "Claude works on web, desktop and mobile, and your work syncs across devices."
          ]
        },
        {
          title: "Your first conversation with Claude",
          source: "02-your-first-conversation-with-claude.md",
          html: "<p>Every conversation starts with a <strong>prompt</strong>: the message you type. Talk to Claude the way you would talk to a coworker: naturally, briefly and clearly.</p><h4>Three parts of a good prompt</h4><ol><li><strong>Setting the stage</strong>: who you are, your goal, and any background Claude should know.</li><li><strong>Defining the task</strong>: the action you want (write, analyze, build, research...).</li><li><strong>Specifying rules</strong>: style, tone, format, length, and examples of what you want.</li></ol><p><em>Example:</em> “I'm a team lead preparing a talk for new hires (stage). Draft a short welcome speech about our support team (task). Keep it friendly, under 300 words, with three bullet points at the end (rules).”</p><p>This framework comes from the <strong>4D Framework for AI Fluency</strong> (Delegation, Description, Discernment, Diligence).</p><h4>Adding context</h4><p>You can upload files such as PDF, DOCX, CSV, TXT and images (PNG, JPEG). Claude reads both text and visuals like charts. Uploading is a shortcut: Claude understands your needs faster. You can ask it to summarize a document, analyze an image, find trends in a spreadsheet or explain code.</p><p>To apply preferences in <em>every</em> chat, set them in <strong>Settings &gt; Account &gt; Instructions for Claude</strong>.</p><h4>Iterating</h4><p>The first answer is not the end. You can:</p><ul><li><strong>Ask follow-up questions</strong> (“Can you expand on point two?”).</li><li><strong>Give feedback</strong> (“Good, but too formal.”).</li><li><strong>Redirect</strong> or start a new chat to fully reset the context.</li><li>Click the <strong>pencil icon</strong> on your message to edit and resubmit it.</li></ul><h4>Personalizing Claude</h4><p><strong>Memory</strong> saves key context (your role, preferences, past decisions) so you don't repeat yourself. You can review, edit or delete it in Settings. <strong>Skills</strong> are reusable instruction sets that Claude applies automatically when they are relevant.</p>",
          keyPoints: [
            "Write prompts like you talk to a coworker: natural, concise, conversational.",
            "Good prompts set the stage, define the task and specify rules.",
            "Uploading files gives Claude context quickly.",
            "Iterate with follow-ups, feedback, redirecting or editing your message.",
            "Memory and Skills help Claude work better for you over time."
          ]
        },
        {
          title: "Getting better results",
          source: "03-getting-better-results.md",
          html: "<p>Sometimes Claude's answer is not what you expected. This is normal. Most problems have a simple fix.</p><table><tr><th>Problem</th><th>Try this</th></tr><tr><td>Too generic</td><td>Add details: audience, role, constraints.</td></tr><tr><td>Too long or too short</td><td>Say the length: “two paragraphs”, “under 100 words”.</td></tr><tr><td>Wrong format</td><td>Show an example, or describe the structure.</td></tr><tr><td>Confident but wrong facts</td><td>Verify key facts yourself, ask for sources or a confidence level, turn on web search.</td></tr><tr><td>Wrong tone</td><td>Describe the tone in plain words, or give a sample.</td></tr></table><h4>The iteration mindset</h4><p>Your first prompt rarely gives a perfect result. Treat the first draft as a <strong>starting point</strong>. Give <strong>specific</strong> feedback: “Cut the first two paragraphs and make the ending more action-focused” is better than “make it shorter”. If a chat goes off track, it can be faster to <strong>start fresh</strong> with a clearer prompt.</p><h4>AI Fluency and the 4D Framework</h4><p>AI Fluency is the skill of working well with AI, not just knowing which buttons to press. The 4D Framework has four competencies:</p><ul><li><strong>Delegation</strong>: deciding which work is for humans, which for AI, and how to split it.</li><li><strong>Description</strong>: communicating clearly with AI (your prompts).</li><li><strong>Discernment</strong>: critically checking AI output for quality, accuracy and fit.</li><li><strong>Diligence</strong>: using AI responsibly, being transparent and accountable.</li></ul><h4>Simple evals</h4><p>An <em>eval</em> is a way to test how well Claude does on <em>your</em> tasks:</p><ol><li>Gather 5-10 examples of a task you do often.</li><li>Write prompts that would produce similar work.</li><li>Compare Claude's output with your examples.</li><li>Refine your prompts, add examples, or decide where human review is needed.</li></ol><p>A good test: use data you already analyzed by hand, so you know the right answer. Testing builds confidence, but you are still responsible for checking the final result.</p>",
          keyPoints: [
            "Most weak answers are fixed by adding context, length, format or tone details.",
            "Treat first drafts as starting points and give specific feedback.",
            "The 4D Framework: Delegation, Description, Discernment, Diligence.",
            "Simple evals compare Claude's output with examples you already know are good."
          ]
        },
        {
          title: "How you'll work with Claude on your desktop",
          source: "04-how-youll-work-with-claude-on-your-desktop.md",
          html: "<p>The Claude desktop app is your home base. Work with Claude comes in <strong>three shapes</strong>. The main skill is to notice which shape your task is before you start.</p><h4>1. Turn by turn (Chat)</h4><p>You ask, Claude answers, you steer, it revises. Use this when each answer changes your next question, when you want your judgment on every step, or when the task is quick. On desktop, Chat adds quick entry (double-tap Option on Mac), screenshots and window sharing, dictation, and desktop connectors.</p><h4>2. Handing work off (Cowork)</h4><p>You describe an <em>outcome</em>, and Claude plans the steps, does them and returns the result. Use this when:</p><ul><li>the task has several steps you would do in order,</li><li>the output is finished files saved where you need them,</li><li>the work spans several tools,</li><li>it should run on a schedule or while you do other things.</li></ul><p>You stay in control: Claude may ask questions, shows its plan, and can stop for approval before actions like sending an email. Cowork features include <strong>local folder access</strong> (it saves work back into your folder, while Chat gives files as downloads), <strong>scheduled tasks</strong>, <strong>subagents</strong> working in parallel, projects, browser use, computer use and plugins. Cowork is available on Pro, Max, Team and Enterprise.</p><h4>3. Building software (Code tab)</h4><p>Claude works directly in a codebase: reading, writing, testing and running commands. It can run <strong>Local</strong> (a folder on your computer) or in the <strong>Cloud</strong> (a GitHub repository). You choose how much it does alone: <em>Manually approve</em>, <em>Accept edits</em> or <em>Plan</em>.</p><p><em>Example:</em> “What do these dashboard metrics mean?” is turn by turn. “Every Monday, collect updates from Slack and my notes and save a status report in my folder” is a hand-off.</p>",
          keyPoints: [
            "Three shapes of work: turn by turn (Chat), handing off (Cowork), building software (Code).",
            "Choose Chat when the answer shapes your next question.",
            "Choose Cowork for multi-step, cross-tool, file-producing or scheduled tasks.",
            "Cowork can save finished work into your local folder; Chat gives downloads."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Which request makes the best use of Claude as a thinking partner rather than as a simple search box?",
            options: [
              "What is the time difference between London and Tokyo?",
              "How many days are there in a leap year?",
              "Here are notes from three customer interviews. Help me decide which feature we should build first and why.",
              "What does the abbreviation CSV stand for?"
            ],
            answer: [2],
            explanation: "The course describes Claude as a thinking partner for complex problems. Weighing interview notes to make a decision needs reasoning together; the other requests are quick facts a search could answer.",
            source: "01-what-is-claude.md"
          },
          {
            type: "single",
            q: "A prompt ends with: “Use a friendly tone, keep it under 200 words, and use bullet points.” Which part of the prompt framework is this?",
            options: [
              "Setting the stage",
              "Defining the task",
              "Choosing a model",
              "Specifying rules"
            ],
            answer: [3],
            explanation: "Style, tone, length and format belong to specifying rules. Setting the stage is about your role and goals, and defining the task is the action you want.",
            source: "02-your-first-conversation-with-claude.md"
          },
          {
            type: "multi",
            q: "Claude's first answer is not quite what you wanted. Which of these are good ways to improve it? (Select all that apply.)",
            options: [
              "Ask a follow-up question, such as asking it to expand on one point",
              "Tell Claude what you liked and what you did not like",
              "Send the exact same prompt again without any changes",
              "Click the pencil icon on your message, edit it and resubmit"
            ],
            answer: [0, 1, 3],
            explanation: "The lesson lists follow-up questions, feedback, redirecting and editing your message with the pencil icon. Repeating the same prompt gives Claude no new direction.",
            source: "02-your-first-conversation-with-claude.md"
          },
          {
            type: "single",
            q: "Claude gave you a confident answer about a niche topic, and one fact turned out to be wrong. What does the course suggest for high-stakes work?",
            options: [
              "Stop using Claude for any research tasks",
              "Verify key facts yourself, ask Claude for sources or its confidence, and turn on web search",
              "Ask Claude to write the answer in a more formal tone",
              "Make the prompt shorter so Claude has less to get wrong"
            ],
            answer: [1],
            explanation: "Claude can sometimes produce plausible but wrong information. The fix is to verify important facts, ask for sources or confidence, and ground answers with web search. Changing tone or length does not fix accuracy.",
            source: "03-getting-better-results.md"
          },
          {
            type: "single",
            q: "You carefully check Claude's report for accuracy and decide which parts need improvement. Which 4D competency are you using most?",
            options: [
              "Discernment",
              "Delegation",
              "Description",
              "Diligence"
            ],
            answer: [0],
            explanation: "Discernment is critically evaluating AI output for quality and accuracy. Delegation is deciding who does which work, and Description is how you communicate with the AI.",
            source: "03-getting-better-results.md"
          },
          {
            type: "single",
            q: "You want to run a simple eval to see if Claude can help with your weekly client emails. What should you do first?",
            options: [
              "Turn on Research mode and ask Claude to rate itself",
              "Write one prompt and use the result if it looks fine",
              "Ask a colleague which AI tool they prefer",
              "Collect 5-10 examples of emails you have already written"
            ],
            answer: [3],
            explanation: "The simple eval approach starts by gathering 5-10 real examples, so you have something to compare Claude's output against. One quick try does not tell you how reliable Claude is for the task.",
            source: "03-getting-better-results.md"
          },
          {
            type: "single",
            q: "Every Friday you want a summary built from meeting notes, a Slack channel and a spreadsheet, saved as a file in a folder on your computer. Which way of working fits best?",
            options: [
              "Turn-by-turn work in Chat",
              "Building software in the Code tab",
              "Handing the work off in Cowork as a scheduled task",
              "Saving the request in your Memory settings"
            ],
            answer: [2],
            explanation: "The task is multi-step, spans several tools, produces a file in your folder and repeats on a schedule. Those are the signs of a hand-off, which lives in Cowork.",
            source: "04-how-youll-work-with-claude-on-your-desktop.md"
          },
          {
            type: "single",
            q: "What is the concrete difference between Chat and Cowork when it comes to files on your computer?",
            options: [
              "Chat can save files into any folder, but Cowork only gives downloads",
              "Cowork can read a folder you point it at and save finished work back there, while Chat gives files back as downloads",
              "Neither Chat nor Cowork can read files you provide",
              "Only Chat can work with spreadsheets"
            ],
            answer: [1],
            explanation: "The lesson says local folder access is the concrete difference: Cowork reads and saves into your folder, while Chat reads what you upload and hands back downloads.",
            source: "04-how-youll-work-with-claude-on-your-desktop.md"
          }
        ]
      }
    },
    {
      id: "organizing-work",
      title: "Organizing your work and knowledge",
      lessons: [
        {
          title: "Introduction to projects",
          source: "05-introduction-to-projects.md",
          html: "<p>A <strong>project</strong> is a self-contained workspace with its own chats, knowledge base and instructions. Use one for ongoing work, not a one-off question.</p><h4>When to create a project</h4><ul><li>You have <strong>reference material</strong> you will use again and again (reports, notes, guidelines).</li><li>You want Claude to follow <strong>consistent rules</strong> (always formal, always cite sources).</li><li>Your <strong>team</strong> needs to work from the same base.</li></ul><h4>Setting one up</h4><ol><li>Click Projects, then <strong>+ New Project</strong>. Give it a clear name and a short description. Note: Claude does <em>not</em> see the description directly; it is for you and your teammates.</li><li>Add <strong>Instructions</strong>: context, process, tone and requirements. They apply to every chat in the project. Example: “When I upload a meeting transcript, create a summary using this template.”</li><li>Build the <strong>knowledge base</strong>: upload PDF, DOCX, CSV, TXT, HTML and more, or link Google Drive. Every chat in the project can use these files, so you stop re-uploading them.</li></ol><p><strong>Tip:</strong> give files descriptive names. “Q4-2025-Sales-Report.pdf” helps Claude more than “report.pdf”.</p><h4>Large knowledge bases (RAG)</h4><p>When project knowledge gets close to the context limit, Claude switches to <strong>Retrieval Augmented Generation (RAG)</strong>. It searches your files and pulls in only the relevant parts. This expands capacity by up to 10x while keeping quality.</p><h4>Sharing (Team and Enterprise)</h4><ul><li><strong>Can view</strong>: see contents, use knowledge and chat, but no changes.</li><li><strong>Can edit</strong>: change instructions and knowledge, manage members.</li><li><strong>Owner</strong>: controls everything, including who can see the project.</li></ul><h4>Best practices</h4><p>Start focused, keep documents up to date, write clear instructions, and mention documents by name in your questions.</p>",
          keyPoints: [
            "Projects are workspaces with their own chats, knowledge and instructions.",
            "Project instructions apply to every chat; the description is not seen by Claude.",
            "Uploaded knowledge is available in every chat in the project.",
            "With large knowledge, RAG retrieves only relevant parts (up to 10x capacity).",
            "Sharing roles: Can view, Can edit, Owner."
          ]
        },
        {
          title: "Creating with artifacts",
          source: "06-creating-with-artifacts.md",
          html: "<p><strong>Artifacts</strong> are the outputs you make with Claude: a document, deck, design, dashboard or prototype. They appear in their own window beside the chat, ready to use and improve.</p><p>Claude makes an artifact when you ask for something that stands on its own. To be sure, say “Create this as an artifact.” On paid plans, artifacts are saved in the <strong>Artifacts tab</strong>, so you can return, edit and share them. On the Free plan, an artifact stays with the chat that made it.</p><h4>Designs, decks and living documents (paid plans, beta)</h4><ul><li><strong>Claude Design</strong>: landing pages, mockups, prototypes; edit on a canvas.</li><li><strong>Claude Slides</strong>: presentations; export to PowerPoint or PDF.</li><li><strong>Claude Docs</strong>: shared rich-text documents you and colleagues edit together. Charts pulled from connected tools are a <em>snapshot</em>; ask Claude to refresh them.</li></ul><p>On every plan, including Free, Claude can build dashboards, trackers, flowcharts, interactive pages or code as artifacts.</p><h4>Artifacts vs file creation</h4><p>An artifact opens and updates inside Claude and is shared by link. <em>File creation</em> gives you a Word, Excel, PowerPoint or PDF file to download and open elsewhere.</p><h4>Three ways to change an artifact</h4><ol><li><strong>Edit it directly</strong> (type in a doc, move items on a canvas).</li><li><strong>Comment for Claude</strong> on the exact part to change.</li><li><strong>Just ask</strong> in the conversation.</li></ol><h4>Sharing</h4><p>Artifacts are private until you share them. On Team and Enterprise, links stay inside your organization unless an Owner turns on external sharing. People you share with need a Claude account.</p><h4>Tips</h4><p>Ask for the <em>deliverable</em>, not just the content: “Turn our Q3 results into a one-page doc for leadership” gives you an artifact; “Summarize our Q3 results” gives a chat reply. Describe the end user, and build artifacts at the end of a conversation when Claude already understands the problem.</p>",
          keyPoints: [
            "Artifacts are standalone outputs shown beside the chat.",
            "On paid plans they live in the Artifacts tab; on Free they stay with the chat.",
            "Change an artifact by editing directly, commenting, or asking in the chat.",
            "Artifacts update in Claude and are shared by link; file creation gives downloads.",
            "Ask for the deliverable and describe who will use it."
          ]
        },
        {
          title: "Working with skills",
          source: "07-working-with-skills.md",
          html: "<p><strong>Skills</strong> are folders of instructions, scripts and resources that Claude loads when needed. They teach Claude to do a specific task the same way every time.</p><h4>Two types</h4><ul><li><strong>Anthropic Skills</strong>: built and maintained by Anthropic, for example creating Excel, Word, PowerPoint and PDF files. Claude uses them automatically.</li><li><strong>Custom Skills</strong>: made by you or your organization, for example applying brand guidelines or a fixed analysis method.</li></ul><h4>Turning Skills on</h4><p>Skills are on all plans. They need <strong>Code execution and file creation</strong> turned on, because they run in a secure sandbox. Go to <strong>Settings &gt; Capabilities</strong>, turn on code execution, then toggle skills in the Skills section. On Enterprise, Owners must first enable code execution and Skills in admin settings.</p><h4>Using Skills</h4><p>You usually don't choose a skill. Claude picks it from your request, for example “Create an Excel spreadsheet of monthly expenses with totals.” The result is a downloadable file. When you upload a file in Chat, Claude makes a <em>new version</em> rather than editing your original.</p><h4>Security</h4><p>Skills can contain code, so only install custom Skills from trusted sources, and review a skill's contents before using one from outside. Custom Skills you upload are private to your account.</p><h4>Creating a custom Skill</h4><p>The easiest way is to talk to Claude: say what skill you want, answer its questions, upload examples or templates, then save the file it produces. You can see and edit your skills in the <strong>Customize</strong> tab.</p><h4>Skills vs Projects</h4><table><tr><th></th><th>Projects</th><th>Skills</th></tr><tr><td>Purpose</td><td>Store knowledge</td><td>Define a process</td></tr><tr><td>Best for</td><td>Reference material, teamwork</td><td>Repeatable, multi-step workflows</td></tr></table><p>Short version: <strong>projects store knowledge, skills perform tasks</strong>. They work together: a skill can use knowledge stored in a project.</p>",
          keyPoints: [
            "Skills are packaged instructions and resources for repeatable tasks.",
            "Anthropic Skills handle document creation; custom Skills encode your workflows.",
            "Skills need Code execution and file creation enabled.",
            "Only install custom Skills from trusted sources and review them first.",
            "Projects store knowledge (the what); skills perform tasks (the how)."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You work on a three-month campaign and keep re-uploading the same brand guide to every new chat. What is the better approach?",
            options: [
              "Create a project and add the brand guide to its knowledge base",
              "Paste the brand guide into your Memory settings",
              "Put the brand guide in the project description field",
              "Ask Claude to remember it at the start of each chat"
            ],
            answer: [0],
            explanation: "Project knowledge is available in every chat inside the project, so you stop re-uploading files. The project description is not seen by Claude directly.",
            source: "05-introduction-to-projects.md"
          },
          {
            type: "single",
            q: "A teammate wrote all the tone rules for a project in the project's description, but Claude does not follow them. What is the most likely reason?",
            options: [
              "The rules were too short",
              "Projects cannot control tone",
              "The project needs to be shared with the whole organization first",
              "Claude does not see the description directly; rules belong in the project instructions"
            ],
            answer: [3],
            explanation: "The lesson says Claude does not see the description directly; it is for people. Project instructions are what guide Claude in every chat.",
            source: "05-introduction-to-projects.md"
          },
          {
            type: "single",
            q: "Your project knowledge base grows close to the context window limit. What happens?",
            options: [
              "Claude deletes the oldest files automatically",
              "Claude searches the project files and pulls in only the relevant parts",
              "You must split the project into several smaller projects",
              "Claude stops using the knowledge base and relies only on the chat"
            ],
            answer: [1],
            explanation: "Projects switch to Retrieval Augmented Generation (RAG): Claude searches the files and retrieves what is relevant, expanding capacity by up to 10x. Nothing is deleted.",
            source: "05-introduction-to-projects.md"
          },
          {
            type: "single",
            q: "A colleague should be able to chat inside your project and use its files, but must not change its instructions. Which permission fits?",
            options: [
              "Can edit",
              "Owner",
              "Can view",
              "No access"
            ],
            answer: [2],
            explanation: "Can view lets members see contents, access knowledge and chat, but not make changes. Can edit would let them change instructions.",
            source: "05-introduction-to-projects.md"
          },
          {
            type: "single",
            q: "What is the practical difference between an artifact and Claude's file creation?",
            options: [
              "Artifacts are only for code, while file creation is for text",
              "Artifacts are only available on the Free plan",
              "File creation lets several people edit live, while artifacts cannot be shared",
              "An artifact opens and updates inside Claude and is shared by link; file creation gives you a file to download"
            ],
            answer: [3],
            explanation: "The lesson states this exact difference. Artifacts can be documents, decks, designs, dashboards and more, not only code.",
            source: "06-creating-with-artifacts.md"
          },
          {
            type: "multi",
            q: "Which are ways to change an artifact once it exists? (Select all that apply.)",
            options: [
              "Edit it directly, for example by typing into a doc",
              "Leave a comment on the exact part you want Claude to change",
              "Re-upload it to a project so Claude rebuilds it",
              "Keep talking in the conversation and ask Claude for the change"
            ],
            answer: [0, 1, 3],
            explanation: "The three ways are editing directly, commenting for Claude, and just asking in the conversation. Re-uploading to a project is not one of them.",
            source: "06-creating-with-artifacts.md"
          },
          {
            type: "single",
            q: "Every quarter you run the same six-step variance analysis in the same order. Which feature best captures this process so Claude follows it every time?",
            options: [
              "A custom Skill",
              "A project knowledge base",
              "A connector",
              "Enterprise Search"
            ],
            answer: [0],
            explanation: "Skills encode how a task is done, step by step, for repeatable workflows. Projects store knowledge rather than define a process.",
            source: "07-working-with-skills.md"
          },
          {
            type: "single",
            q: "You found a custom Skill shared on an external website. What should you do before using it?",
            options: [
              "Nothing, because all Skills are tested by Anthropic",
              "Review its contents to understand what it does, and only use it if the source is trusted",
              "Turn off Code execution so it can run safely",
              "Share it with your whole team first to test it"
            ],
            answer: [1],
            explanation: "Skills can include executable code, so the course says install custom Skills only from trusted sources and review them first. Only Anthropic's built-in Skills are tested by Anthropic.",
            source: "07-working-with-skills.md"
          }
        ]
      }
    },
    {
      id: "expanding-reach",
      title: "Expanding Claude's reach",
      lessons: [
        {
          title: "Connecting your tools",
          source: "08-connecting-your-tools.md",
          html: "<p><strong>Connectors</strong> link Claude to the tools you already use, such as Google Drive, Gmail, Slack, Notion or Asana. Then Claude can work with your real information instead of starting from zero each time.</p><p>Depending on the permissions you give, Claude can search files, read documents, analyze data, create content, update records and do tasks in connected apps.</p><h4>MCP: the standard behind connectors</h4><p>Connectors use the <strong>Model Context Protocol (MCP)</strong>. The course compares it to <em>USB-C for AI</em>: one universal standard so Claude can connect to many apps in a consistent way. Because it is open, developers can build connectors for any tool.</p><h4>Two types</h4><ul><li><strong>Web connectors</strong>: cloud services (Gmail, Notion, Slack, Asana...).</li><li><strong>Desktop extensions</strong>: run locally through the Claude Desktop app, with access to local files and native apps.</li></ul><h4>Setting up a web connector</h4><ol><li>Open claude.ai/directory, or click <strong>+ &gt; Connectors</strong> in a chat.</li><li>Click Connect.</li><li>Sign in to the service.</li><li>Review and approve the permissions.</li><li>Test it: “Can you access my [tool]?”</li></ol><p>The directory lists <em>connectors</em>, not apps, so one entry can cover several tools. If a tool has no entry, you can add a custom connector.</p><h4>Example requests</h4><ul><li>“What are my highest priority tasks due this week?”</li><li>“Find the email thread where we discussed the vendor contract.”</li></ul><h4>Security</h4><ul><li><strong>Scoped access</strong>: you can turn individual permissions on and off.</li><li><strong>Claude sees what you see</strong>: it can only reach data you already can access.</li><li><strong>Revocable</strong>: disconnect any time. Only install connectors from trusted sources.</li></ul>",
          keyPoints: [
            "Connectors let Claude read and act on data in your everyday tools.",
            "MCP is a universal open standard, like USB-C for AI.",
            "Web connectors reach cloud services; desktop extensions reach local files and apps.",
            "Claude can only access what you can access, and you can revoke access any time."
          ]
        },
        {
          title: "Enterprise search",
          source: "09-enterprise-search.md",
          html: "<p><strong>Enterprise Search</strong> is for Team and Enterprise plans. It adds an “Ask {Your Org Name}” option to the sidebar. Think of it as a ready-made project for your whole company, with the company's knowledge already connected.</p><p>It is built for <strong>finding and combining information</strong> spread across many tools, using custom instructions set by Anthropic. When you ask a question, Claude searches connected tools (for example SharePoint, Slack, Gmail, Google Drive), combines the results into one answer and <strong>cites its sources</strong>.</p><h4>Good questions to ask</h4><ul><li>Getting up to speed: “What happened yesterday while I was out?”</li><li>Policies: “How do I submit an expense report?”</li><li>Onboarding: “Who should I talk to about the billing system?”</li><li>Project tracking: “What were the key decisions from last week's leadership meetings?”</li></ul><h4>Two-step setup</h4><p><strong>Admins (Owners)</strong> set it up first: click “Ask Your Org”, choose “Set up for your org”, and connect tools. A <strong>Documents</strong> connector (like Google Drive or SharePoint) and a <strong>Chat</strong> connector (like Slack or Teams) are required; email is recommended but optional. Then they name the project and finish setup.</p><p><strong>Users</strong> then open the starred project, follow the onboarding, and sign in to each service they want to search. More connectors give more complete answers.</p><h4>Is it safe?</h4><p>Yes. Enterprise Search only shows what you already have permission to see in the original tool. Your conversations stay private, and connected data is not indexed or stored separately.</p>",
          keyPoints: [
            "Enterprise Search is a company-wide project for Team and Enterprise plans.",
            "It searches many connected tools, combines the results and cites sources.",
            "Setup has two steps: an admin configures it, then each user signs in to services.",
            "Admins must connect a Documents tool and a Chat tool; email is optional.",
            "You only see what you already have permission to see."
          ]
        },
        {
          title: "Research for deep dives",
          source: "10-research-for-deep-dives.md",
          html: "<p><strong>Research</strong> turns Claude into a systematic investigator. Instead of one search, Claude runs <strong>many searches that build on each other</strong>, decides what to look at next, and combines the findings into one report with <strong>citations</strong>.</p><h4>How it works</h4><ol><li><strong>Plan</strong>: using Thinking, Claude breaks your request into parts.</li><li><strong>Search</strong>: many searches, sometimes across hundreds of sources, following leads.</li><li><strong>Combine</strong>: findings from the web and connected tools (like Gmail or Google Drive) become one organized report.</li><li><strong>Cite</strong>: claims link back to their sources so you can check them.</li></ol><p>Because it does so much work, Research takes <strong>a few minutes or more</strong>, not seconds.</p><h4>Choosing the right tool</h4><table><tr><th>Need</th><th>Use</th></tr><tr><td>Deep, multi-source report or comparison with sources</td><td>Research</td></tr><tr><td>One quick fact, speed matters</td><td>Web search</td></tr><tr><td>Hard reasoning, no outside info (math, debugging, logic)</td><td>Thinking</td></tr><tr><td>Your company's internal knowledge</td><td>Enterprise search</td></tr></table><h4>Turning it on</h4><p>Click <strong>+</strong> in the chat, choose <strong>Research</strong>, then send your prompt. <strong>Web search must be enabled</strong> for Research to work.</p><h4>Writing a good Research prompt</h4><ul><li>Be specific about your goal.</li><li>Give the sections or structure you want.</li><li>Add constraints: budget, timeline, location.</li><li>Ask Claude to help you improve the prompt first.</li></ul><p><em>Weak:</em> “Tell me about the EV market.” <em>Better:</em> “Analyze the EV battery market: key players, technology trends and supply chain challenges that could affect investment decisions.”</p>",
          keyPoints: [
            "Research runs many connected searches and returns a cited report.",
            "It plans first with Thinking, and takes minutes rather than seconds.",
            "Use web search for quick facts, Thinking for pure reasoning, Enterprise search for internal knowledge.",
            "Web search must be on for Research to work.",
            "Specific goals, structure and constraints make better Research prompts."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "The course compares the Model Context Protocol (MCP) to USB-C. What is the point of that comparison?",
            options: [
              "MCP makes Claude respond faster on mobile devices",
              "MCP is a type of cable needed for the desktop app",
              "MCP is one universal standard that lets Claude connect to many different apps in a consistent way",
              "MCP stores your files in the cloud"
            ],
            answer: [2],
            explanation: "Like USB-C for devices, MCP is a single open standard for connecting Claude to many tools. It is not about speed, cables or storage.",
            source: "08-connecting-your-tools.md"
          },
          {
            type: "single",
            q: "You want Claude to read and organize documents stored on your own computer and work with a native app. Which type of connection do you need?",
            options: [
              "A desktop extension, installed through the Claude Desktop app",
              "A web connector added from a browser chat",
              "Enterprise Search",
              "A project knowledge base"
            ],
            answer: [0],
            explanation: "Desktop extensions run locally through the Claude Desktop app and give access to local files and native applications. Web connectors link to cloud services.",
            source: "08-connecting-your-tools.md"
          },
          {
            type: "single",
            q: "An employee connects their work email to Claude. What can Claude access?",
            options: [
              "Every mailbox in the company",
              "Their manager's inbox, if they are on the same team",
              "Nothing until an admin indexes the mail server",
              "Only the email the employee can already access"
            ],
            answer: [3],
            explanation: "Claude sees what you see. Connecting your email gives Claude access only to your own inbox, not anyone else's.",
            source: "08-connecting-your-tools.md"
          },
          {
            type: "multi",
            q: "An Owner is setting up Enterprise Search for the organization. Which connector types are required during setup? (Select all that apply.)",
            options: [
              "An email connector",
              "A Documents connector, such as Google Drive or SharePoint",
              "A Chat connector, such as Slack or Microsoft Teams",
              "A project management connector"
            ],
            answer: [1, 2],
            explanation: "Setup requires one Documents connector and one Chat connector. Email is recommended but optional, so it is the common wrong choice.",
            source: "09-enterprise-search.md"
          },
          {
            type: "single",
            q: "A manager worries that Enterprise Search will show staff documents they are not allowed to see. What does the course say?",
            options: [
              "Admins must manually hide sensitive files first",
              "It only shows what each person already has permission to access in the original tool",
              "All connected data is copied into one shared index that everyone can search",
              "It only works with public documents"
            ],
            answer: [1],
            explanation: "Enterprise Search respects existing permissions, and connected data is not indexed or stored separately.",
            source: "09-enterprise-search.md"
          },
          {
            type: "single",
            q: "You need to compare four project-management tools on cost, setup effort and support quality, with sources you can check. Which option fits best?",
            options: [
              "Thinking, because it is a reasoning problem",
              "Enterprise search, because it is a work question",
              "A quick web search, because speed matters most",
              "Research, because it needs a multi-source comparison with citations"
            ],
            answer: [3],
            explanation: "Comparative analysis across many sources with verifiable citations is exactly what Research is for. A quick web search suits single facts; Thinking suits problems that need no outside information.",
            source: "10-research-for-deep-dives.md"
          },
          {
            type: "single",
            q: "A colleague turned on Research but it will not work. What setting from the lesson should they check first?",
            options: [
              "Whether web search is enabled",
              "Whether Memory is turned on",
              "Whether the chat is inside a project",
              "Whether Learning mode is active"
            ],
            answer: [0],
            explanation: "The lesson notes that web search must be enabled for Research to function. You can turn it on from the same + menu.",
            source: "10-research-for-deep-dives.md"
          }
        ]
      }
    },
    {
      id: "putting-it-together",
      title: "Putting it all together",
      lessons: [
        {
          title: "Claude in action: use-cases by role",
          source: "11-claude-in-action-use-cases-by-role.md",
          html: "<p>This short lesson shows that Claude can help in almost any job. Each example links to a step-by-step guide in the course's <strong>Use Case Gallery</strong>.</p><h4>Examples by role</h4><table><tr><th>Role</th><th>Example uses</th></tr><tr><td>Any professional</td><td>Project status reports, finding patterns in user feedback, packaging brand guidelines into a skill</td></tr><tr><td>Sales</td><td>Battle cards on competitors, researching prospects and talking points before meetings, sales reports from pipeline data</td></tr><tr><td>Marketing</td><td>Analyzing campaign performance, adapting content for different platforms</td></tr><tr><td>Finance</td><td>Building financial models, drafting investment memos, understanding an inherited spreadsheet</td></tr><tr><td>HR</td><td>New hire onboarding guides</td></tr><tr><td>Legal</td><td>Tracking discovery timelines and finding patterns in documents</td></tr><tr><td>Research</td><td>Planning a literature review, double-checking statistics from raw data</td></tr></table><h4>Why it matters</h4><p>Seeing examples from your own field makes it easier to start. Pick one example close to your daily work and try it. Notice how many of these use the features from earlier lessons: projects for context, skills for repeatable processes, connectors for your data, and Research for deep investigation.</p><p>For more ideas, browse the full Use Case Gallery.</p>",
          keyPoints: [
            "Claude can support sales, marketing, finance, HR, legal, research and more.",
            "Many use cases combine projects, skills, connectors and Research.",
            "The Use Case Gallery has step-by-step guides for each example."
          ]
        },
        {
          title: "Other ways to work with Claude",
          source: "12-other-ways-to-work-with-claude.md",
          html: "<p>Claude is one intelligence. Claude.ai is only one way to use it. Other tools bring Claude to where you already work.</p><table><tr><th>Tool</th><th>Best for</th><th>Where it runs</th></tr><tr><td>Claude.ai</td><td>General tasks, writing, research, analysis, files</td><td>Web, desktop, mobile</td></tr><tr><td>Claude Code</td><td>Software development, codebases, git</td><td>Terminal, IDE, browser</td></tr><tr><td>Claude Cowork</td><td>Multi-step tasks: briefs, documents, file organization</td><td>Desktop (plus web and mobile in beta, on eligible plans)</td></tr><tr><td>Claude Tag</td><td>Team collaboration, meeting prep, quick answers</td><td>Slack</td></tr><tr><td>Claude Design</td><td>UI prototypes, design ideas</td><td>Conversations (paid plans), claude.ai/design</td></tr><tr><td>Claude for Microsoft 365</td><td>Editing in place</td><td>Excel, PowerPoint, Word, Outlook sidebars</td></tr><tr><td>Claude in Chrome</td><td>Web research, email, browser tasks</td><td>Chrome sidebar</td></tr></table><h4>Quick guide</h4><ul><li><strong>Claude Code</strong>: describe a feature in plain English; Claude writes code, runs tests and makes commits. It also helps with debugging, unfamiliar codebases, lint errors, merge conflicts and release notes.</li><li><strong>Claude Tag</strong>: tag Claude in a Slack thread to draft replies, summarize long threads, prep for meetings, or hand off a coding task from a bug report.</li><li><strong>Claude Design</strong>: go from a brief, sketch or screenshot to a working prototype, compare several variations, and use your team's design system.</li><li><strong>Claude for Excel</strong>: understand multi-tab workbooks, trace errors like #REF!, update assumptions while keeping formulas, build pivot tables and charts.</li><li><strong>Claude for PowerPoint / Word / Outlook</strong>: draft and restructure decks and documents in your template, work through tracked changes, triage mail and draft replies.</li><li><strong>Claude in Chrome</strong>: a browser extension that can see what you are doing and take actions. Anthropic recommends it for <em>low-risk tasks on trusted websites</em>. It asks permission before high-risk actions such as purchases or sharing personal data. It is not available on the Free plan.</li></ul>",
          keyPoints: [
            "Claude.ai is one of several ways to use Claude.",
            "Claude Code is for developers working in a codebase.",
            "Claude Tag brings Claude into Slack threads and channels.",
            "Claude for Microsoft 365 works as a sidebar inside Excel, PowerPoint, Word and Outlook.",
            "Claude in Chrome is best for low-risk tasks on trusted sites and asks before high-risk actions."
          ]
        },
        {
          title: "What's next?",
          source: "13-whats-next.md",
          html: "<p>This lesson recaps the course and points to next steps.</p><h4>What you learned</h4><ul><li><strong>Getting started</strong>: Claude is a thinking partner. Good prompts set the stage, define the task and specify rules.</li><li><strong>Better results</strong>: iterate, add context to fix generic answers, and use the 4D Framework (Delegation, Description, Discernment, Diligence).</li><li><strong>Organizing work</strong>: projects hold knowledge and instructions; artifacts are the outputs you make; skills are reusable instruction packages.</li><li><strong>Expanding reach</strong>: connectors link your tools; Enterprise Search covers company knowledge; Research handles deep multi-source investigations.</li><li><strong>Putting it together</strong>: Claude helps across many roles, and also works in Claude Code, Slack, Microsoft 365 and Chrome.</li></ul><h4>Where to go next</h4><p>The course suggests the AI Fluency courses, the AI Capabilities and Limitations course, the Use Case Gallery, the Anthropic Help Center, prompting documentation, Claude Code in Action, and Introduction to Claude Cowork.</p><h4>How to keep improving</h4><p><strong>Start simple.</strong> Pick one recurring task from your week, such as drafting an email, summarizing meeting notes or analyzing a spreadsheet. Try it with Claude, look at the result, and iterate.</p><p>Remember: Claude is a <strong>collaborator, not a replacement</strong>. The best results come when you bring your own expertise, context and judgment.</p>",
          keyPoints: [
            "Start with one recurring task this week and iterate.",
            "Claude is a collaborator, not a replacement for your judgment.",
            "Further learning: AI Fluency, Use Case Gallery, Help Center, Claude Code in Action, Cowork course."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A sales rep has an important meeting with a new prospect tomorrow. Which use case from the role examples fits best?",
            options: [
              "Plan a literature review",
              "Research the prospect and organize talking points before the meeting",
              "Create new hire onboarding guides",
              "Track discovery timelines"
            ],
            answer: [1],
            explanation: "Preparing for sales deals by researching prospects and organizing talking points is listed under Sales. The other options belong to Research, HR and Legal.",
            source: "11-claude-in-action-use-cases-by-role.md"
          },
          {
            type: "single",
            q: "You inherited a multi-tab workbook full of formulas, and one sheet shows #REF! errors. Which tool is designed for this?",
            options: [
              "Claude Tag",
              "Claude in Chrome",
              "Claude for Excel",
              "Claude Design"
            ],
            answer: [2],
            explanation: "Claude for Excel works in a sidebar to explain how formulas flow across sheets and to trace errors like #REF! to their source.",
            source: "12-other-ways-to-work-with-claude.md"
          },
          {
            type: "single",
            q: "Your team has a long Slack thread about a bug. You want a summary and a draft reply without leaving Slack. What should you use?",
            options: [
              "Claude Tag, by tagging Claude in the thread",
              "Claude for Word",
              "The Code tab in the desktop app",
              "Claude Design"
            ],
            answer: [0],
            explanation: "Claude Tag brings Claude into Slack, where it can summarize threads and draft responses in place.",
            source: "12-other-ways-to-work-with-claude.md"
          },
          {
            type: "single",
            q: "Which statement about Claude in Chrome matches the course?",
            options: [
              "It is available on the Free plan and is best for banking tasks",
              "It completes purchases automatically without asking",
              "It only summarizes pages and cannot take actions",
              "Anthropic recommends it for low-risk tasks on trusted websites, and it asks before high-risk actions"
            ],
            answer: [3],
            explanation: "The lesson says to use it for low-risk tasks on trusted sites, that it asks permission before actions like purchases, and that it is not on the Free plan. It can take actions in the browser.",
            source: "12-other-ways-to-work-with-claude.md"
          },
          {
            type: "multi",
            q: "Which tasks are a good fit for Claude Design? (Select all that apply.)",
            options: [
              "Turning a sketch or screenshot into a working UI prototype",
              "Fixing merge conflicts in a code repository",
              "Generating and comparing several design directions quickly",
              "Triaging your Outlook inbox"
            ],
            answer: [0, 2],
            explanation: "Claude Design is for prototypes from briefs, sketches or screenshots, and for exploring design variations. Merge conflicts fit Claude Code; inbox triage fits Claude for Outlook.",
            source: "12-other-ways-to-work-with-claude.md"
          },
          {
            type: "single",
            q: "A developer wants to describe a feature in plain English and have Claude write the code, run tests and create commits from the terminal. Which tool fits?",
            options: [
              "Claude for PowerPoint",
              "Enterprise Search",
              "Claude Code",
              "Claude Tag"
            ],
            answer: [2],
            explanation: "Claude Code is the agentic coding tool that works in the terminal, IDE or browser, and can write code, run tests and make commits.",
            source: "12-other-ways-to-work-with-claude.md"
          },
          {
            type: "single",
            q: "According to the course wrap-up, what is the best way to keep building your skills with Claude?",
            options: [
              "Let Claude make all decisions so you save time",
              "Pick one recurring task this week, try it with Claude and iterate",
              "Wait until you have learned every feature before using it",
              "Only use Claude for coding tasks"
            ],
            answer: [1],
            explanation: "The course says to start simple with one recurring task and iterate. It also stresses that Claude is a collaborator, not a replacement for your judgment.",
            source: "13-whats-next.md"
          }
        ]
      }
    }
  ]
});

window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "claude-code-101",
  title: "Claude Code 101",
  level: "Beginner",
  order: 5,
  summary: "Learn how to use Claude Code, an AI coding agent that reads your code, runs commands and edits files with you. The course covers how the agent works, installing it, a repeatable Explore, Plan, Code, Commit workflow, context management, code review, and customizing it with CLAUDE.md, subagents, skills, MCP and hooks. It is for new developers and for experienced engineers who have not yet worked with coding agents.",
  modules: [
    {
      id: "what-is-claude-code",
      title: "What is Claude Code?",
      lessons: [
        {
          title: "What is Claude Code?",
          source: "01-what-is-claude-code.md",
          html: "<p>Claude Code is an <strong>agentic coding tool</strong>. It can understand your codebase, edit your files, run commands and connect to the developer tools you already use. You can use it in the terminal, VS Code, JetBrains IDEs, the Claude Desktop app and on the web.</p><h4>How is it different from Claude.ai?</h4><p>In a normal chat you copy code into the chat and copy the answer back. Claude Code has <strong>direct access</strong> to your files, your terminal and your whole codebase, so it can do the work itself.</p><h4>What is an agent?</h4><p>An AI agent is software that can interact with its environment and take actions to reach a goal. The basic idea is a large language model working <em>in a loop</em>. An agent can use tools, outside services, or even other agents.</p><h4>What can it do?</h4><ul><li>Read and explain your code, or trace a bug through it.</li><li>Edit many files, for example refactor a function and update every place that uses it.</li><li>Run terminal commands such as builds, tests and package installs, and use the output to decide the next step.</li><li>Search the web for documentation.</li></ul><h4>Three things to remember</h4><ol><li><strong>Context window</strong>: Claude's working memory. It is large but not unlimited, so Claude searches your code smartly instead of loading everything.</li><li><strong>You control permissions</strong>: it can ask before commands and changes, or run in auto mode where a background safety check screens most actions.</li><li><strong>It can make mistakes</strong>: it may misunderstand you, add a bug or over-engineer. Stay involved so you catch problems early.</li></ol>",
          keyPoints: [
            "Claude Code is an AI agent with direct access to your files, terminal and codebase.",
            "An agent is a language model working in a loop, using tools to reach a goal.",
            "It can read code, edit many files, run commands and search the web.",
            "The context window is limited working memory, so Claude searches instead of loading everything.",
            "You control permissions, and you should stay in the loop because it can make mistakes."
          ]
        },
        {
          title: "How Claude Code works",
          source: "02-how-claude-code-works.md",
          html: "<h4>The agentic loop</h4><ol><li>You type a prompt.</li><li>Claude gathers the context it needs. The model returns text or a <em>tool call</em> that Claude Code runs.</li><li>Claude takes action, for example edits a file or runs a command.</li><li>Claude checks the results against your goal.</li><li>If the goal is met, it stops and waits. If not, it loops again.</li></ol><p>At any time you can add context, interrupt, or steer it.</p><h4>Context</h4><p>The context window holds your conversation, file contents, command output and more. When it gets full, Claude Code <strong>compacts</strong> the conversation: it summarizes or removes content to make room.</p><h4>Tools</h4><p>Most AI assistants only take text in and give text out. Tools let Claude Code decide <em>when</em> to read a file, search the web or run code. Claude uses its understanding of the task to choose a tool and use its output.</p><h4>Permission modes</h4><table><tr><th>Mode</th><th>What happens</th></tr><tr><td>Manual</td><td>Asks before editing files or running shell commands, except a built-in set of read-only commands such as <code>ls</code> and <code>git status</code>.</td></tr><tr><td>Accept edits</td><td>Edits files without asking. Common filesystem commands like <code>mkdir</code>, <code>mv</code>, <code>rm</code> also run without asking. Other commands still ask.</td></tr><tr><td>Plan mode</td><td>Reads files and runs shell commands to explore, but does not edit your source files. Builds a plan first.</td></tr><tr><td>Auto mode</td><td>No routine prompts. A classifier checks most actions in the background and tries to block actions that are irreversible, destructive or aimed outside your environment.</td></tr></table><p>You can set these in your settings file. Be careful when skipping permissions: a mistake is harder to catch before it happens.</p>",
          keyPoints: [
            "The agentic loop is: gather context, take action, verify, and repeat until done.",
            "When the context window fills up, Claude Code compacts the conversation.",
            "Tools let Claude decide when to read files, search or run code.",
            "Modes: manual, accept edits, plan mode and auto mode give different levels of oversight.",
            "Giving Claude free rein makes mistakes harder to catch early."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "What is the main difference between Claude Code and a chat tool like Claude.ai?",
            options: [
              "Claude Code only gives shorter text answers",
              "Claude Code has direct access to your files, terminal and codebase and does the work itself",
              "Claude Code can only explain code, not change it",
              "Claude Code works only when you paste code into it"
            ],
            answer: [1],
            explanation: "Claude Code can read and edit your files and run commands directly. With a chat tool you copy code back and forth yourself.",
            source: "01-what-is-claude-code.md"
          },
          {
            type: "single",
            q: "Which description best matches an AI agent, as the course defines it?",
            options: [
              "A chat window that returns text and nothing else",
              "A formatter that runs after every file edit",
              "Software that interacts with its environment and takes actions toward a goal, often a model working in a loop",
              "A saved list of code snippets you can search"
            ],
            answer: [2],
            explanation: "An agent acts in its environment to reach a goal, usually by a language model running in a loop with tools. Plain text in and out is what a normal assistant does.",
            source: "01-what-is-claude-code.md"
          },
          {
            type: "single",
            q: "In the agentic loop, Claude has just edited a file. What happens next?",
            options: [
              "It always stops and waits for your next prompt",
              "It clears the context window",
              "It asks you to rewrite your prompt",
              "It checks the result and, if the goal is not met, loops again"
            ],
            answer: [3],
            explanation: "After acting, Claude verifies the result. It stops only when the result meets the goal; otherwise it runs the loop again.",
            source: "02-how-claude-code-works.md"
          },
          {
            type: "single",
            q: "What does Claude Code do when the context window reaches its limit?",
            options: [
              "It compacts the conversation by summarizing or removing content",
              "It stops working until you restart your computer",
              "It deletes the files it has read",
              "It switches to plan mode"
            ],
            answer: [0],
            explanation: "Claude Code compacts the conversation automatically to bring the context back to a usable size. It does not delete your files.",
            source: "02-how-claude-code-works.md"
          },
          {
            type: "single",
            q: "You want Claude to edit files without asking, but still ask before running a command like a package install. Which mode fits?",
            options: [
              "Manual mode",
              "Accept edits mode",
              "Plan mode",
              "Auto mode"
            ],
            answer: [1],
            explanation: "Accept edits approves file edits and common filesystem commands, but other commands still ask. Manual mode would also ask before every edit.",
            source: "02-how-claude-code-works.md"
          },
          {
            type: "multi",
            q: "Which statements about plan mode are true? (Select all that apply.)",
            options: [
              "Claude can read files and run shell commands to explore",
              "Claude edits your source files as it explores",
              "Claude builds a plan of action before starting the work",
              "Claude skips every safety check"
            ],
            answer: [0, 2],
            explanation: "Plan mode explores by reading files and running commands, then builds a plan. It does not edit your source files.",
            source: "02-how-claude-code-works.md"
          },
          {
            type: "single",
            q: "How does auto mode keep you safe without asking for routine permission?",
            options: [
              "It allows only read-only commands",
              "It asks you before every single action",
              "A background classifier checks most actions and tries to block irreversible, destructive or out-of-environment ones",
              "It runs everything with no checks at all"
            ],
            answer: [2],
            explanation: "Auto mode uses a background classifier. When something is blocked, Claude usually finds a safer approach or asks you.",
            source: "02-how-claude-code-works.md"
          },
          {
            type: "single",
            q: "In manual mode, which of these can run without Claude asking you first?",
            options: [
              "Installing a package",
              "Editing a source file",
              "Deleting a folder with rm",
              "Running git status"
            ],
            answer: [3],
            explanation: "Manual mode asks before edits and shell commands, apart from a built-in set of read-only commands such as ls and git status.",
            source: "02-how-claude-code-works.md"
          }
        ]
      }
    },
    {
      id: "your-first-prompt",
      title: "Your first prompt",
      lessons: [
        {
          title: "Installing Claude Code",
          source: "03-installing-claude-code.md",
          html: "<p>To use Claude Code you need a Pro, Max, Ultra, Team or Enterprise plan, a Claude Console account, or access through a supported cloud provider. The <strong>free plan does not include Claude Code</strong>.</p><h4>Terminal</h4><ul><li>macOS, Linux or WSL: run the install script with <code>curl</code>. Homebrew also works but does not auto-update by default.</li><li>Windows: use the PowerShell or CMD install command. <code>winget</code> also works but, like Homebrew, does not auto-update by default.</li></ul><p>Then go to your project folder and run <code>claude</code>. The first time, you choose a color theme and sign in with your Claude account or an API key. If the command is not found, open a new terminal window first.</p><p><strong>Important:</strong> Claude Code can access the folder where you run <code>claude</code> and all its subfolders.</p><h4>Other places to use it</h4><ul><li><strong>VS Code</strong>: install the Claude Code extension by Anthropic (look for the blue check). Open it from the command palette or the Claude logo.</li><li><strong>JetBrains</strong>: first install Claude Code in the terminal, because the plugin runs the <code>claude</code> command. Then install the plugin and restart the IDE.</li><li><strong>Desktop</strong>: the Claude desktop app includes Claude Code in its Code tab (paid plan needed). You can pick a folder, change permissions, and even work in a cloud environment.</li><li><strong>Web</strong>: go to claude.ai/code. It is similar to desktop, but limited to GitHub repositories.</li></ul><h4>Which one?</h4><p>The terminal gets new features first. IDE integrations feel almost the same but sit inside your editor. Desktop is good for letting Claude work in the background. The web is good for working remotely on a GitHub repository.</p>",
          keyPoints: [
            "The free plan does not include Claude Code.",
            "Run claude inside your project folder; it can access that folder and its subfolders.",
            "Homebrew and winget installs do not auto-update by default.",
            "The JetBrains plugin needs the terminal install first; the web version works only with GitHub repositories.",
            "New features ship to the terminal first."
          ]
        },
        {
          title: "Your first prompt",
          source: "04-your-first-prompt.md",
          html: "<p>You talk to Claude Code in normal language, like any AI assistant. Before you send a prompt, choose how much oversight you want.</p><h4>Permission modes</h4><p>Press <code>Shift + Tab</code> to cycle between modes:</p><ul><li><strong>Manual</strong>: Claude asks before edits and commands (except read-only ones like <code>ls</code> and <code>git status</code>).</li><li><strong>Accept edits</strong>: file edits and common filesystem commands are approved automatically; other commands still ask.</li><li><strong>Auto</strong>: no routine prompts; a background safety check screens most actions.</li></ul><p>There is no right or wrong choice. Pick what you are comfortable with.</p><h4>Plan mode</h4><p>Plan mode is also in the <code>Shift + Tab</code> cycle. Claude reads files and runs commands to study your code, but does not edit your source files. It asks clarifying questions and then gives you a detailed plan. It is great for complex, multi-step changes and for a safe code review.</p><h4>Example</h4><p>In your project root, run <code>claude</code>, switch to plan mode, and write a <em>descriptive</em> prompt, for example: add a dark mode toggle in the header for the whole app, and pick contrast colors that fit the current light theme. Review the plan. If it is good, accept it and let Claude work.</p><h4>Try it</h4><p>Ask for one small change in a project you know well. Before accepting the plan, check: does it name the files you expected? If not, tell Claude what it missed.</p>",
          keyPoints: [
            "Shift + Tab cycles through the permission modes, including plan mode.",
            "Plan mode explores and asks questions without editing your source files.",
            "Plan mode is best for complex, multi-step changes and safe code reviews.",
            "Write descriptive prompts, and check the plan names the files you expect before accepting."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Which of these plans does NOT include Claude Code?",
            options: [
              "The free plan",
              "The Pro plan",
              "The Team plan",
              "The Enterprise plan"
            ],
            answer: [0],
            explanation: "Claude Code needs a paid plan (Pro, Max, Ultra, Team or Enterprise), a Console account, or a supported cloud provider. The free plan does not include it.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "You run claude inside the folder projects/shop. What can Claude Code access?",
            options: [
              "Only the files you paste into the prompt",
              "The projects/shop folder and all of its subfolders",
              "Every folder on your computer",
              "Only the README file in that folder"
            ],
            answer: [1],
            explanation: "Claude Code has access to the directory where you start it and all its subfolders.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "A teammate installed Claude Code with Homebrew. What should they know?",
            options: [
              "It works only on Windows",
              "It needs the desktop app to run",
              "It does not auto-update by default",
              "It cannot run the claude command"
            ],
            answer: [2],
            explanation: "The course notes that the Homebrew (and winget) install does not auto-update by default, unlike the main install script.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "What is a limitation of using Claude Code on the web?",
            options: [
              "It has no plan mode",
              "It cannot edit any files",
              "It runs only on Linux",
              "It works only with GitHub repositories"
            ],
            answer: [3],
            explanation: "Claude Code on the web works like the desktop app, but you are restricted to GitHub repositories.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "You want to use Claude Code inside a JetBrains IDE. What must you do first?",
            options: [
              "Install Claude Code in the terminal, because the plugin runs the claude command",
              "Install the VS Code extension",
              "Open claude.ai/code in a browser",
              "Create a CLAUDE.md file"
            ],
            answer: [0],
            explanation: "The JetBrains plugin runs the claude command, so the terminal install must exist first. Then install the plugin and restart the IDE.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "You want the newest Claude Code features as early as possible. Which environment should you use?",
            options: [
              "The web",
              "The terminal",
              "The desktop app",
              "A JetBrains IDE"
            ],
            answer: [1],
            explanation: "The course says features ship to the terminal first. IDE integrations are almost the same experience but are not described as first.",
            source: "03-installing-claude-code.md"
          },
          {
            type: "single",
            q: "How do you switch between permission modes and plan mode in a session?",
            options: [
              "Press Esc twice",
              "Type /context",
              "Press Shift + Tab",
              "Restart Claude Code"
            ],
            answer: [2],
            explanation: "Shift + Tab cycles through the modes. Esc twice on an empty prompt is used for rewind, not for changing modes.",
            source: "04-your-first-prompt.md"
          },
          {
            type: "single",
            q: "You need to add dark mode across a whole app. Which way to start is best?",
            options: [
              "Auto mode with the one-word prompt \"dark mode\"",
              "Manual mode, approving each edit with no plan",
              "Run /clear and then ask Claude to guess what you want",
              "Plan mode with a descriptive prompt, then review the plan before accepting it"
            ],
            answer: [3],
            explanation: "Plan mode is made for multi-step features. A descriptive prompt and a reviewed plan let you correct things before any code is written.",
            source: "04-your-first-prompt.md"
          }
        ]
      }
    },
    {
      id: "daily-workflows",
      title: "Daily workflows",
      lessons: [
        {
          title: "The Explore, Plan, Code, Commit workflow",
          source: "05-the-explore-plan-code-commit-workflow.md",
          html: "<p>The course calls this the one workflow to remember: <strong>Explore, Plan, Code, Commit</strong>. Many people jump straight to \"write the code\" and then spend more time fixing direction later.</p><h4>1-2. Explore and Plan</h4><p>Use <strong>plan mode</strong>. Claude cannot edit files there. It reads files and runs commands to learn how to solve the task. Example prompt: \"I need to add WebP conversion to our image upload pipeline. Find where it should happen, whether we need new dependencies, and how to approach it.\" Review the plan. Ask for changes if needed. This is the <em>best place to correct course</em>, because no code exists yet.</p><h4>3. Code</h4><p>Accept the plan with one of the \"Yes\" options. Your choice sets the permission mode (ask before each edit, or auto mode, or auto-accept edits). Tips:</p><ul><li><strong>Define success criteria</strong> so Claude knows what \"correct\" looks like.</li><li><strong>Add tools</strong>, e.g. a browser extension so Claude can test a web UI itself.</li><li><strong>Include a test suite</strong> that is a reliable source of truth, so Claude can keep checking its work.</li></ul><p>Tip: if Claude keeps hitting the same problem, ask it to save the fix in CLAUDE.md.</p><h4>4. Commit</h4><p>Test the changes yourself. Then run a <strong>subagent code reviewer</strong>. It has a fresh view and does not carry the main session's bias. Finally, ask Claude to write a commit message in your style.</p>",
          keyPoints: [
            "Explore and Plan in plan mode; it is the cheapest place to change direction.",
            "Give Claude clear success criteria, useful tools and a trustworthy test suite.",
            "Save repeated fixes to CLAUDE.md.",
            "Before committing, use a fresh subagent reviewer, then have Claude write the commit message."
          ]
        },
        {
          title: "Context management",
          source: "06-context-management.md",
          html: "<p>The context window is Claude's working memory. Every prompt, every file read, every tool call and every result adds to it. Space is limited, so use it well.</p><h4>When it fills up</h4><p>Claude Code <strong>compacts</strong> automatically: it summarizes important details and removes old tool results. Some details can be lost.</p><h4>Three commands</h4><table><tr><th>Command</th><th>What it does</th><th>Use when</th></tr><tr><td><code>/compact</code></td><td>Summarizes everything so far but keeps a memory of the work</td><td>You are still on the same feature and running low on space</td></tr><tr><td><code>/clear</code></td><td>Removes everything and starts fresh</td><td>You start a new feature and do not want old talk to bias it</td></tr><tr><td><code>/context</code></td><td>Shows context size and what uses the most space</td><td>You want to check the state of your context</td></tr></table><p>Things Claude should remember across sessions belong in CLAUDE.md, not in a long conversation.</p><h4>Tips to save space</h4><ul><li><strong>Be specific.</strong> A vague prompt looks small but costs more, because Claude must explore and reason more.</li><li><strong>Manage MCP servers.</strong> Each connected server takes some space (tool names and instructions). Turn off servers that are not needed for this project.</li><li><strong>Use subagents.</strong> They have their own separate context window. For a question like \"where are the authentication endpoints?\" a subagent does the search and returns only a short summary.</li></ul>",
          keyPoints: [
            "Everything you and Claude do adds to the context window.",
            "Automatic compaction frees space but can lose details.",
            "/compact to continue the same feature, /clear for a new one, /context to inspect.",
            "Specific prompts, fewer unused MCP servers and subagents all save context."
          ]
        },
        {
          title: "Code review",
          source: "07-code-review.md",
          html: "<p>Claude's summary of a task can be true and still leave out changes you would want to know about. So <strong>check a change twice</strong>: read the diff yourself, then get a review from a clean context.</p><h4>1. Read the diff</h4><p>Run <code>/diff</code> to see uncommitted changes, file by file. (<code>/diff</code> and <code>/code-review</code> read from git, so the project should be a git repository.) Look for three things:</p><ul><li>Changes you did not ask for, such as an edited config value.</li><li>Tests made weaker: skipped, deleted or loosened until they pass.</li><li>New packages or hard-coded values, such as a key in the code.</li></ul><p>Example of a hidden problem:</p><pre><code>- export const API_URL = import.meta.env.VITE_API_URL;\n+ export const API_URL = \"http://localhost:3000\";</code></pre><p>A production build would now send data to a local development address.</p><h4>2. Undo if needed</h4><p><code>/rewind</code> (or <code>Esc</code> twice on an empty prompt) restores files Claude edited with its editing tools. It does <em>not</em> roll back files changed only by shell commands, like a package install.</p><h4>3. Second opinion</h4><p><code>/code-review</code> starts from a <strong>clean context</strong> without the session's history. It reports findings and edits nothing unless you ask. Add <code>low</code> for fewer, surer findings, or <code>high</code> for a wider net.</p><h4>4. Sort each finding</h4><ol><li><strong>Fix now</strong>: real and important. Ask for evidence, e.g. run the tests and show the output.</li><li><strong>Ask why</strong>: you cannot confirm it. Quote it back and ask Claude to check again.</li><li><strong>Leave it</strong>: real but small; batch it for later.</li></ol><p>Do both checks when a change is big, risky or about to be shared with a teammate.</p>",
          keyPoints: [
            "A true summary can still hide changes; always read the diff with /diff.",
            "Watch for unrequested changes, weakened tests, new packages and hard-coded values.",
            "/rewind undoes Claude's file edits but not files changed only by shell commands.",
            "/code-review gives a second opinion from a clean context and edits nothing unless asked.",
            "Sort findings into fix now, ask why, or leave it, and ask for evidence with fixes."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Why is the planning stage the best place to correct Claude's direction?",
            options: [
              "Because no code has been written yet",
              "Because plan mode has a larger context window",
              "Because Claude cannot make mistakes in plan mode",
              "Because plans are saved to CLAUDE.md automatically"
            ],
            answer: [0],
            explanation: "Changing a plan is cheap because nothing has been built yet. The other options are not claims the course makes.",
            source: "05-the-explore-plan-code-commit-workflow.md"
          },
          {
            type: "single",
            q: "Which step most helps Claude be confident that its finished work is correct?",
            options: [
              "Keeping prompts as short as possible",
              "Writing clear success criteria into the plan",
              "Turning off the test suite to save time",
              "Removing all tools from the session"
            ],
            answer: [1],
            explanation: "Claude needs to know what \"correct\" looks like. Tests and tools also help, so removing them would make results less reliable.",
            source: "05-the-explore-plan-code-commit-workflow.md"
          },
          {
            type: "single",
            q: "Before committing, why does the course suggest a subagent code reviewer?",
            options: [
              "It runs faster than git",
              "It writes the commit message for you",
              "It looks at the code fresh, without the main session's bias",
              "It automatically fixes every bug"
            ],
            answer: [2],
            explanation: "A subagent starts without the history and assumptions of the long main session, so it acts like a fresh pair of eyes.",
            source: "05-the-explore-plan-code-commit-workflow.md"
          },
          {
            type: "single",
            q: "You finished one feature and are about to start a different one. You do not want the old conversation to bias the new work. What should you run?",
            options: [
              "/compact",
              "/context",
              "/diff",
              "/clear"
            ],
            answer: [3],
            explanation: "/clear starts fresh with no memory of the previous work. /compact keeps a summary, which is better when you continue the same feature.",
            source: "06-context-management.md"
          },
          {
            type: "multi",
            q: "Which habits help save context space? (Select all that apply.)",
            options: [
              "Writing specific prompts",
              "Turning off MCP servers you do not need for this project",
              "Using subagents for tasks where you only need the answer",
              "Writing very short, vague prompts so Claude explores freely"
            ],
            answer: [0, 1, 2],
            explanation: "Specific prompts, fewer unused servers and subagents all reduce context use. Vague prompts make Claude explore more, which costs more context.",
            source: "06-context-management.md"
          },
          {
            type: "single",
            q: "Claude's summary says \"Added form validation. All tests pass.\" The diff also shows:\n- export const API_URL = import.meta.env.VITE_API_URL;\n+ export const API_URL = \"http://localhost:3000\";\nWhat is the problem?",
            options: [
              "A production build would send requests to a local development address",
              "Nothing, because all tests pass",
              "The variable name is too long",
              "The password check was removed"
            ],
            answer: [0],
            explanation: "This is an unrequested, hard-coded value. Passing tests do not prove it is safe; reading the diff catches it.",
            source: "07-code-review.md"
          },
          {
            type: "single",
            q: "You run /rewind to undo a change. Which change will it NOT roll back?",
            options: [
              "Files Claude edited with its file editing tools",
              "Later shell changes to files Claude had edited",
              "Files changed only by a shell command, such as a package install",
              "A new file Claude wrote with its file editing tools"
            ],
            answer: [2],
            explanation: "Rewind restores files Claude edited with its editing tools, including later shell changes to them. Files touched only by shell commands are not rolled back.",
            source: "07-code-review.md"
          },
          {
            type: "single",
            q: "A review finding says a function does not trim spaces, but you can see it calls trim(). What should you do?",
            options: [
              "Fix it now anyway",
              "Leave it and never mention it",
              "Delete the related test",
              "Ask why: quote the finding back and ask Claude to check again"
            ],
            answer: [3],
            explanation: "If you cannot confirm a finding or it looks wrong, put it in the \"ask why\" pile. A reviewer reading cold can be wrong too.",
            source: "07-code-review.md"
          }
        ]
      }
    },
    {
      id: "memory-subagents-skills",
      title: "Customizing: CLAUDE.md, subagents and skills",
      lessons: [
        {
          title: "The CLAUDE.md file",
          source: "08-the-claude-md-file.md",
          html: "<p>Without written instructions, Claude starts each session knowing little about your project. It must explore again and may make assumptions. <strong>CLAUDE.md</strong> fixes this.</p><p>It is a Markdown file in the root of your project. Claude Code <strong>reads it automatically at the start of every session</strong> and adds it to your prompt. Think of it as onboarding notes for your codebase. (If there is no CLAUDE.md but there is an AGENTS.md, Claude Code reads AGENTS.md by default.)</p><h4>Example</h4><pre><code># Project\nNext.js app with Tailwind.\n\n# Commands\n- Run tests: `pnpm test`\n\n# Code Style\n- Use 2-space indentation\n- Prefer named exports</code></pre><h4>Two levels</h4><ul><li><strong>Project CLAUDE.md</strong>: in the project root. Commit it so the team shares it.</li><li><strong>User CLAUDE.md</strong>: in your configuration folder. Only for you, across all projects. Good for personal preferences.</li></ul><h4>Tips</h4><ul><li>If you keep correcting Claude, ask it to add the rule to CLAUDE.md.</li><li>Import docs with <code>@</code>, e.g. <code>See @README.md</code>. Imported files load every session, so import only what Claude always needs.</li><li>Start a project <em>without</em> CLAUDE.md, notice where you keep correcting Claude, then add only those things. Run <code>/init</code> to have Claude generate a first version.</li></ul>",
          keyPoints: [
            "CLAUDE.md is read automatically at the start of every session.",
            "Project CLAUDE.md is shared with the team; user CLAUDE.md is personal and applies to all projects.",
            "Save repeated corrections to CLAUDE.md.",
            "@-imported files load every session, so import only what is always needed.",
            "Start without one, then use /init and keep it short."
          ]
        },
        {
          title: "Subagents",
          source: "09-subagents.md",
          html: "<p>Exploring a codebase or researching on the web uses a lot of context, and much of what Claude finds is not needed for the main task. <strong>Subagents</strong> solve this.</p><h4>How they work</h4><p>Claude hands a task (for example \"explore this codebase\") to a subagent. The subagent has <strong>its own context window</strong>, does the work, and returns only a <strong>summary</strong>. You get the answer without the whole journey filling your main context. The trade-off: the main session does not see how the subagent reached its answer.</p><p>Claude Code has built-in subagents, such as a general-purpose one, an Explore one for fast code search, and a Plan one used in plan mode.</p><h4>Create your own</h4><p>Subagents are Markdown files with YAML frontmatter. The easiest way is to ask Claude:</p><pre><code>Create a code-reviewer subagent in .claude/agents/ that reviews code for bugs and readability. Make it read-only.</code></pre><ul><li><code>.claude/agents/</code> = this project only.</li><li><code>~/.claude/agents/</code> = all your projects.</li></ul><p>If the folder did not exist when the session started, restart Claude Code to load it. Claude writes a name, description and prompt; the description also tells Claude when to use it.</p><h4>More options</h4><ul><li><strong>Persistent memory</strong> lets a subagent remember across conversations.</li><li><strong>Preload skills</strong> with a <code>skills</code> key. Here the whole skill loads into the subagent's context.</li></ul>",
          keyPoints: [
            "A subagent works in its own context window and returns only a summary.",
            "This keeps your main context clean, but you lose sight of the subagent's steps.",
            "Put subagents in .claude/agents/ for one project or ~/.claude/agents/ for all projects.",
            "The description tells Claude when to call the subagent.",
            "Skills listed in a subagent's skills key load fully into its context."
          ]
        },
        {
          title: "Skills",
          source: "10-skills.md",
          html: "<p>If you keep explaining the same thing to Claude (your coding standards, how to structure PR feedback, your commit message format), you are repeating yourself. A <strong>skill</strong> lets you write it once.</p><h4>What a skill is</h4><p>A skill is a folder with a <code>SKILL.md</code> file. Its <strong>description</strong> is how Claude decides whether to use it. When you ask for something, Claude compares your request with the descriptions of all available skills and activates the ones that match.</p><h4>Where skills live</h4><ul><li><strong>Personal</strong>: <code>~/.claude/skills</code> in your home folder. Follows you across all projects (your commit style, how you like code explained).</li><li><strong>Project</strong>: <code>.claude/skills</code> in the repo root. Everyone who clones the repo gets them (team standards, brand guidelines).</li></ul><h4>Skills vs CLAUDE.md</h4><p>CLAUDE.md loads into <em>every</em> conversation, so it suits rules like \"always use TypeScript strict mode\". Skills load <em>on demand</em>: at first only the name and description are loaded, so your PR checklist does not use space while you debug.</p><h4>Running a skill</h4><p>Custom commands have been merged into skills. You can type <code>/name</code> to run one, and Claude can also run it when it sees the situation. To stop Claude from running it on its own, add <code>disable-model-invocation: true</code> to the frontmatter.</p>",
          keyPoints: [
            "A skill is written once and applied whenever it is relevant.",
            "Claude matches your request against skill descriptions.",
            "Personal skills: ~/.claude/skills; project skills: .claude/skills in the repo.",
            "Skills load on demand; CLAUDE.md loads in every conversation.",
            "disable-model-invocation: true stops Claude from running a skill by itself."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "When does Claude Code read the project's CLAUDE.md file?",
            options: [
              "Automatically at the start of every session",
              "Only when you type /init",
              "Only after a commit",
              "Only when a hook runs"
            ],
            answer: [0],
            explanation: "CLAUDE.md is read automatically every session. /init is only a way to generate a first version of the file.",
            source: "08-the-claude-md-file.md"
          },
          {
            type: "single",
            q: "You want a personal preference (for example, how you like code comments) to apply in all your projects but not affect teammates. Where should it go?",
            options: [
              "The project CLAUDE.md in the repo root",
              "The user-level CLAUDE.md in your configuration folder",
              "A .mcp.json file",
              "A PostToolUse hook"
            ],
            answer: [1],
            explanation: "The user-level CLAUDE.md is just for you and applies across all projects. The project file is shared with the team.",
            source: "08-the-claude-md-file.md"
          },
          {
            type: "single",
            q: "Why does the course suggest starting a project without a CLAUDE.md file?",
            options: [
              "Because CLAUDE.md slows down installation",
              "Because Claude ignores it for new projects",
              "To see where you keep correcting Claude, so the file stays short and focused",
              "Because only the user-level file is allowed at first"
            ],
            answer: [2],
            explanation: "Watching where you repeat corrections shows what really belongs in CLAUDE.md and keeps it compact.",
            source: "08-the-claude-md-file.md"
          },
          {
            type: "single",
            q: "Your CLAUDE.md contains the line \"See @docs/huge-api-spec.md\". What is the risk?",
            options: [
              "Claude will refuse to start",
              "Claude will read the README instead of CLAUDE.md",
              "The @ symbol deletes the file",
              "The imported file loads in every session, using context even when it is not needed"
            ],
            answer: [3],
            explanation: "Imported files load with CLAUDE.md every session, so the course advises importing only what Claude always needs.",
            source: "08-the-claude-md-file.md"
          },
          {
            type: "single",
            q: "What is the main benefit of a subagent?",
            options: [
              "It does the work in its own context window and returns only a summary",
              "It shares the same context window, so it sees everything",
              "It makes CLAUDE.md unnecessary",
              "It can only run in plan mode"
            ],
            answer: [0],
            explanation: "A subagent has a separate context window, so the exploration does not clutter your main context. You get the answer without the journey.",
            source: "09-subagents.md"
          },
          {
            type: "single",
            q: "You want your new code-reviewer subagent to be available in all your projects. Where do you save it?",
            options: [
              ".claude/agents/ in the current project",
              "~/.claude/agents/ in your home folder",
              ".claude/skills/ in the current project",
              "Inside CLAUDE.md"
            ],
            answer: [1],
            explanation: "~/.claude/agents/ applies to all your projects; .claude/agents/ applies only to the current project.",
            source: "09-subagents.md"
          },
          {
            type: "single",
            q: "How does Claude decide to use a skill when you make a request?",
            options: [
              "It picks the newest skill",
              "It loads every skill fully into every conversation",
              "It compares your request with the skills' descriptions",
              "It only uses a skill if CLAUDE.md names it"
            ],
            answer: [2],
            explanation: "The description is the matching criteria. Only names and descriptions are loaded at first, so skills do not fill the context.",
            source: "10-skills.md"
          },
          {
            type: "single",
            q: "You have a deploy skill and want it to run only when you type /deploy yourself. What do you add to its frontmatter?",
            options: [
              "model: deploy",
              "allowed-tools: none",
              "skills: deploy",
              "disable-model-invocation: true"
            ],
            answer: [3],
            explanation: "Claude can run skills on its own when it recognizes the situation. disable-model-invocation: true stops that.",
            source: "10-skills.md"
          }
        ]
      }
    },
    {
      id: "mcp-and-hooks",
      title: "Customizing: MCP and hooks",
      lessons: [
        {
          title: "MCP",
          source: "11-mcp.md",
          html: "<p>A lot of useful context lives outside your code: databases, project management apps, public repositories. <strong>MCP (Model Context Protocol)</strong> is an open standard that connects Claude Code to these external tools and data sources. Claude then decides by itself when to use them.</p><h4>Examples</h4><ul><li>A Linear MCP server brings in details of your team's issues.</li><li>A docs server such as Context7 gives up-to-date documentation for a dependency.</li></ul><h4>Adding servers</h4><p>Use <code>claude mcp add</code>. Two main types:</p><ul><li><strong>HTTP</strong>: remote services hosted by the provider, over the network.</li><li><strong>Stdio</strong>: local processes on your machine.</li></ul><p>Inside a session, <code>/mcp</code> shows connected servers and their status, and lets you disable ones you do not need.</p><h4>Scopes</h4><ol><li><strong>Local</strong>: this project, only you.</li><li><strong>User</strong>: all your projects.</li><li><strong>Project</strong>: a <code>.mcp.json</code> file checked into version control, so everyone gets the same servers.</li></ol><h4>Context cost</h4><p>Connected servers add tool names and instructions to your context even when unused. Tool search is on by default, so full tool definitions stay out until needed, but each server still takes some space. Disable unused servers. If a tool has a CLI (like <code>gh</code> for GitHub), the CLI is more context-efficient. You can also pair a server with a skill that teaches Claude how to use it well.</p>",
          keyPoints: [
            "MCP connects Claude Code to external tools and data sources.",
            "Add servers with claude mcp add; HTTP is remote, stdio is local.",
            "Scopes: local, user, or project (.mcp.json shared through version control).",
            "Servers use context even when idle; disable unused ones with /mcp.",
            "A CLI equivalent is more context-efficient than an MCP server."
          ]
        },
        {
          title: "Hooks",
          source: "12-hooks.md",
          html: "<p>You can write \"run Prettier after every edit\" in CLAUDE.md, and Claude will <em>usually</em> do it. A <strong>hook</strong> is different: it is <strong>deterministic</strong>. Claude Code runs it every time its event happens. It does not depend on Claude remembering.</p><h4>Uses</h4><ul><li>Auto-format after file edits</li><li>Log all commands for compliance</li><li>Block dangerous actions, like changing production files</li><li>Notify you when Claude finishes</li></ul><h4>How they work</h4><p>Hooks go in <code>settings.json</code>. You pick an <strong>event</strong>, optionally a <strong>matcher</strong> (which tools), and a <strong>command</strong>. Common events:</p><ul><li><code>PreToolUse</code>: before a tool call</li><li><code>PostToolUse</code>: after a tool call</li><li><code>UserPromptSubmit</code>: when you submit a prompt</li><li><code>Stop</code>: when Claude finishes responding</li><li><code>Notification</code>: when Claude sends a notification</li></ul><p><code>/hooks</code> shows a read-only list of your hooks.</p><h4>Example</h4><p>A <code>PostToolUse</code> hook with matcher <code>\"Edit|Write\"</code> can run your formatter after Claude uses those tools. Note: edits made with shell commands like <code>sed</code> do not trigger it.</p><h4>Blocking with PreToolUse</h4><p>The hook gets the tool name and input as JSON on stdin. Its exit code decides:</p><ul><li><strong>0</strong>: continue.</li><li><strong>2</strong>: block. The stderr message goes back to Claude so it can adjust.</li><li><strong>Other</strong>: non-blocking error shown to you.</li></ul><h4>Sharing</h4><p>Hooks in <code>.claude/settings.json</code> are project-level and can be committed. Use <code>CLAUDE_PROJECT_DIR</code> to point to scripts in your project. Rule: if it must happen every time, put it in a hook, not a prompt.</p>",
          keyPoints: [
            "Hooks are deterministic: they run every time their event happens.",
            "Configure hooks in settings.json with an event, optional matcher and command.",
            "PostToolUse is good for formatting and logging; PreToolUse can block actions.",
            "In PreToolUse, exit code 2 blocks and sends stderr back to Claude.",
            "Project hooks in .claude/settings.json can be shared through the repo."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You want everyone who clones the repo to get the same MCP servers automatically. Which scope do you use?",
            options: [
              "Project scope, with a .mcp.json file checked into version control",
              "Local scope",
              "User scope",
              "A personal CLAUDE.md file"
            ],
            answer: [0],
            explanation: "Project scope uses a .mcp.json file in version control so the whole team shares it. Local and user scopes are only for you.",
            source: "11-mcp.md"
          },
          {
            type: "single",
            q: "You want to connect a tool that runs as a local process on your own machine. Which MCP server type is this?",
            options: [
              "HTTP server",
              "Stdio server",
              "Hook server",
              "Subagent server"
            ],
            answer: [1],
            explanation: "Stdio servers are local processes. HTTP servers are remote services hosted by the provider.",
            source: "11-mcp.md"
          },
          {
            type: "single",
            q: "Why might you use the gh command-line tool instead of a GitHub MCP server?",
            options: [
              "MCP servers cannot talk to GitHub",
              "gh is the only way to read code",
              "The CLI is more context-efficient because it does not add a listing for each tool",
              "MCP servers work only on the web"
            ],
            answer: [2],
            explanation: "Each MCP server adds tool names and instructions to context. A CLI equivalent avoids that cost.",
            source: "11-mcp.md"
          },
          {
            type: "single",
            q: "Your context is filling up and you suspect unused MCP servers. Which command lets you see connected servers and disable some?",
            options: [
              "/hooks",
              "/diff",
              "claude --debug",
              "/mcp"
            ],
            answer: [3],
            explanation: "/mcp shows what is connected, its status, and lets you disable servers. /hooks lists hooks, not servers.",
            source: "11-mcp.md"
          },
          {
            type: "single",
            q: "Your CLAUDE.md says \"run Prettier after every edit\", but sometimes Claude forgets. What is the better fix?",
            options: [
              "Use a PostToolUse hook, because hooks run every time their event happens",
              "Write the rule in capital letters",
              "Repeat the rule in every prompt",
              "Move the rule to a skill description"
            ],
            answer: [0],
            explanation: "Instructions in prompts or CLAUDE.md are followed most of the time. A hook is deterministic, so it is the right tool for \"every time\".",
            source: "12-hooks.md"
          },
          {
            type: "single",
            q: "A PreToolUse hook script finds rm -rf in a bash command. Which exit code should it use to block the action and tell Claude why?",
            options: [
              "Exit code 0",
              "Exit code 2",
              "Exit code 1",
              "Any exit code; all of them block"
            ],
            answer: [1],
            explanation: "Exit code 2 blocks the call and sends stderr back to Claude. 0 lets it continue, and other codes are non-blocking errors.",
            source: "12-hooks.md"
          },
          {
            type: "single",
            q: "You set a PostToolUse hook with matcher \"Edit|Write\" to run your formatter. One file Claude changed was not formatted. What is a likely reason?",
            options: [
              "Hooks only run once per day",
              "PostToolUse runs before the tool call",
              "Claude changed that file with a shell command like sed, which does not trigger this hook",
              "The hook needs to be in CLAUDE.md instead"
            ],
            answer: [2],
            explanation: "The matcher only fires on the Edit and Write tools. Shell edits such as sed do not trigger it.",
            source: "12-hooks.md"
          },
          {
            type: "multi",
            q: "Which of these are good uses for hooks? (Select all that apply.)",
            options: [
              "Auto-formatting files after Claude edits them",
              "Blocking bash commands that contain rm -rf",
              "Explaining your team's preferred tone for PR descriptions",
              "Sending yourself a notification when Claude finishes"
            ],
            answer: [0, 1, 3],
            explanation: "Formatting, blocking dangerous commands and notifications are listed hook uses. Guidance about tone is knowledge, which fits CLAUDE.md or a skill better.",
            source: "12-hooks.md"
          }
        ]
      }
    }
  ]
});

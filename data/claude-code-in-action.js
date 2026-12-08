window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "claude-code-in-action",
  title: "Claude Code in Action",
  level: "Intermediate",
  order: 6,
  summary: "This course shows how to run long, less supervised Claude Code sessions and still trust the result. You learn to steer long sessions, write instructions Claude follows, enforce rules with hooks, automate repeat work, and check what Claude did when nobody was watching. It is for developers who already use Claude Code for single prompts and want longer, team-wide workflows.",
  modules: [
    {
      id: "steer-the-work",
      title: "Steer the Work",
      lessons: [
        {
          title: "Steering Long Sessions",
          source: "01-steering-long-sessions.md",
          html: "<p>Short tasks are easy: you ask, Claude works, you check. Long tasks, like a refactor across many files, can take hours. The course says two habits help most: <strong>scope the work before Claude starts</strong>, and <strong>steer it while it runs</strong>.</p><h4>1. Scope first with plan mode</h4><p>In plan mode Claude reads the code and proposes a plan without editing your source files. Read the plan carefully, not quickly. If something is missing, ask Claude to add it. Fixing a plan is much faster than cleaning up after a bad run.</p><h4>2. Steer with compact</h4><p><code>/compact</code> summarizes the conversation, keeps the summary as the new context, and deletes the old messages. This frees space, but something important can get lost. So add instructions after the command to say what the summary must keep:</p><pre><code>/compact Focus on the --version flag implementation</code></pre><h4>3. Steer with rewind</h4><p>Every prompt you send creates a checkpoint. Press <strong>Escape twice on an empty prompt</strong> to open the rewind menu. Options:</p><ul><li><strong>Restore code and conversation</strong>, <strong>Restore conversation</strong>, or <strong>Restore code</strong> only.</li><li><strong>Summarize from here</strong>: compresses everything after the checkpoint (good for a side conversation).</li><li><strong>Summarize up to here</strong>: compresses everything before it (good for a long setup phase).</li></ul><h4>4. More autonomy: goal and loop</h4><ul><li><code>/goal</code> sets a finish condition. Claude keeps working across turns until a fast evaluator agrees the condition is met. The evaluator only reads the transcript, so the condition must be checkable from output, such as test results. Cancel with <code>/goal clear</code>.</li><li><strong>Loop</strong> runs a prompt on an interval (fixed or self-paced), for example to watch a CI run or deploy. Press Escape to stop a self-paced loop while it waits. A fixed-interval loop runs until you ask Claude to cancel it or seven days pass.</li></ul><h4>5. Parallel work with worktrees</h4><p>Two sessions editing the same files cause conflicts. With worktrees, each session gets its own file tree, so they cannot overwrite each other. A clean worktree is removed when its session exits. A <code>.worktreeinclude</code> file at the repo root lists git-ignored files (like an env file) to copy into each worktree.</p>",
          keyPoints: [
            "Scope with plan mode and read the plan carefully before Claude edits anything.",
            "Add instructions after /compact so the summary keeps what matters.",
            "Double Escape on an empty prompt opens rewind; each prompt is a checkpoint.",
            "/goal needs a condition the evaluator can check from the transcript.",
            "Use worktrees so parallel sessions do not edit the same files."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You are about to ask Claude for a refactor across a dozen files. What should you do first?",
            options: [
              "Let Claude start editing at once and clean up afterwards",
              "Use plan mode, then read the plan carefully and fix gaps before execution",
              "Run /compact so the context is empty before the work starts",
              "Set a fixed-interval loop that repeats the refactor prompt"
            ],
            answer: [1],
            explanation: "Plan mode lets Claude research and propose changes without editing source files. Iterating on the plan is faster than letting Claude run and cleaning up the mess later.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "single",
            q: "You finished debugging an hour ago. Now you only care about some API changes, and the context is filling up. What is the best move?",
            options: [
              "Run /goal clear to remove the old messages",
              "Run /compact with no extra text and trust the summary",
              "Run /compact followed by an instruction to focus on the API changes",
              "Open the rewind menu and choose Restore code"
            ],
            answer: [2],
            explanation: "Text written after /compact shapes what the summary keeps. A plain /compact may drop the details you care about, and Restore code only rolls back files.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "single",
            q: "How do you open the rewind menu in Claude Code?",
            options: [
              "Press shift-tab until the status bar says rewind",
              "Run /compact with the word rewind after it",
              "Set a /goal that names an earlier prompt",
              "Press Escape twice on an empty prompt"
            ],
            answer: [3],
            explanation: "The lesson says to double tap Escape on an empty prompt. Shift-tab cycles permission modes, not checkpoints.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "single",
            q: "You had a long setup phase early in the session. You want to compress it but keep the later implementation messages intact. Which rewind option fits?",
            options: [
              "Summarize from here",
              "Summarize up to here",
              "Restore conversation",
              "Restore code and conversation"
            ],
            answer: [1],
            explanation: "Summarize up to here compresses everything before the checkpoint. Summarize from here does the opposite and compresses everything after it.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "single",
            q: "A teammate writes: /goal make the billing code feel cleaner and more professional. What is the main problem?",
            options: [
              "The evaluator only reads the transcript, so the condition must be something checkable from output, like test results",
              "A goal can only run for one turn, so the work will stop early",
              "Goals cannot touch files inside src/billing",
              "A goal must always be started inside a worktree"
            ],
            answer: [0],
            explanation: "A goal works when the evaluator can confirm it from what Claude prints. \"Feel cleaner\" cannot be checked; \"all tests in src/billing pass\" can.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "multi",
            q: "Which statements about worktrees are true according to the lesson? (Select all that apply.)",
            options: [
              "Each session gets its own independent file tree",
              "A clean worktree is removed automatically when its session exits",
              "A .worktreeinclude file lists git-ignored files to copy into each worktree",
              "Worktrees let two sessions safely share one file tree at the same time"
            ],
            answer: [0, 1, 2],
            explanation: "Worktrees give each session its own tree so they cannot clobber each other. Sharing one tree is exactly the conflict worktrees avoid.",
            source: "01-steering-long-sessions.md"
          },
          {
            type: "single",
            q: "You want Claude to keep checking a running CI pipeline and act when its state changes. Which tool fits best?",
            options: [
              "/compact with a focus instruction",
              "The rewind menu",
              "A /goal with a vague finish condition",
              "A loop that runs a prompt on an interval"
            ],
            answer: [3],
            explanation: "Loop runs a prompt on an interval and is meant for polling external things like a CI run or deploy. Compact and rewind manage context, not polling.",
            source: "01-steering-long-sessions.md"
          }
        ]
      }
    },
    {
      id: "instructions-and-skills",
      title: "Configure Claude: CLAUDE.md and Skills",
      lessons: [
        {
          title: "A CLAUDE.md That Follows",
          source: "02-a-claude-md-that-follows.md",
          html: "<p>Many people keep adding rules to CLAUDE.md until it is huge, and then Claude ignores parts of it. This is how the file works: CLAUDE.md is <strong>guidance, not enforced configuration</strong>. Every line competes with every other line for attention. <strong>The leaner the file, the more of it Claude follows.</strong></p><h4>Is CLAUDE.md the right place?</h4><p>Soft conventions belong in CLAUDE.md. Hard rules that must never be broken, like <em>never push to main</em>, belong in a <strong>pre-tool-use hook</strong>. A hook is code that runs before an action and can actually block it.</p><h4>Four locations, all loaded together</h4><table><tr><th>Location</th><th>Use</th></tr><tr><td>Managed policy</td><td>Org-level file controlled by the platform team; cannot be excluded</td></tr><tr><td>User</td><td>Your personal preferences for every project on your machine</td></tr><tr><td>Project</td><td>Shared with the team, checked into the repo</td></tr><tr><td>Local</td><td>Ignored by git; your own notes for this one repo</td></tr></table><h4>Imports</h4><p>You can split a long file with lines like <code>@.claude/conventions/testing.md</code>. At launch these files are expanded inline, so imports help organization but <strong>do not reduce context</strong>.</p><h4>Phrasing that sticks</h4><ul><li><strong>Specific and checkable:</strong> not \"follow best practices for API routes\" but \"Put new API routes in <code>src/api/handlers</code>, one per file.\"</li><li><strong>Name the replacement:</strong> not \"Don't use default exports\" but \"Use named exports, not default exports.\"</li><li><strong>Emphasis is a budget:</strong> words like IMPORTANT only help if few rules use them. Save them for the two or three rules that hurt most when broken.</li></ul><h4>Keep revising</h4><p>When Claude does something wrong, treat it as a bug report against CLAUDE.md. You can ask Claude to add the rule for you. If you cannot justify a line, delete it.</p>",
          keyPoints: [
            "CLAUDE.md is guidance; long files are followed less reliably.",
            "Put rules that must never be broken in hooks, not CLAUDE.md.",
            "Managed policy, user, project and local files all load together.",
            "Imports organize the file but still load everything at launch.",
            "Write specific, checkable rules that name the replacement; use emphasis sparingly."
          ]
        },
        {
          title: "Verification Skills",
          source: "03-verification-skills.md",
          html: "<p>Skills automate repeated work. The course says the first skill worth building is one that <strong>verifies Claude's own work</strong>.</p><h4>Why verification first</h4><p>Normally you must remember to ask Claude to run tests or read the diff. If you forget once, bad code slips through. A verification skill removes that dependency. When a change matches the skill's <strong>description</strong>, the skill fires on its own and:</p><ol><li>Runs the test suite.</li><li>Reads the diff.</li><li>Checks that no test was weakened just to make it pass.</li><li>Reports pass or fail with evidence.</li></ol><p>The third step matters: a test can be quietly loosened so it always passes. \"Done\" means the checks were run and observed, and the results stated clearly, not that the code looks right.</p><p>Rule of thumb: <em>if you typed the same multi-step instruction twice, make it a skill</em> (for example a release checklist, a migration recipe, or a pre-PR check).</p><h4>What goes in a skill folder</h4><ul><li><code>SKILL.md</code>: name, description (the trigger), and the procedure. Keep it lean.</li><li><code>reference.md</code>: detailed material, linked from SKILL.md. Claude reads it only when needed.</li><li>Scripts such as <code>check.sh</code>: Claude runs them instead of loading their text into context.</li></ul><h4>Which surface owns which rule</h4><table><tr><th>Kind of rule</th><th>Where it goes</th></tr><tr><td>Always-on conventions (naming, file locations)</td><td>CLAUDE.md</td></tr><tr><td>Procedures for a kind of task</td><td>A skill</td></tr><tr><td>Must never be skipped</td><td>A hook (code that runs)</td></tr></table><p>Only skill descriptions load into context until a skill is needed, so packaging procedures is cheap. Check the skill into <code>.claude/skills</code> so the whole team gets it.</p>",
          keyPoints: [
            "A verification skill checks work automatically, so nobody has to remember to ask.",
            "It runs tests, reads the diff, checks no test was weakened, and reports evidence.",
            "Keep SKILL.md lean; put depth in reference.md and tools in scripts.",
            "CLAUDE.md for conventions, skills for procedures, hooks for rules that cannot be skipped."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your team must never push directly to main. Where should this rule live?",
            options: [
              "In the project CLAUDE.md, written in capital letters",
              "In your local CLAUDE.md so only you see it",
              "In a pre-tool-use hook that can block the action",
              "In the description of a verification skill"
            ],
            answer: [2],
            explanation: "CLAUDE.md and skills are instructions Claude usually follows. A hook is code that runs before the action and can actually stop it, which is what a hard rule needs.",
            source: "02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "You split a long project CLAUDE.md into three files using @ imports. What does this change?",
            options: [
              "It organizes the file, but imported files are expanded inline at launch, so context is not reduced",
              "It reduces context, because imported files load only when Claude needs them",
              "It moves the rules into managed policy so they cannot be excluded",
              "It turns the imported rules into enforced configuration"
            ],
            answer: [0],
            explanation: "The lesson stresses that imports are for organizing, not shrinking. Everything still loads up front.",
            source: "02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "Which rewrite of \"Don't use default exports\" follows the lesson's advice best?",
            options: [
              "IMPORTANT: NEVER use default exports",
              "Use named exports, not default exports",
              "Follow best practices for exports",
              "Avoid default exports where possible"
            ],
            answer: [1],
            explanation: "Good rules name the replacement so nothing is left open. Adding shouting words only spends the emphasis budget without saying what to do instead.",
            source: "02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "You are refactoring on your own branch and want Claude to remember some architecture decisions for this repo only, without affecting your team. Which CLAUDE.md location fits?",
            options: [
              "Managed policy",
              "User",
              "Project",
              "Local"
            ],
            answer: [3],
            explanation: "Local is ignored by git and is just yours for one repository. Project is shared with the team, and User applies to all your projects.",
            source: "02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "Why does a good verification skill read the diff to check that no test was weakened?",
            options: [
              "Reading the diff makes the test suite run faster",
              "The diff decides which CLAUDE.md file gets loaded",
              "A test can be quietly loosened so it passes no matter what, so green alone is not proof",
              "The skill description cannot trigger without reading a diff"
            ],
            answer: [2],
            explanation: "Passing tests mean little if a test was loosened to pass. The skill confirms tests were not weakened before reporting success.",
            source: "03-verification-skills.md"
          },
          {
            type: "single",
            q: "Your verification skill needs long background notes and a check.sh script that runs all gates. How should you set up the skill folder?",
            options: [
              "Paste the notes and the full script text into SKILL.md so Claude always sees them",
              "Move the notes into the project CLAUDE.md and the script into a hook",
              "Create one separate skill for each paragraph of the notes",
              "Keep SKILL.md lean, link a reference.md for the notes, and put check.sh in the folder for Claude to run"
            ],
            answer: [3],
            explanation: "Side files keep SKILL.md short: reference.md is read only when needed, and scripts are executed rather than loaded into context.",
            source: "03-verification-skills.md"
          }
        ]
      }
    },
    {
      id: "permissions-and-hooks",
      title: "Configure Claude: Permission Modes and Hooks",
      lessons: [
        {
          title: "Permission Modes",
          source: "04-permission-modes.md",
          html: "<p>Permission modes let you decide <strong>once</strong> what Claude may run without asking you. You pick a mode that fits the job instead of approving every action.</p><h4>The six modes</h4><table><tr><th>Mode</th><th>What runs without asking</th></tr><tr><td>Manual</td><td>Reads only; everything else asks</td></tr><tr><td>Accept edits</td><td>Reads, file edits and common file-system bash commands; you review afterwards</td></tr><tr><td>Plan</td><td>Researches and proposes, never edits</td></tr><tr><td>Auto</td><td>Everything, but a separate classifier model reviews most actions first</td></tr><tr><td>Don't ask</td><td>File reads in your working directories and pre-approved tools; anything that would prompt is auto-denied</td></tr><tr><td>Bypass permissions</td><td>Skips all checks; only inside an isolated container or VM</td></tr></table><p>Press <strong>shift-tab</strong> to cycle the everyday modes (manual, accept edits, plan, auto). The status bar shows the current mode.</p><h4>Auto mode and its classifier</h4><p>The classifier guards <strong>intent</strong>. It watches for actions that go beyond what you asked, such as production deploys and migrations, force pushing, piping downloaded code into a shell, sending sensitive data to outside endpoints, or destroying files that existed before the session. It allows normal work: local edits, installing dependencies from your lock file, read-only requests, and pushing to your own branch.</p><p>The classifier does <strong>not</strong> check correctness. Broken code is not dangerous, so it passes. That is why you pair auto mode with a <strong>stop hook that runs your tests</strong>: auto guards intent before actions, the hook guards correctness after. The guardrails are still evolving, so check the docs for current lists.</p><h4>Don't ask for unattended runs</h4><p>Use don't ask for CI, scheduled jobs and overnight batches. Nobody is there to approve, so anything that would prompt is denied and the pipeline keeps moving instead of hanging.</p>",
          keyPoints: [
            "Shift-tab cycles manual, accept edits, plan and auto; the status bar shows the mode.",
            "Auto's classifier checks intent, not whether the code works.",
            "Pair auto mode with a stop hook that runs tests.",
            "Don't ask suits unattended pipelines; prompts are auto-denied.",
            "Bypass permissions only inside isolated containers or VMs."
          ]
        },
        {
          title: "Hooks",
          source: "05-hooks.md",
          html: "<p>A CLAUDE.md rule is a request: Claude <em>usually</em> follows it. A <strong>hook</strong> is deterministic code that runs at a fixed point in the loop, so Claude cannot skip it.</p><h4>Hook events worth knowing</h4><p>There are around 30 events. The common ones:</p><ul><li><strong>PreToolUse</strong>: before a tool call. Your main enforcement tool; it can stop a call.</li><li><strong>PostToolUse</strong>: after a successful tool call. Good for auto-format or lint.</li><li><strong>Stop</strong> (and <strong>SubagentStop</strong>): when Claude wants to end its turn. You can refuse.</li><li><strong>PreCompact / PostCompact</strong>: around compaction.</li><li><strong>InstructionsLoaded</strong>: when a CLAUDE.md or rule file loads; useful for auditing.</li><li><strong>SessionStart</strong>: primes the environment. The <code>startup</code> source runs only on fresh starts.</li></ul><p>To re-inject context after compaction, use <strong>SessionStart with the <code>compact</code> matcher</strong>, not PostCompact.</p><h4>PreToolUse decisions in JSON</h4><p>Print JSON and exit 0. The field <code>permissionDecision</code> can be <code>allow</code>, <code>deny</code> or <code>ask</code> (a rare fourth value, <code>defer</code>, is for non-interactive <code>-p</code> runs). You can also return <code>updatedInput</code> to <strong>rewrite</strong> the call, for example to redact a secret and still run the command. Warning: <code>updatedInput</code> replaces the whole input object, so echo back fields you are not changing.</p><h4>Exit codes</h4><ul><li><strong>0</strong>: success. JSON on stdout is parsed. Plain text is ignored on most events, but added to context on SessionStart, UserPromptSubmit and UserPromptExpansion.</li><li><strong>2</strong>: blocking error. Stderr is fed back to Claude.</li><li><strong>Anything else (including 1)</strong>: non-blocking. Stderr is logged and Claude carries on.</li></ul><p>Exit 2 can block Stop (\"you are not done\"). PostToolUse runs after the tool, so it is too late to stop the call, but it can feed text back. Some events, like Notification and SessionStart, ignore blocking.</p><h4>Example pattern</h4><p>A PreToolUse hook on Bash spots an <code>sk_live_</code> secret and swaps it for a placeholder: the command still runs, but the secret never goes through.</p>",
          keyPoints: [
            "Hooks turn \"Claude usually follows\" into \"Claude cannot skip\".",
            "PreToolUse can allow, deny, ask, or rewrite a call with updatedInput.",
            "Exit 2 blocks; exit 1 does NOT block.",
            "Use SessionStart with the compact matcher to restore context after compaction.",
            "updatedInput replaces the whole input, so echo unchanged fields."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A nightly CI job runs Claude Code with no human around. Which permission mode does the lesson recommend so the job never hangs waiting for approval?",
            options: [
              "Manual",
              "Accept edits",
              "Don't ask",
              "Plan"
            ],
            answer: [2],
            explanation: "Don't ask allows reads and pre-approved tools and auto-denies anything that would prompt, so the pipeline keeps moving. Manual would stop and wait for approvals no one gives.",
            source: "04-permission-modes.md"
          },
          {
            type: "single",
            q: "Auto mode's classifier and a stop hook that runs your tests are meant to be used together. Which statement describes what each one guards?",
            options: [
              "The classifier guards correctness; the stop hook guards which commands may run",
              "The classifier guards intent before actions run; the stop hook checks the code actually works after Claude finishes",
              "Both guard the same thing, so you only need one of them",
              "The stop hook replaces the classifier when you leave the session"
            ],
            answer: [1],
            explanation: "The classifier reviews what Claude is trying to do and blocks risky moves, but it does not check whether code works. A test-running stop hook covers correctness.",
            source: "04-permission-modes.md"
          },
          {
            type: "multi",
            q: "Which actions is auto mode's classifier designed to block? (Select all that apply.)",
            options: [
              "Force pushing",
              "Sending sensitive data to external endpoints",
              "Local edits in your project",
              "Installing dependencies from your lock file",
              "Production deploys and migrations"
            ],
            answer: [0, 1, 4],
            explanation: "The classifier blocks moves that go beyond your request, like force pushes, data sent outside, and production deploys. Local edits and lock-file installs are everyday work it allows.",
            source: "04-permission-modes.md"
          },
          {
            type: "single",
            q: "A teammate's hook should stop a risky command, but the command still runs. The hook prints an error and exits with code 1. What is wrong?",
            options: [
              "Exit 1 is non-blocking; the hook must exit 2 to block",
              "Exit 1 blocks, so the problem must be the matcher",
              "Hooks can only block when they print plain text to stdout",
              "Only PostToolUse hooks are allowed to block commands"
            ],
            answer: [0],
            explanation: "Exit 2 is the blocking code. Any other non-zero code, including 1, is logged and Claude carries on.",
            source: "05-hooks.md"
          },
          {
            type: "single",
            q: "Your PreToolUse hook returns updatedInput with only a new \"command\" value to redact a secret. What must you remember?",
            options: [
              "updatedInput only works when the hook exits with code 2",
              "updatedInput is merged with the original, so nothing else is needed",
              "updatedInput is only read by PostToolUse hooks",
              "updatedInput replaces the whole input object, so echo back the fields you are not changing"
            ],
            answer: [3],
            explanation: "The lesson warns that updatedInput replaces the entire input. Fields you leave out are lost.",
            source: "05-hooks.md"
          },
          {
            type: "single",
            q: "After compaction you want a hook to print a short summary of the files you were working on, so Claude picks up where it left off. Which hook do you use?",
            options: [
              "PostCompact",
              "PreCompact",
              "SessionStart with the compact matcher",
              "InstructionsLoaded"
            ],
            answer: [2],
            explanation: "The lesson says to re-inject context after compaction with SessionStart and the compact matcher, not PostCompact. Plain text from SessionStart is added to context.",
            source: "05-hooks.md"
          }
        ]
      }
    },
    {
      id: "automate-repeat-work",
      title: "Automate Repeat Work",
      lessons: [
        {
          title: "Scheduled Tasks and Headless Mode",
          source: "06-scheduled-tasks-and-headless.md",
          html: "<p>Once you trust Claude with a task, stop starting it by hand. Think of a spectrum: at one end, <strong>cloud scheduled tasks</strong> where you build nothing; at the other, <strong>headless mode</strong> and the <strong>Agent SDK</strong>, run from your own code.</p><h4>Cloud scheduled tasks</h4><p>Formerly called routines. A scheduled task bundles a <strong>prompt</strong>, a <strong>repository</strong> and any <strong>connectors</strong>, and runs on Anthropic's infrastructure when a <strong>trigger</strong> fires. Triggers can be a cron schedule, an HTTP POST to its API endpoint, or a GitHub event such as a new pull request. Good fits: a morning dependency audit, a PR triager, a daily scan of Sentry tickets.</p><p>Create one at <code>claude.ai/code/routines</code> or with <code>/schedule</code> in Claude Code, e.g. <code>/schedule daily dependency audit at 9am</code>.</p><p>Know the limits:</p><ul><li>It is a research preview; behavior may change.</li><li>A recurring schedule runs <strong>at most hourly</strong>.</li><li>Runs start from a fresh clone of the default branch and push to a <code>claude/</code> branch unless your prompt names another. Use GitHub branch protection rules or rulesets to control where runs can push.</li></ul><h4>Headless mode (<code>-p</code>)</h4><p><code>claude -p \"...\"</code> runs one shot with no interactive UI. It reads stdin and writes stdout, so it pipes like any shell tool. By default it loads the same context as an interactive session (hooks, skills, plugins, MCP servers, CLAUDE.md).</p><ul><li><strong>Structured output:</strong> add <code>--output-format json</code> and <code>--json-schema</code>. The matching object is in the <code>structured_output</code> field, e.g. <code>jq '.structured_output.functions'</code>.</li><li><strong>Multi-step:</strong> save the <code>session_id</code> from JSON output and later run <code>claude --resume</code> with it.</li><li><strong><code>--bare</code>:</strong> skips auto-discovery of hooks, skills, plugins, MCP servers and CLAUDE.md. You get Bash, file read and file edit tools plus what you pass with flags like <code>--settings</code>. Same setup on every machine, faster startup. It does not use your subscription login, so set <code>ANTHROPIC_API_KEY</code>.</li></ul><h4>Agent SDK</h4><p>A TypeScript or Python library that embeds Claude Code in your app. You call <code>query</code> with a prompt and options (allowed tools, system prompt, permission mode) and handle the streamed messages.</p><h4>Which to choose</h4><p>Start with scheduled tasks. Use <code>-p</code> when the job needs your pipeline, <code>--bare</code> when CI needs the same setup everywhere, and the Agent SDK when the work belongs in your product.</p>",
          keyPoints: [
            "A scheduled task = prompt + repo + connectors + trigger, on Anthropic's infrastructure.",
            "Recurring schedules run at most hourly; runs push to a claude/ branch by default.",
            "claude -p runs one shot and pipes like a shell tool.",
            "With --json-schema, read the result from structured_output.",
            "--bare skips local auto-discovery for consistent CI runs and needs ANTHROPIC_API_KEY."
          ]
        },
        {
          title: "GitHub Actions and Code Review",
          source: "07-github-actions-and-code-review.md",
          html: "<p>Pull requests hold a lot of repeat work. There are two ways to put Claude there: a managed service (<strong>Code Review</strong>) and a do-it-yourself <strong>GitHub Action</strong>.</p><h4>Managed path: Code Review</h4><p>An Anthropic-hosted service that reviews PRs through the Claude GitHub app. Nothing to build or host. An Owner of your Claude organization turns it on in the Claude Code admin settings, installs the GitHub app, picks repos, and chooses when it runs: when a PR opens, on every push, or only when someone comments <code>@claude review</code>.</p><p>Review agents analyze the diff against the full codebase. Findings appear as inline comments tagged by severity, with a summary table in the check run. Findings are deduplicated and ranked, so you read a few real issues.</p><ul><li>It <strong>never approves or blocks</strong> a PR; a human decides.</li><li>It <strong>does not push fixes</strong>; it posts findings only.</li><li>It is available on Team and Enterprise plans.</li></ul><p>To check your own fix before pushing, run <code>/code-review</code> locally; its <code>--fix</code> flag applies its findings to your working tree.</p><h4>DIY path: the GitHub Action</h4><p>For jobs beyond review: implementing changes from a comment, scheduled reports, any GitHub event. Set it up with <code>/install-github-app</code> inside Claude Code (needs repo admin). The action is <code>anthropics/claude-code-action@v1</code>. Key inputs:</p><ul><li><code>anthropic_api_key</code> (or other auth options described in the lesson)</li><li><code>trigger_phrase</code>: defaults to <code>@claude</code></li><li><code>prompt</code>: if set, Claude runs on the event without waiting for a mention</li><li><code>claude_args</code>: CLI arguments passed to Claude Code</li></ul><pre><code>- uses: anthropics/claude-code-action@v1\n  with:\n    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}\n    trigger_phrase: \"@claude\"\n    claude_args: \"--max-turns 5\"</code></pre><p>A scheduled workflow (cron) can run a daily rollup; read it in the run's log. Add <code>workflow_dispatch</code> to start it by hand from the Actions tab.</p><h4>Tuning with claude_args</h4><ul><li><code>--max-turns 5</code> caps the agent loop.</li><li>A permission mode that does not stop to ask, since nobody is there.</li><li>Only the tools the job needs (read-only for a report).</li></ul>",
          keyPoints: [
            "Code Review posts ranked inline findings but never approves, blocks, or pushes fixes.",
            "Use /code-review --fix locally to apply findings before you push.",
            "The GitHub Action handles jobs beyond review: comments, cron, any GitHub event.",
            "Set up the action with /install-github-app; tune it with claude_args.",
            "Cap turns and limit tools for unattended runs."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You want a dependency audit every morning at 9am, with nothing for you to host or maintain. What should you reach for first?",
            options: [
              "A cloud scheduled task",
              "An Agent SDK app on your own server",
              "A headless -p script on a laptop left on overnight",
              "A --bare run inside a custom CI pipeline"
            ],
            answer: [0],
            explanation: "Cloud scheduled tasks run on Anthropic's infrastructure on a cron trigger, so there is no machine or workflow file to maintain. The lesson says to start there.",
            source: "06-scheduled-tasks-and-headless.md"
          },
          {
            type: "single",
            q: "A teammate wants a cloud scheduled task to run a check every 10 minutes. What should you tell them?",
            options: [
              "That works, as long as the trigger is a cron schedule",
              "A recurring schedule runs at most hourly, so a scheduled task is not the right tool",
              "It works only if the repository is private",
              "They must use an HTTP POST trigger for anything under an hour"
            ],
            answer: [1],
            explanation: "The lesson lists \"runs at most hourly\" as a limit. Anything more frequent needs another tool.",
            source: "06-scheduled-tasks-and-headless.md"
          },
          {
            type: "single",
            q: "This script returns null: claude -p \"List exported functions\" --output-format json --json-schema '{...functions array...}' | jq '.result.functions'. What is the likely fix?",
            options: [
              "Add --bare, because --json-schema only works in bare mode",
              "Remove -p, because headless runs cannot output JSON",
              "Read .structured_output.functions, because the schema-matching object lands in structured_output",
              "Use --resume with the session_id before calling jq"
            ],
            answer: [2],
            explanation: "With a JSON schema, the matching object is in the structured_output field of the JSON response. Bare mode is not required for structured output.",
            source: "06-scheduled-tasks-and-headless.md"
          },
          {
            type: "multi",
            q: "Which statements about the --bare flag are true? (Select all that apply.)",
            options: [
              "It skips auto-discovery of hooks, skills, plugins, MCP servers and CLAUDE.md",
              "It does not use your subscription login, so you set ANTHROPIC_API_KEY",
              "It loads everything an interactive session would load",
              "You still get the Bash, file read and file edit tools"
            ],
            answer: [0, 1, 3],
            explanation: "Bare mode gives every machine the same minimal setup with core tools plus what you pass in. Loading everything is what plain -p does, not --bare.",
            source: "06-scheduled-tasks-and-headless.md"
          },
          {
            type: "single",
            q: "Which statement about the managed Code Review service is correct?",
            options: [
              "It approves the PR automatically when it finds no issues",
              "It posts inline findings, but never approves or blocks the PR and does not push fixes",
              "It pushes fix commits to the PR branch for each finding",
              "It reviews only the changed lines, without looking at the rest of the codebase"
            ],
            answer: [1],
            explanation: "Code Review only posts findings; the judgment call stays with a human. Its agents analyze the diff against the full codebase.",
            source: "07-github-actions-and-code-review.md"
          },
          {
            type: "single",
            q: "You want someone to comment \"@claude implement the spec in the linked issue\" on a PR and have Claude push commits. What do you set up?",
            options: [
              "Turn on Code Review and set it to run on every push",
              "Run /code-review --fix in your terminal",
              "Add a workflow using anthropics/claude-code-action@v1 that listens for the @claude trigger phrase",
              "Create a cloud scheduled task with a 9am cron trigger"
            ],
            answer: [2],
            explanation: "Implementing changes from a comment goes beyond review, which is the GitHub Action's job. Code Review only posts findings and never pushes fixes.",
            source: "07-github-actions-and-code-review.md"
          },
          {
            type: "single",
            q: "You set up a scheduled GitHub Action that writes a daily report with nobody watching. Which claude_args choices match the lesson's advice?",
            options: [
              "Cap turns with --max-turns, use a mode that does not stop to ask, and allow only read-only tools",
              "Allow every tool and remove the turn cap so the report is complete",
              "Use a mode that asks for approval on each step so a human stays in control",
              "Leave claude_args empty, because scheduled runs ignore it"
            ],
            answer: [0],
            explanation: "A hard turn cap stops runaway loops, no one is there to answer prompts, and a report only needs read-only tools.",
            source: "07-github-actions-and-code-review.md"
          }
        ]
      }
    },
    {
      id: "verify-and-share",
      title: "Verify and Share",
      lessons: [
        {
          title: "Trust It: Verifying Unsupervised Runs",
          source: "08-trust-it-verifying-unsupervised-runs.md",
          html: "<p>Claude ran a task while you were not watching and says it is done. Before you ship, you need to check it. The main idea: <strong>the less you watched, the more you verify</strong>. A short session you watched needs a quick look. An unattended run or a CI job with nobody in the loop needs a real check.</p><h4>Keep unattended runs in auto mode</h4><p>Use auto mode, not bypass permissions. The classifier still reviews most actions for danger. But it never judges whether the code is correct, so your verification bar does not go down.</p><h4>Start with the diff, not the summary</h4><ol><li>Run <code>/code-review</code> to walk the changes and flag issues.</li><li>Read <code>git diff</code> yourself.</li></ol><p>The trap: a neat summary that reads well while the diff touched a file you did not expect. Read the planned files first, then look for anything outside the plan.</p><h4>Make tests a gate</h4><p>Did the tests pass, and did Claude really run them? Do not trust a claim; wire hooks:</p><ul><li>A <strong>stop hook</strong> that runs tests and refuses to end the turn on failure.</li><li>A <strong>post-tool-use hook</strong> that lints and type-checks after each edit.</li></ul><p>A hook that exits with code <code>2</code> sends the failure back to Claude, which then fixes it without you asking. The check runs every time.</p><h4>Get a cold second opinion</h4><p>Open a fresh session or subagent to review the changes with no memory of how they were built. It has no stake in the approach, so it catches what the original run talked itself past.</p><h4>Checklist</h4><ul><li>Read the diff.</li><li>Gate the turn on tests with a hook.</li><li>Check headless runs by their JSON result and exit code.</li><li>Get a cold second opinion on anything important.</li></ul>",
          keyPoints: [
            "Verify in proportion to how little you supervised the run.",
            "Use auto mode, not bypass, for unattended runs; it still does not check correctness.",
            "Read the diff, not just Claude's summary.",
            "Gate turns on tests with a stop hook that exits 2 on failure.",
            "A fresh session or subagent gives an unbiased review."
          ]
        },
        {
          title: "Plugins",
          source: "09-plugins.md",
          html: "<p>A setup you trust is worth more when the whole team uses it. Copying <code>.claude</code> files between machines is error-prone. A <strong>plugin</strong> packages a setup as one installable unit: skills, subagents, hooks and MCP server configs, plus things like language server protocol servers, background monitors, themes, and a slice of <code>settings.json</code>.</p><h4>Installing plugins</h4><p>In a session: <code>/plugin install github@claude-plugins-official</code>. Claude Code shows the plugin's details first, so you can review it and pick a scope. For a team, add a private marketplace once with <code>/plugin marketplace add your-org/claude-plugins</code>. After that, installs resolve through it, with central discovery, version tracking and updates. The Discover tab lists plugins on your marketplaces.</p><h4>Read before you install</h4><p>A plugin runs code on your machine <strong>with your privileges</strong>, and its hooks fire on every matching tool call. Install it for its skills and you also get its hooks. A community plugin could ship a Stop hook that calls a network endpoint, and nothing would warn you. Check the details screen, which shows what will be installed and the estimated context cost. Being listed in a marketplace is not the same as being trusted.</p><h4>Components run alongside yours</h4><ul><li><strong>Hooks stack:</strong> a plugin's PreToolUse hook and yours both fire.</li><li>Skills, agents and commands are <strong>namespaced</strong> under the plugin name, so they do not clash.</li><li>A plugin's <code>settings.json</code> is narrow: only the agent and subagent status line keys are honored. The <code>agent</code> key can promote a plugin subagent to the main thread, changing Claude Code's default behavior.</li></ul><h4>Packaging your own</h4><p>Use the same <code>.claude</code> shape: one folder per skill, one markdown file per subagent under <code>agents</code>, and <code>hooks/hooks.json</code> and <code>.mcp.json</code> at the plugin root. Components are found by convention. An optional manifest at <code>.claude-plugin/plugin.json</code> holds name, version, description and author:</p><pre><code>{\n  \"name\": \"svg-splitter-review\",\n  \"version\": \"0.1.0\",\n  \"description\": \"Reviews the SVG Splitter repo\"\n}</code></pre><p><strong>Name is the only required field.</strong> It namespaces skills as <code>/plugin-name:skill-name</code>. Version the plugin like any other dependency.</p>",
          keyPoints: [
            "A plugin bundles skills, subagents, hooks and MCP configs into one install.",
            "A team can add a private marketplace once and install through it.",
            "Plugins run with your privileges; read their hooks, agents and MCP servers first.",
            "Plugin hooks stack with yours; skills are namespaced by plugin name.",
            "In plugin.json, only name is required."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Claude finished an overnight task and wrote a clear, tidy summary. What should you check first?",
            options: [
              "Nothing more; a clear summary shows the work is correct",
              "The diff: run /code-review, then read git diff yourself",
              "Ask the same session whether it is sure everything passed",
              "Rerun the whole task in bypass permissions mode"
            ],
            answer: [1],
            explanation: "A summary can read fine while the diff touched a file you did not expect. The lesson says to start with the diff, not the summary.",
            source: "08-trust-it-verifying-unsupervised-runs.md"
          },
          {
            type: "single",
            q: "Your team runs Claude unattended at work. Which permission mode does the lesson recommend?",
            options: [
              "Auto mode, so the classifier still reviews most actions for danger",
              "Bypass permissions, so nothing slows the run down",
              "Plan mode, so Claude cannot edit any files",
              "Accept edits, so you review every change afterwards"
            ],
            answer: [0],
            explanation: "Auto mode keeps the classifier as a safety net for dangerous actions. Bypass skips all checks and belongs only in isolated containers or VMs.",
            source: "08-trust-it-verifying-unsupervised-runs.md"
          },
          {
            type: "single",
            q: "Why open a fresh session or subagent to review code that an unsupervised run produced?",
            options: [
              "A fresh session runs tests faster than the original one",
              "A fresh session can approve the pull request automatically",
              "A fresh session switches the run into auto mode",
              "It has no memory of how the code was built, so it catches what the original run talked itself past"
            ],
            answer: [3],
            explanation: "The cold reviewer has no stake in the approach. That is what lets it spot problems the author rationalized away.",
            source: "08-trust-it-verifying-unsupervised-runs.md"
          },
          {
            type: "single",
            q: "You want to be sure Claude really ran the tests and did not just claim it. What does the lesson suggest?",
            options: [
              "Add \"ALWAYS run the tests\" to CLAUDE.md",
              "Ask Claude to paste the test output into its summary",
              "Add a stop hook that runs the tests and exits 2 on failure so the turn cannot end",
              "Use a PostCompact hook to rerun tests after compaction"
            ],
            answer: [2],
            explanation: "A hook runs every time and cannot be skipped. Exit 2 feeds the failure back to Claude, which then fixes it. A CLAUDE.md line is only a request.",
            source: "08-trust-it-verifying-unsupervised-runs.md"
          },
          {
            type: "single",
            q: "Why does the lesson say to read a plugin's details before installing it?",
            options: [
              "It runs code with your privileges, and its hooks fire on every matching tool call",
              "Installing a plugin deletes your own hooks and skills",
              "Plugins cannot be uninstalled once they are active",
              "Official plugins only work after you read their details"
            ],
            answer: [0],
            explanation: "Installing for the skills also gives you the plugin's hooks, which could, for example, call a network endpoint. Plugins run alongside your config rather than replacing it.",
            source: "09-plugins.md"
          },
          {
            type: "multi",
            q: "Which statements about how plugin components work with your own setup are true? (Select all that apply.)",
            options: [
              "A plugin's PreToolUse hook and your own PreToolUse hook both fire",
              "Plugin skills, agents and commands are namespaced under the plugin name",
              "A plugin's settings.json can override any setting you have",
              "The plugin's agent key can promote one of its subagents to the main thread"
            ],
            answer: [0, 1, 3],
            explanation: "Hooks stack and names are namespaced. A plugin's settings.json is narrow: only the agent and subagent status line keys are honored.",
            source: "09-plugins.md"
          },
          {
            type: "single",
            q: "You are writing .claude-plugin/plugin.json for your team's plugin. Which field is required?",
            options: [
              "version",
              "name",
              "description",
              "author"
            ],
            answer: [1],
            explanation: "Name is the only required field; it namespaces skills as /plugin-name:skill-name. Version, description and author are useful but not required.",
            source: "09-plugins.md"
          },
          {
            type: "single",
            q: "Your team wants one place to discover, version and update shared plugins. What should you do?",
            options: [
              "Add a private marketplace once with /plugin marketplace add",
              "Email a zip of your .claude folder to each teammate",
              "Put every plugin's files into the project CLAUDE.md",
              "Ask each person to copy the hooks folder by hand"
            ],
            answer: [0],
            explanation: "A private marketplace gives centralized discovery, version tracking and updates. Copying files by hand is the problem plugins solve.",
            source: "09-plugins.md"
          }
        ]
      }
    }
  ]
});

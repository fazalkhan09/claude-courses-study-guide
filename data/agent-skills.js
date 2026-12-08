window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "agent-skills",
  title: "Introduction to agent skills",
  level: "Beginner",
  order: 7,
  summary: "Learn how to teach Claude Code your standards once with skills, so it applies them every time a request matches. The course covers what skills are, how to write and configure a SKILL.md, how skills compare to CLAUDE.md, subagents, hooks and MCP, how to share skills, and how to troubleshoot them. It is for Claude Code users who are tired of repeating the same instructions.",
  modules: [
    {
      id: "skill-basics",
      title: "Skill basics",
      lessons: [
        {
          title: "What are skills?",
          source: "01-what-are-skills.md",
          html: "<p>Do you keep explaining the same coding standards, PR review format or commit message style to Claude? A <strong>skill</strong> lets you write that knowledge down once. Claude then applies it automatically when it is relevant.</p><h4>What a skill is</h4><p>A skill is a <strong>folder of instructions and resources</strong>. The main file is <code>SKILL.md</code>. Its frontmatter holds a name and a description:</p><pre><code>---\nname: pr-review\ndescription: Reviews pull requests for code quality. Use when reviewing PRs or checking code changes.\n---</code></pre><p>Below the frontmatter you write the real instructions, such as your review checklist.</p><p>The <strong>description</strong> is how Claude chooses. It compares your request with the descriptions of all available skills and activates the ones that match.</p><h4>Where skills live</h4><ul><li><strong>Personal</strong>: <code>~/.claude/skills</code>. Follows you into every project.</li><li><strong>Project</strong>: <code>.claude/skills</code> in the repo root. Committed to version control, so everyone who clones the repo gets them.</li></ul><h4>Skills vs CLAUDE.md vs slash commands</h4><ul><li><strong>CLAUDE.md</strong> loads into every conversation. Good for always-on rules.</li><li><strong>Skills</strong> load on demand. At first only the name and description are loaded, so they do not fill your context.</li><li><strong>Slash commands</strong>: custom commands are now merged into skills. You can type <code>/name</code>, and Claude can also run it by itself. Add <code>disable-model-invocation: true</code> to stop that.</li></ul><h4>Good skill ideas</h4><p>Team code review standards, commit message format, brand guidelines, documentation templates, and debugging checklists for a framework. Rule of thumb: if you explain it again and again, make it a skill.</p>",
          keyPoints: [
            "A skill is a folder with a SKILL.md file holding a name, a description and instructions.",
            "Claude matches your request against skill descriptions.",
            "Personal skills live in ~/.claude/skills; project skills in .claude/skills in the repo.",
            "Skills load on demand; CLAUDE.md loads in every conversation.",
            "If you repeat an explanation often, it should be a skill."
          ]
        },
        {
          title: "Creating your first skill",
          source: "02-creating-your-first-skill.md",
          html: "<h4>Build it</h4><p>Example: a personal skill that writes PR descriptions in the same format every time.</p><ol><li>Make a folder named after the skill: <code>mkdir -p ~/.claude/skills/pr-description</code></li><li>Add <code>SKILL.md</code> inside it:</li></ol><pre><code>---\nname: pr-description\ndescription: Writes pull request descriptions. Use when creating a PR or summarizing changes for a PR.\n---\n1. Run `git diff main...HEAD` to see changes.\n2. Write: ## What, ## Why, ## Changes</code></pre><p>The <strong>name</strong> identifies the skill. The <strong>description</strong> is the matching rule. Everything after the second <code>---</code> is the instructions.</p><h4>Test it</h4><p>Claude Code watches skill folders, so a new skill is available in the current session. If it does not show up, run <code>/reload-skills</code>. Commit some work on a branch (the <code>git diff</code> sees only committed work; change <code>main</code> if your default branch has another name), then ask \"write a PR description for my changes\".</p><h4>How matching works</h4><p>At startup Claude loads only each skill's <strong>name and description</strong>. When you send a request, it compares the meaning of your message with the descriptions. On a match it reads the full <code>SKILL.md</code>. A simple skill loads without asking you; a skill that pre-approves tools or adds hooks may ask for approval first.</p><h4>Priority when names clash</h4><ol><li><strong>Enterprise</strong> (managed settings), highest</li><li><strong>Personal</strong> (<code>~/.claude/skills</code>)</li><li><strong>Project</strong> (<code>.claude/skills</code>)</li></ol><p>Plugin skills are outside this order. They are namespaced as <code>/plugin-name:skill-name</code>, so both load. Use descriptive names like <code>frontend-review</code> to avoid clashes.</p><h4>Update or remove</h4><p>Edit <code>SKILL.md</code> to update; delete the folder to remove. Changes are picked up in the current session.</p>",
          keyPoints: [
            "A skill is a folder (named after the skill) containing SKILL.md.",
            "Only names and descriptions load at startup; the full file loads on a match.",
            "Priority for same-name skills: Enterprise, then Personal, then Project.",
            "Plugin skills are namespaced, so they load alongside same-name skills.",
            "Edit or delete a skill and the change is picked up in the current session."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Which part of a skill does Claude use to decide whether the skill fits your request?",
            options: [
              "The description in the frontmatter",
              "The folder's creation date",
              "The length of the instructions",
              "The file size of SKILL.md"
            ],
            answer: [0],
            explanation: "Claude compares your request with the descriptions of available skills. That is why the description is the most important field.",
            source: "01-what-are-skills.md"
          },
          {
            type: "single",
            q: "You want your favourite commit message style to follow you into every project, without adding it to each repo. Where should the skill go?",
            options: [
              ".claude/skills inside one repository",
              "~/.claude/skills in your home folder",
              "The project's CLAUDE.md",
              "A hook in settings.json"
            ],
            answer: [1],
            explanation: "Personal skills in ~/.claude/skills work across all projects. Project skills in .claude/skills apply only to that repository.",
            source: "01-what-are-skills.md"
          },
          {
            type: "single",
            q: "When Claude Code starts, what does it load from each skill?",
            options: [
              "The full SKILL.md and all supporting files",
              "Nothing until you restart",
              "Only the name and description",
              "Only the scripts folder"
            ],
            answer: [2],
            explanation: "Only names and descriptions load at startup. The full SKILL.md is read when a request matches, which keeps context small.",
            source: "02-creating-your-first-skill.md"
          },
          {
            type: "single",
            q: "There is an enterprise skill named code-review, a personal skill named code-review, and a project skill named code-review. Which one wins?",
            options: [
              "The project skill",
              "The personal skill",
              "The most recently edited one",
              "The enterprise skill"
            ],
            answer: [3],
            explanation: "The order is Enterprise, then Personal, then Project. The enterprise skill takes precedence.",
            source: "02-creating-your-first-skill.md"
          },
          {
            type: "single",
            q: "You install a plugin with a skill named review, and you also have a personal skill named review. What happens?",
            options: [
              "Both load, because plugin skills are namespaced as /plugin-name:skill-name",
              "The plugin skill always replaces your personal skill",
              "Neither loads until you rename one",
              "Claude Code refuses to install the plugin"
            ],
            answer: [0],
            explanation: "Plugin skills sit outside the priority order. Their namespace keeps them separate, so both are available.",
            source: "02-creating-your-first-skill.md"
          },
          {
            type: "single",
            q: "You want to change how your pr-description skill formats its output. What do you do?",
            options: [
              "Reinstall Claude Code",
              "Edit the skill's SKILL.md; the change is picked up in the current session",
              "Rename the skill folder every time",
              "Delete your CLAUDE.md file"
            ],
            answer: [1],
            explanation: "To update a skill you edit its SKILL.md. Claude Code picks up the change without a restart.",
            source: "02-creating-your-first-skill.md"
          },
          {
            type: "multi",
            q: "Which of these are good candidates for a skill? (Select all that apply.)",
            options: [
              "The commit message format you prefer",
              "A debugging checklist for a particular framework",
              "A rule that must apply in every single conversation, like TypeScript strict mode",
              "Your team's code review standards"
            ],
            answer: [0, 1, 3],
            explanation: "Skills suit task-specific knowledge. A rule that must always apply belongs in CLAUDE.md, which loads into every conversation.",
            source: "01-what-are-skills.md"
          },
          {
            type: "single",
            q: "Your pr-description skill says \"Run git diff main...HEAD\", but your team's default branch is called develop. The PR descriptions come out wrong. What is the fix?",
            options: [
              "Add allowed-tools to the skill",
              "Move the skill to the enterprise folder",
              "Change the command in the skill to use your default branch",
              "Rename the skill to pr-description-2"
            ],
            answer: [2],
            explanation: "The lesson says to update the git diff command if your default branch is not main. The other changes do not fix the wrong comparison.",
            source: "02-creating-your-first-skill.md"
          }
        ]
      }
    },
    {
      id: "configuration",
      title: "Configuration and multi-file skills",
      lessons: [
        {
          title: "Configuration and multi-file skills",
          source: "03-configuration-and-multi-file-skills.md",
          html: "<h4>Frontmatter fields</h4><p>In Claude Code every field is optional, and <code>description</code> is the recommended one. Four useful fields:</p><ul><li><strong>name</strong>: identifies the skill; defaults to the folder name. (If you upload the skill to Claude.ai or the Claude API it is required: lowercase letters, numbers and hyphens, up to 64 characters.)</li><li><strong>description</strong>: tells Claude when to use the skill. The most important field. (Required, max 1,024 characters, when uploaded to Claude.ai or the API.)</li><li><strong>allowed-tools</strong>: pre-approves tools while the skill is active.</li><li><strong>model</strong>: sets the model for one turn when you start a message with <code>/skill-name</code>. When Claude runs the skill by itself, the session keeps its model.</li></ul><h4>Good descriptions</h4><p>\"Helps with docs\" is too vague. A good description answers two questions: <strong>What does the skill do?</strong> and <strong>When should Claude use it?</strong> If a skill does not trigger, add keywords that match how you really phrase requests.</p><h4>allowed-tools</h4><pre><code>allowed-tools: Read, Grep, Glob, Bash</code></pre><p>These tools can be used <em>without a permission prompt</em> for the rest of the turn that invoked the skill. It does <strong>not</strong> limit Claude to these tools; other tools follow your normal permissions. Careful: <code>Bash</code> alone pre-approves shell commands in general, so narrow it, e.g. <code>Bash(git status *)</code>. To <em>remove</em> tools while a skill is active, use the separate field <code>disallowed-tools</code>.</p><h4>Progressive disclosure</h4><p>A skill shares the context window with your conversation. Do not cram everything into one huge file. Keep the essentials in <code>SKILL.md</code> (<strong>under 500 lines</strong>) and link to extra files that Claude reads only when needed:</p><ul><li><code>scripts/</code>: executable code</li><li><code>references/</code>: more documentation</li><li><code>assets/</code>: images, templates, data</li></ul><h4>Scripts</h4><p>Tell Claude to <strong>run</strong> a script, not read it. Only the output uses tokens. Good for environment checks, consistent data transformations, and operations that are more reliable as tested code.</p>",
          keyPoints: [
            "All frontmatter fields are optional in Claude Code; description is recommended and most important.",
            "A good description says what the skill does and when to use it.",
            "allowed-tools pre-approves tools but does not restrict Claude to them; disallowed-tools removes tools.",
            "Keep SKILL.md under 500 lines and move details into files read only when needed.",
            "Tell Claude to run scripts, not read them, so only the output uses context."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "In Claude Code, which frontmatter field is recommended and matters most for matching?",
            options: [
              "name",
              "model",
              "allowed-tools",
              "description"
            ],
            answer: [3],
            explanation: "All fields are optional in Claude Code, but description is recommended because Claude uses it to decide when to use the skill.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "What does allowed-tools: Read, Grep do while a skill is active?",
            options: [
              "Lets Claude use Read and Grep without asking, while other tools still follow normal permissions",
              "Lets Claude use only Read and Grep and nothing else",
              "Blocks Read and Grep",
              "Makes Read and Grep run on every prompt forever"
            ],
            answer: [0],
            explanation: "allowed-tools pre-approves tools. It does not restrict Claude to them; other tools go through your normal permission settings.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "You want Claude to be unable to use a certain tool while a skill is active. Which field do you use?",
            options: [
              "allowed-tools with an empty list",
              "disallowed-tools",
              "model",
              "Leave out allowed-tools"
            ],
            answer: [1],
            explanation: "disallowed-tools removes the listed tools. Leaving out allowed-tools only means nothing is pre-approved.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "A good skill description should answer which two questions?",
            options: [
              "Who wrote it and when",
              "Which model and which tools",
              "What the skill does and when Claude should use it",
              "How long it is and where it is stored"
            ],
            answer: [2],
            explanation: "The description is the matching rule, so it must say what the skill does and when to use it.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "A skill has this frontmatter:\n---\nname: docs\ndescription: Helps with docs.\n---\nIt rarely triggers. What is the most likely problem?",
            options: [
              "The name is too short",
              "It is missing a model field",
              "It needs allowed-tools to trigger",
              "The description is too vague: it does not say what it does or when to use it"
            ],
            answer: [3],
            explanation: "Matching depends on the description. Add what the skill does, when to use it, and keywords you actually use in requests.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "Your SKILL.md has grown to 2,000 lines of instructions and reference material. What does the course recommend?",
            options: [
              "Keep the essentials in SKILL.md (under 500 lines) and move details into separate files Claude reads only when needed",
              "Split it into four skills with the same name",
              "Move everything into CLAUDE.md",
              "Keep it as one file so Claude always sees everything"
            ],
            answer: [0],
            explanation: "This is progressive disclosure. It saves context and makes the skill easier to maintain.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "single",
            q: "Why should SKILL.md tell Claude to run a helper script instead of reading it?",
            options: [
              "Claude is not allowed to read scripts",
              "When the script runs, only its output uses tokens, not its contents",
              "Reading a script deletes it",
              "Scripts can only run in plan mode"
            ],
            answer: [1],
            explanation: "A script can execute without loading its code into context, so only the output costs tokens.",
            source: "03-configuration-and-multi-file-skills.md"
          },
          {
            type: "multi",
            q: "A skill has allowed-tools: Read, Grep, Glob, Bash. Which statements are true? (Select all that apply.)",
            options: [
              "Listing Bash alone pre-approves shell commands in general",
              "You could narrow Bash to a pattern such as Bash(git status *)",
              "Claude cannot edit files while this skill is active",
              "The pre-approval lasts for all future messages in the session"
            ],
            answer: [0, 1],
            explanation: "Bash alone is broad, so narrow it if you can. Editing still works through normal permissions, and the grant clears when you send your next message.",
            source: "03-configuration-and-multi-file-skills.md"
          }
        ]
      }
    },
    {
      id: "choosing-features",
      title: "Skills vs. other Claude Code features",
      lessons: [
        {
          title: "Skills vs. other Claude Code features",
          source: "04-skills-vs-other-claude-code-features.md",
          html: "<p>Claude Code has several ways to customize it. They solve different problems. Picking the right one avoids building the wrong thing.</p><table><tr><th>Feature</th><th>How it works</th><th>Best for</th></tr><tr><td>CLAUDE.md</td><td>Loads into every conversation, always</td><td>Project-wide standards, constraints like \"never modify the database schema\", framework preferences, coding style</td></tr><tr><td>Skills</td><td>Load on demand when a request matches; join the current conversation</td><td>Task-specific expertise, knowledge needed only sometimes, detailed procedures</td></tr><tr><td>Subagents</td><td>Run in a separate, isolated context and return results</td><td>Delegating work, needing different tool access, keeping work isolated</td></tr><tr><td>Hooks</td><td>Fire on events (event-driven)</td><td>Running something on every file save, validation before tool calls, automatic side effects</td></tr><tr><td>MCP servers</td><td>Provide external tools and integrations</td><td>Connecting to outside systems</td></tr></table><h4>Key contrasts</h4><ul><li><strong>CLAUDE.md vs skills</strong>: always-on vs on-demand. A PR review checklist does not need to be in context while you write new code.</li><li><strong>Skills vs subagents</strong>: a skill adds knowledge to <em>your current</em> conversation; a subagent works <em>separately</em>.</li><li><strong>Skills vs hooks</strong>: hooks are event-driven; skills are request-driven (they activate based on what you ask).</li></ul><h4>Combine them</h4><p>A typical setup uses several together: CLAUDE.md for always-on rules, skills for expertise, hooks for automatic actions, subagents for isolated work, MCP for external tools. Do not force everything into skills.</p>",
          keyPoints: [
            "CLAUDE.md is always on; skills load on demand.",
            "Skills add knowledge to the current conversation; subagents work in an isolated context.",
            "Hooks are event-driven; skills are request-driven.",
            "MCP servers provide external tools and integrations.",
            "Combine features instead of forcing everything into skills."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your team has a firm rule: \"never modify the database schema\". It must apply in every conversation. Where does it belong?",
            options: [
              "A skill",
              "An MCP server",
              "CLAUDE.md",
              "A subagent"
            ],
            answer: [2],
            explanation: "Constraints that always apply go in CLAUDE.md, which loads into every conversation. A skill would load only when a request matches.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "You want a linter to run every time Claude saves a file. Which feature fits best?",
            options: [
              "A skill",
              "CLAUDE.md",
              "A subagent",
              "A hook"
            ],
            answer: [3],
            explanation: "Hooks are event-driven and suit operations that should run on every file save. Skills are request-driven.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "You want to hand a task to a separate worker that has different tool access and keeps its work isolated from your main conversation. Which feature fits?",
            options: [
              "A subagent",
              "A skill",
              "CLAUDE.md",
              "A hook"
            ],
            answer: [0],
            explanation: "Subagents run in an isolated context and can have different tool access. A skill adds knowledge to the current conversation instead.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "You need Claude to work with an external system through new tools and integrations. Which feature is designed for this?",
            options: [
              "A skill",
              "An MCP server",
              "CLAUDE.md",
              "A hook"
            ],
            answer: [1],
            explanation: "MCP servers provide external tools and integrations, a different category from skills.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "You have a long, detailed PR review checklist that is only useful when reviewing. Where should it go?",
            options: [
              "CLAUDE.md, so it is always loaded",
              "A hook that fires on every save",
              "A skill, so it loads only when you ask for a review",
              "An MCP server"
            ],
            answer: [2],
            explanation: "Knowledge that is relevant only sometimes is a good fit for a skill. In CLAUDE.md it would use context in every conversation.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "Which sentence best describes the difference between hooks and skills?",
            options: [
              "Hooks load on demand; skills always load",
              "Both are triggered by file saves",
              "Skills run in an isolated context; hooks join the conversation",
              "Hooks fire on events; skills activate based on what you ask"
            ],
            answer: [3],
            explanation: "Hooks are event-driven and skills are request-driven. Isolated context describes subagents, not skills.",
            source: "04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "What happens to a skill's instructions when the skill activates?",
            options: [
              "They join your current conversation's context",
              "They start a new, isolated conversation",
              "They run as a shell command after every edit",
              "They are added permanently to CLAUDE.md"
            ],
            answer: [0],
            explanation: "Skills add knowledge to the current conversation. Starting a separate isolated context is what subagents do.",
            source: "04-skills-vs-other-claude-code-features.md"
          }
        ]
      }
    },
    {
      id: "sharing-skills",
      title: "Sharing skills",
      lessons: [
        {
          title: "Sharing skills",
          source: "05-sharing-skills.md",
          html: "<p>A skill is more valuable when the whole team uses it. A shared PR review skill gives everyone the same review standard. There are three main ways to share.</p><h4>1. Commit to the repository</h4><p>Put skills in <code>.claude/skills</code>. Anyone who clones the repo gets them, with no extra install. Updates arrive with the next pull. Best for team standards, project workflows, and skills that refer to your codebase. The <code>.claude</code> folder can hold agents, hooks, skills and settings, all version-controlled.</p><h4>2. Plugins</h4><p>Plugins extend Claude Code and are made to be shared across teams and projects. In a plugin, make a <code>skills</code> folder with one sub-folder per skill, each with a <code>SKILL.md</code>. Publish it to a marketplace so others can install it. Best for skills that are not too project-specific.</p><h4>3. Enterprise managed settings</h4><p>Administrators can deploy skills to the whole organization through managed settings. Enterprise skills have the <strong>highest priority</strong> and override personal and project skills with the same name. Managed settings can also limit which plugin marketplaces people can use (<code>strictKnownMarketplaces</code>). Use this for things that <em>must</em> be consistent: mandatory standards, security, compliance.</p><h4>Skills and subagents</h4><p>A surprise for many people: <strong>a subagent does not see the skills you already invoked</strong>. It starts with a fresh context (unless it is a fork, which copies your conversation). It can still find and invoke skills if it has the <code>Skill</code> tool.</p><ul><li>Built-in agents like Explore and Plan do not preload skills.</li><li>Custom subagents (files in <code>.claude/agents</code>) can preload skills listed in a <code>skills</code> field.</li><li>If you give a custom subagent a <code>tools</code> list, keep <code>Skill</code> in it.</li><li>Preloaded skills load in full when the subagent starts, not on demand.</li></ul><pre><code>---\nname: frontend-reviewer\ntools: Read, Grep, Glob, Skill\nskills: accessibility-audit, performance-check\n---</code></pre>",
          keyPoints: [
            "Committing skills to .claude/skills shares them with everyone who clones the repo.",
            "Plugins share skills across repositories through marketplaces.",
            "Enterprise managed settings deploy skills organization-wide with the highest priority.",
            "Subagents do not see skills you already invoked; they need the Skill tool or a skills list.",
            "Custom subagents preload listed skills in full at startup."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "What is the simplest way to share a skill with everyone working on the same project?",
            options: [
              "Send the SKILL.md to each person by email",
              "Commit it to .claude/skills in the repository",
              "Ask an administrator to use managed settings",
              "Paste the instructions into every prompt"
            ],
            answer: [1],
            explanation: "Skills in .claude/skills are shared through Git. Anyone who clones or pulls the repo gets them with no extra install.",
            source: "05-sharing-skills.md"
          },
          {
            type: "single",
            q: "You built a general skill that could help people outside your team, across many repositories. Which sharing method fits best?",
            options: [
              "Keep it as a personal skill",
              "Put it in one project's CLAUDE.md",
              "Package it in a plugin and distribute it through a marketplace",
              "Add it to a hook"
            ],
            answer: [2],
            explanation: "Plugins are designed for sharing across teams and projects, and marketplaces let others discover and install them.",
            source: "05-sharing-skills.md"
          },
          {
            type: "single",
            q: "Your company has a security review process that every developer must follow. How should the skill be distributed?",
            options: [
              "As a personal skill on each laptop",
              "In a plugin that people may install if they like",
              "Only in the README",
              "Through enterprise managed settings"
            ],
            answer: [3],
            explanation: "Enterprise deployment is for standards that must be consistent, and enterprise skills have the highest priority.",
            source: "05-sharing-skills.md"
          },
          {
            type: "single",
            q: "You invoked a style-guide skill in your main conversation, then delegated a task to a fresh subagent. What does the subagent know about that skill?",
            options: [
              "It does not see the skill you invoked; it starts with a fresh context",
              "It automatically inherits every skill you invoked",
              "It receives a copy of your whole conversation in every case",
              "It cannot use any skills ever"
            ],
            answer: [0],
            explanation: "A non-fork subagent starts fresh. It can still find and invoke skills if it has the Skill tool, or preload them through a skills field.",
            source: "05-sharing-skills.md"
          },
          {
            type: "single",
            q: "A custom subagent has this frontmatter:\ntools: Read, Grep\nskills: accessibility-audit\nIt never uses your other skills. Why?",
            options: [
              "The skills field must be empty",
              "Skill is not in its tools list, so it cannot invoke skills that are not preloaded",
              "Subagents can only use enterprise skills",
              "The name field is missing a version number"
            ],
            answer: [1],
            explanation: "If you give a custom subagent a tools list, keep Skill in it so it can still invoke skills that are not listed in the skills field.",
            source: "05-sharing-skills.md"
          },
          {
            type: "single",
            q: "How are skills listed in a custom subagent's skills field loaded?",
            options: [
              "Only their names and descriptions load",
              "They load only after the main conversation ends",
              "They load in full when the subagent starts",
              "They never load until you type their name"
            ],
            answer: [2],
            explanation: "Preloaded skills load in full at startup, not on demand as in the main conversation. So list only skills that are always relevant.",
            source: "05-sharing-skills.md"
          },
          {
            type: "multi",
            q: "Which statements about skills and subagents are true? (Select all that apply.)",
            options: [
              "Built-in agents such as Explore and Plan do not preload skills",
              "A subagent that has the Skill tool can find and invoke skills",
              "Custom subagents can list skills to preload in a skills field",
              "Enterprise skills have the lowest priority"
            ],
            answer: [0, 1, 2],
            explanation: "The first three come from the lesson. Enterprise skills have the highest priority, not the lowest.",
            source: "05-sharing-skills.md"
          }
        ]
      }
    },
    {
      id: "troubleshooting",
      title: "Troubleshooting skills",
      lessons: [
        {
          title: "Troubleshooting skills",
          source: "06-troubleshooting-skills.md",
          html: "<p>Most skill problems fall into a few groups: the skill does not trigger, does not load, conflicts with another, or fails at runtime. Most fixes are simple.</p><h4>Start with the validator</h4><p>In your shell, run <code>claude plugin validate ~/.claude/skills</code> (personal) or <code>claude plugin validate .claude/skills</code> (project). It finds <code>SKILL.md</code> files whose frontmatter does not parse, before you waste time on other checks.</p><h4>Does not trigger</h4><p>Almost always the <strong>description</strong>. Claude uses meaning-based matching, so your request must overlap with the description. Test variations like \"help me profile this\", \"why is this slow?\", \"make this faster\". If one fails, add those words to the description.</p><h4>Does not load</h4><ul><li><code>SKILL.md</code> must be <strong>inside a named folder</strong>, not directly in the skills root.</li><li>The file name must be exactly <code>SKILL.md</code>.</li></ul><p>Run <code>claude --debug</code> and check the newest log in <code>~/.claude/debug/</code> for loading errors. The log does not list files that break the two rules above, so check those yourself.</p><h4>Wrong skill used</h4><p>Descriptions are too similar. Make them distinct.</p><h4>Priority conflict</h4><p>If your personal skill is ignored, an enterprise skill may share its name. Rename your skill's folder (and update <code>name</code>), or talk to your admin. Renaming is usually easier.</p><h4>Plugin skills missing</h4><p>Run <code>/plugin</code>, check the plugin is installed and enabled, and read the <strong>Errors</strong> tab. If you installed it this session, run <code>/reload-plugins</code>. Skills must be in a <code>skills/</code> folder at the plugin root, not inside <code>.claude-plugin/</code>.</p><h4>Runtime errors</h4><ul><li>Missing dependencies: install them, and mention them in the description.</li><li>Permissions: run <code>chmod +x</code> on scripts.</li><li>Paths: use forward slashes everywhere, even on Windows.</li></ul>",
          keyPoints: [
            "Run claude plugin validate first to catch frontmatter that does not parse.",
            "Not triggering: improve the description with phrases users really say.",
            "Not loading: SKILL.md must be in a named folder and spelled exactly SKILL.md.",
            "Wrong skill: make descriptions distinct; shadowed skill: rename it.",
            "Runtime errors: check dependencies, chmod +x on scripts, and forward slashes in paths."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A skill is not behaving as expected. What does the course suggest trying first?",
            options: [
              "Reinstall Claude Code",
              "Delete all your skills and start again",
              "Rename the skill",
              "Run the skills validator, claude plugin validate, on your skills folder"
            ],
            answer: [3],
            explanation: "The validator catches SKILL.md files whose frontmatter does not parse, before you spend time debugging other things.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "Your skill passes validation, but when you ask \"why is this slow?\" Claude does not use your performance skill. What is the most likely fix?",
            options: [
              "Add trigger phrases like that one to the skill's description",
              "Add more lines to the instructions",
              "Move the skill to the enterprise folder",
              "Add a model field"
            ],
            answer: [0],
            explanation: "When a skill does not trigger, the cause is almost always the description. Add the words people actually use.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "Which skill file location will NOT load?",
            options: [
              "~/.claude/skills/pdf-report/SKILL.md",
              "~/.claude/skills/SKILL.md",
              ".claude/skills/review/SKILL.md",
              "~/.claude/skills/commit-style/SKILL.md"
            ],
            answer: [1],
            explanation: "SKILL.md must be inside a named folder, not directly in the skills root.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "You have two skills: one described as \"Reviews code\" and one as \"Checks code\". Claude often picks the wrong one. What should you do?",
            options: [
              "Delete the newer skill",
              "Give both the same name",
              "Make the two descriptions more distinct and specific",
              "Move both into CLAUDE.md"
            ],
            answer: [2],
            explanation: "When the wrong skill is used, the descriptions are usually too similar. Specific descriptions help Claude tell them apart.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "Your personal skill code-review is always ignored, and your company has an enterprise skill with the same name. What is usually the easiest fix?",
            options: [
              "Restart your computer",
              "Copy your skill into the project folder",
              "Delete the enterprise skill yourself",
              "Rename your skill's folder to something distinct and update its name"
            ],
            answer: [3],
            explanation: "Enterprise skills win name conflicts. Renaming your skill avoids the clash; talking to your admin is the other option.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "A skill loads, but its helper script fails with a permission error. What should you check?",
            options: [
              "That the script has execute permission, for example with chmod +x",
              "That the description is under 10 words",
              "That the skill has a model field",
              "That the skill is a project skill"
            ],
            answer: [0],
            explanation: "Scripts need execute permission. Missing dependencies and wrong path separators are the other common runtime causes.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "single",
            q: "You installed a plugin earlier in this session, but its skills do not appear. What should you do?",
            options: [
              "Move the plugin's skills into .claude-plugin/",
              "Run /plugin to check it is installed and enabled, read the Errors tab, and run /reload-plugins",
              "Add allowed-tools to every skill",
              "Rename the plugin to match a personal skill"
            ],
            answer: [1],
            explanation: "Check /plugin first and reload plugins installed this session. Skills belong in a skills/ folder at the plugin root, not inside .claude-plugin/.",
            source: "06-troubleshooting-skills.md"
          },
          {
            type: "multi",
            q: "Which are common causes of runtime errors in skills? (Select all that apply.)",
            options: [
              "A required external package is not installed",
              "A script does not have execute permission",
              "Paths use backslashes instead of forward slashes",
              "The skill is personal rather than project-level"
            ],
            answer: [0, 1, 2],
            explanation: "The lesson lists missing dependencies, permissions and path separators. Whether a skill is personal or project-level is not a runtime cause.",
            source: "06-troubleshooting-skills.md"
          }
        ]
      }
    }
  ]
});

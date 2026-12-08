window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "decisions",
  title: "Architect decision guides",
  level: "Intermediate",
  order: 50,
  summary: "Eight short guides for the choices an architect makes when building with Claude, from RAG versus tools to permission modes and cloud platforms. Each guide has a comparison table and scenario questions that ask you to pick the right option for a real situation.",
  modules: [
    // ---------------------------------------------------------------- 1
    {
      id: "knowledge-and-abilities",
      title: "Prompt only, RAG, tool use or MCP?",
      lessons: [
        {
          title: "Giving Claude the knowledge or abilities it needs",
          source: "Building-with-the-Claude-API/44-introducing-retrieval-augmented-generation.md",
          html: "<p>By default, Claude only knows what it learned in training. When your app needs more, you have four main ways to give it: put the text straight into the prompt, use RAG to add only the relevant pieces of large documents, give Claude tools so it can ask your code for live data or actions, or connect an MCP server that already contains ready-made tools for an outside service.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Put the text in the prompt</strong></td><td>The document is small enough to fit and you want the simplest setup with no extra steps.</td><td>The document is very long. There is a hard limit on prompt length, Claude is less effective with very long prompts, and long prompts cost more and take longer.</td></tr><tr><td><strong>RAG</strong> (retrieval augmented generation)</td><td>You work with very large documents or many documents, and you want small prompts that are cheaper and faster. Claude sees only the chunks that match the question.</td><td>It needs a preprocessing step to chunk documents and a search step to find relevant chunks. The chosen chunks may not hold all the context Claude needs. It is more work than putting everything in the prompt.</td></tr><tr><td><strong>Tool use</strong></td><td>Claude needs current or real-time data (weather, a database, an API) or must act on an outside system. Claude asks for the data, your server runs the code and sends the result back.</td><td>You write and maintain each tool schema and function yourself. Your code must handle the back-and-forth of tool requests and tool results.</td></tr><tr><td><strong>MCP server</strong></td><td>An outside service (for example GitHub) has many features, and you do not want to write a schema and function for each one. The MCP server already defines and runs the tools.</td><td>MCP does not replace tool use. It changes who writes and maintains the tools. Claude still uses them as tools.</td></tr></tbody></table><h4>If you choose RAG: picking a chunking strategy</h4><ul><li><strong>Structure-based</strong> (split on headers or sections): cleanest chunks, but only when you control the document format, such as internal Markdown reports.</li><li><strong>Sentence-based</strong>: a good middle ground for most text documents.</li><li><strong>Size-based with overlap</strong>: the reliable fallback that works with any content, including code. Overlap keeps words and context from being cut off.</li><li><strong>Semantic-based</strong>: the most relevant chunks, but expensive to compute and more complex to build.</li></ul><h4>Rule of thumb</h4><p>Start with the simplest option that works. Put small documents in the prompt. Move to RAG when documents get too large or too many. Use tools when Claude needs live data or actions. Use an MCP server when someone has already built the tools you need.</p>",
          keyPoints: [
            "Putting a whole large document in the prompt can hit the length limit, lower quality and raise cost and latency.",
            "RAG trades simplicity for scale: chunk once, then send only relevant chunks.",
            "Tool use lets Claude request live data; your server runs the code and returns the result.",
            "MCP is about who writes the tools: the MCP server ships ready-made schemas and functions.",
            "Size-based chunking with overlap is the reliable fallback; structure-based needs a known format."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A finance team wants to ask Claude questions about a single 800-page annual report. When they paste all the text into one prompt, the request fails because it is too long. What should they build?",
            options: [
              "A RAG pipeline that splits the report into chunks and sends only the chunks that match each question",
              "A larger system prompt that repeats the instruction to read the whole report carefully",
              "An MCP prompt that the user starts with a slash command",
              "A routing workflow that sends the report to a different model"
            ],
            answer: [0],
            explanation: "RAG breaks a large document into chunks and includes only the relevant ones, so it scales to very large documents and keeps prompts small.",
            source: "Building-with-the-Claude-API/44-introducing-retrieval-augmented-generation.md"
          },
          {
            type: "single",
            q: "A support chatbot must tell customers the current status of their order. The status lives in the company's own database and changes every hour. Which approach fits?",
            options: [
              "Put last month's order export into the system prompt",
              "Define a tool that Claude can request; your server queries the database and sends the result back to Claude",
              "Use prompt caching so Claude remembers each order status",
              "Raise max_tokens so Claude can reason about the status"
            ],
            answer: [1],
            explanation: "Claude only knows its training data. Tool use lets Claude ask for fresh data, your server fetches it from the database or API, and Claude answers with it.",
            source: "Building-with-the-Claude-API/31-introducing-tool-use.md"
          },
          {
            type: "single",
            q: "A team is building a chat app where users ask about their GitHub pull requests, issues and repositories. Writing a schema and function for every GitHub feature would take weeks. What is the best way to cut that work?",
            options: [
              "Put the GitHub API documentation into every prompt",
              "Use extended thinking so Claude can work out the GitHub API by itself",
              "Connect to an MCP server for GitHub that already defines and runs the tools",
              "Build a RAG index of all GitHub data and drop tool use"
            ],
            answer: [2],
            explanation: "MCP moves the work of defining and running tools to an MCP server. A GitHub MCP server already packages those tools, so you do not author them yourself.",
            source: "Building-with-the-Claude-API/60-introducing-mcp.md"
          },
          {
            type: "single",
            q: "A developer says: \"We use MCP now, so we no longer use tool use.\" Which statement best corrects this?",
            options: [
              "MCP only works with resources, so tools still need to be written by hand",
              "MCP replaces tools with prompts, so Claude never calls functions",
              "MCP is a faster version of RAG and has nothing to do with tools",
              "MCP and tool use work together: MCP changes who writes and maintains the tools, but Claude still uses them as tools"
            ],
            answer: [3],
            explanation: "The lesson says MCP and tool use are complementary but different: MCP is about who creates and maintains the tools, which come packaged inside the MCP server.",
            source: "Building-with-the-Claude-API/60-introducing-mcp.md"
          },
          {
            type: "multi",
            q: "A team plans to send whole, very long documents to Claude in a single prompt instead of using RAG. Which risks should they expect? (Select all that apply.)",
            options: [
              "Claude will refuse to read any text inside XML tags",
              "The request can fail because there is a hard limit on prompt length",
              "Claude can become less effective as the prompt gets very long",
              "Each request costs more and takes longer to process"
            ],
            answer: [1, 2, 3],
            explanation: "The lesson lists a hard length limit, lower effectiveness with long prompts, higher cost and longer processing time. Nothing says XML tags are ignored.",
            source: "Building-with-the-Claude-API/44-introducing-retrieval-augmented-generation.md"
          },
          {
            type: "single",
            q: "A company builds RAG over its own internal reports. Every report is written in Markdown with a clear ## header for each section, and the company controls this format. Which chunking strategy should give the cleanest chunks?",
            options: [
              "Size-based chunking with no overlap",
              "Structure-based chunking that splits on the section headers",
              "Semantic-based chunking, because it is always the cheapest",
              "One chunk per document"
            ],
            answer: [1],
            explanation: "Structure-based chunking gives the cleanest, most meaningful chunks when you have guarantees about document structure, such as internal reports you format yourself.",
            source: "Building-with-the-Claude-API/45-text-chunking-strategies.md"
          },
          {
            type: "single",
            q: "A RAG pipeline must accept many kinds of input: plain text, PDFs without headers, and source code. The team wants a simple strategy that will not break on any of them. What should they pick?",
            options: [
              "Structure-based chunking on Markdown headers",
              "Sentence-based chunking only",
              "Size-based chunking with some overlap between chunks",
              "No chunking; send every file whole"
            ],
            answer: [2],
            explanation: "Size-based chunking with overlap is the reliable fallback that works with any content type, including code. Overlap helps keep words and context intact.",
            source: "Building-with-the-Claude-API/45-text-chunking-strategies.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 2
    {
      id: "workflow-or-agent",
      title: "Workflow or agent, and which workflow pattern?",
      lessons: [
        {
          title: "Workflow or agent?",
          source: "Building-with-the-Claude-API/82-workflows-vs-agents.md",
          html: "<p>When one request to Claude is not enough, you can build a <strong>workflow</strong> (a fixed series of Claude calls that you design) or an <strong>agent</strong> (you give Claude a goal and tools, and it plans the steps). If you choose a workflow, a few known patterns help you shape it.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Workflow</strong> (any pattern)</td><td>You can picture the exact steps ahead of time, or your app limits users to a set of tasks. Each step is focused, so accuracy is higher and testing is easier.</td><td>Less flexible. You must know the exact inputs, and it needs more planning up front.</td></tr><tr><td><strong>Chaining</strong></td><td>A big task splits into steps that must run one after another. Also good when a long prompt with many rules keeps getting ignored: write first, then make a second call that only fixes the problems.</td><td>The steps cannot run at the same time, so the total time is the sum of the steps.</td></tr><tr><td><strong>Routing</strong></td><td>Requests come in different types that need different handling. A first Claude call sorts the input into a category, then only that category's pipeline runs.</td><td>You need clear categories that Claude can sort reliably, and the routing step adds overhead.</td></tr><tr><td><strong>Parallelization</strong></td><td>One decision can be split into independent checks (for example, one per material type) that run at the same time, followed by a step that combines the results.</td><td>The sub-tasks must really be independent. You still need a final aggregation step.</td></tr><tr><td><strong>Evaluator-optimizer</strong></td><td>Output can be graded: one step produces, a grader checks, and feedback loops back until the grader accepts.</td><td>You need clear grading criteria so the loop knows when to stop.</td></tr><tr><td><strong>Agent</strong></td><td>You cannot predict the task or its details. Claude combines abstract tools in new ways, handles new situations and can ask the user for more input.</td><td>Lower task completion rate, harder to test and evaluate, and less predictable. Claude must be able to inspect results of its actions.</td></tr></tbody></table><h4>Rule of thumb</h4><p>Users want a product that works every time. Build a workflow wherever you can, and use an agent only when it is truly needed. For agents, give abstract tools that combine well (like bash, read, write) and make sure Claude can check whether each action worked.</p>",
          keyPoints: [
            "Workflow: you know the steps. Agent: you give a goal and tools and Claude plans.",
            "Chaining = sequential steps; routing = sort then one specialised pipeline; parallelization = independent checks then aggregate.",
            "Workflows are more accurate and easier to test; agents are more flexible but less reliable.",
            "Prefer workflows; use agents only when truly required.",
            "Agents need abstract, combinable tools and a way to inspect the results of their actions."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A web app takes an uploaded photo of a metal part and must return a 3D model file. The team knows the steps: describe the part, model it with a CAD library, render it, then grade the render against the photo and fix problems. What should they build?",
            options: [
              "An agent with a bash tool and no fixed steps",
              "A routing workflow that sends each photo to a different genre prompt",
              "A single prompt that asks for the file in one call",
              "A workflow using the evaluator-optimizer pattern, with a grader that loops feedback back to the producer"
            ],
            answer: [3],
            explanation: "The steps are known in advance, so a workflow fits. Producing a model and grading it in a loop until accepted is the evaluator-optimizer pattern.",
            source: "Building-with-the-Claude-API/76-agents-and-workflows.md"
          },
          {
            type: "single",
            q: "Claude writes technical articles from a long prompt with many rules (no emojis, no mention of AI, professional tone). Some articles still break the rules. What is the best fix?",
            options: [
              "Chain a second request that takes the draft and only fixes the rule breaks",
              "Add the rules to the prompt three more times in capital letters",
              "Switch to an agent so Claude can choose its own rules",
              "Run the same prompt in parallel and pick a random result"
            ],
            answer: [0],
            explanation: "Chaining lets Claude focus on one job per step. A follow-up call that only revises the draft (remove emojis, remove AI mentions, fix tone) works better than fighting one huge prompt.",
            source: "Building-with-the-Claude-API/78-chaining-workflows.md"
          },
          {
            type: "single",
            q: "A video-script tool gets topics like \"Python functions\" and \"surfing\". Educational topics need clear explanations; fun topics need high-energy scripts. One generic prompt handles neither well. Which pattern fits?",
            options: [
              "Parallelization: send every topic to all six genre prompts and merge them",
              "Routing: first ask Claude to sort the topic into a category, then use only that category's prompt",
              "Chaining: write the script, then translate it",
              "An agent with a text-to-speech tool"
            ],
            answer: [1],
            explanation: "Routing first categorises the input, then sends it to one specialised pipeline. The input goes to only one pipeline, not all of them.",
            source: "Building-with-the-Claude-API/79-routing-workflows.md"
          },
          {
            type: "single",
            q: "An app recommends the best material (metal, polymer, ceramic, composite and so on) for a part shown in an image. One prompt with every material's criteria gives confused answers. What should the team do?",
            options: [
              "Use routing so only the most likely material is ever checked",
              "Remove the criteria and let Claude decide freely",
              "Run one focused request per material at the same time, then send all results to a final step that compares them",
              "Turn the prompt into an MCP resource"
            ],
            answer: [2],
            explanation: "Parallelization splits the decision into independent sub-tasks with specialised criteria, runs them at the same time, and aggregates the results in a final step.",
            source: "Building-with-the-Claude-API/77-parallelization-workflows.md"
          },
          {
            type: "single",
            q: "A team builds an assistant for a social media creator. Requests vary a lot: sometimes \"make and post a video\", sometimes \"show me a sample image first, then we will decide\". The team cannot list the steps ahead of time. What fits best?",
            options: [
              "A fixed chaining workflow with six steps",
              "A routing workflow with one pipeline per possible request",
              "A single prompt with very detailed instructions",
              "An agent with a set of combinable tools such as bash, generate_image, text_to_speech and post_media"
            ],
            answer: [3],
            explanation: "Agents suit tasks you cannot predict. Given combinable tools, Claude can make a simple video or first show a sample, get approval and then continue.",
            source: "Building-with-the-Claude-API/80-agents-and-tools.md"
          },
          {
            type: "multi",
            q: "A product manager wants to replace a working workflow with an agent \"because agents are more modern\". Which trade-offs of agents should you raise? (Select all that apply.)",
            options: [
              "A lower successful task completion rate than workflows",
              "Harder to instrument, test and evaluate, because you often do not know which steps it will run",
              "Less predictable behaviour",
              "Agents can never ask the user for more information"
            ],
            answer: [0, 1, 2],
            explanation: "The lesson lists lower completion rate, harder testing and evaluation, and less predictability as agent downsides. Agents can ask users for more input; that is listed as a benefit.",
            source: "Building-with-the-Claude-API/82-workflows-vs-agents.md"
          },
          {
            type: "single",
            q: "You are designing the tool set for a coding agent. Which design follows the course's advice?",
            options: [
              "Give a few abstract tools (run a command, read, write, edit, search files) that Claude can combine",
              "Give one very specialised tool per job, such as refactor_code and install_dependencies",
              "Give no tools and describe the file system in the system prompt",
              "Give only one tool that runs the whole task end to end"
            ],
            answer: [0],
            explanation: "Effective agents get reasonably abstract tools. Claude Code uses generic tools like bash, read, write, edit, glob and grep, not specialised ones like 'refactor code'.",
            source: "Building-with-the-Claude-API/80-agents-and-tools.md"
          },
          {
            type: "single",
            q: "An agent edits videos with FFmpeg but often reports success when the audio is in the wrong place. What should you add first?",
            options: [
              "A higher temperature so the agent tries more ideas",
              "Ways for the agent to inspect its output, such as caption files with timestamps and screenshots taken from the video",
              "A routing step before the agent",
              "A rule in the prompt that says the agent must never make mistakes"
            ],
            answer: [1],
            explanation: "Environment inspection lets Claude observe the result of each action. The lesson suggests generating captions with timestamps and extracting screenshots to verify the video.",
            source: "Building-with-the-Claude-API/81-environment-inspection.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 3
    {
      id: "model-and-thinking",
      title: "Which model, and when to use extended thinking?",
      lessons: [
        {
          title: "Choosing a model and extended thinking",
          source: "Building-with-the-Claude-API/02-overview-of-claude-models.md",
          html: "<p>All Claude model families share the core abilities (text, coding, images and more). They differ in what they are optimised for: intelligence, speed and cost. Extended thinking is a separate switch that gives a model time to reason before it answers.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Opus</strong></td><td>Intelligence is the top priority: complex tasks that need deep reasoning and planning, or long independent work over many steps.</td><td>Moderate latency and higher cost on every request.</td></tr><tr><td><strong>Sonnet</strong></td><td>You need a balance of intelligence, speed and cost, which fits most apps. Strong at coding and precise edits to large codebases.</td><td>Not the top pick when raw speed or the deepest reasoning matters most.</td></tr><tr><td><strong>Haiku</strong></td><td>Speed matters most: real-time, user-facing interactions or high-volume processing. Low cost.</td><td>It does not support the reasoning ability that Opus and Sonnet have.</td></tr><tr><td><strong>Mix of models</strong></td><td>Different parts of one app have different needs, for example Haiku for user chat, Sonnet for core logic and Opus for the hardest tasks.</td><td>More than one model to manage and evaluate.</td></tr><tr><td><strong>Extended thinking</strong></td><td>Your prompt evaluations still show low accuracy after you have already optimised the prompt.</td><td>Higher cost (you pay for thinking tokens), more latency and more complex response handling. Not compatible with some features, including message prefilling and temperature. The thinking budget is at least 1024 tokens and <code>max_tokens</code> must be larger than the budget.</td></tr></tbody></table><h4>Rule of thumb</h4><p>Decide what matters most for each part of your app: intelligence (Opus), speed and cost (Haiku) or balance (Sonnet). Run without extended thinking first, improve the prompt, and turn thinking on only if your evaluations show you still need it.</p>",
          keyPoints: [
            "Opus = most intelligence, higher cost and latency; Haiku = fastest and cheapest; Sonnet = balance.",
            "Haiku does not support the reasoning ability of Opus and Sonnet.",
            "Many teams use several models in one app.",
            "Use extended thinking only after prompt optimisation, when evals still fall short.",
            "Thinking costs more, adds latency, needs a budget of at least 1024 tokens and is not compatible with prefill or temperature."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A shopping app shows instant answers in a live chat window. Response time is the top priority and volume is high. Which model family fits best?",
            options: [
              "Opus, because it is the most capable",
              "Opus with extended thinking turned on",
              "Haiku, because it is the fastest and most cost-efficient",
              "Any model, because they all have the same speed"
            ],
            answer: [2],
            explanation: "Haiku is optimised for speed and cost and is a good choice for user-facing apps that need real-time interaction.",
            source: "Building-with-the-Claude-API/02-overview-of-claude-models.md"
          },
          {
            type: "single",
            q: "A research team wants Claude to work on its own for several hours on a complex project with many steps and requirements. Quality matters more than speed or cost. Which model fits?",
            options: [
              "Haiku",
              "Opus",
              "Haiku with a larger max_tokens",
              "Whichever model is cheapest"
            ],
            answer: [1],
            explanation: "Opus delivers the highest intelligence and is designed for complex, multi-step work that can run for a long time with little human help, at higher cost and latency.",
            source: "Building-with-the-Claude-API/02-overview-of-claude-models.md"
          },
          {
            type: "single",
            q: "A product has three parts: a fast customer chat, normal business logic, and a rare deep analysis report. What does the course suggest?",
            options: [
              "Use Opus for everything so quality is always highest",
              "Use Haiku for everything so cost is always lowest",
              "Pick one model and never change it",
              "Use different models for different parts, for example Haiku for chat, Sonnet for core logic and Opus for the deep report"
            ],
            answer: [3],
            explanation: "The lesson says many teams use multiple models in one app, matching each part to what matters most there.",
            source: "Building-with-the-Claude-API/02-overview-of-claude-models.md"
          },
          {
            type: "single",
            q: "A team's evaluations show 70% accuracy on a hard reasoning task. They have not yet worked on the prompt. A teammate wants to turn on extended thinking right away. What is the better order?",
            options: [
              "Optimise the prompt first and re-run the evals; enable extended thinking only if accuracy is still not good enough",
              "Turn on extended thinking first; prompt work is not needed after that",
              "Switch to Haiku and turn on extended thinking",
              "Raise the temperature instead of using thinking"
            ],
            answer: [0],
            explanation: "The lesson says to run prompts without thinking first and consider extended thinking only if accuracy still falls short after you have optimised the prompt.",
            source: "Building-with-the-Claude-API/51-extended-thinking.md"
          },
          {
            type: "single",
            q: "A team wants Claude's step-by-step reasoning for a difficult planning task but also wants the cheapest, fastest model. Which fact should guide their choice?",
            options: [
              "All three families support reasoning equally",
              "Haiku supports reasoning only when temperature is 0",
              "Haiku does not support the reasoning ability that Opus and Sonnet have, so they need Sonnet or Opus",
              "Reasoning is only available through Amazon Bedrock"
            ],
            answer: [2],
            explanation: "The models lesson says Haiku does not support the reasoning capabilities that Opus and Sonnet have.",
            source: "Building-with-the-Claude-API/02-overview-of-claude-models.md"
          },
          {
            type: "multi",
            q: "Before turning on extended thinking in production, which costs should the team plan for? (Select all that apply.)",
            options: [
              "Higher cost, because thinking tokens are paid for",
              "More latency, because thinking takes time",
              "More complex response handling, because the response has thinking blocks as well as text",
              "The model will stop accepting system prompts"
            ],
            answer: [0, 1, 2],
            explanation: "The lesson lists higher cost, increased latency and more complex response handling as the trade-offs. Nothing says system prompts stop working.",
            source: "Building-with-the-Claude-API/51-extended-thinking.md"
          },
          {
            type: "single",
            q: "An app gets clean JSON by prefilling the assistant message and using a stop sequence. The team now wants to add extended thinking to the same request. What should they watch out for?",
            options: [
              "Extended thinking needs a stop sequence of at least 1024 characters",
              "Extended thinking is not compatible with some features, including message prefilling, so the JSON method must change",
              "Extended thinking makes prefilling work faster",
              "Nothing; all features work together"
            ],
            answer: [1],
            explanation: "The lesson notes that extended thinking is not compatible with some other features, notably message prefilling and temperature.",
            source: "Building-with-the-Claude-API/51-extended-thinking.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 4
    {
      id: "speed-and-cost",
      title: "Which speed and cost lever: streaming, caching, batch tool or output control?",
      lessons: [
        {
          title: "Speed and cost levers",
          source: "Building-with-the-Claude-API/56-rules-of-prompt-caching.md",
          html: "<p>Several features make an app feel faster, cost less, or return cleaner output. They solve different problems, so match the lever to the symptom.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Streaming</strong></td><td>Users stare at a spinner while a long answer is generated. Streaming shows text chunk by chunk as it is created, inside a single request.</td><td>It improves how fast the answer feels, not the total work. If you also need the full message (for example to store it), collect it at the end of the stream.</td></tr><tr><td><strong>Prompt caching</strong></td><td>You send the same large content again and again, such as a long system prompt, tool schemas or a document you ask many questions about. Cached parts are faster and cheaper.</td><td>Not automatic: add a cache breakpoint. The cache lives one hour. Content must be identical up to the breakpoint; one changed word breaks it. At least 1024 tokens. Up to four breakpoints. Order is tools, then system prompt, then messages.</td></tr><tr><td><strong>Batch tool</strong></td><td>Claude makes several independent tool calls one at a time with extra round trips. A batch tool lets Claude request many tool calls in one go.</td><td>It is a workaround: you define the batch tool and your code must run each call in the list and return all results.</td></tr><tr><td><strong>Prefill + stop sequence</strong></td><td>You need just the raw content (JSON, code, a list) with no extra text, and a quick, simple setup is fine.</td><td>Less reliable than the tool method. Not compatible with extended thinking (prefilling).</td></tr><tr><td><strong>Tool with forced <code>tool_choice</code></strong></td><td>You need reliable structured data with set fields. Force Claude to call your schema tool and read the tool input.</td><td>More setup and complexity than prefill and stop sequences.</td></tr></tbody></table><h4>Rule of thumb</h4><p>Slow-feeling chat: stream. Same big content every time: cache it, and keep that content stable. Many independent tool calls: batch tool. Clean output: prefill and stop sequences for quick jobs, a forced tool when it must be reliable.</p>",
          keyPoints: [
            "Streaming shows text as it is generated; it changes how fast the reply feels.",
            "Caching needs a manual breakpoint, identical content, at least 1024 tokens, and only lasts one hour.",
            "System prompts and tool definitions are the best caching candidates because they rarely change.",
            "The batch tool lets Claude ask for several tool calls in one response.",
            "Prefill + stop sequences is quick; a forced tool call is more reliable for structured data."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Users of a chat app wait 10 to 30 seconds with no feedback while Claude writes long answers. The app must also save each full answer to a database. What should the team do?",
            options: [
              "Turn on prompt caching for the user messages",
              "Lower max_tokens so answers are cut short",
              "Use the batch tool",
              "Stream the response to show text as it arrives, then get the final complete message for storage"
            ],
            answer: [3],
            explanation: "Streaming sends chunks as they are generated so users see progress. The SDK can also give you the assembled final message after the stream ends, for storage.",
            source: "Building-with-the-Claude-API/12-response-streaming.md"
          },
          {
            type: "single",
            q: "A coding assistant sends the same 6K-token system prompt and the same tool schemas with every request, many times an hour. Which change will cut cost and speed up those requests?",
            options: [
              "Add cache breakpoints to the tool definitions and the system prompt",
              "Stream every response",
              "Move the system prompt into the user message",
              "Use stop sequences to end responses early"
            ],
            answer: [0],
            explanation: "System prompts and tool definitions rarely change, so they are excellent caching candidates. Follow-up requests then read them from the cache.",
            source: "Building-with-the-Claude-API/57-prompt-caching-in-action.md"
          },
          {
            type: "single",
            q: "After a teammate added the word \"please\" to the cached system prompt, the logs show new cache creation tokens instead of cache reads. Why?",
            options: [
              "The cache can store tool definitions but never system prompts",
              "The content up to the breakpoint must be identical; even a small change invalidates the cache",
              "Adding polite words turns caching off for that account",
              "The system prompt can never be cached"
            ],
            answer: [1],
            explanation: "The cache is only used if content up to and including the breakpoint is identical. Even adding a word like 'please' forces Claude to reprocess and write a new cache.",
            source: "Building-with-the-Claude-API/56-rules-of-prompt-caching.md"
          },
          {
            type: "single",
            q: "A nightly report job sends the same large document to Claude once every 24 hours. Will prompt caching help this job?",
            options: [
              "Yes, the cache keeps content for a week",
              "Yes, caching is automatic for all requests",
              "No, because the cache only lives for one hour, so each daily request would start fresh",
              "No, because documents can never be cached"
            ],
            answer: [2],
            explanation: "Cached content only lives for one hour, so caching helps only when the same content is sent repeatedly within that time.",
            source: "Building-with-the-Claude-API/55-prompt-caching.md"
          },
          {
            type: "single",
            q: "A reminder app asks Claude to set two reminders for the same date. Claude calls the first tool, waits for the result, then calls the second in a new turn. How can the team get both calls in one response?",
            options: [
              "Turn on extended thinking",
              "Use prompt caching",
              "Use a routing workflow",
              "Add a batch tool that accepts a list of tool calls, and run each one in your code"
            ],
            answer: [3],
            explanation: "A batch tool lets Claude send a list of tool invocations in one call. Your code runs each one and returns all results, which cuts the back-and-forth.",
            source: "Claude-on-Google-Cloud/41-the-batch-tool.md"
          },
          {
            type: "single",
            q: "A small web tool generates an AWS EventBridge rule as JSON, and users click Copy. Claude keeps adding a markdown code fence and an explanation. The team wants a quick, simple fix. What should they use?",
            options: [
              "Prefill the assistant message with an opening JSON code fence and set the closing fence as a stop sequence",
              "Turn on extended thinking",
              "Use streaming",
              "Increase the temperature"
            ],
            answer: [0],
            explanation: "Prefilling makes Claude think it already opened the code block, so it writes only the JSON; the stop sequence ends generation when it tries to close the block.",
            source: "Building-with-the-Claude-API/13-structured-data.md"
          },
          {
            type: "single",
            q: "A data pipeline must extract a title, an author and a list of key insights from thousands of articles, and the structure must be reliable. The team accepts extra setup. What is the better approach?",
            options: [
              "Ask nicely in the prompt for JSON",
              "Define a schema tool and force Claude to use it with tool_choice set to that tool, then read the tool input",
              "Use a stop sequence of a closing brace",
              "Use prompt caching"
            ],
            answer: [1],
            explanation: "Tools give more reliable structured output than prompt-based methods. Forcing the specific tool with tool_choice guarantees Claude calls your schema.",
            source: "Claude-on-Google-Cloud/42-tools-for-structured-data.md"
          },
          {
            type: "multi",
            q: "A team wants to cache more than plain text messages. Where can they place cache breakpoints? (Select all that apply.)",
            options: [
              "System prompts",
              "Tool definitions",
              "The max_tokens setting",
              "Image blocks"
            ],
            answer: [0, 1, 3],
            explanation: "Breakpoints can go on system prompts, tool definitions, image blocks, and tool use and tool result blocks. max_tokens is a setting, not a content block.",
            source: "Building-with-the-Claude-API/56-rules-of-prompt-caching.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 5
    {
      id: "customise-claude-code",
      title: "CLAUDE.md, skill, subagent, hook or MCP server?",
      lessons: [
        {
          title: "Customising Claude Code",
          source: "Introduction-to-agent-skills/04-skills-vs-other-claude-code-features.md",
          html: "<p>Claude Code has several ways to customise it. They solve different problems. Picking the wrong one adds complexity, and you can combine several of them.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>CLAUDE.md</strong></td><td>Project-wide standards that always apply: stack, commands, coding style, constraints. Loads into every conversation.</td><td>It is guidance, not enforced. A long file competes with itself and rules get ignored. <code>@</code> imports organise the file but do not reduce what loads. Not for rules that must never be broken.</td></tr><tr><td><strong>Skill</strong></td><td>Task-specific knowledge or procedures that matter only sometimes, such as a PR review checklist or a verification routine. Only the description loads until the skill is needed.</td><td>Still instructions Claude follows, so not a guarantee. Keep <code>SKILL.md</code> lean; put depth in side files and scripts.</td></tr><tr><td><strong>Subagent</strong></td><td>You want to delegate work (such as exploring a codebase) to a separate, isolated context, maybe with different tool access, and get back a summary.</td><td>It does not add knowledge to your current conversation; it works apart from it.</td></tr><tr><td><strong>Hook</strong></td><td>Something must happen every time, without fail: auto-format after edits, log commands, block dangerous actions before they run.</td><td>Event-driven code, not knowledge. A PreToolUse hook blocks with exit code 2; exit code 1 does not block.</td></tr><tr><td><strong>MCP server</strong></td><td>Claude needs external tools or data, such as issue trackers or up-to-date docs.</td><td>Each connected server adds tool listings to context. If a CLI exists (like <code>gh</code>), it can be more context-efficient.</td></tr></tbody></table><h4>Rule of thumb</h4><p>Always-on conventions go in CLAUDE.md. Task procedures go in a skill. Delegated, isolated work goes to a subagent. Anything that must not be skipped goes in a hook. External tools come from MCP servers.</p>",
          keyPoints: [
            "CLAUDE.md = always loaded; skills = loaded on demand when relevant.",
            "Subagents run in an isolated context and return a summary.",
            "Hooks are deterministic and event-driven; use them for rules that must never be skipped.",
            "MCP servers bring external tools and cost some context even when idle.",
            "Keep CLAUDE.md lean and specific; imports organise but do not shrink it."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A team wants Claude to always use named exports and put new API routes in src/api/handlers in every session on this repo. Where should these conventions live?",
            options: [
              "A PreToolUse hook",
              "A subagent",
              "The project CLAUDE.md file, written as specific, checkable rules",
              "An MCP server"
            ],
            answer: [2],
            explanation: "CLAUDE.md loads into every conversation and is for project-wide standards. Rules work best when they are specific, checkable and name the replacement.",
            source: "Claude-Code-in-Action/02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "A team has a long pull-request review checklist. It is only useful when someone asks for a review, and it clutters context the rest of the time. What fits best?",
            options: [
              "A skill, which loads its instructions only when the request matches",
              "Add it to CLAUDE.md",
              "A PostToolUse hook",
              "A project-scoped MCP server"
            ],
            answer: [0],
            explanation: "Skills load on demand and suit task-specific expertise. The lesson uses a PR review checklist as the example of something that should not sit in every conversation.",
            source: "Introduction-to-agent-skills/04-skills-vs-other-claude-code-features.md"
          },
          {
            type: "single",
            q: "Claude must never push to main, even on long runs nobody is watching. \"Usually follows the rule\" is not good enough. Where should this rule go?",
            options: [
              "In CLAUDE.md, marked IMPORTANT",
              "In a skill description",
              "In a subagent's prompt",
              "In a PreToolUse hook that blocks the action"
            ],
            answer: [3],
            explanation: "CLAUDE.md and skills are instructions Claude follows; a hook is code that runs and can block the action. Hard rules belong in a PreToolUse hook.",
            source: "Claude-Code-in-Action/02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "A developer asks Claude to explore a large unfamiliar codebase and find where billing is handled. They do not want all the search output to fill up the main conversation. What should they use?",
            options: [
              "A hook on UserPromptSubmit",
              "A subagent that explores in its own context window and returns a summary",
              "A longer CLAUDE.md",
              "An @ import of every source file"
            ],
            answer: [1],
            explanation: "Subagents run with their own isolated context, do the exploration, and return only a summary, which keeps the main context clean.",
            source: "Claude-Code-101/09-subagents.md"
          },
          {
            type: "single",
            q: "A team wants Claude Code to read the details of their issues in Linear while it works, and every teammate should get the same setup automatically. What should they add?",
            options: [
              "A Linear MCP server scoped to the project with a .mcp.json file checked into the repo",
              "A Stop hook",
              "A skill with the Linear website address in it",
              "A user-level CLAUDE.md"
            ],
            answer: [0],
            explanation: "MCP servers connect Claude Code to external tools and data such as Linear. Project scope uses a .mcp.json file in version control so everyone gets the same servers.",
            source: "Claude-Code-101/11-mcp.md"
          },
          {
            type: "single",
            q: "A team wants every file Claude edits to be formatted with Prettier. A note in CLAUDE.md works most of the time but not always. What should they set up?",
            options: [
              "A skill named format",
              "A subagent that reviews formatting",
              "A PostToolUse hook with an Edit|Write matcher that runs the formatter",
              "An MCP prompt"
            ],
            answer: [2],
            explanation: "A hook runs every time its event happens instead of relying on Claude to remember. A PostToolUse hook matching Edit|Write is the standard auto-format example.",
            source: "Claude-Code-101/12-hooks.md"
          },
          {
            type: "multi",
            q: "A team's CLAUDE.md has grown to hundreds of lines and Claude now ignores parts of it. Which changes match the course's advice? (Select all that apply.)",
            options: [
              "Move hard, must-never-break rules into hooks",
              "Rewrite vague rules so they are specific and checkable, and name the replacement",
              "Save emphasis like IMPORTANT for the few rules that hurt most when broken",
              "Split the file into @ imports so less context is loaded"
            ],
            answer: [0, 1, 2],
            explanation: "The lesson advises moving hard rules to hooks, specific and checkable phrasing, and an emphasis budget. Imports help organise, but they expand inline and do not reduce context.",
            source: "Claude-Code-in-Action/02-a-claude-md-that-follows.md"
          },
          {
            type: "single",
            q: "After every refactor, developers type the same steps: run the tests, read the diff, check no test was weakened, report pass or fail. What is the best tool for this repeated procedure?",
            options: [
              "Put the steps in CLAUDE.md so they load every time",
              "Create an MCP resource",
              "Use a different model",
              "Build a verification skill whose description makes it fire after such changes, with scripts kept in the skill folder"
            ],
            answer: [3],
            explanation: "A multi-step instruction you type twice is a skill. A verification skill runs the gates every time, and scripts in its folder run without loading their contents into context.",
            source: "Claude-Code-in-Action/03-verification-skills.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 6
    {
      id: "mcp-primitives",
      title: "MCP tool, resource or prompt?",
      lessons: [
        {
          title: "Choosing an MCP primitive",
          source: "Introduction-to-Model-Context-Protocol/14-mcp-review.md",
          html: "<p>An MCP server can offer three primitives. The easiest way to choose is to ask: <strong>who decides when it runs?</strong> The model, your app's code, or the user.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Tool</strong> (model-controlled)</td><td>You want to give Claude a new ability that Claude decides to use by itself, such as running code to calculate something.</td><td>Claude, not your app, decides when to call it. If your app simply needs data for its UI, a resource is a better fit.</td></tr><tr><td><strong>Resource</strong> (app-controlled)</td><td>Your app needs data: to show in the UI (like an autocomplete list) or to add to a prompt as context (like a mentioned document). Works like a GET handler. Direct resources have a fixed URI; templated resources take parameters in the URI.</td><td>It is for reading data, not for actions. Claude does not choose when to fetch it; your code does.</td></tr><tr><td><strong>Prompt</strong> (user-controlled)</td><td>You want ready-made, tested instructions that users start themselves, for example with a slash command or a button.</td><td>It only runs when the user triggers it. Its value comes from careful testing, so test it (for example with the MCP Inspector).</td></tr></tbody></table><h4>Rule of thumb</h4><p>Tools serve the model, resources serve your app, prompts serve your users. New ability for Claude: tool. Data for the UI or context: resource. Predefined workflow for users: prompt.</p>",
          keyPoints: [
            "Tools are model-controlled: Claude decides when to call them.",
            "Resources are app-controlled: your code fetches data for the UI or for context.",
            "Prompts are user-controlled: users start them with buttons or slash commands.",
            "Direct resources have static URIs; templated resources take URI parameters.",
            "MCP prompts give consistent, expert, reusable instructions maintained in one place."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A user types \"What is 3 squared? Use JavaScript to calculate it.\" You want Claude itself to decide to run code. What should your MCP server provide?",
            options: [
              "A prompt",
              "A resource",
              "A tool",
              "A templated resource"
            ],
            answer: [2],
            explanation: "Tools are model-controlled: Claude decides when to use them. Running JavaScript to calculate is the course's example of a tool.",
            source: "Introduction-to-Model-Context-Protocol/14-mcp-review.md"
          },
          {
            type: "single",
            q: "When a user types @ in your chat app, you want to show a list of all document names for autocomplete. The list is fixed and needs no parameters. Which primitive fits?",
            options: [
              "A direct resource with a static URI such as docs://documents",
              "A tool that Claude calls when it wants",
              "A prompt the user starts with a slash command",
              "A templated resource with a {doc_id} parameter"
            ],
            answer: [0],
            explanation: "Your app's code needs the data for the UI, so it is a resource. A list with no parameters fits a direct resource with a static URI.",
            source: "Introduction-to-Model-Context-Protocol/09-defining-resources.md"
          },
          {
            type: "single",
            q: "When a user mentions one document by its id, your app should fetch that document's text and add it to the prompt, so Claude does not need a tool call. What should you define?",
            options: [
              "A prompt named fetch",
              "A templated resource such as docs://documents/{doc_id}",
              "A direct resource with a static URI",
              "A tool that Claude must decide to call"
            ],
            answer: [1],
            explanation: "Fetching data for context is app-controlled, so it is a resource. Because it needs a parameter (the document id), it is a templated resource.",
            source: "Introduction-to-Model-Context-Protocol/09-defining-resources.md"
          },
          {
            type: "single",
            q: "You want users to type /format with a document id and get a carefully tested instruction that rewrites the document in Markdown. Which primitive fits?",
            options: [
              "A tool",
              "A resource",
              "A templated resource",
              "A prompt"
            ],
            answer: [3],
            explanation: "Prompts are user-controlled, pre-built and tested instructions. The course builds exactly this /format command as an MCP prompt.",
            source: "Introduction-to-Model-Context-Protocol/11-defining-prompts.md"
          },
          {
            type: "single",
            q: "Your app has an \"Add from Google Drive\" button. App code lists the documents and, when one is picked, injects its contents into the chat context. Which primitive matches this?",
            options: [
              "A tool, because Claude chooses the document",
              "A prompt, because the user clicks a button",
              "A resource, because the application decides what data to list and inject",
              "No MCP primitive can do this"
            ],
            answer: [2],
            explanation: "The course uses this exact example for resources: knowing which documents to show and injecting the chosen one is application code.",
            source: "Building-with-the-Claude-API/70-mcp-review.md"
          },
          {
            type: "single",
            q: "Under the chat input you want a row of buttons. Each one starts a predefined, optimised workflow when the user clicks it. What should the MCP server provide for these buttons?",
            options: [
              "Prompts",
              "Tools",
              "Templated resources",
              "Direct resources"
            ],
            answer: [0],
            explanation: "Prompts are user-controlled predefined workflows. The workflow buttons in Claude's interface are the course's example of prompts.",
            source: "Introduction-to-Model-Context-Protocol/14-mcp-review.md"
          },
          {
            type: "multi",
            q: "A team asks why they should ship prompts in their MCP server instead of letting each user write their own instructions. Which reasons does the course give? (Select all that apply.)",
            options: [
              "Consistency: users get reliable results every time",
              "Claude decides on its own when to run each prompt",
              "Reusability: many client apps can use the same prompts",
              "Maintenance: update a prompt in one place to improve all clients"
            ],
            answer: [0, 2, 3],
            explanation: "The lesson lists consistency, expertise, reusability and maintenance. Prompts are user-controlled, so Claude does not decide when they run.",
            source: "Introduction-to-Model-Context-Protocol/11-defining-prompts.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 7
    {
      id: "permissions-and-unattended",
      title: "Which permission mode, and how to run Claude Code unattended?",
      lessons: [
        {
          title: "Permission modes and unattended runs",
          source: "Claude-Code-in-Action/04-permission-modes.md",
          html: "<p>Permission modes decide what Claude can run without asking you. When nobody is watching, you also need the right way to start the run and a real way to check the result afterwards.</p><table><thead><tr><th>Option</th><th>Use when</th><th>Avoid when / watch out</th></tr></thead><tbody><tr><td><strong>Manual</strong></td><td>You want to approve everything except reads.</td><td>Slow for long tasks; everything except reads asks first.</td></tr><tr><td><strong>Accept edits</strong></td><td>You are iterating on code and will review the changes afterwards. Reads, file edits and common file system commands run without asking.</td><td>You still review after the fact.</td></tr><tr><td><strong>Plan</strong></td><td>You want Claude to research and propose changes without editing anything.</td><td>It does not make the changes.</td></tr><tr><td><strong>Auto</strong></td><td>Hands-off work, including unattended runs at work. A separate classifier reviews most actions and blocks risky moves.</td><td>The classifier checks intent, not correctness. Pair it with a stop hook that runs your tests.</td></tr><tr><td><strong>Don't ask</strong></td><td>No human is there to approve: CI pipelines, scheduled jobs, overnight batches. Anything that would prompt is denied, so the run never hangs.</td><td>Only reads in your working directories and pre-approved tools run, so pre-approve what the job needs.</td></tr><tr><td><strong>Bypass permissions</strong></td><td>Only inside an isolated container or virtual machine.</td><td>Skips all checks. Do not use it on a normal machine.</td></tr></tbody></table><h4>Ways to run it unattended</h4><ul><li><strong>Cloud scheduled task</strong>: the default for repeat work. Prompt + repo + connectors + trigger (cron, HTTP POST or GitHub event), on Anthropic's infrastructure. Research preview; a recurring schedule runs at most hourly.</li><li><strong>Headless <code>-p</code></strong>: when the job needs your own pipeline or script. Can return JSON that matches a schema.</li><li><strong><code>--bare</code></strong>: when CI needs the same setup on every machine. Skips auto-discovery of CLAUDE.md, hooks, skills, plugins and MCP servers; needs <code>ANTHROPIC_API_KEY</code>.</li><li><strong>Agent SDK</strong>: when the work belongs inside your own product.</li><li><strong>Code Review</strong> (managed) for PR reviews with inline comments; the <strong>GitHub Action</strong> when Claude must do work in CI, such as implement a change from an <code>@claude</code> comment or run a cron report.</li></ul><h4>Rule of thumb</h4><p>Match the mode to the job, and verify in proportion to how little you watched: read the diff, gate the turn with a test hook, check headless JSON results and exit codes, and get a cold second opinion.</p>",
          keyPoints: [
            "Plan proposes without editing; accept edits runs edits you review later.",
            "Auto uses a classifier that checks intent, not correctness; pair it with a stop hook running tests.",
            "Don't ask suits CI and scheduled jobs; bypass belongs only in isolated containers or VMs.",
            "Cloud scheduled tasks are the default for repeat work; -p, --bare and the Agent SDK give more control.",
            "Verify unattended runs from the diff, test hooks and exit codes, not from Claude's summary."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Before a risky refactor, a developer wants Claude to study the code and suggest a plan, but not change any files yet. Which mode fits?",
            options: [
              "Accept edits",
              "Bypass permissions",
              "Don't ask",
              "Plan"
            ],
            answer: [3],
            explanation: "Plan mode researches and proposes changes without editing anything.",
            source: "Claude-Code-in-Action/04-permission-modes.md"
          },
          {
            type: "single",
            q: "A developer is iterating quickly on a feature and will review the diff later. They are tired of approving every file edit. Which mode fits?",
            options: [
              "Accept edits",
              "Manual",
              "Plan",
              "Bypass permissions on their laptop"
            ],
            answer: [0],
            explanation: "Accept edits runs reads, file edits and common file system commands without asking. It is for iterating on code you review after the fact.",
            source: "Claude-Code-in-Action/04-permission-modes.md"
          },
          {
            type: "single",
            q: "A CI pipeline runs Claude Code with nobody watching. The team does not want the job to hang waiting for an approval that no one can give. Which mode fits?",
            options: [
              "Manual",
              "Don't ask, with the tools the job needs pre-approved",
              "Plan",
              "Accept edits"
            ],
            answer: [1],
            explanation: "Don't ask is for unattended runs like CI, scheduled jobs and overnight batches. Anything that would prompt is auto-denied, so the pipeline keeps moving.",
            source: "Claude-Code-in-Action/04-permission-modes.md"
          },
          {
            type: "single",
            q: "A team lets Claude refactor authentication in auto mode overnight. Auto mode lets the run through, but the new code is broken. What should they add?",
            options: [
              "Switch to bypass permissions",
              "Add a CLAUDE.md line that says \"write correct code\"",
              "A stop hook that runs the tests, because the auto classifier checks intent, not correctness",
              "Nothing; the classifier already checks correctness"
            ],
            answer: [2],
            explanation: "The classifier guards intent, not correctness, so broken code passes. A stop hook that runs tests confirms the code works once Claude finishes.",
            source: "Claude-Code-in-Action/04-permission-modes.md"
          },
          {
            type: "single",
            q: "A team wants a daily dependency audit at 9am on their repository. They do not want to host anything or maintain a workflow file. What should they use?",
            options: [
              "A cloud scheduled task with a cron trigger",
              "Bypass permissions on a laptop left on overnight",
              "The Agent SDK inside their product",
              "A PostToolUse hook"
            ],
            answer: [0],
            explanation: "Cloud scheduled tasks are the default for repeat work. They bundle a prompt, repo, connectors and a trigger, and run on Anthropic's infrastructure.",
            source: "Claude-Code-in-Action/06-scheduled-tasks-and-headless.md"
          },
          {
            type: "single",
            q: "A CI job runs Claude Code on many build machines. Each machine has different local hooks, skills and MCP servers, so results differ. What should the team use?",
            options: [
              "A cloud scheduled task every 10 minutes",
              "Plan mode",
              "A longer CLAUDE.md",
              "Headless mode with --bare, passing settings explicitly and setting ANTHROPIC_API_KEY"
            ],
            answer: [3],
            explanation: "--bare skips auto-discovery of hooks, skills, plugins, MCP servers and CLAUDE.md, so every machine starts from the same setup. It needs ANTHROPIC_API_KEY.",
            source: "Claude-Code-in-Action/06-scheduled-tasks-and-headless.md"
          },
          {
            type: "single",
            q: "A team wants Claude to implement a change when someone writes \"@claude implement the spec\" on a pull request, and push commits. Which option fits?",
            options: [
              "Code Review, the managed service",
              "The Claude Code GitHub Action, set up with /install-github-app",
              "A cloud scheduled task on a cron schedule",
              "An MCP resource"
            ],
            answer: [1],
            explanation: "Code Review only posts findings and never pushes fixes. The GitHub Action is for jobs beyond review, such as implementing a change from an @claude comment.",
            source: "Claude-Code-in-Action/07-github-actions-and-code-review.md"
          },
          {
            type: "multi",
            q: "Claude finished a large task in CI with nobody watching and says \"all done, tests pass\". How should you verify it? (Select all that apply.)",
            options: [
              "Read the diff itself, not just Claude's summary",
              "Use a stop hook that runs the tests and exits with code 2 on failure",
              "Accept the summary, because auto mode already checked correctness",
              "Ask a fresh session or subagent with no memory of the work to review the changes"
            ],
            answer: [0, 1, 3],
            explanation: "The lesson says to start from the diff, turn tests into a hook gate, and get a cold second opinion. The classifier never judges whether code is correct.",
            source: "Claude-Code-in-Action/08-trust-it-verifying-unsupervised-runs.md"
          }
        ]
      }
    },
    // ---------------------------------------------------------------- 8
    {
      id: "api-bedrock-vertex",
      title: "Claude API, Amazon Bedrock or Google Cloud Vertex AI: what changes?",
      lessons: [
        {
          title: "What changes on each platform",
          source: "Claude-with-Amazon-Bedrock/04-making-a-request.md",
          html: "<p>You can call Claude directly through the Claude API, through Amazon Bedrock, or through Google Cloud Vertex AI. The courses do not say one platform is better. This guide shows what changes in your setup and code on each one, so you can plan a move or support more than one.</p><table><thead><tr><th>What changes</th><th>Claude API (direct)</th><th>Amazon Bedrock</th><th>Google Cloud Vertex AI</th></tr></thead><tbody><tr><td><strong>Setup</strong></td><td>Create an API key in the Anthropic Console. It is shown only once.</td><td>Pick a region. Not every model is in every region, so use an inference profile ID (from Cross-region inference in the Bedrock console) to route to a region that has the model.</td><td>Find the model in Model Garden and enable it if needed. Install the gcloud CLI, log in, set your project and run <code>gcloud auth application-default login</code>.</td></tr><tr><td><strong>Auth</strong></td><td>Secret API key, for example in a <code>.env</code> file as <code>ANTHROPIC_API_KEY</code>. Keep it on your server, never in client code.</td><td>AWS credentials (the Claude Code setup lesson mentions AWS credentials or an access key and secret key).</td><td>Google Cloud credentials from gcloud; the Anthropic SDK uses them automatically.</td></tr><tr><td><strong>Client</strong></td><td><code>Anthropic()</code> from the <code>anthropic</code> package</td><td><code>boto3.client(\"bedrock-runtime\", region_name=...)</code></td><td><code>AnthropicVertex(region=..., project_id=...)</code> from <code>anthropic[vertex]</code></td></tr><tr><td><strong>Request</strong></td><td><code>client.messages.create(model, max_tokens, messages)</code></td><td><code>client.converse(modelId=..., messages=...)</code>; content is a list like <code>[{\"text\": ...}]</code></td><td>Same <code>client.messages.create</code> call as the direct API</td></tr><tr><td><strong>System prompt</strong></td><td><code>system=\"...\"</code> (a string)</td><td><code>system=[{\"text\": ...}]</code>; must not be empty</td><td><code>system=\"...\"</code> (a string)</td></tr><tr><td><strong>Temperature and stop sequences</strong></td><td>Parameters such as <code>stop_sequences</code></td><td>Inside <code>inferenceConfig</code> (<code>temperature</code>, <code>stopSequences</code>)</td><td>Same as the direct API</td></tr><tr><td><strong>Read the text</strong></td><td><code>message.content[0].text</code></td><td><code>response[\"output\"][\"message\"][\"content\"][0][\"text\"]</code></td><td><code>message.content[0].text</code></td></tr><tr><td><strong>Streaming</strong></td><td><code>stream=True</code> or <code>client.messages.stream(...)</code></td><td><code>converse_stream</code>; read text from <code>contentBlockDelta</code> events</td><td><code>stream=True</code> on <code>messages.create</code></td></tr></tbody></table><h4>Rule of thumb</h4><p>The Claude ideas (messages, roles, system prompts, stop sequences, streaming) stay the same everywhere. What changes is setup, authentication, the client and the request and response shapes. Vertex AI uses the Anthropic SDK, so code moves over with few changes; Bedrock uses boto3 and the Converse API, so the request and response shapes change.</p>",
          keyPoints: [
            "Direct API: API key from the Console, kept on your server; Anthropic() client.",
            "Bedrock: boto3 bedrock-runtime client, converse(), and an inference profile ID to avoid region errors.",
            "Vertex AI: enable the model in Model Garden, authenticate with gcloud, use AnthropicVertex.",
            "Bedrock puts system prompts in a list of text blocks and temperature and stop sequences in inferenceConfig.",
            "The courses describe what changes, not which platform is better."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A team has a working Python app that calls the Claude API with Anthropic() and client.messages.create. They must now run it through Google Cloud Vertex AI. Which change is needed in the code?",
            options: [
              "Rewrite every call to use client.converse and an inferenceConfig",
              "Send requests from the browser instead of the server",
              "Switch to boto3",
              "Install anthropic[vertex] and create the client with AnthropicVertex(region=..., project_id=...); messages.create stays the same"
            ],
            answer: [3],
            explanation: "On Vertex AI you use the AnthropicVertex client from the Anthropic SDK with a region and project ID. The messages.create call is the same as with the direct API.",
            source: "Claude-on-Google-Cloud/05-making-a-request.md"
          },
          {
            type: "single",
            q: "A Bedrock request from us-east-1 fails with an error saying the model does not exist, even though it works for a colleague in another region. What is the course's fix?",
            options: [
              "Use an inference profile ID from Cross-region inference instead of the plain model ID",
              "Create an Anthropic Console API key and add it to boto3",
              "Switch from converse to messages.create",
              "Add a stop sequence"
            ],
            answer: [0],
            explanation: "Not every model is hosted in every region. An inference profile ID routes the request to a region where the model is hosted.",
            source: "Claude-with-Amazon-Bedrock/04-making-a-request.md"
          },
          {
            type: "single",
            q: "A developer moves code from the direct API to Bedrock and gets errors when reading the answer with message.content[0].text. How do they read the generated text from a Bedrock converse response?",
            options: [
              "response.text",
              "response[\"output\"][\"message\"][\"content\"][0][\"text\"]",
              "response.content[0].text",
              "response[\"stream\"][0]"
            ],
            answer: [1],
            explanation: "The Bedrock converse response nests the text under output, message, content, the first item, then text.",
            source: "Claude-with-Amazon-Bedrock/04-making-a-request.md"
          },
          {
            type: "single",
            q: "A mobile app team wants to save time by calling the Anthropic API straight from the phone app, with the API key inside the app. What should they do instead?",
            options: [
              "Hide the key in a different file in the app",
              "Use a shorter API key",
              "Send requests to their own server, which keeps the key secret and calls the API",
              "Put the key in the system prompt"
            ],
            answer: [2],
            explanation: "You should never call the API from client-side code, because anyone could extract the key. The app talks to your server, which holds the key.",
            source: "Building-with-the-Claude-API/03-accessing-the-api.md"
          },
          {
            type: "multi",
            q: "A developer is preparing a new Google Cloud project to call Claude through Vertex AI. Which setup steps does the course list? (Select all that apply.)",
            options: [
              "Find the Anthropic model in Model Garden and enable it if needed",
              "Install the gcloud CLI and log in",
              "Set the project and run gcloud auth application-default login",
              "Create a key at the Anthropic Console and pass it to AnthropicVertex"
            ],
            answer: [0, 1, 2],
            explanation: "The Vertex setup is: enable the model in Model Garden, install and log in with gcloud, set the project and default credentials. The SDK then uses those credentials automatically.",
            source: "Claude-on-Google-Cloud/04-vertex-ai-setup.md"
          },
          {
            type: "single",
            q: "A team ports its system prompt code to Bedrock's converse call. How should they pass the system prompt?",
            options: [
              "system=\"You are a support specialist\" as a plain string",
              "As the first user message",
              "Inside inferenceConfig",
              "system=[{\"text\": \"You are a support specialist\"}], and it must not be an empty string"
            ],
            answer: [3],
            explanation: "On Bedrock the system parameter is a list of dictionaries with a text key, and an empty system prompt causes an error.",
            source: "Claude-with-Amazon-Bedrock/07-system-prompts.md"
          },
          {
            type: "single",
            q: "A Bedrock chat app needs streaming and a stop sequence. Which pairing matches the Bedrock lessons?",
            options: [
              "stream=True on messages.create, and stop_sequences as a top-level parameter",
              "converse_stream, reading text from contentBlockDelta events, and stopSequences inside inferenceConfig",
              "client.messages.stream, and stopSequences inside the system prompt",
              "converse with a batch tool"
            ],
            answer: [1],
            explanation: "Bedrock streams with converse_stream, where contentBlockDelta events carry the text. Stop sequences go in inferenceConfig as stopSequences.",
            source: "Claude-with-Amazon-Bedrock/10-streaming.md"
          }
        ]
      }
    }
  ]
});

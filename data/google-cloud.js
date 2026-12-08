window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "google-cloud",
  title: "Claude on Google Cloud",
  level: "Intermediate",
  order: 9,
  summary: "This course teaches developers how to use Claude models on Google Cloud through Vertex AI, using the Anthropic Python SDK's AnthropicVertex client. It covers setup and requests, prompt evaluation and engineering, tool use (including web search), RAG with Vertex AI embeddings, extended thinking, images, PDFs, citations, prompt caching, MCP, Claude Code, computer use, and workflow and agent patterns. It is for developers who know Python and have a Google Cloud account with access to Vertex AI and the Anthropic models.",
  modules: [
    {
      id: "getting-started",
      title: "Getting started with Claude on Vertex AI",
      lessons: [
        {
          title: "Overview of Claude models",
          source: "02-overview-of-claude-models.md",
          html: "<p>The course describes three Claude model families. All of them can generate text, write code and analyze images. They differ in how they balance <em>intelligence</em>, <em>speed</em> and <em>cost</em>.</p><ul><li><strong>Opus</strong>: the most capable. Built for complex tasks that need planning and can run for a long time with little human help. It supports reasoning. Trade-off: moderate latency and higher cost.</li><li><strong>Sonnet</strong>: the sweet spot. Good balance of intelligence, speed and cost, with strong coding ability and fast text generation. It can make precise edits to complex codebases.</li><li><strong>Haiku</strong>: the fastest and most cost-efficient. It does <em>not</em> support the reasoning that Opus and Sonnet have. Good for real-time, user-facing apps.</li></ul><h4>How to choose</h4><ul><li>Intelligence is the top priority: Opus.</li><li>Speed is the top priority (real-time or high volume): Haiku.</li><li>You need a balance (most apps): Sonnet.</li></ul><p>Many teams use several models in one app: Haiku for fast user-facing replies, Sonnet for the main logic, Opus for the hardest reasoning. The course mostly uses Sonnet.</p>",
          keyPoints: [
            "Opus = most capable; Sonnet = balance; Haiku = fastest.",
            "Haiku does not support reasoning; Opus and Sonnet do.",
            "Choose based on what matters most: intelligence, speed or balance.",
            "One app can mix different models."
          ]
        },
        {
          title: "Accessing the API",
          source: "03-accessing-the-api.md",
          html: "<p>A chat request travels in five steps: request to your server, request to Vertex, model processing, response to your server, response to the client.</p><h4>Always use a server</h4><p>Never call the API directly from client-side code. Requests need secret credentials, and anything in client code can be seen by anyone. Your own server is the secure middle layer.</p><h4>The request</h4><p>Your server can use Anthropic's SDKs (Python, TypeScript, Go, Ruby) or Google's Vertex SDKs. A request includes the model name, a list of messages (the user's text goes in a <code>user</code> message) and <code>max_tokens</code>, the limit on how many tokens can be generated.</p><h4>Inside Claude</h4><ol><li><strong>Tokenization</strong>: split text into tokens.</li><li><strong>Embedding</strong>: turn each token into a list of numbers.</li><li><strong>Contextualization</strong>: adjust each embedding using its neighbors, so a word like \"quantum\" gets the right meaning.</li><li><strong>Generation</strong>: compute probabilities for the next word and pick one, mixing probability with some randomness. Repeat.</li></ol><p>Generation stops when max tokens is reached, an end-of-sequence token is produced, or a stop sequence appears.</p><h4>The response</h4><p>Vertex returns the <strong>message</strong> (generated text), <strong>usage</strong> (input and output token counts) and the <strong>stop reason</strong>.</p>",
          keyPoints: [
            "Never send API requests from client-side code; use your server.",
            "A request has a model, messages and max_tokens.",
            "Claude works by tokenization, embedding, contextualization and generation.",
            "The response includes the text, token usage and the stop reason."
          ]
        },
        {
          title: "Vertex AI setup",
          source: "04-vertex-ai-setup.md",
          html: "<p>Before calling Claude on Vertex AI you need some one-time setup.</p><ol><li><strong>Find the model</strong>: open the Vertex AI dashboard in the Google Cloud console, click <strong>Model Garden</strong>, search for <em>Anthropic</em> and open the model you want.</li><li><strong>Enable it</strong>: click the <strong>Enable</strong> button on the model page. If there is no Enable button, you already have access.</li><li><strong>Install the gcloud CLI</strong> if you do not have it.</li><li><strong>Log in and set up credentials</strong>:</li></ol><pre><code>gcloud init\ngcloud auth login\ngcloud config set project YOUR_PROJECT_ID\ngcloud auth application-default login</code></pre><p>The last command sets your default application credentials. After this, the Anthropic SDK automatically uses these credentials when it talks to Vertex, so you do not put an API key in your code.</p>",
          keyPoints: [
            "Find Anthropic models in Vertex AI Model Garden.",
            "Click Enable if the model is not enabled yet.",
            "Install the gcloud CLI and log in.",
            "gcloud auth application-default login sets credentials the SDK uses automatically."
          ]
        },
        {
          title: "Making a request",
          source: "05-making-a-request.md",
          html: "<p>Three steps: install the SDK, create a client, make a call.</p><pre><code>%pip install \"anthropic[vertex]\"\n\nfrom anthropic import AnthropicVertex\nclient = AnthropicVertex(region=\"global\", project_id=\"your-project-id\")\nmodel = \"claude-sonnet-4@20250514\"</code></pre><p>The <code>[vertex]</code> extra installs the parts needed for Vertex AI. Replace the project ID with your own (from the project selector in the Google Cloud console).</p><h4>The create function</h4><ul><li><code>model</code>: which Claude model to run.</li><li><code>max_tokens</code>: a safety limit, not a target. Claude writes what it thinks is right, but stops if it would go past this limit.</li><li><code>messages</code>: the conversation. Each message has a <code>role</code> (user or assistant) and <code>content</code>.</li></ul><pre><code>message = client.messages.create(\n    model=model,\n    max_tokens=1000,\n    messages=[{\"role\": \"user\", \"content\": \"What is quantum computing? Answer in one sentence\"}]\n)\nprint(message.content[0].text)</code></pre><p>The response object has a lot of metadata; <code>message.content[0].text</code> gives just the generated text.</p>",
          keyPoints: [
            "Install anthropic[vertex] and use the AnthropicVertex client.",
            "Pass region and your Google Cloud project_id.",
            "messages.create needs model, max_tokens and messages.",
            "max_tokens is a ceiling, not a target length.",
            "Read the text with message.content[0].text."
          ]
        },
        {
          title: "Multi-turn conversations",
          source: "06-multi-turn-conversations.md",
          html: "<p>Claude <strong>does not store your conversation</strong>. Each request is independent. If you ask \"What is quantum computing?\" and then send only \"Write another sentence\", Claude has no idea what to write about.</p><p>To keep context you must:</p><ul><li>store all messages in your code, and</li><li>send the <strong>full history</strong> with every request.</li></ul><h4>Helper functions</h4><pre><code>def add_user_message(messages, text):\n    messages.append({\"role\": \"user\", \"content\": text})\n\ndef add_assistant_message(messages, text):\n    messages.append({\"role\": \"assistant\", \"content\": text})\n\ndef chat(messages):\n    message = client.messages.create(model=model, max_tokens=1000, messages=messages)\n    return message.content[0].text</code></pre><p>Flow: add the user question, call <code>chat</code>, add the answer as an assistant message, add the follow-up, call <code>chat</code> again. Now Claude knows the follow-up is about quantum computing.</p>",
          keyPoints: [
            "Claude keeps no memory between requests.",
            "Store the message list yourself and resend it every time.",
            "Add Claude's replies as assistant messages.",
            "Helper functions keep this simple."
          ]
        },
        {
          title: "System prompts",
          source: "08-system-prompts.md",
          html: "<p>A <strong>system prompt</strong> shapes how Claude responds: its tone, style and approach. Claude tries to answer the way someone in the given role would, and it stays on task.</p><h4>Example: a math tutor</h4><p>A student asks how to solve 5x + 2 = 3. A good tutor gives hints and guides step by step instead of giving the full answer.</p><pre><code>system_prompt = \"\"\"\nYou are a patient math tutor.\nDo not directly answer a student's questions.\nGuide them to a solution step by step.\n\"\"\"\nclient.messages.create(model=model, messages=messages,\n                       max_tokens=1000, system=system_prompt)</code></pre><p>On Vertex with the Anthropic SDK, the system prompt is a plain <strong>string</strong> passed as <code>system</code>. With it, Claude asks guiding questions instead of solving the problem.</p><h4>Optional system prompt</h4><p>The API does not accept <code>system=None</code>, so only add the key when you have a prompt:</p><pre><code>params = {\"model\": model, \"max_tokens\": 1000, \"messages\": messages}\nif system:\n    params[\"system\"] = system\nmessage = client.messages.create(**params)</code></pre>",
          keyPoints: [
            "System prompts give Claude a role and keep it on task.",
            "Pass the system prompt as a string in the system parameter.",
            "Do not pass system=None; add the key only when needed.",
            "Build params as a dict and call create(**params)."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A teammate wants to call Claude on Vertex directly from the browser JavaScript to save time. What does the course say?",
            options: [
              "That is fine if the model is enabled in Model Garden",
              "Do not do this; credentials must stay secret, so route requests through your own server",
              "It works only with the TypeScript SDK",
              "It is required for streaming to work"
            ],
            answer: [1],
            explanation: "Client-side code exposes secret credentials to anyone. Your server should be the secure middle layer between the app and Vertex.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "You set up gcloud and want the Anthropic SDK to authenticate to Vertex automatically. Which command sets the default credentials it uses?",
            options: [
              "gcloud models enable anthropic",
              "pip install anthropic[vertex]",
              "gcloud auth application-default login",
              "gcloud vertex claude init"
            ],
            answer: [2],
            explanation: "After setting the project, gcloud auth application-default login sets the default credentials that the SDK picks up.",
            source: "04-vertex-ai-setup.md"
          },
          {
            type: "single",
            q: "You open an Anthropic model in Model Garden and do not see an Enable button. What does that mean?",
            options: [
              "You already have access to the model",
              "The model is not available on Vertex",
              "You must install the gcloud CLI first",
              "You need to switch the region to global"
            ],
            answer: [0],
            explanation: "The setup guide says that if there is no Enable button, you already have access.",
            source: "04-vertex-ai-setup.md"
          },
          {
            type: "single",
            q: "You set max_tokens=1000 and ask for a one-sentence answer. What happens?",
            options: [
              "Claude pads the answer to about 1000 tokens",
              "The request fails because the limit is too high",
              "Claude always uses exactly half the limit",
              "Claude writes a short answer; 1000 is only an upper limit"
            ],
            answer: [3],
            explanation: "max_tokens is a budget, not a goal. Claude stops if it would exceed it but does not try to reach it.",
            source: "05-making-a-request.md"
          },
          {
            type: "single",
            q: "Spot the bug: def chat(messages, system=None): return client.messages.create(model=model, max_tokens=1000, messages=messages, system=system)",
            options: [
              "max_tokens must be placed inside messages",
              "When system is None it is still passed, but the API does not accept system=None",
              "The system prompt must be the first user message",
              "messages must be a string, not a list"
            ],
            answer: [1],
            explanation: "The course builds a params dictionary and only adds the system key when a system prompt is provided.",
            source: "08-system-prompts.md"
          },
          {
            type: "multi",
            q: "Which items does Vertex send back in a response, according to the course? (Select all that apply.)",
            options: [
              "The generated message",
              "Usage: counts of input and output tokens",
              "The stop reason",
              "Your full conversation history stored on Vertex"
            ],
            answer: [0, 1, 2],
            explanation: "The response has the message, usage and stop reason. Claude does not store your conversation.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "Your app needs instant replies in a live chat and the tasks are simple. Which model family does the course recommend?",
            options: [
              "Opus",
              "Sonnet",
              "Haiku",
              "Any model, they are all the same speed"
            ],
            answer: [2],
            explanation: "Haiku is optimized for speed and cost, which suits real-time user-facing apps.",
            source: "02-overview-of-claude-models.md"
          }
        ]
      }
    },
    {
      id: "controlling-output",
      title: "Controlling Claude's output",
      lessons: [
        {
          title: "Temperature",
          source: "10-temperature.md",
          html: "<p>Claude creates text by <strong>tokenization</strong>, <strong>prediction</strong> (a probability for each possible next token) and <strong>sampling</strong> (choosing one). <strong>Temperature</strong>, a value from 0 to 1, changes how that choice is made.</p><ul><li><strong>Near 0</strong>: almost always picks the most likely token. Predictable.</li><li><strong>Near 1</strong>: spreads the chance across more tokens. More varied and creative.</li></ul><table><tr><th>Range</th><th>Good for</th></tr><tr><td>0.0 to 0.3</td><td>facts, coding help, data extraction, content moderation</td></tr><tr><td>0.4 to 0.7</td><td>summaries, educational content, problem solving</td></tr><tr><td>0.8 to 1.0</td><td>brainstorming, creative writing, marketing, jokes</td></tr></table><h4>In code</h4><pre><code>params = {\n    \"model\": model,\n    \"max_tokens\": 1000,\n    \"messages\": messages,\n    \"temperature\": temperature\n}</code></pre><p>With the Anthropic SDK, <code>temperature</code> is a normal parameter of <code>messages.create</code>. The course's <code>chat</code> helper uses 1.0 as its default.</p><p>Note: temperature does not <em>guarantee</em> different outputs; it only changes the probabilities. Even at high temperature you may get similar answers.</p>",
          keyPoints: [
            "Low temperature = consistent; high = creative.",
            "Match the temperature to the task type.",
            "Pass temperature directly to messages.create.",
            "Temperature changes probabilities; it does not guarantee variety."
          ]
        },
        {
          title: "Response streaming",
          source: "12-response-streaming.md",
          html: "<p>A response can take 10 to 30 seconds. <strong>Streaming</strong> shows text chunk by chunk as Claude writes it. All events belong to one request.</p><h4>Event types</h4><ul><li><code>MessageStart</code>: a new message begins.</li><li><code>ContentBlockStart</code>: a new block (text, tool use, etc.) begins.</li><li><code>ContentBlockDelta</code>: a chunk of generated text.</li><li><code>ContentBlockStop</code>: the block is complete.</li><li><code>MessageDelta</code>: the message is complete.</li><li><code>MessageStop</code>: end of the message information.</li></ul><h4>Two ways to stream</h4><pre><code># raw events\nstream = client.messages.create(model=model, max_tokens=1000,\n                                messages=messages, stream=True)\nfor event in stream:\n    print(event)\n\n# simpler: text only, plus the final message\nwith client.messages.stream(model=model, max_tokens=1000, messages=messages) as stream:\n    for text in stream.text_stream:\n        print(text, end=\"\")\n    final_message = stream.get_final_message()</code></pre><p><code>text_stream</code> gives only the text. <code>get_final_message()</code> gives the complete message for saving or for the conversation history.</p><p>A chunk can contain several words or even full sentences. In real apps, forward chunks to the browser with WebSockets or Server-Sent Events.</p>",
          keyPoints: [
            "Streaming makes chat apps feel responsive.",
            "Use stream=True for raw events, or messages.stream for text.",
            "ContentBlockDelta events carry the text.",
            "get_final_message() returns the full message after streaming."
          ]
        },
        {
          title: "Controlling model output",
          source: "13-controlling-model-output.md",
          html: "<h4>Prefilled assistant messages</h4><p>Put an assistant message at the end of the list with the start of the answer. Claude thinks it already began and continues from <em>exactly</em> where your text ends, without repeating it.</p><pre><code>add_user_message(messages, \"Is tea or coffee better at breakfast?\")\nadd_assistant_message(messages, \"Coffee is better because\")\nanswer = chat(messages)</code></pre><p>Without a prefill Claude usually gives a balanced answer. With it, you steer: \"Coffee is better because\", \"Tea is better because\", or a contrarian \"Neither is very good because\".</p><h4>Stop sequences</h4><p>Give a list of strings. When Claude generates one, it stops right away and returns what it has so far. The stop sequence itself is not included.</p><pre><code>add_user_message(messages, \"Count from 1 to 10\")\nanswer = chat(messages, stop_sequences=[\"5\"])     # \"1, 2, 3, 4, \"\nanswer = chat(messages, stop_sequences=[\", 5\"])   # \"1, 2, 3, 4\"</code></pre><p>Choosing \", 5\" instead of \"5\" removes the trailing comma and space. Stop sequences help limit list length, stop at markers and keep formats consistent.</p>",
          keyPoints: [
            "A final assistant message prefills the start of the answer.",
            "Claude continues right after the prefill.",
            "Stop sequences end output; the stop text is not returned.",
            "Choose the stop string carefully to get clean output."
          ]
        },
        {
          title: "Structured data",
          source: "14-structured-data.md",
          html: "<p>When you ask for JSON or code, Claude likes to add headers, markdown fences and explanations. If users need to copy only the raw JSON (for example, an AWS EventBridge rule generator), that extra text gets in the way.</p><h4>Combine prefill and stop sequence</h4><pre><code>add_user_message(messages, \"Generate a very short event bridge rule as json\")\nadd_assistant_message(messages, \"```json\")\ntext = chat(messages, stop_sequences=[\"```\"])</code></pre><ol><li>Claude reads the request and would normally write a full answer with a description.</li><li>It sees the prefill and believes it already opened the JSON code block.</li><li>It writes only the JSON.</li><li>When it tries to close the block, the stop sequence ends the output.</li></ol><p>Use <code>json.loads(text.strip())</code> to remove extra new lines and check the JSON. The same trick works for Python code, bulleted lists or any format with clear delimiters.</p>",
          keyPoints: [
            "Claude tends to wrap structured output with extra text.",
            "Prefill the opening fence and stop on the closing fence.",
            "Strip and parse the result.",
            "Works for any delimited format."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You need a brainstorming feature that suggests many different product names. Which temperature range fits best?",
            options: [
              "0.0 to 0.3",
              "0.4 to 0.7",
              "Exactly 0",
              "0.8 to 1.0"
            ],
            answer: [3],
            explanation: "Brainstorming is listed under high temperature, which spreads probability across more tokens for variety.",
            source: "10-temperature.md"
          },
          {
            type: "single",
            q: "You stream a reply with client.messages.stream and also need the complete message to save in your database. What should you use?",
            options: [
              "stream.get_final_message() after the loop",
              "A second non-streaming request",
              "The MessageStart event",
              "stream.text_stream[0]"
            ],
            answer: [0],
            explanation: "get_final_message() returns the assembled message once streaming finishes, so no extra request is needed.",
            source: "12-response-streaming.md"
          },
          {
            type: "single",
            q: "With the prompt \"Count from 1 to 10\", which stop sequence gives exactly \"1, 2, 3, 4\" with no trailing comma?",
            options: [
              "[\"5\"]",
              "[\"4\"]",
              "[\", 5\"]",
              "[\"10\"]"
            ],
            answer: [2],
            explanation: "Stopping on \", 5\" cuts the output before the comma and space, giving a clean \"1, 2, 3, 4\".",
            source: "13-controlling-model-output.md"
          },
          {
            type: "single",
            q: "Which streaming event type contains the chunks of generated text?",
            options: [
              "MessageStart",
              "ContentBlockDelta",
              "MessageStop",
              "ContentBlockStop"
            ],
            answer: [1],
            explanation: "ContentBlockDelta events carry the text pieces; the others mark the start or end of messages and blocks.",
            source: "12-response-streaming.md"
          },
          {
            type: "single",
            q: "You want Claude to argue that neither tea nor coffee is a good breakfast drink. What is the most direct technique from the course?",
            options: [
              "Set temperature to 0",
              "Add a stop sequence \"coffee\"",
              "Prefill the assistant message with \"Neither is very good because\"",
              "Send the question twice"
            ],
            answer: [2],
            explanation: "A prefilled assistant message steers the direction; Claude continues from the prefill text.",
            source: "13-controlling-model-output.md"
          },
          {
            type: "multi",
            q: "To get raw JSON without any explanation, which steps does the course combine? (Select all that apply.)",
            options: [
              "Add an assistant message that starts with ```json",
              "Use ``` as a stop sequence",
              "Strip and parse the returned text",
              "Set max_tokens to 1"
            ],
            answer: [0, 1, 2],
            explanation: "Prefill plus stop sequence gives only the JSON, and strip/json.loads cleans and validates it. A max_tokens of 1 would cut the output.",
            source: "14-structured-data.md"
          }
        ]
      }
    },
    {
      id: "prompt-evaluation-engineering",
      title: "Prompt evaluation and prompt engineering",
      lessons: [
        {
          title: "Prompt evaluation",
          source: "17-prompt-evaluation.md",
          html: "<p><strong>Prompt engineering</strong> is the set of techniques for writing better prompts. <strong>Prompt evaluation</strong> is automated testing that gives objective scores, so you can test against expected answers, compare versions and find errors.</p><h4>Three paths after writing a prompt</h4><ol><li>Test once and ship. Risky: real users send unexpected inputs.</li><li>Test a few times and patch a corner case or two. Still risky.</li><li>Run it through an <strong>evaluation pipeline</strong>, score it and improve it with data. More upfront work and cost, but much more confidence.</li></ol><p>The course calls options 1 and 2 traps that every engineer falls into, because we test with inputs that seem obvious to us. Learning evaluation first means you can measure whether each prompt engineering technique really helps.</p>",
          keyPoints: [
            "Engineering writes better prompts; evaluation measures them.",
            "Testing only once or twice is a common trap.",
            "An eval pipeline gives objective scores.",
            "Measure first, then improve."
          ]
        },
        {
          title: "A typical eval workflow",
          source: "18-a-typical-eval-workflow.md",
          html: "<ol><li><strong>Draft a prompt</strong> with a placeholder, e.g. <code>Please answer the user's question: {question}</code>.</li><li><strong>Create a dataset</strong> of inputs, written by hand or generated by Claude. Real datasets can have hundreds or thousands of records; the demo uses three.</li><li><strong>Feed each input through Claude</strong>.</li><li><strong>Grade</strong> each question and answer pair, for example 1 to 10, and average. Scores 10, 4 and 9 average 7.66.</li><li><strong>Change the prompt and repeat</strong>. Adding \"Answer the question with ample detail\" raised the score to 8.7.</li></ol><p>Same dataset, same grader, different prompt versions: now you can compare them objectively. Start with something small and add more criteria as you need them.</p><h4>In code</h4><p>The following lessons generate a dataset with Claude (a fast model like Haiku is a good fit for this), save it to <code>dataset.json</code>, and build <code>run_prompt</code>, <code>run_test_case</code> and <code>run_eval</code> functions to run every case and collect results.</p>",
          keyPoints: [
            "Draft, build a dataset, run, grade, iterate.",
            "Average grades to score a prompt version.",
            "Compare versions using the same dataset and grader.",
            "Claude can generate the test dataset."
          ]
        },
        {
          title: "Model based grading",
          source: "21-model-based-grading.md",
          html: "<p>A <strong>grader</strong> turns an output into a measurable score, often 1 to 10.</p><table><tr><th>Grader</th><th>Good for</th></tr><tr><td>Code</td><td>length, required words, JSON/Python/regex syntax, readability</td></tr><tr><td>Model</td><td>quality, instruction following, completeness, helpfulness, safety</td></tr><tr><td>Human</td><td>very flexible, but slow and tedious</td></tr></table><h4>Criteria first</h4><p>For a code-writing prompt: <strong>format</strong> (only code), <strong>valid syntax</strong> and <strong>task following</strong>. Code graders handle the first two; a model grader handles task following.</p><h4>A better model grader</h4><p>Ask the grader for <em>strengths</em>, <em>weaknesses</em>, <em>reasoning</em> and a <em>score</em>, as JSON. If you ask only for a score, the model tends to give middling scores around 6. Use the prefill and stop sequence trick to get clean JSON, then average all scores with <code>mean</code>.</p><p>Model graders can be a bit inconsistent, but they are a good starting point.</p>",
          keyPoints: [
            "Graders can be code, model or human.",
            "Define criteria before building graders.",
            "Model graders judge fuzzy qualities like task following.",
            "Ask for strengths, weaknesses and reasoning, not only a number."
          ]
        },
        {
          title: "Code based grading",
          source: "22-code-based-grading.md",
          html: "<p>A code grader checks <strong>format</strong> and <strong>syntax</strong>: parse the output; valid = 10, error = 0.</p><pre><code>def validate_python(text):\n    try:\n        ast.parse(text.strip())\n        return 10\n    except SyntaxError:\n        return 0</code></pre><p>Use <code>json.loads()</code> for JSON and <code>re.compile()</code> for regex. Each test case gets a <code>format</code> field (json, python or regex) so the grader knows which check to run.</p><h4>Help the prompt pass</h4><p>Add rules like \"Respond only with Python, JSON, or a plain Regex\" and \"Do not add any comments or commentary or explanation\". A prefilled code fence with a stop sequence also helps.</p><h4>Combine</h4><pre><code>score = (model_score + syntax_score) / 2</code></pre><p>This weights quality and correctness equally; adjust as needed. A single score alone does not say much. Compare scores as you change the prompt.</p>",
          keyPoints: [
            "Valid parse = 10, failed parse = 0.",
            "Use ast.parse, json.loads and re.compile.",
            "Store the expected format in each test case.",
            "Average model and syntax scores and compare across versions."
          ]
        },
        {
          title: "Being clear and direct",
          source: "26-being-clear-and-direct.md",
          html: "<p>The course improves a prompt that writes a one-day meal plan for an athlete. The naive start, \"What should this person eat?\", scored very low in the eval.</p><p>The <strong>first line</strong> is the most important part. Make it:</p><ul><li><strong>Clear</strong>: simple words, say exactly what you want, lead with the task.</li><li><strong>Direct</strong>: instructions, not questions; start with an action verb like Write, Create or Generate.</li></ul><table><tr><th>Weak</th><th>Better</th></tr><tr><td>Those sun panel things on roofs... what are they called?</td><td>Write three paragraphs about how solar panels work.</td></tr><tr><td>Geothermal sounds neat. What countries use it?</td><td>Identify three countries that use geothermal energy. Include generation stats for each.</td></tr></table><p>The meal-plan prompt's first line became <code>Generate a one-day meal plan for an athlete that meets their dietary restrictions.</code> The score rose from 2.32 to 3.92.</p>",
          keyPoints: [
            "The first line sets up the whole prompt.",
            "Lead with the task in plain words.",
            "Use action verbs and instructions, not vague questions.",
            "Check each change with your eval."
          ]
        },
        {
          title: "Being specific",
          source: "27-being-specific.md",
          html: "<p>A vague request can go in many directions. Being specific gives Claude a frame.</p><ul><li><strong>Quality guidelines</strong> list qualities the output must have: length, structure, required content. They control <em>what</em> the output looks like.</li><li><strong>Process steps</strong> list steps to follow, such as brainstorm, pick the best, outline. They control <em>how</em> Claude gets there.</li></ul><p>In the meal-plan example, numbered guidelines (accurate calories, protein/fat/carbs, meal timing, allowed foods only, portions in grams, budget-friendly if mentioned) raised the score from 3.92 to 7.86. A process-steps version scored 7.3.</p><h4>When to use steps</h4><ul><li>Troubleshooting hard problems</li><li>Decision making</li><li>Critical thinking</li><li>When you want Claude to take a wider view</li></ul><p>For example, when analyzing why sales fell 30%, steps make Claude look at market conditions, individual performance, organization changes and customer feedback instead of the first obvious cause.</p>",
          keyPoints: [
            "Guidelines define what; steps define how.",
            "Specific guidelines more than doubled the example score.",
            "Steps help with troubleshooting, decisions and critical thinking.",
            "Both can be combined."
          ]
        },
        {
          title: "Structure with XML tags",
          source: "28-structure-with-xml-tags.md",
          html: "<p>With lots of pasted content, Claude may mix up your instructions and your data. <strong>XML tags</strong> mark clear boundaries.</p><pre><code>&lt;sales_records&gt;\n{sales_records}\n&lt;/sales_records&gt;</code></pre><p>The tag names are not from any official spec. Invent descriptive names; specific names work better than generic ones.</p><p>In a debugging prompt that includes both your code and some library docs, wrap them as <code>&lt;my_code&gt;</code> and <code>&lt;docs&gt;</code> so Claude knows which part to fix and which part is the reference. In the meal plan prompt, athlete details go in <code>&lt;athlete_information&gt;</code>.</p><h4>Use tags when</h4><ul><li>you include a lot of context or data,</li><li>there are several kinds of content,</li><li>you want obvious section boundaries,</li><li>pasted text could be confused with instructions.</li></ul>",
          keyPoints: [
            "XML tags separate instructions from data.",
            "Choose descriptive tag names.",
            "Use separate tags for separate content types.",
            "Most useful with large or mixed inputs."
          ]
        },
        {
          title: "Providing examples",
          source: "29-providing-examples.md",
          html: "<p><strong>One-shot</strong> or <strong>multi-shot</strong> prompting means giving Claude example inputs with ideal outputs. It is one of the most effective techniques.</p><h4>Corner cases like sarcasm</h4><pre><code>Be especially careful with tweets that contain sarcasm.\n&lt;sample_input&gt;\nOh yeah, I really needed a flight delay tonight! Excellent!\n&lt;/sample_input&gt;\n&lt;ideal_output&gt;\nNegative\n&lt;/ideal_output&gt;</code></pre><p>Examples also help with complex output formats such as a specific JSON shape: show it instead of only describing it.</p><h4>Use your eval results</h4><p>In the eval report, find outputs that scored 10 (or your best score) and use those input/output pairs as examples.</p><h4>Say why it is good</h4><p>After the example, add a sentence explaining what makes it ideal (well structured, detailed, fits the athlete's goals and restrictions).</p><h4>Tips</h4><ul><li>Wrap examples in XML tags.</li><li>Start with one example, add more if needed.</li><li>Focus on edge cases Claude may struggle with.</li><li>Add examples based on eval results and test again.</li></ul>",
          keyPoints: [
            "Examples show Claude what good output looks like.",
            "Great for edge cases and complex formats.",
            "Take your highest-scoring eval outputs as examples.",
            "Explain why an example is ideal."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your grader prompt asks only for a number from 1 to 10, and almost every answer gets about 6. What does the course suggest changing?",
            options: [
              "Switch to a human grader for every test case",
              "Ask for strengths, weaknesses and reasoning along with the score",
              "Lower the scale to 1 to 5",
              "Raise the temperature of the grader"
            ],
            answer: [1],
            explanation: "Without asking for context like strengths, weaknesses and reasoning, models tend to give middling scores.",
            source: "21-model-based-grading.md"
          },
          {
            type: "single",
            q: "A test case expects regex output. Which check would a code grader from the course use?",
            options: [
              "re.compile() on the stripped output",
              "ast.parse() on the stripped output",
              "Asking Claude whether it looks like a regex",
              "Counting the characters in the output"
            ],
            answer: [0],
            explanation: "The course uses re.compile for regex, ast.parse for Python and json.loads for JSON.",
            source: "22-code-based-grading.md"
          },
          {
            type: "single",
            q: "Prompt A and prompt B were scored on different datasets with different graders. Why is comparing their scores a problem?",
            options: [
              "Scores are only valid for JSON outputs",
              "Different graders always give the same score",
              "The workflow compares versions using the same dataset and grader, so these scores are not comparable",
              "Averages cannot be computed for more than three cases"
            ],
            answer: [2],
            explanation: "The value of an eval comes from comparing prompt versions under the same conditions.",
            source: "18-a-typical-eval-workflow.md"
          },
          {
            type: "single",
            q: "Which first line best follows the \"clear and direct\" advice for the meal-plan prompt?",
            options: [
              "What should this person eat?",
              "I wonder what a good meal plan might be for someone like this?",
              "Meal plans are interesting. Any thoughts?",
              "Generate a one-day meal plan for an athlete that meets their dietary restrictions."
            ],
            answer: [3],
            explanation: "It starts with an action verb and states the task and its limits. The others are vague questions.",
            source: "26-being-clear-and-direct.md"
          },
          {
            type: "single",
            q: "What is the difference between quality guidelines and process steps?",
            options: [
              "Guidelines control what the output looks like; steps control how Claude reaches it",
              "Guidelines are for code; steps are for text",
              "Steps are only allowed in system prompts",
              "There is no difference"
            ],
            answer: [0],
            explanation: "Quality guidelines describe attributes of the output, while process steps tell Claude how to work through the task.",
            source: "27-being-specific.md"
          },
          {
            type: "single",
            q: "Your classifier keeps labeling sarcastic tweets as positive. What is the best fix from the course?",
            options: [
              "Increase max_tokens",
              "Use a stop sequence \"Negative\"",
              "Remove all tweets with exclamation marks",
              "Add sarcastic example inputs with their ideal outputs in XML tags"
            ],
            answer: [3],
            explanation: "Multi-shot examples are ideal for corner cases like sarcasm.",
            source: "29-providing-examples.md"
          },
          {
            type: "multi",
            q: "When does the course say XML tags are most useful? (Select all that apply.)",
            options: [
              "You include large amounts of context or data",
              "Your prompt has several distinct types of content",
              "Pasted content might be confused with your instructions",
              "Only when the prompt is shorter than one line"
            ],
            answer: [0, 1, 2],
            explanation: "Tags act as delimiters for large, mixed or confusable content. Very short prompts gain little.",
            source: "28-structure-with-xml-tags.md"
          }
        ]
      }
    },
    {
      id: "tool-use",
      title: "Tool use",
      lessons: [
        {
          title: "Introducing tool use",
          source: "32-introducing-tool-use.md",
          html: "<p>Claude only knows its training data. Ask about today's weather and it says it has no up-to-date information. <strong>Tools</strong> give Claude a structured way to request fresh data or actions.</p><ol><li><strong>Initial request</strong>: send the question plus instructions on how to get extra data.</li><li><strong>Tool request</strong>: Claude decides what data it needs and asks for it.</li><li><strong>Data retrieval</strong>: your server runs code, for example calls a weather API.</li><li><strong>Final response</strong>: you send the data back; Claude answers using it.</li></ol><p>Benefits: real-time information, integration with databases and APIs, answers based on current data, and a clear structure for asking for information.</p><p>The course project: a reminder assistant. Claude may not know the exact time, can be wrong at date arithmetic, and cannot set reminders. So we build three tools: get the current date time, add a duration to a date time, and set a reminder.</p>",
          keyPoints: [
            "Tools let Claude use live data and external systems.",
            "Claude asks; your server runs the tool; Claude finishes the answer.",
            "The course builds date, date-math and reminder tools.",
            "Tools fill gaps in Claude's built-in abilities."
          ]
        },
        {
          title: "Tool functions",
          source: "34-tool-functions.md",
          html: "<p>A <strong>tool function</strong> is a plain Python function that runs when Claude decides it needs extra information.</p><pre><code>def get_current_datetime(date_format=\"%Y-%m-%d %H:%M:%S\"):\n    if not date_format:\n        raise ValueError(\"date_format cannot be empty\")\n    return datetime.now().strftime(date_format)</code></pre><h4>Best practices</h4><ul><li><strong>Descriptive names</strong> for the function and its parameters.</li><li><strong>Validate inputs</strong> and raise an error when something is wrong.</li><li><strong>Meaningful error messages</strong>: Claude sees the exact error text and may retry with corrected parameters.</li></ul><p>The function itself is simple Python. The harder part is describing it to Claude with a schema and wiring it into the chat loop.</p>",
          keyPoints: [
            "Tool functions are ordinary Python functions.",
            "Use clear names for functions and parameters.",
            "Validate inputs and raise clear errors.",
            "Claude reads error messages and can retry."
          ]
        },
        {
          title: "Tool schemas",
          source: "35-tool-schemas.md",
          html: "<p>Claude learns about a tool from its <strong>JSON schema</strong>. JSON Schema is a long-standing data-validation standard that the AI world adopted.</p><p>A tool spec has three parts:</p><ul><li><code>name</code>: the function name.</li><li><code>description</code>: what it does, when to use it and what it returns (aim for 3 to 4 sentences).</li><li><code>input_schema</code>: the JSON schema for the arguments, with a detailed description for each.</li></ul><pre><code>get_current_datetime_schema = {\n    \"name\": \"get_current_datetime\",\n    \"description\": \"Returns the current date and time formatted according to the specified format\",\n    \"input_schema\": {\n        \"type\": \"object\",\n        \"properties\": {\"date_format\": {\"type\": \"string\",\n            \"description\": \"Python strftime format codes.\"}},\n        \"required\": []\n    }\n}</code></pre><h4>The easy way</h4><p>Paste your function into Claude, attach the Anthropic tool use documentation, and ask it to write a valid schema that follows the best practices. Name schemas consistently, like <code>function_name_schema</code>. Optionally wrap them in <code>ToolParam</code> from <code>anthropic.types</code> for type checking.</p>",
          keyPoints: [
            "A tool spec has name, description and input_schema.",
            "Descriptions should say what, when and what is returned.",
            "Claude can draft schemas for you from your function.",
            "ToolParam adds type safety (optional)."
          ]
        },
        {
          title: "Handling message blocks",
          source: "36-handling-message-blocks.md",
          html: "<p>Pass tool schemas in the <code>tools</code> parameter:</p><pre><code>response = client.messages.create(model=model, max_tokens=1000,\n    messages=messages, tools=[get_current_datetime_schema])</code></pre><p>When Claude wants a tool, it returns an assistant message with <strong>multiple blocks</strong>:</p><ul><li>a <strong>text block</strong> explaining what it is doing, and</li><li>a <strong>tool use block</strong> with an <code>id</code>, the tool <code>name</code>, the <code>input</code> parameters and the type <code>tool_use</code>.</li></ul><h4>Keep all blocks in the history</h4><p>Claude stores nothing, so append the <em>whole</em> content, not just the text:</p><pre><code>messages.append({\"role\": \"assistant\", \"content\": response.content})</code></pre><p>Flow: send user message plus schema, get text + tool use blocks, run the function, send the tool result with the full history, get the final answer. Your helper functions must be updated to handle multi-block content, not only plain text.</p>",
          keyPoints: [
            "Send tool schemas with tools=[...].",
            "Tool requests come as text + tool_use blocks.",
            "A tool_use block has id, name and input.",
            "Append response.content to keep every block in history."
          ]
        },
        {
          title: "Implementing multiple turns",
          source: "39-implementing-multiple-turns.md",
          html: "<p>Some questions need several tools in sequence (e.g. \"What day is 103 days from today?\" needs the current date, then date math). So you loop until Claude stops asking for tools.</p><pre><code>def run_conversation(messages):\n    while True:\n        response = chat(messages, tools=[get_current_datetime_schema])\n        add_assistant_message(messages, response)\n        if response.stop_reason != \"tool_use\":\n            break\n        add_user_message(messages, run_tools(response))\n    return messages</code></pre><p>Here <code>chat</code> returns the full message, and <code>add_*_message</code> accept strings, block lists or message objects.</p><h4>Tool result blocks</h4><pre><code>try:\n    output = run_tool(tool_request.name, tool_request.input)\n    block = {\"type\": \"tool_result\", \"tool_use_id\": tool_request.id,\n             \"content\": json.dumps(output), \"is_error\": False}\nexcept Exception as e:\n    block = {\"type\": \"tool_result\", \"tool_use_id\": tool_request.id,\n             \"content\": f\"Error: {e}\", \"is_error\": True}</code></pre><ul><li><code>tool_use_id</code> must match the tool use block's <code>id</code>.</li><li>Process <em>every</em> tool use block; there can be several.</li><li>Tool results are sent back in a <strong>user</strong> message, and the tool schemas must be included again.</li><li><code>run_tool</code> routes by name, so adding a tool is just adding its schema and a new branch.</li></ul>",
          keyPoints: [
            "Loop while stop_reason is \"tool_use\".",
            "tool_result needs type, tool_use_id, content and is_error.",
            "Return errors as tool results with is_error True.",
            "Route tool names in run_tool to add tools easily."
          ]
        },
        {
          title: "The batch tool",
          source: "41-the-batch-tool.md",
          html: "<p>Claude <em>can</em> put several tool use blocks in one message, but in practice it often calls tools one at a time, even for independent jobs like setting two reminders. That means extra round trips.</p><p>The <strong>batch tool</strong> is a workaround: a tool that accepts a list of other tool calls to run.</p><ul><li>Define a <code>batch_tool</code> schema with an <code>invocations</code> array. Each item has a tool <code>name</code> and its <code>arguments</code>.</li><li>Claude calls the batch tool with the list.</li><li>Your code runs each invocation through <code>run_tool</code> and collects the outputs.</li><li>You return all results together.</li></ul><pre><code>def run_batch(invocations=[]):\n    batch_output = []\n    for inv in invocations:\n        args = json.loads(inv[\"arguments\"])\n        batch_output.append({\"tool_name\": inv[\"name\"],\n                             \"output\": run_tool(inv[\"name\"], args)})\n    return batch_output</code></pre><p>Add a <code>batch_tool</code> branch to <code>run_tool</code>. Now one user request, one batch call and one follow-up replace several back-and-forth turns, which lowers latency.</p>",
          keyPoints: [
            "Claude often makes independent tool calls one by one.",
            "A batch tool takes a list of tool invocations.",
            "Your code runs each invocation and returns all outputs.",
            "Fewer round trips means lower latency."
          ]
        },
        {
          title: "Tools for structured data",
          source: "42-tools-for-structured-data.md",
          html: "<p>Prefill plus stop sequences is simple. <strong>Tools</strong> are more reliable for structured data, with a bit more setup.</p><ol><li>Write a schema describing the data you want.</li><li>Force Claude to use the tool with <code>tool_choice</code>.</li><li>Read the data from the tool use block.</li><li>No follow-up request is needed.</li></ol><h4>tool_choice options</h4><ul><li><code>{\"type\": \"auto\"}</code>: Claude decides (default).</li><li><code>{\"type\": \"any\"}</code>: must use some tool.</li><li><code>{\"type\": \"tool\", \"name\": \"TOOL_NAME\"}</code>: must use this tool.</li></ul><pre><code>response = chat(messages, tools=[article_summary_schema],\n                tool_choice={\"type\": \"tool\", \"name\": \"article_summary\"})\nstructured_data = response.content[0].input</code></pre><p>Use prompt-based extraction for quick, simple needs. Use tools when you need reliable structure.</p>",
          keyPoints: [
            "A tool schema can define the exact data shape.",
            "Force the tool with tool_choice type tool and its name.",
            "The data is in the tool use block's input.",
            "Tools are more reliable than prefill for structured output."
          ]
        },
        {
          title: "The text edit tool",
          source: "43-the-text-edit-tool.md",
          html: "<p>Claude has one built-in tool for files: the <strong>text editor tool</strong>. It can view files and directories, view line ranges, replace text, create files, insert text at a line and undo recent edits. In effect, it lets Claude act like a software engineer.</p><h4>What you still have to do</h4><p>The schema is built into Claude, but the <strong>implementation is yours</strong>. Claude knows how to <em>ask</em> for file operations; your code must perform them.</p><p>You send only a small schema stub with a <code>type</code> and the name <code>str_replace_editor</code>. The type string depends on the Claude model version (the lesson links to the Anthropic docs for the current strings). Claude expands the stub into the full specification.</p><h4>Example</h4><p>\"Open ./main.py and summarize it\": Claude views the file and summarizes. \"Write a function to calculate pi to the 5th digit, then create ./test.py\": Claude views main.py, replaces its content with the new function and creates a test file.</p><p>It is useful when your own app must edit files programmatically or when no AI-powered editor is available.</p>",
          keyPoints: [
            "The text editor tool lets Claude view, create and edit files.",
            "Claude knows the schema; you write the file operations.",
            "Send a small stub; the type string depends on the model version.",
            "Useful for building your own coding assistant features."
          ]
        },
        {
          title: "The web search tool",
          source: "44-the-web-search-tool.md",
          html: "<p>Claude also has a built-in <strong>web search tool</strong>. Unlike the text editor tool, you do <strong>not</strong> write the implementation: Claude runs the search itself. You just add a schema to the tools list.</p><pre><code>web_search_schema = {\n    \"type\": \"web_search_20250305\",\n    \"name\": \"web_search\",\n    \"max_uses\": 5,\n    \"allowed_domains\": [\"nih.gov\"]   # optional\n}</code></pre><ul><li><code>max_uses</code> limits how many searches Claude can make, since it may do follow-up searches.</li><li><code>allowed_domains</code> restricts searches to trusted sites.</li></ul><h4>Response blocks</h4><ul><li><code>TextBlock</code>: Claude's text.</li><li><code>ServerToolUseBlock</code>: the exact search query used.</li><li><code>WebSearchToolResultBlock</code> and <code>WebSearchResultBlock</code>: the results with titles and URLs.</li><li><code>CitationsWebSearchResultLocation</code>: text citations that support Claude's statements.</li></ul><p>A good UI shows the sources, renders citations inline with links and highlights cited text, so users can check the evidence.</p>",
          keyPoints: [
            "Web search is built in; Claude performs the searches.",
            "Enable it with a schema of type web_search_20250305.",
            "max_uses caps searches; allowed_domains limits sources.",
            "Responses include search results and citations to render."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You want to extract title, author and key insights and must be sure Claude calls your article_summary tool. Which tool_choice is right?",
            options: [
              "{\"type\": \"auto\"}",
              "{\"type\": \"any\"}",
              "{\"type\": \"text\"}",
              "{\"type\": \"tool\", \"name\": \"article_summary\"}"
            ],
            answer: [3],
            explanation: "Naming the tool forces Claude to use it. auto may skip tools and any may choose a different tool.",
            source: "42-tools-for-structured-data.md"
          },
          {
            type: "single",
            q: "Spot the bug: after Claude asks for a tool, the code saves messages.append({\"role\": \"assistant\", \"content\": response.content[0].text}). What is wrong?",
            options: [
              "It drops the tool use block, so the history is incomplete",
              "Assistant messages must use the role \"model\"",
              "Text must be converted to JSON first",
              "Nothing is wrong"
            ],
            answer: [0],
            explanation: "Tool requests are multi-block messages. You must append the full response.content so the tool use block stays in the history.",
            source: "36-handling-message-blocks.md"
          },
          {
            type: "multi",
            q: "Which fields belong in a tool result block in this course? (Select all that apply.)",
            options: [
              "\"type\": \"tool_result\"",
              "tool_use_id matching the tool use block's id",
              "content with the tool output",
              "max_uses to limit retries"
            ],
            answer: [0, 1, 2],
            explanation: "Tool result blocks have type, tool_use_id, content and is_error. max_uses belongs to the web search schema.",
            source: "39-implementing-multiple-turns.md"
          },
          {
            type: "single",
            q: "Your tool function raises ValueError(\"Location cannot be empty\"). Why is such a clear message useful?",
            options: [
              "It stops the conversation loop immediately",
              "Claude sees the message and may retry with a corrected value",
              "Vertex logs it for billing",
              "It turns off the tool for the rest of the chat"
            ],
            answer: [1],
            explanation: "Claude reads the exact error and can adjust its next tool call.",
            source: "34-tool-functions.md"
          },
          {
            type: "single",
            q: "What is the key difference between the web search tool and the text editor tool?",
            options: [
              "Web search needs no schema at all",
              "The text editor tool runs on Google servers",
              "For web search Claude performs the search itself; for the text editor you must implement the file operations",
              "Both require you to write full implementations"
            ],
            answer: [2],
            explanation: "You only provide a schema for web search. The text editor tool's schema is built in, but your code does the file work.",
            source: "44-the-web-search-tool.md"
          },
          {
            type: "single",
            q: "You want Claude to search only government health sites. Which field do you add to the web search schema?",
            options: [
              "max_uses",
              "tool_choice",
              "stop_sequences",
              "allowed_domains"
            ],
            answer: [3],
            explanation: "allowed_domains limits searches to the listed domains, such as nih.gov.",
            source: "44-the-web-search-tool.md"
          },
          {
            type: "single",
            q: "Your loop must decide whether to run tools or stop. What does it check?",
            options: [
              "Whether response.stop_reason is \"tool_use\"",
              "Whether the text contains a question mark",
              "Whether max_tokens was above 1000",
              "Whether the first block is a text block"
            ],
            answer: [0],
            explanation: "stop_reason tool_use means Claude wants a tool; any other reason means it has finished.",
            source: "39-implementing-multiple-turns.md"
          },
          {
            type: "single",
            q: "A user asks to set two reminders for the same day, and Claude does them in two separate rounds. What does the course suggest?",
            options: [
              "Use a lower temperature",
              "Add a batch tool so Claude can send both calls in one invocation list",
              "Remove the set_reminder tool",
              "Use streaming"
            ],
            answer: [1],
            explanation: "The batch tool encourages Claude to group independent calls, cutting round trips.",
            source: "41-the-batch-tool.md"
          }
        ]
      }
    },
    {
      id: "rag",
      title: "Retrieval augmented generation (RAG)",
      lessons: [
        {
          title: "Introducing RAG",
          source: "46-introducing-retrieval-augmented-generation.md",
          html: "<p>Suppose you have an 800-page financial report and ask \"What risk factors does this company have?\".</p><h4>Option 1: put the whole document in the prompt</h4><ul><li>There is a hard limit on how much text Claude can process.</li><li>Claude is less effective with very long prompts.</li><li>Large prompts cost more and run slower.</li></ul><h4>Option 2: chunks (this is RAG)</h4><p>Split the document into chunks ahead of time. For each question, find the relevant chunks (for example \"Risk Factors\") and include only those.</p><p>Benefits: focus on relevant content, scales to very large and multiple documents, smaller and cheaper prompts.</p><p>Challenges: a preprocessing step, a search mechanism, chunks may miss context (the \"Strategy Outlook\" section may explain how risks are handled), and many ways to chunk.</p><p>RAG takes more engineering. Decide whether the benefits are worth it for your app.</p>",
          keyPoints: [
            "Whole-document prompts hit limits and cost more.",
            "RAG includes only relevant chunks per question.",
            "Chunks can miss context from other sections.",
            "Weigh RAG's benefits against its complexity."
          ]
        },
        {
          title: "Text chunking strategies",
          source: "47-text-chunking-strategies.md",
          html: "<p>Chunking strongly affects RAG quality. A poorly chunked medical section that uses the word \"bug\" could be returned for a question about software bugs.</p><ul><li><strong>Size-based</strong>: equal-length pieces. Simple and works on any text, but can cut words and lose context. <strong>Overlap</strong> (including some characters from the neighbor chunk) keeps more context.</li><li><strong>Structure-based</strong>: split on headers or sections. Great for well-formatted documents like markdown.</li><li><strong>Semantic-based</strong>: group related sentences by meaning using NLP. The most sophisticated approach.</li></ul><pre><code>def chunk_by_char(text, chunk_size=150, chunk_overlap=20):\n    chunks, start = [], 0\n    while start &lt; len(text):\n        end = min(start + chunk_size, len(text))\n        chunks.append(text[start:end])\n        start = end - chunk_overlap if end &lt; len(text) else len(text)\n    return chunks</code></pre><p>For unknown document formats, character-based chunking is the safest bet. Section-based chunking works best when structure is reliable. Test with your real documents and refine.</p>",
          keyPoints: [
            "Chunking quality drives retrieval quality.",
            "Overlap keeps context across chunk edges.",
            "Structure-based needs consistent formatting.",
            "Character-based is the safest choice for unknown formats."
          ]
        },
        {
          title: "Text embeddings",
          source: "48-text-embeddings.md",
          html: "<p>To find relevant chunks, RAG usually uses <strong>semantic search</strong> with <strong>text embeddings</strong>. An embedding is a list of numbers (each from -1 to +1) that represents the meaning of a text. We can imagine each number scores some quality, but we do not actually know what each one means.</p><h4>Embeddings on Vertex AI</h4><p>Claude cannot create embeddings. On Vertex AI the course uses the model <code>text-embedding-005</code> through the Google GenAI SDK.</p><pre><code>pip install google-genai\n\nfrom google import genai\nclient = genai.Client(project=\"YOUR_PROJECT_ID\", location=\"global\", vertexai=True)\n\ndef generate_embedding(text):\n    response = client.models.embed_content(model=\"text-embedding-005\", contents=text)\n    if not response.embeddings:\n        return []\n    return [e.values for e in response.embeddings]</code></pre><p>Texts with similar meaning get similar embeddings, so you can compare a question with chunks even if they share no exact words.</p>",
          keyPoints: [
            "Embeddings are numbers that capture meaning.",
            "Claude does not generate embeddings.",
            "On Vertex AI the course uses text-embedding-005 via google-genai.",
            "Similar texts have similar embeddings."
          ]
        },
        {
          title: "The full RAG flow",
          source: "49-the-full-rag-flow.md",
          html: "<ol><li>Chunk the source text.</li><li>Create an embedding for each chunk.</li><li>Normalize and store the embeddings in a <strong>vector database</strong>.</li><li>When a user asks, embed the question with the same model.</li><li>Find the stored embeddings most similar to the question.</li><li>Put the question and the best chunks into a prompt for Claude.</li></ol><p>Steps 1 to 3 are done ahead of time.</p><h4>Similarity</h4><p><strong>Cosine similarity</strong> measures the angle between two vectors: near 1 = very similar, near 0 = unrelated, near -1 = opposite. In the lesson, the question had 0.983 similarity with the software engineering chunk and 0.398 with the medical chunk.</p><p><strong>Cosine distance</strong> = 1 - cosine similarity, so <em>smaller</em> numbers mean more similar. Many vector databases report distance.</p><p>When implementing it, store each chunk's text alongside its embedding so search results return usable text.</p>",
          keyPoints: [
            "Preprocess: chunk, embed, store.",
            "Query: embed, search, build prompt.",
            "Cosine similarity near 1 means similar.",
            "Cosine distance = 1 - similarity; smaller is closer."
          ]
        },
        {
          title: "BM25 lexical search",
          source: "51-bm25-lexical-search.md",
          html: "<p>Semantic search focuses on meaning and can miss <strong>exact terms</strong>, such as the incident ID <code>INC-2023-Q4-011</code>.</p><p><strong>Hybrid search</strong> runs semantic search and <strong>lexical search</strong> together and merges the results.</p><h4>BM25 steps</h4><ol><li>Tokenize the query.</li><li>Count how often each term appears across documents.</li><li>Weight rare terms higher.</li><li>Score chunks with more high-weight terms higher.</li></ol><pre><code>store = BM25Index()\nfor chunk in chunks:\n    store.add_document({\"content\": chunk})\nresults = store.search(\"What happened with INC-2023-Q4-011?\", 3)</code></pre><p>The BM25 index uses the same <code>add_document</code> / <code>search</code> API as the vector index, so the two are easy to combine.</p>",
          keyPoints: [
            "Semantic search can miss exact IDs and keywords.",
            "BM25 weights rare terms more heavily.",
            "Hybrid search combines semantic and lexical results.",
            "A shared API makes combining indexes easy."
          ]
        },
        {
          title: "A multi-index RAG pipeline",
          source: "52-a-multi-index-rag-pipeline.md",
          html: "<p>A <code>Retriever</code> class wraps several indexes, sends documents and queries to each, and merges the results.</p><h4>Reciprocal Rank Fusion (RRF)</h4><p>Indexes score results differently, so merge by <strong>rank</strong>:</p><pre><code>RRF_score(d) = sum of 1 / (k + rank_i(d))</code></pre><p><code>k</code> is typically 60; the lesson uses 1 for clearer numbers. Example (k = 1): vector order 2, 7, 6; BM25 order 6, 2, 7.</p><ul><li>Section 2: 1/2 + 1/3 = 0.833</li><li>Section 6: 1/4 + 1/2 = 0.75</li><li>Section 7: 1/3 + 1/4 = 0.583</li></ul><p>Final order: 2, 6, 7. Since every index follows the same interface, you can plug in new search methods easily.</p>",
          keyPoints: [
            "A Retriever coordinates multiple indexes.",
            "RRF merges by rank: sum of 1/(k + rank).",
            "k is typically 60.",
            "A shared interface makes the pipeline extensible."
          ]
        },
        {
          title: "Reranking results",
          source: "53-reranking-results.md",
          html: "<p>Even hybrid search can rank a less relevant chunk first. <strong>Re-ranking</strong> adds a step: send the question and the retrieved chunks to Claude and ask for the most relevant ones in order.</p><p>Do not ask Claude to copy whole chunks back; that is slow. Give each chunk a <strong>unique ID</strong> ahead of time and ask Claude to return only the IDs in order.</p><pre><code>&lt;user_question&gt;...&lt;/user_question&gt;\n&lt;documents&gt;\n  &lt;document&gt;&lt;document_id&gt;...&lt;/document_id&gt;&lt;document_content&gt;...&lt;/document_content&gt;&lt;/document&gt;\n&lt;/documents&gt;</code></pre><p>The re-ranker parses the returned <code>document_ids</code>. Trade-off: more latency, better accuracy, because Claude understands the context of the question.</p>",
          keyPoints: [
            "Re-ranking asks Claude to reorder retrieved chunks.",
            "Use chunk IDs so Claude returns short lists.",
            "Costs latency, gains accuracy."
          ]
        },
        {
          title: "Contextual retrieval",
          source: "54-contextual-retrieval.md",
          html: "<p>Splitting a document cuts each chunk off from its context. <strong>Contextual retrieval</strong> fixes this before storing chunks.</p><p>For each chunk, send Claude the chunk and the source document and ask for a short snippet that situates the chunk within the document to improve search retrieval. Join that context with the chunk and add the result to your vector and BM25 indexes.</p><h4>Documents too large for the context window</h4><p>Provide a reduced set of context instead of the full document:</p><ul><li>a few chunks from the <strong>start</strong> (often a summary or abstract), and</li><li>the chunks <strong>right before</strong> the target chunk.</li></ul><p>The benefit grows with document complexity and cross-references between sections.</p>",
          keyPoints: [
            "Chunks lose context when split out.",
            "Claude writes a short situating context per chunk.",
            "Store context + chunk in all indexes.",
            "For huge docs, use start chunks and preceding chunks."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Which embedding model and SDK does the course use on Vertex AI?",
            options: [
              "Claude itself, through messages.create",
              "text-embedding-005 through the Google GenAI SDK",
              "A BM25 index through the Anthropic SDK",
              "The web search tool"
            ],
            answer: [1],
            explanation: "Claude cannot generate embeddings, so the course uses text-embedding-005 via google-genai with vertexai=True.",
            source: "48-text-embeddings.md"
          },
          {
            type: "single",
            q: "Users upload random documents with no reliable headings. Which chunking strategy is the safest bet?",
            options: [
              "Section-based on markdown headers",
              "Semantic-based with no fallback",
              "Character-based chunking",
              "One chunk per document"
            ],
            answer: [2],
            explanation: "Character-based chunking works with any text. Section-based chunking needs reliable structure.",
            source: "47-text-chunking-strategies.md"
          },
          {
            type: "single",
            q: "A vector database returns cosine distance 0.05 for chunk X and 0.60 for chunk Y. Which is the better match?",
            options: [
              "Chunk X",
              "Chunk Y",
              "Both are equal",
              "Neither, distance cannot rank results"
            ],
            answer: [0],
            explanation: "Cosine distance is 1 minus similarity, so the smaller distance means the closer match.",
            source: "49-the-full-rag-flow.md"
          },
          {
            type: "single",
            q: "Using RRF with k = 1, a chunk is ranked 2nd by the vector index and 3rd by BM25. What is its score?",
            options: [
              "0.833",
              "0.75",
              "0.5",
              "0.583"
            ],
            answer: [3],
            explanation: "1/(1+2) + 1/(1+3) = 0.333 + 0.25 = 0.583.",
            source: "52-a-multi-index-rag-pipeline.md"
          },
          {
            type: "single",
            q: "Why does BM25 rank a chunk containing \"INC-2023-Q4-011\" highly for a question about that ID?",
            options: [
              "BM25 compares embeddings with cosine similarity",
              "BM25 gives rare terms more weight, and the ID is rare",
              "BM25 asks Claude to rerank results",
              "BM25 prefers longer chunks"
            ],
            answer: [1],
            explanation: "BM25 weights terms by rarity, so a rare exact ID strongly boosts the chunks that contain it.",
            source: "51-bm25-lexical-search.md"
          },
          {
            type: "multi",
            q: "Which are challenges of RAG mentioned in the course? (Select all that apply.)",
            options: [
              "It needs a preprocessing step to chunk documents",
              "It needs a search mechanism to find relevant chunks",
              "Retrieved chunks may miss context Claude needs",
              "It cannot work with more than one document"
            ],
            answer: [0, 1, 2],
            explanation: "RAG adds preprocessing, search and context risks, but it scales to multiple documents.",
            source: "46-introducing-retrieval-augmented-generation.md"
          },
          {
            type: "single",
            q: "Your source document is too large to send with every chunk during contextual retrieval. What does the course suggest?",
            options: [
              "Skip contextual retrieval completely",
              "Send only the chunk with no context",
              "Ask Claude to guess the document's content",
              "Send a few chunks from the start plus the chunks just before the target"
            ],
            answer: [3],
            explanation: "A reduced context of starting chunks and preceding chunks gives Claude enough to situate the chunk.",
            source: "54-contextual-retrieval.md"
          }
        ]
      }
    },
    {
      id: "features",
      title: "Features of Claude",
      lessons: [
        {
          title: "Extended thinking",
          source: "56-extended-thinking.md",
          html: "<p><strong>Extended thinking</strong> lets Claude reason before answering. The response then contains a <code>thinking</code> block and a <code>text</code> block. Accuracy on complex tasks improves, but you pay for the thinking tokens and wait longer.</p><h4>When to use it</h4><p>Write and test your prompt without thinking first. Run evals. If results are still not good enough after prompt optimization, then try extended thinking.</p><h4>Signatures and redaction</h4><p>Each thinking block has a cryptographic <strong>signature</strong>, so the thinking cannot be changed when you send it back in later turns. If safety systems flag the thinking, you get a <strong>redacted thinking</strong> block: encrypted and unreadable, but you can still pass it back so Claude keeps its context. A special trigger string in a message forces a redacted response so you can test your handling.</p><h4>Budget rules</h4><ul><li>The thinking budget is the most tokens Claude may use for reasoning. Minimum: <strong>1024</strong>.</li><li><code>max_tokens</code> must be <strong>greater</strong> than the budget. With budget 1024 and max_tokens 4000, up to 2976 tokens remain for the answer.</li></ul><p>The course adds <code>thinking</code> and <code>thinking_budget</code> arguments to its <code>chat</code> helper and adds a thinking setting (type enabled, plus the budget) to the request when thinking is on.</p>",
          keyPoints: [
            "Thinking adds a thinking block before the text block.",
            "Try it only after prompt optimization and evals.",
            "Minimum budget is 1024; max_tokens must be larger.",
            "Signed and redacted thinking blocks can be sent back."
          ]
        },
        {
          title: "Image support",
          source: "57-image-support.md",
          html: "<p>Claude can describe, compare and count things in images.</p><h4>Limits (from the lesson)</h4><ul><li>Up to 100 images across all messages in one request.</li><li>Max 5MB per image.</li><li>One image: max 8000px wide/high. Several images: max 2000px.</li><li>Images can be sent as base64 or as a URL.</li><li>Tokens per image are about (width x height) / 750.</li></ul><pre><code>image_bytes = base64.standard_b64encode(open(\"image.png\", \"rb\").read()).decode(\"utf-8\")\nadd_user_message(messages, [\n    {\"type\": \"image\", \"source\": {\"type\": \"base64\",\n        \"media_type\": \"image/png\", \"data\": image_bytes}},\n    {\"type\": \"text\", \"text\": \"What do you see in this image?\"}\n])</code></pre><h4>Prompting is critical</h4><p>A simple \"How many marbles?\" counted 13 when there were 12. A step-by-step method (number each marble, then recount row by row) gave the right answer. One-shot examples (an image with its correct count, then the target image) also help.</p><p>Real use: wildfire risk ratings for insurers from satellite images, with a detailed multi-step prompt that checks tree overhang, connected canopies and fuel ladders, then gives a rating from 1 to 4.</p>",
          keyPoints: [
            "Send images as image blocks (base64 or URL) with text blocks.",
            "Lesson limits: 100 images, 5MB, 8000px (2000px if several).",
            "Tokens are about width x height / 750.",
            "Detailed steps and examples greatly improve accuracy."
          ]
        },
        {
          title: "PDF support",
          source: "58-pdf-support.md",
          html: "<p>Claude can read PDFs with almost the same code as images. The lesson changes three things in the image code:</p><ul><li>Read the PDF file (e.g. <code>earth.pdf</code>) as bytes and base64-encode it, as with images.</li><li>Change the block type from <code>image</code> to <code>document</code>.</li><li>Change the media type from <code>image/png</code> to <code>application/pdf</code>.</li></ul><pre><code>{\"type\": \"document\",\n \"source\": {\"type\": \"base64\", \"media_type\": \"application/pdf\", \"data\": file_bytes}}</code></pre><p>Asked to summarize the document in one sentence, Claude read the PDF successfully. Claude can extract not only text but also images, charts and tables from a PDF, so think of it as a one-stop tool for getting information out of PDF documents.</p>",
          keyPoints: [
            "PDFs use a document block instead of an image block.",
            "Set media_type to application/pdf.",
            "The rest of the code matches image handling.",
            "Claude reads text, images, charts and tables in PDFs."
          ]
        },
        {
          title: "Citations",
          source: "59-citations.md",
          html: "<p>Without citations, users may think Claude answers from memory. <strong>Citations</strong> show the exact source text behind each part of the answer.</p><pre><code>{\"type\": \"document\",\n \"source\": {\"type\": \"base64\", \"media_type\": \"application/pdf\", \"data\": file_bytes},\n \"title\": \"earth.pdf\",\n \"citations\": {\"enabled\": True}}</code></pre><p><code>title</code> names the document in citations; <code>citations</code> turns the feature on.</p><h4>What a citation contains</h4><ul><li><code>cited_text</code>: the exact referenced text.</li><li><code>document_index</code> and <code>document_title</code>.</li><li><code>start_page_number</code> and <code>end_page_number</code>.</li></ul><p>Citations also work with <strong>plain text</strong> documents (source type <code>text</code>, media type <code>text/plain</code>). Then you get <code>CitationCharLocation</code> objects with character positions instead of pages.</p><p>Build UIs with numbered references that show the source on hover or click. Use citations when users need to verify information or the documents are important.</p>",
          keyPoints: [
            "Add title and citations: {enabled: True} to the document block.",
            "Citations give cited_text, document info and page numbers.",
            "Plain text documents give character locations instead of pages.",
            "Citations build trust by showing sources."
          ]
        },
        {
          title: "Rules of prompt caching",
          source: "61-rules-of-prompt-caching.md",
          html: "<p><strong>Prompt caching</strong> stores Claude's input-processing work so follow-up requests with the same content are cheaper and faster. The first request writes to the cache; later ones read from it. The cache lives for <strong>5 minutes</strong>.</p><h4>Cache breakpoints</h4><p>Caching is not automatic. Add <code>cache_control</code> to a block. Everything up to and including that block is cached, and the cache is used only if that content is <strong>identical</strong> next time. You must use the <em>longhand</em> block form:</p><pre><code>{\"role\": \"user\", \"content\": [\n    {\"type\": \"text\", \"text\": long_text,\n     \"cache_control\": {\"type\": \"ephemeral\"}}\n]}</code></pre><h4>More rules</h4><ul><li>Breakpoints can go on system prompts and tool definitions too. These are the most common targets because they rarely change.</li><li>Order matters: tools, then system prompt, then messages are joined in that order. A breakpoint on the last tool caches only the tools.</li><li>Up to <strong>four</strong> breakpoints per request.</li><li>Cached content must be at least <strong>1024 tokens</strong>.</li></ul>",
          keyPoints: [
            "Add cache_control: {type: ephemeral} to create a breakpoint.",
            "Use longhand blocks; the shorthand string cannot hold a breakpoint.",
            "Order is tools, system, messages; up to four breakpoints.",
            "Minimum 1024 tokens; cache lasts 5 minutes."
          ]
        },
        {
          title: "Prompt caching in action",
          source: "62-prompt-caching-in-action.md",
          html: "<p>Build caching into your <code>chat</code> helper so tool schemas and system prompts are cached by default.</p><h4>Cache the tools without changing originals</h4><pre><code>if tools:\n    tools_clone = tools.copy()\n    last_tool = tools_clone[-1].copy()\n    last_tool[\"cache_control\"] = {\"type\": \"ephemeral\"}\n    tools_clone[-1] = last_tool\n    params[\"tools\"] = tools_clone</code></pre><p>Copying avoids accidentally changing your original schemas, which could cause problems if you reorder tools later.</p><h4>Cache the system prompt</h4><pre><code>params[\"system\"] = [{\"type\": \"text\", \"text\": system,\n                     \"cache_control\": {\"type\": \"ephemeral\"}}]</code></pre><h4>Reading the usage field</h4><ul><li>First request: <code>cache_creation_input_tokens</code> shows tokens written to the cache.</li><li>Repeat request with identical content: <code>cache_read_input_tokens</code> shows tokens read.</li><li>Same tools but a new system prompt: you can see both a read (tools) and a write (system prompt).</li></ul><p>Changing even one character in cached content invalidates it. Cache stable content; dynamic content will not benefit.</p>",
          keyPoints: [
            "Put cache_control on the last tool and on the system block.",
            "Copy tool lists before adding cache_control.",
            "cache_creation_input_tokens = write; cache_read_input_tokens = read.",
            "Any single-character change invalidates the cache."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You enable extended thinking with a budget of 1024 tokens and set max_tokens to 1000. What is wrong?",
            options: [
              "Nothing, the settings are valid",
              "The budget must be below 512",
              "max_tokens must be greater than the thinking budget",
              "Thinking only works with streaming"
            ],
            answer: [2],
            explanation: "max_tokens must exceed the budget (at least 1025 here), and in practice should leave a larger buffer for the answer.",
            source: "56-extended-thinking.md"
          },
          {
            type: "single",
            q: "Your first cached request shows cache_creation_input_tokens. You send the identical request two minutes later. What should usage show now?",
            options: [
              "cache_read_input_tokens",
              "cache_creation_input_tokens again",
              "No cache fields, because the cache expired",
              "An error, because caching works only once"
            ],
            answer: [0],
            explanation: "Identical content within the 5-minute lifetime is read from the cache.",
            source: "62-prompt-caching-in-action.md"
          },
          {
            type: "single",
            q: "Spot the mistake: messages.append({\"role\": \"user\", \"content\": \"Long document...\", \"cache_control\": {\"type\": \"ephemeral\"}})",
            options: [
              "cache_control must be \"permanent\"",
              "The breakpoint must go on a longhand text block inside a content list",
              "Caching only works for assistant messages",
              "The role must be system"
            ],
            answer: [1],
            explanation: "The shorthand string content cannot hold a breakpoint. Use a list with a text block that has cache_control.",
            source: "61-rules-of-prompt-caching.md"
          },
          {
            type: "single",
            q: "To send a PDF instead of an image, what does the lesson change?",
            options: [
              "Nothing; Claude detects PDFs automatically",
              "Convert the PDF to text before sending",
              "Use the web search tool to read it",
              "Use a document block and the media type application/pdf"
            ],
            answer: [3],
            explanation: "The code changes the block type to document and the media type to application/pdf; the rest stays the same.",
            source: "58-pdf-support.md"
          },
          {
            type: "single",
            q: "Claude miscounts marbles in a photo. What change does the course show to fix this?",
            options: [
              "Give a step-by-step counting method or a one-shot example image",
              "Use a lower-resolution image",
              "Send the image as a PDF",
              "Ask the same question with more exclamation marks"
            ],
            answer: [0],
            explanation: "Prompting techniques like analysis steps and one-shot examples greatly improve vision accuracy.",
            source: "57-image-support.md"
          },
          {
            type: "multi",
            q: "Which facts about prompt caching match the course? (Select all that apply.)",
            options: [
              "You can add up to four cache breakpoints",
              "Tools, system prompt and messages are joined in that order",
              "Cached content must be at least 1024 tokens",
              "The cache lasts for 24 hours"
            ],
            answer: [0, 1, 2],
            explanation: "The cache lives for 5 minutes, not 24 hours. The other three are rules from the lessons.",
            source: "61-rules-of-prompt-caching.md"
          },
          {
            type: "single",
            q: "You enable citations on a plain text document instead of a PDF. What location information do you get?",
            options: [
              "Page numbers",
              "Line numbers from the PDF",
              "Character positions in CitationCharLocation objects",
              "No citations; they only work for PDFs"
            ],
            answer: [2],
            explanation: "With plain text, citations use CitationCharLocation with character positions instead of pages.",
            source: "59-citations.md"
          }
        ]
      }
    },
    {
      id: "mcp",
      title: "Model Context Protocol (MCP)",
      lessons: [
        {
          title: "Introducing MCP",
          source: "64-introducing-mcp.md",
          html: "<p><strong>Model Context Protocol (MCP)</strong> is a communication layer that gives Claude tools and context without you writing all the integration code. An <strong>MCP client</strong> (your server) connects to <strong>MCP servers</strong>, which offer tools, prompts and resources and act as interfaces to outside services such as GitHub, AWS or databases.</p><p>Without MCP, a chatbot that answers questions about a user's GitHub data needs a schema and function for every GitHub feature. That is a lot of code to write and maintain. An MCP server for GitHub already has those tools.</p><h4>Common questions</h4><ul><li><strong>Who writes MCP servers?</strong> Anyone; often the service provider makes an official one.</li><li><strong>How is it different from calling an API directly?</strong> With a direct API you still write the tools yourself.</li><li><strong>Is MCP the same as tool use?</strong> No. They are complementary. Tool use is how Claude calls tools. MCP is about who builds and maintains the tool implementations.</li></ul>",
          keyPoints: [
            "MCP servers provide ready-made tools, prompts and resources.",
            "Your app is the MCP client.",
            "MCP saves you from writing every integration yourself.",
            "MCP and tool use are complementary."
          ]
        },
        {
          title: "MCP clients",
          source: "65-mcp-clients.md",
          html: "<p>The <strong>MCP client</strong> is your app's bridge to an MCP server. MCP is <strong>transport agnostic</strong>: a common setup runs client and server on the same machine talking over standard input/output, but HTTP, WebSockets and other methods also work.</p><h4>Key messages</h4><ul><li><code>ListToolsRequest</code> / <code>ListToolsResult</code>: get the available tools.</li><li><code>CallToolRequest</code> / <code>CallToolResult</code>: run a tool with arguments.</li></ul><h4>Flow</h4><ol><li>User asks \"What repositories do I have?\".</li><li>Your server gets the tool list from the MCP client.</li><li>It sends the question and tools to Claude.</li><li>Claude asks for a tool.</li><li>Your server asks the MCP client to call it; the MCP server talks to GitHub.</li><li>The result goes back to Claude, which writes the final answer.</li></ol>",
          keyPoints: [
            "The client handles messages with MCP servers.",
            "Transport can be stdio, HTTP, WebSockets and more.",
            "ListTools first, CallTool when Claude asks.",
            "Each component has one clear job."
          ]
        },
        {
          title: "Defining tools with MCP",
          source: "67-defining-tools-with-mcp.md",
          html: "<p>The course builds a CLI chatbot over in-memory documents, with both a client and a server (for learning only; real projects usually build one side).</p><p>The official <strong>MCP Python SDK</strong> creates schemas from your function signatures, so you avoid hand-written JSON schemas.</p><pre><code>from mcp.server.fastmcp import FastMCP\nfrom pydantic import Field\nmcp = FastMCP(\"DocumentMCP\", log_level=\"ERROR\")\n\n@mcp.tool(name=\"edit_document\",\n          description=\"Edit a document by replacing a string in the documents content with a new string.\")\ndef edit_document(doc_id: str = Field(description=\"Id of the document that will be edited\"),\n                  old_str: str = Field(description=\"The text to replace. Must match exactly.\"),\n                  new_str: str = Field(description=\"The new text to insert.\")):\n    if doc_id not in docs:\n        raise ValueError(f\"Doc with id {doc_id} not found\")\n    docs[doc_id] = docs[doc_id].replace(old_str, new_str)</code></pre><p>A <code>read_doc_contents</code> tool returns a document by ID. Key points: import <code>Field</code> for descriptions, use type hints, handle bad IDs and write clear names and descriptions. You can test the tools in the browser-based MCP inspector before connecting an app.</p>",
          keyPoints: [
            "Define tools with @mcp.tool and type-hinted parameters.",
            "Field(description=...) documents each argument.",
            "The SDK generates the JSON schema for you.",
            "Raise clear errors for invalid inputs."
          ]
        },
        {
          title: "Implementing a client",
          source: "69-implementing-a-client.md",
          html: "<p>The client side has two parts: a <strong>Client Session</strong> from the SDK (the actual connection, which needs resource cleanup) and a custom <strong>MCP Client</strong> class that wraps it and manages cleanup.</p><pre><code>async def list_tools(self):\n    result = await self.session().list_tools()\n    return result.tools\n\nasync def call_tool(self, tool_name, tool_input):\n    return await self.session().call_tool(tool_name, tool_input)</code></pre><p>Run <code>uv run mcp_client.py</code> to print the tools (<code>read_doc_contents</code>, <code>edit_document</code>). Then run the main app and ask \"What is the contents of the report.pdf document?\". The app sends the tools to Claude, Claude picks <code>read_doc_contents</code>, the client calls it on the server, and Claude answers with the content.</p>",
          keyPoints: [
            "Wrap the SDK ClientSession in your own client class.",
            "list_tools and call_tool are the two core functions.",
            "Test the client alone, then end to end with Claude.",
            "The client hides low-level connection details."
          ]
        },
        {
          title: "Defining resources",
          source: "70-defining-resources.md",
          html: "<p><strong>Resources</strong> expose read-only data, like GET endpoints. They can return strings, JSON or binary data; a <code>mime_type</code> hints at the type. Clients request them by URI.</p><ul><li><strong>Direct resources</strong>: fixed URIs like <code>docs://documents</code>.</li><li><strong>Templated resources</strong>: URIs with parameters like <code>docs://documents/{doc_id}</code>; the SDK passes the parameter to your function.</li></ul><pre><code>@mcp.resource(\"docs://documents\", mime_type=\"application/json\")\ndef list_docs() -&gt; list[str]:\n    return list(docs.keys())\n\n@mcp.resource(\"docs://documents/{doc_id}\", mime_type=\"text/plain\")\ndef fetch_doc(doc_id: str) -&gt; str:\n    return docs[doc_id]</code></pre><p>The SDK serializes the return values. In the inspector, direct resources appear under Resources and templated ones under Resource Templates. Resources are ideal for autocomplete lists and for putting a mentioned document's content straight into the prompt without a tool call.</p>",
          keyPoints: [
            "Resources are read-only data addressed by URI.",
            "Direct = fixed URI; templated = URI with parameters.",
            "mime_type tells the client how to read the data.",
            "Great for autocomplete and adding context to prompts."
          ]
        },
        {
          title: "Defining prompts",
          source: "72-defining-prompts.md",
          html: "<p>MCP servers can ship <strong>prompts</strong>: well-tested instructions that clients reuse. A user could type a quick request, but a server author's tested prompt usually gives better results.</p><pre><code>from mcp.server.fastmcp.prompts import base\n\n@mcp.prompt(name=\"format\",\n            description=\"Rewrites the contents of the document in Markdown format.\")\ndef format_document(doc_id: str = Field(description=\"Id of the document to format\")):\n    prompt = f\"Your goal is to reformat the document {doc_id} with markdown...\"\n    return [base.UserMessage(prompt)]</code></pre><p>The function returns a <strong>list of messages</strong> that can go straight to Claude. Clients use <code>list_prompts</code> and <code>get_prompt</code> with arguments that are passed into the function. In the course CLI they appear as slash commands.</p><p>Benefits: quality control, consistency, specialization for the server's domain and reuse across clients.</p>",
          keyPoints: [
            "Prompts are tested, reusable templates on the server.",
            "Define them with @mcp.prompt; return a list of messages.",
            "Clients fetch them with arguments via get_prompt.",
            "Users run them as slash commands in the CLI."
          ]
        },
        {
          title: "MCP review",
          source: "74-mcp-review.md",
          html: "<table><tr><th>Primitive</th><th>Controlled by</th><th>Use it to</th></tr><tr><td>Tools</td><td>Model</td><td>give Claude new capabilities; Claude decides when to call them</td></tr><tr><td>Resources</td><td>App</td><td>get data into your app, e.g. autocomplete or extra prompt context</td></tr><tr><td>Prompts</td><td>User</td><td>offer predefined workflows triggered by buttons or slash commands</td></tr></table><p>In Claude's own interface: the conversation starter buttons below the input are prompts, and \"Add from Google Drive\" is a resource (the app fetches a document list and adds the chosen content).</p><p>Remember: <strong>tools serve the model, resources serve the app, prompts serve the user</strong>.</p>",
          keyPoints: [
            "Tools: model-controlled.",
            "Resources: app-controlled.",
            "Prompts: user-controlled.",
            "Choose by who needs control."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your MCP client and server run on the same machine. What is the common way for them to communicate?",
            options: [
              "Email",
              "Shared database tables",
              "Standard input/output",
              "The web search tool"
            ],
            answer: [2],
            explanation: "MCP is transport agnostic, and on the same machine stdio is the common choice; HTTP and WebSockets are also possible.",
            source: "65-mcp-clients.md"
          },
          {
            type: "single",
            q: "Which message does the client send when Claude has asked to run read_doc_contents?",
            options: [
              "ListToolsRequest",
              "ReadResourceRequest",
              "GetPromptRequest",
              "CallToolRequest"
            ],
            answer: [3],
            explanation: "CallToolRequest asks the server to run a specific tool with arguments. ListToolsRequest only gets the list.",
            source: "65-mcp-clients.md"
          },
          {
            type: "single",
            q: "You want to offer users a tested \"summarize this document\" workflow they can start with a slash command. Which primitive fits?",
            options: [
              "A prompt",
              "A tool",
              "A resource",
              "A cache breakpoint"
            ],
            answer: [0],
            explanation: "Prompts are user-controlled predefined workflows, such as slash commands.",
            source: "74-mcp-review.md"
          },
          {
            type: "single",
            q: "What does the MCP Python SDK do with a function decorated by @mcp.tool?",
            options: [
              "It uploads the function to Vertex AI",
              "It generates the JSON schema from the function signature and Field descriptions",
              "It converts the function into a resource",
              "It runs the function once at startup"
            ],
            answer: [1],
            explanation: "The SDK builds the tool schema automatically from type hints and descriptions.",
            source: "67-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "Which URI is a templated resource?",
            options: [
              "docs://documents",
              "docs://documents/{doc_id}",
              "docs://list",
              "mcp dev mcp_server.py"
            ],
            answer: [1],
            explanation: "Templated resources include parameters in the URI; the SDK passes them to your function.",
            source: "70-defining-resources.md"
          },
          {
            type: "multi",
            q: "Which statements about MCP prompts are true? (Select all that apply.)",
            options: [
              "They are defined with the @mcp.prompt decorator",
              "The prompt function returns a list of messages",
              "Clients can pass arguments that are inserted into the prompt",
              "They are controlled by the model"
            ],
            answer: [0, 1, 2],
            explanation: "Prompts are user-controlled, not model-controlled. The other statements describe how they work.",
            source: "72-defining-prompts.md"
          },
          {
            type: "single",
            q: "A colleague asks, \"If we use MCP, do we still use tool use?\" What is the best answer from the course?",
            options: [
              "No, MCP replaces tool use",
              "Only for resources",
              "Only if we write the tools ourselves",
              "Yes; they are complementary, and MCP changes who builds the tools"
            ],
            answer: [3],
            explanation: "Claude still calls tools; MCP servers just provide the ready-made schemas and functions.",
            source: "64-introducing-mcp.md"
          }
        ]
      }
    },
    {
      id: "claude-code-computer-use",
      title: "Claude Code and computer use",
      lessons: [
        {
          title: "Claude Code setup",
          source: "77-claude-code-setup.md",
          html: "<p>This section looks at two apps built by Anthropic, <strong>Claude Code</strong> and <strong>computer use</strong>. They are useful on their own and are also good examples of agents.</p><p><strong>Claude Code</strong> is a terminal-based coding assistant. Its tools include searching, reading and editing files, plus web fetching and terminal access. It can also act as an <strong>MCP client</strong>, so MCP servers can extend it.</p><h4>Setup</h4><ol><li>Install Node.js (run <code>npm help</code> to check if you already have it).</li><li>Install Claude Code with an npm install command.</li><li>Set three environment variables (shown in the video).</li></ol><p>The full setup guide is in the official Anthropic documentation.</p>",
          keyPoints: [
            "Claude Code is a terminal coding assistant.",
            "It has file, web and terminal tools.",
            "It is also an MCP client.",
            "Setup: Node.js, npm install, three environment variables."
          ]
        },
        {
          title: "Claude Code in action",
          source: "78-claude-code-in-action.md",
          html: "<p>Think of Claude Code as another engineer on the project. It can do setup, design features, write tests, deploy and support.</p><h4>Getting started on a project</h4><ul><li>Ask Claude to read the README and run the setup steps.</li><li>Run <code>/init</code>: Claude scans the codebase and writes <code>CLAUDE.md</code>, which is included as context in future sessions. You can add special focus instructions.</li><li>There are three memory files: <strong>project</strong> (shared with the team), <strong>local</strong> and <strong>user</strong>.</li><li>Type <code>#</code> with a note to append it to one of them.</li><li>Ask Claude to stage and commit changes; it writes the commit message.</li></ul><h4>Two workflows</h4><p><strong>Plan first</strong>: point Claude to relevant files, ask it to plan without writing code, then implement.</p><p><strong>Test-driven</strong>: give context, ask for test ideas without code, pick the tests to implement, then ask for code that makes them pass.</p><p><code>/clear</code> resets the conversation context. The key idea: Claude Code is an <strong>effort multiplier</strong>. A little more guidance from you gives much better results.</p>",
          keyPoints: [
            "/init writes CLAUDE.md, used as context later.",
            "Memory scopes: project, local, user; # adds a note.",
            "Plan-first and test-driven workflows improve results.",
            "Claude Code is an effort multiplier."
          ]
        },
        {
          title: "Enhancements with MCP servers",
          source: "79-enhancements-with-mcp-servers.md",
          html: "<p>Claude Code has an MCP client built in. Connecting MCP servers expands what it can do.</p><pre><code>claude mcp add documents uv run main.py</code></pre><p>\"documents\" is a name you choose; \"uv run main.py\" is the command that starts the server. Restart Claude Code, and it can use the server's tools. In the course, Claude Code then converts PDF and Word test files to markdown using the new tool.</p><h4>Ideas for your workflow</h4><ul><li>A <strong>Sentry</strong> server to fetch production error details.</li><li>A <strong>Jira</strong> server to read tickets.</li><li>A <strong>Slack</strong> server to message you when Claude finishes.</li></ul>",
          keyPoints: [
            "claude mcp add NAME COMMAND connects a server.",
            "Restart Claude Code after adding a server.",
            "MCP servers give Claude Code new tools.",
            "Pick servers that match your dev workflow."
          ]
        },
        {
          title: "Parallelizing Claude Code",
          source: "80-parallelizing-claude-code.md",
          html: "<p>Claude Code is lightweight, so one developer can run several instances in parallel, each on a different task.</p><p>The risk: two instances editing the same file at once can write conflicting or invalid code. The fix: give each its own workspace using <strong>git worktrees</strong>. A worktree is a full copy of the project in a new folder on its own branch. Each instance works in isolation; afterwards you commit and merge each branch.</p><h4>Let Claude manage it</h4><ul><li>A prompt asks Claude to create a worktree (e.g. in <code>trees/feature_a</code>), symlink dependencies that git does not track, and open an editor there.</li><li>Save the prompt as a <strong>custom command</strong>: a markdown file in <code>.claude/commands</code>. Use <code>$ARGUMENTS</code> for the part you type after the command, e.g. <code>/project:createWorkTree feature_b</code>.</li><li>A second command merges a worktree: check its latest commit and merge it into main. Claude can resolve merge conflicts automatically.</li></ul><p>In the demo, four instances added tests, logging, two new tools and a subtract tool in parallel, then everything was merged.</p>",
          keyPoints: [
            "Run several Claude Code instances at once.",
            "Isolate each one in a git worktree.",
            "Custom commands are .md files in .claude/commands.",
            "$ARGUMENTS inserts values into a custom command."
          ]
        },
        {
          title: "Automated debugging",
          source: "81-automated-debugging.md",
          html: "<p>Claude Code can also help after deployment. In the demo, a chatbot works locally, but after deployment to AWS Amplify the spreadsheet feature returns an empty sheet. The CloudWatch logs show \"the provided model identifier is invalid\".</p><h4>Automated workflow</h4><p>A <strong>GitHub Action</strong> runs every day, early in the morning:</p><ol><li>Check out the repo, install dependencies and set up Claude Code.</li><li>Install the AWS CLI and fetch CloudWatch errors from the last 24 hours.</li><li>Remove duplicates and limit the number of errors to fit Claude's context window.</li><li>Claude tries to fix each error.</li><li>Claude commits the changes and opens a <strong>pull request</strong>.</li></ol><p>Claude found that a typo in a production-only model ID caused the bug, fixed it and explained the issue in the pull request, ready for review and merge.</p>",
          keyPoints: [
            "Some errors appear only in production.",
            "A scheduled GitHub Action lets Claude Code read logs and fix errors.",
            "Deduplicate and limit errors to fit the context window.",
            "Fixes come as pull requests for human review."
          ]
        },
        {
          title: "Computer use",
          source: "82-computer-use.md",
          html: "<p><strong>Computer use</strong> lets Claude interact with a computer interface. The demo app is a text area with <code>@</code> mentions. It looks fine at first, but adding two mentions and pressing Backspace makes the pop-up appear in the top-left corner.</p><p>Instead of testing every case by hand, the developer gives Claude a QA prompt: a testing process, three test cases and a request for a short report.</p><ol><li>Typing @ shows autocomplete options.</li><li>Pressing Enter inserts a mention.</li><li>Pressing Backspace shows the options under the mention, not in the top-left.</li></ol><p>Claude visits the app in a browser running inside a <strong>Docker container</strong> (isolated from the rest of the system) and runs each test. Result: tests 1 and 2 pass, test 3 fails, so the developer knows exactly where to look. This saves a lot of manual QA time.</p>",
          keyPoints: [
            "Computer use lets Claude operate a UI.",
            "It is useful for automated QA testing.",
            "The browser runs in an isolated Docker container.",
            "Give clear test cases and ask for a report."
          ]
        },
        {
          title: "How computer use works",
          source: "83-how-computer-use-works.md",
          html: "<p>Computer use is built on the normal <strong>tool system</strong>. Recall tool use: you send a user message plus tool schemas, Claude replies with a tool use part (ID, name, input), your code runs the tool and sends back a tool result.</p><p>For computer use, you send a very small special schema. Behind the scenes it is expanded into a much larger one that tells Claude it can call an action function with arguments such as mouse move, left click and screenshot.</p><p>When Claude asks for an action, <strong>you</strong> must carry it out. A Docker container runs a program that executes the key presses and mouse movements, then you send the result back to Claude.</p><p>So Claude does not control a computer directly; it uses tools, and you provide the computing environment. Anthropic offers a <strong>reference implementation</strong>: a Docker container that already does this. Install Docker, run one command, and you get a chat panel and a browser that Claude can use.</p>",
          keyPoints: [
            "Computer use uses the standard tool flow.",
            "A small schema expands into mouse, keyboard and screenshot actions.",
            "Your environment executes the actions.",
            "Anthropic's reference Docker implementation makes setup easy."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You want Claude Code to remember project coding rules for the whole team. What should you do?",
            options: [
              "Type the rules again in every session",
              "Run /init and keep the notes in the project CLAUDE.md",
              "Put the rules in the local memory file only",
              "Use /clear before each task"
            ],
            answer: [1],
            explanation: "/init creates CLAUDE.md, which is included as context later. Project memory is shared with everyone on the project; local memory is personal.",
            source: "78-claude-code-in-action.md"
          },
          {
            type: "single",
            q: "In the test-driven workflow, what do you ask Claude to do right after giving it the relevant files?",
            options: [
              "Write the full feature immediately",
              "Deploy the project",
              "Suggest test cases without writing any code yet",
              "Delete the old tests"
            ],
            answer: [2],
            explanation: "First list test ideas without code, then implement the chosen tests, then write code until they pass.",
            source: "78-claude-code-in-action.md"
          },
          {
            type: "single",
            q: "You created .claude/commands/createWorkTree.md containing $ARGUMENTS. What happens when you run /project:createWorkTree feature_b?",
            options: [
              "\"feature_b\" replaces $ARGUMENTS in the prompt",
              "Claude creates a file named $ARGUMENTS",
              "The command fails because arguments are not allowed",
              "Claude asks you to type the whole prompt again"
            ],
            answer: [0],
            explanation: "$ARGUMENTS is replaced with whatever you type after the custom command.",
            source: "80-parallelizing-claude-code.md"
          },
          {
            type: "single",
            q: "Why does the automated debugging workflow remove duplicate errors and limit how many it sends to Claude?",
            options: [
              "GitHub Actions cannot store logs",
              "CloudWatch only returns one error at a time",
              "Duplicate errors cannot be fixed",
              "To keep the error list manageable for Claude's context window"
            ],
            answer: [3],
            explanation: "The lesson reduces the errors to a manageable number for the context window.",
            source: "81-automated-debugging.md"
          },
          {
            type: "single",
            q: "Who actually performs the mouse clicks during computer use?",
            options: [
              "Claude, by connecting to your operating system",
              "Code in the environment you provide, such as the Docker container",
              "The user, following Claude's instructions",
              "Google Cloud's Vertex service"
            ],
            answer: [1],
            explanation: "Computer use is implemented with tools; your environment executes the requested actions and returns the results.",
            source: "83-how-computer-use-works.md"
          },
          {
            type: "multi",
            q: "Which statements about Claude Code match the course? (Select all that apply.)",
            options: [
              "It runs in the terminal",
              "It can act as an MCP client",
              "It can read, search and edit files",
              "It can only answer questions and never edit code"
            ],
            answer: [0, 1, 2],
            explanation: "Claude Code is a terminal coding assistant with file, web and terminal tools, and it is an MCP client.",
            source: "77-claude-code-setup.md"
          },
          {
            type: "single",
            q: "Where did the browser run in the computer use QA demo?",
            options: [
              "Directly on the developer's main desktop",
              "Inside Claude's servers",
              "In a separate Vertex AI notebook",
              "Inside a Docker container isolated from the rest of the system"
            ],
            answer: [3],
            explanation: "The browser ran inside a Docker container, completely isolated from the developer's system.",
            source: "82-computer-use.md"
          }
        ]
      }
    },
    {
      id: "agents-workflows",
      title: "Agents and workflows",
      lessons: [
        {
          title: "Agents and workflows",
          source: "84-agents-and-workflows.md",
          html: "<p>Some tasks cannot be done in one request. Two strategies help:</p><ul><li><strong>Workflows</strong>: a predetermined series of calls to Claude. Use them when you can picture the exact steps, or when your app's UX limits users to a set of tasks.</li><li><strong>Agents</strong>: give Claude a goal and tools and let it figure out the steps. Use them when you do not know exactly what tasks or inputs Claude will get.</li></ul><p>You have already built an agent in this course: the tool loop where Claude decided how to finish a task.</p><h4>Example: image to CAD</h4><ol><li>Ask Claude to describe the part in the uploaded image.</li><li>Ask Claude to model it with the CadQuery library.</li><li>Render the 3D model.</li><li>Ask Claude to grade the rendering against the original; if there are problems, fix and repeat.</li></ol><h4>Evaluator-optimizer pattern</h4><p>A <strong>producer</strong> creates output, a <strong>grader</strong> checks it, and feedback loops back until the grader accepts. Patterns like this are reusable recipes, but you still write the code.</p>",
          keyPoints: [
            "Workflows follow fixed steps; agents choose their own steps.",
            "Use workflows when you can picture the flow.",
            "Evaluator-optimizer: produce, grade, give feedback, repeat.",
            "Patterns are recipes; you still implement them."
          ]
        },
        {
          title: "Parallelization workflows",
          source: "85-parallelization-workflows.md",
          html: "<p>Example: a material designer app. The user uploads an image of a part and wants the best material (metal, polymer, ceramic, composite, elastomer or wood).</p><p>One huge prompt with criteria for every material can confuse Claude, because it must juggle many analyses at once.</p><h4>Parallelization</h4><ol><li><strong>Split</strong> the task into specialized sub-tasks: one request per material, each with its own focused criteria.</li><li><strong>Run</strong> them at the same time.</li><li><strong>Aggregate</strong>: a final request compares the analyses and recommends a material.</li></ol><p>Sub-tasks do not need to be identical; each can have its own prompt or tools.</p><h4>Benefits</h4><ul><li>Focused attention on one analysis at a time.</li><li>Each sub-task prompt can be tested and improved alone.</li><li>Easy to add new options without touching others.</li><li>Often faster overall because sub-tasks run in parallel.</li></ul>",
          keyPoints: [
            "Split a complex task into independent sub-tasks.",
            "Run them in parallel, then aggregate.",
            "Each sub-task gets a specialized prompt.",
            "Easier to optimize and often faster."
          ]
        },
        {
          title: "Chaining workflows",
          source: "86-chaining-workflows.md",
          html: "<p>A <strong>chaining workflow</strong> splits a big task into smaller, <em>sequential</em> steps. Example: find trending topics, pick one with Claude, research it with Claude, write a short video script with Claude, create the video with an AI avatar and text-to-speech, then post it.</p><ul><li>Split large tasks into steps that cannot run in parallel.</li><li>Optionally do non-LLM processing between steps.</li><li>Keep Claude focused on one part at a time.</li></ul><h4>Fixing constraint violations</h4><p>A long prompt full of \"DO NOT\" rules (do not mention being an AI, no emojis, no cringey tone) may still be broken sometimes. Instead:</p><ol><li>Run the original prompt and accept an imperfect draft.</li><li>Send a second, focused request: revise the article by removing mentions of being an AI, removing all emojis and rewriting cringey text like a technical writer would.</li></ol><p>Chaining helps when there are many constraints, when Claude does not follow them all, or when you want to check outputs between steps.</p>",
          keyPoints: [
            "Chaining runs focused steps one after another.",
            "You can add normal code between steps.",
            "A follow-up revision step fixes ignored constraints.",
            "Often more reliable than one giant prompt."
          ]
        },
        {
          title: "Routing workflows",
          source: "87-routing-workflows.md",
          html: "<p>Different requests need different handling. A video-script tool should treat \"programming\" educationally and \"surfing\" as entertainment. One generic prompt gives mediocre results for both.</p><h4>Two steps</h4><ol><li><strong>Categorize</strong>: ask Claude to classify the input (e.g. Entertainment, Educational, Comedy, Personal vlog, Reviews, Storytelling). \"Python functions\" would likely be Educational.</li><li><strong>Route</strong>: send the input to exactly one specialized pipeline with its own prompt, tools or workflow.</li></ol><h4>Benefits</h4><ul><li>Better quality: prompts fit each category.</li><li>Each category can use different tools or APIs.</li><li>Easy to add categories.</li><li>Cost efficiency: only the needed processing runs.</li></ul><p>Routing works best when requests are clearly different and you can define about 3 to 10 meaningful categories.</p>",
          keyPoints: [
            "Routing first classifies the request.",
            "Each category goes to one specialized pipeline.",
            "Improves quality and lets categories use different tools.",
            "Works best with about 3 to 10 clear categories."
          ]
        },
        {
          title: "Agents and tools",
          source: "88-agents-and-tools.md",
          html: "<p>Agents shine when the path is not clear. You give Claude a goal and tools, and it combines them. You can build one agent and use it for many tasks, but reliability and cost are concerns.</p><p>With three simple date tools (get current time, add duration, set reminder), Claude can answer \"What's the time?\", \"What day is it in 11 days?\", or \"Remind me about the gym next Wednesday\". For \"When does my 90-day warranty expire?\", it first asks the user when they got it.</p><h4>Make tools reasonably abstract</h4><p>Claude Code has generic tools: bash, glob, grep, read, write, edit and webfetch. It has no special \"Refactor\" or \"Run Tests\" tool; it combines the basic ones. To install dependencies, it reads project files, then runs commands with bash.</p><p>For a social-media video agent, good tools would be: bash (for FFMPEG), generate_image, text_to_speech and post_media. This supports fully automatic runs and collaborative ones, such as letting the user approve a first image before the video is made.</p>",
          keyPoints: [
            "Agents combine tools to reach a goal.",
            "Simple tools can cover many different requests.",
            "Prefer reasonably abstract tools over hyper-specialized ones.",
            "Claude Code shows this with bash, read, write, edit and more."
          ]
        },
        {
          title: "Environment inspection",
          source: "89-environment-inspection.md",
          html: "<p>Claude works \"blindly\" unless it can observe the results of its actions. <strong>Environment inspection</strong> means giving Claude ways to see what changed.</p><ul><li>Computer use returns a <strong>screenshot</strong> after each action, so Claude sees the new state.</li><li>Before editing code, Claude should <strong>read the file</strong> first to understand what exists.</li></ul><h4>Guide inspection in the system prompt</h4><p>For a video agent you might tell Claude to:</p><ul><li>run whisper.cpp through bash to create timestamped captions and check where dialog appears,</li><li>use FFmpeg to grab screenshots at intervals to check visual quality,</li><li>check file sizes and formats before uploading.</li></ul><p>Rule of thumb: every action an agent takes should be followed by some check that the desired result happened.</p>",
          keyPoints: [
            "Agents need to observe the results of their actions.",
            "Screenshots and file reads are forms of inspection.",
            "System prompts can tell agents how to verify their work.",
            "Verify after every action."
          ]
        },
        {
          title: "Workflows vs agents",
          source: "90-workflows-vs-agents.md",
          html: "<table><tr><th></th><th>Workflows</th><th>Agents</th></tr><tr><td>What</td><td>Predefined series of calls for a known problem</td><td>Claude gets basic tools and plans how to use them</td></tr><tr><td>Strengths</td><td>Higher accuracy per focused subtask; easier to test and evaluate; predictable</td><td>Flexible UX; combine tools in new ways; can ask the user for more input</td></tr><tr><td>Weaknesses</td><td>Less flexible; users must give the exact expected inputs</td><td>Lower task completion rate; harder to instrument, test and evaluate</td></tr></table><p>Users care about a product that works reliably, not about a fancy agent. The course's recommendation: <strong>use workflows where possible</strong>, and use agents only when they are truly needed.</p>",
          keyPoints: [
            "Workflows are predictable, accurate and easy to test.",
            "Agents are flexible but less reliable and harder to evaluate.",
            "Prefer workflows; use agents only when truly required."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your app always receives a product photo and must produce a 3D model file through the same known steps. Which approach does the course favor?",
            options: [
              "An agent with many tools",
              "A workflow with predefined steps",
              "A single prompt with no tools",
              "Computer use"
            ],
            answer: [1],
            explanation: "When you can picture the exact steps, a workflow is more reliable and easier to test.",
            source: "84-agents-and-workflows.md"
          },
          {
            type: "single",
            q: "Your article prompt has many \"DO NOT\" rules, but Claude still sometimes uses emojis. What chaining fix does the course show?",
            options: [
              "Add the same rule three more times",
              "Raise the temperature",
              "Run a second request that revises the draft with focused steps, such as removing all emojis",
              "Switch to a routing workflow"
            ],
            answer: [2],
            explanation: "A focused follow-up revision lets Claude concentrate on fixing specific problems in the first draft.",
            source: "86-chaining-workflows.md"
          },
          {
            type: "single",
            q: "In the material designer example, what happens after the parallel per-material analyses finish?",
            options: [
              "A final aggregator request compares the analyses and recommends a material",
              "The first finished analysis is used",
              "The user picks a material at random",
              "Each analysis is sent to a different user"
            ],
            answer: [0],
            explanation: "Parallelization ends with an aggregation step that combines the sub-task results.",
            source: "85-parallelization-workflows.md"
          },
          {
            type: "single",
            q: "A user enters the topic \"surfing\" into a video-script tool that uses routing. What happens first?",
            options: [
              "All six category prompts run and the best result is kept",
              "The educational prompt always runs",
              "The request is sent to an agent",
              "Claude categorizes the topic, then the matching specialized prompt runs"
            ],
            answer: [3],
            explanation: "Routing classifies the input first and forwards it to exactly one specialized pipeline.",
            source: "87-routing-workflows.md"
          },
          {
            type: "single",
            q: "Which tool set best follows the advice \"provide reasonably abstract tools\"?",
            options: [
              "bash, read, write, edit",
              "refactor_code, run_tests, install_dependencies",
              "fix_bug_123, add_login_button",
              "one tool per possible user request"
            ],
            answer: [0],
            explanation: "General tools like bash, read, write and edit can be combined for many tasks; hyper-specialized tools solve only one.",
            source: "88-agents-and-tools.md"
          },
          {
            type: "multi",
            q: "Which are downsides of agents compared with workflows, according to the course? (Select all that apply.)",
            options: [
              "Lower successful task completion rate",
              "Harder to instrument, test and evaluate",
              "You often do not know which steps the agent will take",
              "They can never ask the user for more input"
            ],
            answer: [0, 1, 2],
            explanation: "Agents are less reliable and harder to evaluate. They can actually ask users for more input, which is one of their strengths.",
            source: "90-workflows-vs-agents.md"
          },
          {
            type: "single",
            q: "An agent edits main.py without reading it first and breaks existing routes. Which principle did it skip?",
            options: [
              "Routing",
              "Prompt caching",
              "Environment inspection: read before writing",
              "Parallelization"
            ],
            answer: [2],
            explanation: "Agents should observe the environment, for example by reading a file before modifying it.",
            source: "89-environment-inspection.md"
          }
        ]
      }
    }
  ]
});

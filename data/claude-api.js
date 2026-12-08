window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "claude-api",
  title: "Building with the Claude API",
  level: "Intermediate",
  order: 3,
  summary: "A hands-on course for developers who know basic Python and want to build real applications with Claude through the Anthropic API. It covers requests and conversations, prompt evaluation and prompt engineering, tool use, RAG, Claude features such as extended thinking, vision, citations and prompt caching, the Model Context Protocol, Claude Code, and workflows and agents.",
  modules: [
    {
      id: "getting-started",
      title: "Getting Started: Models and Your First Request",
      lessons: [
        {
          title: "Welcome to the course",
          source: "01-welcome-to-the-course.md",
          html: "<p>This course teaches you how to build real applications with Claude through the Anthropic API. It moves step by step from simple requests to advanced systems.</p><h4>What you will learn</h4><ul><li>The Claude model families and how to choose one.</li><li>How to call Claude with the official API.</li><li>Prompt evaluation (measuring prompts) and prompt engineering (improving prompts).</li><li>Tool use, so Claude can reach outside data and actions.</li><li>Retrieval augmented generation (RAG) for large documents.</li><li>Model Context Protocol (MCP) for connecting Claude to services.</li><li>Anthropic apps such as Claude Code and Computer Use.</li><li>Workflows and agents for complex tasks.</li></ul><h4>What you need</h4><ul><li>Basic Python knowledge.</li><li>A Python environment that can run notebooks. Most course code runs in notebooks.</li><li>Access to the Anthropic API (an account or an API key).</li></ul><h4>Tips for success</h4><ol><li>Write the code yourself while you watch. Only watching is not enough.</li><li>Speed up video playback if it helps you move faster.</li><li>Practise: change and extend the notebooks.</li><li>If you get stuck, ask Claude for help.</li></ol>",
          keyPoints: [
            "The course goes from basic API calls to tools, RAG, MCP, and agents.",
            "You need basic Python and a notebook environment.",
            "You need API access through an Anthropic account or API key.",
            "Code along and practise; ask Claude when you are stuck."
          ]
        },
        {
          title: "Overview of Claude models",
          source: "02-overview-of-claude-models.md",
          html: "<p>Claude comes in three model families: <strong>Opus</strong>, <strong>Sonnet</strong> and <strong>Haiku</strong>. All three share Claude's core skills, such as text generation, coding and image analysis. The difference is what each one is <em>optimized</em> for.</p><table><tr><th>Family</th><th>Optimized for</th><th>Trade-off</th></tr><tr><td>Opus</td><td>Highest intelligence. Complex, long, multi-step tasks that may run for hours. Supports reasoning.</td><td>Moderate latency and higher cost.</td></tr><tr><td>Sonnet</td><td>A balance of intelligence, speed and cost. Strong coding and precise edits to large code bases.</td><td>Middle ground.</td></tr><tr><td>Haiku</td><td>Fastest, low cost. Good for real-time, user-facing apps.</td><td>Moderate intelligence. Does not support the reasoning feature.</td></tr></table><h4>How to choose</h4><ul><li>Intelligence is the top priority (hard reasoning)? Choose Opus.</li><li>Speed is the top priority (real-time chat, high volume)? Choose Haiku.</li><li>You need a balance? Sonnet is usually the best choice.</li></ul><p>You do not have to pick only one. Many teams mix models in one app: Haiku for fast user-facing parts, Sonnet for main business logic, and Opus for the hardest tasks. The course mostly uses Sonnet because of its balance.</p>",
          keyPoints: [
            "Opus = most intelligent; Sonnet = balanced; Haiku = fastest and cheapest.",
            "All three share core capabilities; they differ in optimization.",
            "Haiku does not support the reasoning capability that Opus and Sonnet have.",
            "One application can use several models for different jobs."
          ]
        },
        {
          title: "Accessing the API",
          source: "03-accessing-the-api.md",
          html: "<p>When a user presses send in a chat app, the request goes through five steps: client to your server, your server to the Anthropic API, model processing, response back to your server, and response back to the client.</p><h4>Why you need your own server</h4><p>Never call the Anthropic API directly from browser or mobile code. The request needs a <strong>secret API key</strong>. If the key is in client code, anyone can extract it and use it. Keep the key on your server and let your app talk to your server.</p><h4>What a request needs</h4><ul><li><strong>API key</strong> to identify you.</li><li><strong>Model</strong> name.</li><li><strong>Messages</strong> with the user's input.</li><li><strong>Max tokens</strong>, a limit on how much Claude may generate.</li></ul><p>You can use an official SDK (Python, TypeScript, JavaScript, Go, Ruby) or plain HTTP.</p><h4>What happens inside Claude</h4><ol><li><strong>Tokenization</strong>: text is split into tokens (words, parts of words, symbols).</li><li><strong>Embedding</strong>: each token becomes a list of numbers that stands for its possible meanings.</li><li><strong>Contextualization</strong>: each embedding is adjusted using nearby words, to find the meaning in this context.</li><li><strong>Generation</strong>: Claude computes probabilities for the next token and picks one, using probability plus some controlled randomness. It repeats this token by token.</li></ol><h4>When generation stops</h4><p>After each token Claude checks: max tokens reached? end-of-sequence token produced? a stop sequence produced? The response then contains the generated <strong>message</strong>, <strong>usage</strong> (input and output token counts) and the <strong>stop reason</strong>.</p>",
          keyPoints: [
            "Keep the API key on your server; never ship it in client code.",
            "Every request needs an API key, model, messages and max tokens.",
            "Inside Claude: tokenization, embedding, contextualization, generation.",
            "Generation stops on max tokens, a natural end, or a stop sequence.",
            "The response includes the message, token usage and the stop reason."
          ]
        },
        {
          title: "Getting an API key",
          source: "04-getting-an-api-key.md",
          html: "<p>To call the API from code you need a secret API key. You create it in the Anthropic API Console.</p><ol><li>Open the Anthropic Console in your browser and log in.</li><li>Click the <strong>Get API Keys</strong> button on the dashboard.</li><li>Click <strong>Create Key</strong>.</li><li>Choose a workspace (the course uses 'Default') and give the key a name that helps you recognise it, for example 'Anthropic Course'.</li><li>Copy the key from the pop-up window and keep it safe.</li></ol><h4>Important</h4><p>The key is shown <strong>only once</strong>. If you close the window before copying it, you cannot see it again. In that case, delete the old key and create a new one.</p><p>Treat the key like a password. In the next lesson you will store it in a <code>.env</code> file instead of writing it into your code.</p>",
          keyPoints: [
            "API keys are created in the Anthropic Console under Get API Keys.",
            "Give each key a clear name so you can recognise it later.",
            "The key is displayed only once, so copy it straight away.",
            "If you lose it, delete the old key and generate a new one."
          ]
        },
        {
          title: "Making a request",
          source: "05-making-a-request.md",
          html: "<h4>Setup</h4><p>Install the SDK and a helper for environment variables, then put your key in a <code>.env</code> file next to your notebook. Add <code>.env</code> to <code>.gitignore</code> so you never commit the key.</p><pre><code>%pip install anthropic python-dotenv\n\n# .env file\nANTHROPIC_API_KEY=\"your-api-key-here\"</code></pre><pre><code>from dotenv import load_dotenv\nload_dotenv()\nfrom anthropic import Anthropic\nclient = Anthropic()</code></pre><h4>The create function</h4><p><code>client.messages.create()</code> needs three arguments:</p><ul><li><strong>model</strong>: which Claude model to use.</li><li><strong>max_tokens</strong>: a safety limit. Claude does not try to reach it; it just stops if it hits it.</li><li><strong>messages</strong>: the conversation so far.</li></ul><h4>Messages</h4><p>Each message is a dictionary with a <code>role</code> and <code>content</code>. A <strong>user</strong> message holds text written by a person. An <strong>assistant</strong> message holds text Claude generated.</p><pre><code>message = client.messages.create(\n    model=model,\n    max_tokens=1000,\n    messages=[{\"role\": \"user\", \"content\": \"What is quantum computing? Answer in one sentence\"}]\n)\nprint(message.content[0].text)</code></pre><p>The response object has a lot of data. To get only the generated text, use <code>message.content[0].text</code>.</p>",
          keyPoints: [
            "Store the key in .env and load it with python-dotenv; ignore .env in git.",
            "messages.create needs model, max_tokens and messages.",
            "max_tokens is a safety cap, not a target length.",
            "Roles are user (written by a person) and assistant (written by Claude).",
            "Read the text with message.content[0].text."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You are building a customer chat widget. Answers must appear very quickly and you expect a high volume of requests. Which model family fits best?",
            options: ["Opus, because it gives the highest intelligence", "Haiku, because it is optimized for speed and cost", "Sonnet, because it is the only family that can chat", "Any family; they all have the same speed"],
            answer: [1],
            explanation: "Haiku is the fastest family and is aimed at real-time, user-facing apps. Opus is the most intelligent but has higher latency and cost.",
            source: "02-overview-of-claude-models.md"
          },
          {
            type: "single",
            q: "Why should a mobile app send requests to your own server instead of calling the Anthropic API directly?",
            options: ["Because the secret API key would be exposed in the app and could be extracted", "Because the API only accepts requests written in Python", "Because mobile devices cannot make HTTP requests", "Because Claude answers mobile devices more slowly"],
            answer: [0],
            explanation: "API requests need a secret key. Putting it in client code lets anyone take it, so the key must stay on your server.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "A developer sets max_tokens=1000. What will Claude do?",
            options: ["Try to write a response of about 1000 tokens", "Always write at least 1000 tokens", "Reserve 1000 tokens for the system prompt", "Write what it thinks is right, and stop early only if it hits 1000 tokens"],
            answer: [3],
            explanation: "max_tokens is a safety limit, not a target. Claude writes a normal-length answer and is cut off only if it reaches the limit.",
            source: "05-making-a-request.md"
          },
          {
            type: "multi",
            q: "Which of these can make Claude stop generating? (Select all that apply.)",
            options: ["It reaches the max_tokens limit", "It produces a natural end-of-sequence token", "It produces one of your stop sequences", "The response has more than three paragraphs"],
            answer: [0, 1, 2],
            explanation: "The course lists three checks: max tokens reached, a natural end, and a stop sequence. Paragraph count is not a stop condition.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "You have the response object in a variable called message. Which expression gives you only the generated text?",
            options: ["message.text", "message.messages[-1]", "message.content[0].text", "message.content.role"],
            answer: [2],
            explanation: "The generated text is inside the first content block, so you use message.content[0].text.",
            source: "05-making-a-request.md"
          },
          {
            type: "single",
            q: "Inside Claude, which stage adjusts each token's numbers using the surrounding words, so the right meaning of a word like 'quantum' is chosen?",
            options: ["Tokenization", "Generation", "Embedding", "Contextualization"],
            answer: [3],
            explanation: "Contextualization refines each embedding based on nearby words. Embedding only creates the first numeric 'definition' of each token.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "You closed the pop-up before copying your new API key. What should you do?",
            options: ["Open the key list; the full key is shown there", "Delete the old key and generate a new one", "Use the key's name instead of the key", "Wait an hour and the pop-up will appear again"],
            answer: [1],
            explanation: "The key is displayed only once. If you miss it, delete it and create a new key.",
            source: "04-getting-an-api-key.md"
          }
        ]
      }
    },
    {
      id: "conversations-and-output",
      title: "Conversations, System Prompts and Output Control",
      lessons: [
        {
          title: "Multi-turn conversations",
          source: "06-multi-turn-conversations.md",
          html: "<p>The most important fact here: <strong>Claude does not store your conversation</strong>. Every API request is independent. If you ask a follow-up like 'Write another sentence' without the earlier messages, Claude has no idea what you mean.</p><h4>How to keep context</h4><ol><li>Keep a list of messages in your own code.</li><li>After each reply, add Claude's answer to the list as an <strong>assistant</strong> message.</li><li>Add the next question as a <strong>user</strong> message.</li><li>Send the <em>whole</em> list with every request.</li></ol><h4>Helper functions</h4><pre><code>def add_user_message(messages, text):\n    messages.append({\"role\": \"user\", \"content\": text})\n\ndef add_assistant_message(messages, text):\n    messages.append({\"role\": \"assistant\", \"content\": text})\n\ndef chat(messages):\n    message = client.messages.create(\n        model=model, max_tokens=1000, messages=messages)\n    return message.content[0].text</code></pre><p>Usage: start with an empty list, add the first question, call <code>chat</code>, store the answer as an assistant message, add the follow-up, and call <code>chat</code> again. Now Claude understands the follow-up because it sees the full history.</p>",
          keyPoints: [
            "Claude keeps no memory between API requests.",
            "You must store the message list yourself.",
            "Send the full history (user and assistant messages) with every request.",
            "Small helpers (add_user_message, add_assistant_message, chat) make this easy."
          ]
        },
        {
          title: "Chat exercise",
          source: "07-chat-exercise.md",
          html: "<p>This exercise builds a tiny chatbot that runs in a notebook cell and keeps the conversation going.</p><h4>The loop</h4><ol><li>Start with an empty <code>messages</code> list.</li><li>Inside a <code>while True</code> loop, read text from the user with Python's built-in <code>input()</code> function.</li><li>Add that text with <code>add_user_message</code>.</li><li>Call <code>chat(messages)</code> to get Claude's answer.</li><li>Add the answer with <code>add_assistant_message</code>.</li><li>Print the answer (optionally between lines of dashes so it is clear it came from the AI).</li><li>Loop back and ask for more input.</li></ol><pre><code>messages = []\nwhile True:\n    user_input = input(\"&gt; \")\n    add_user_message(messages, user_input)\n    answer = chat(messages)\n    add_assistant_message(messages, answer)\n    print(\"---\")\n    print(answer)\n    print(\"---\")</code></pre><p>Because the assistant answers are saved in the list, a follow-up like 'add two more to that answer' works: Claude sees the earlier question and answer. You stop the loop by interrupting the notebook cell.</p>",
          keyPoints: [
            "A simple chatbot is a loop: read input, add message, call Claude, save reply, print.",
            "Saving Claude's reply as an assistant message is what keeps context.",
            "The built-in input() function collects text from the user in a notebook."
          ]
        },
        {
          title: "System prompts",
          source: "08-system-prompts.md",
          html: "<p>A <strong>system prompt</strong> tells Claude <em>how</em> to respond: its role, tone and approach. Claude then tries to answer the way someone in that role would, and it stays on task.</p><h4>Example: a math tutor</h4><p>Without a system prompt, Claude solves '5x + 2 = 3' fully. A real tutor should give hints and guide step by step instead. A system prompt can ask for that:</p><pre><code>system_prompt = \"\"\"\nYou are a patient math tutor.\nDo not directly answer a student's questions.\nGuide them to a solution step by step.\n\"\"\"\nclient.messages.create(model=model, messages=messages,\n    max_tokens=1000, system=system_prompt)</code></pre><p>With this prompt, Claude asks guiding questions such as what a good first step might be.</p><h4>A flexible chat function</h4><p>The API does <strong>not accept <code>system=None</code></strong>. So build the parameters in a dictionary and add <code>system</code> only when you have one:</p><pre><code>def chat(messages, system=None):\n    params = {\"model\": model, \"max_tokens\": 1000, \"messages\": messages}\n    if system:\n        params[\"system\"] = system\n    message = client.messages.create(**params)\n    return message.content[0].text</code></pre>",
          keyPoints: [
            "System prompts shape role, tone and behaviour, and keep Claude on task.",
            "Pass the system prompt with the system argument of messages.create.",
            "The API rejects system=None, so include the key only when it has a value.",
            "Same question, different system prompt = very different answer."
          ]
        },
        {
          title: "System prompts exercise",
          source: "09-system-prompts-exercise.md",
          html: "<p>In this exercise Claude is asked to write a Python function that checks a string for duplicate characters. Without guidance, the reply contains a lot of code, comments and explanation.</p><h4>The goal</h4><p>Make the answer as short as possible by adding a <strong>system prompt</strong> only. The system prompt should give Claude a role and push it toward concise answers.</p><h4>Solution idea</h4><pre><code>answer = chat(messages,\n    system=\"You are a Python engineer who writes very concise code.\")</code></pre><p>After adding this role, the generated function becomes much shorter than before.</p><h4>Why this works</h4><p>A role in the system prompt changes how Claude behaves for the whole conversation. You did not change the user's question at all. This is useful when you control the app but not what users type: the system prompt sets the style for every answer.</p>",
          keyPoints: [
            "A role in the system prompt can make output much more concise.",
            "You can change style without changing the user's message.",
            "Combine a role with a clear instruction such as 'very concise code'."
          ]
        },
        {
          title: "Temperature",
          source: "10-temperature.md",
          html: "<p>To write text, Claude tokenizes the input, predicts a probability for each possible next token, and then <strong>samples</strong> one. <strong>Temperature</strong> (a value from 0 to 1) changes those probabilities.</p><ul><li><strong>Near 0</strong>: very deterministic. Claude almost always picks the most likely token.</li><li><strong>Near 1</strong>: probabilities are spread out more, so output is more varied and creative.</li></ul><table><tr><th>Range</th><th>Good for</th></tr><tr><td>Low (0.0 to 0.3)</td><td>Factual answers, coding help, data extraction, content moderation</td></tr><tr><td>Medium (0.4 to 0.7)</td><td>Summaries, educational content, problem solving, creative writing with limits</td></tr><tr><td>High (0.8 to 1.0)</td><td>Brainstorming, creative writing, marketing, jokes</td></tr></table><h4>In code</h4><pre><code>def chat(messages, system=None, temperature=1.0):\n    params = {\"model\": model, \"max_tokens\": 1000,\n              \"messages\": messages, \"temperature\": temperature}\n    ...</code></pre><p>Example: asking for a movie idea at 0.0 tends to return the same idea again and again; at 1.0 you see much more variety.</p><p><strong>Note:</strong> temperature does not guarantee different outputs. It only changes the chances. Even at a high temperature you may get similar answers.</p>",
          keyPoints: [
            "Temperature ranges from 0 to 1 and controls randomness in token choice.",
            "Low temperature for factual, coding and extraction tasks.",
            "High temperature for brainstorming and creative work.",
            "Temperature changes probabilities; it does not guarantee different results."
          ]
        },
        {
          title: "Response streaming",
          source: "12-response-streaming.md",
          html: "<p>A full reply can take 10 to 30 seconds. Without streaming, the user just sees a spinner. With <strong>streaming</strong>, text appears chunk by chunk as Claude writes it, all within a single request.</p><h4>Stream events</h4><ul><li><code>MessageStart</code>: a new message is starting.</li><li><code>ContentBlockStart</code>: a new block (text, tool use, etc.) starts.</li><li><code>ContentBlockDelta</code>: a chunk of generated text. <strong>This is the one you show to users.</strong></li><li><code>ContentBlockStop</code>: the current block is finished.</li><li><code>MessageDelta</code>: the message is complete.</li><li><code>MessageStop</code>: end of information about the message.</li></ul><h4>Two ways to stream</h4><pre><code># Raw events\nstream = client.messages.create(model=model, max_tokens=1000,\n    messages=messages, stream=True)\nfor event in stream:\n    print(event)\n\n# Text only, plus the final message\nwith client.messages.stream(model=model, max_tokens=1000,\n        messages=messages) as stream:\n    for text in stream.text_stream:\n        print(text, end=\"\")\n    final_message = stream.get_final_message()</code></pre><p>The <code>text_stream</code> helper filters out everything except text. <code>get_final_message()</code> gives you the complete assembled message, for example to save it in a database.</p>",
          keyPoints: [
            "Streaming shows text as it is generated, improving user experience.",
            "Enable it with stream=True or use client.messages.stream.",
            "ContentBlockDelta events carry the text chunks.",
            "stream.text_stream yields only text; get_final_message() returns the full message."
          ]
        },
        {
          title: "Structured data",
          source: "13-structured-data.md",
          html: "<p>Sometimes you need <strong>only</strong> raw data, such as JSON, with no markdown fences and no explanation. By default Claude tries to be helpful and wraps JSON in a code block plus a sentence of commentary. A user who wants to copy the JSON then has to select just part of it.</p><h4>Prefill + stop sequence</h4><pre><code>messages = []\nadd_user_message(messages, \"Generate a very short event bridge rule as json\")\nadd_assistant_message(messages, \"```json\")\ntext = chat(messages, stop_sequences=[\"```\"])</code></pre><ol><li>The user message says what to generate.</li><li>The <strong>prefilled assistant message</strong> makes Claude think it already opened a JSON code block.</li><li>Claude continues with only the JSON.</li><li>When Claude tries to close the block with three backticks, the <strong>stop sequence</strong> ends generation.</li></ol><p>The result may have extra newlines, so clean it before parsing: <code>json.loads(text.strip())</code>.</p><h4>Beyond JSON</h4><p>The same trick works for Python code, bulleted lists, CSV, and any format where you want content without commentary. Find what Claude naturally wraps the content in, and use that as the prefill and the stop sequence.</p>",
          keyPoints: [
            "By default Claude may add markdown fences and explanations around data.",
            "Prefill the assistant message with the opening marker (for example ```json).",
            "Use the closing marker as a stop sequence to end output cleanly.",
            "Strip whitespace before parsing, e.g. json.loads(text.strip())."
          ]
        },
        {
          title: "Structured data exercise",
          source: "14-structured-data-exercise.md",
          html: "<p>The task: a prompt asks for three sample AWS CLI commands. The default output has a header, numbering and commentary. Using <strong>only prefilling and stop sequences</strong> (no prompt changes), get all three commands together with no extra text.</p><h4>Step by step</h4><ol><li>Look at the raw output first. Each command is wrapped in triple backticks.</li><li>Prefill the assistant message with three backticks and set three backticks as the stop sequence. Result: close, but the output starts with the word <code>bash</code>.</li><li>Why? After opening a markdown code block, Claude adds a <em>language identifier</em> for syntax highlighting. Fix it by putting <code>bash</code> into the prefill yourself.</li><li>Remaining problems: sometimes only one command appears (Claude wants three separate blocks), and Claude may add bash comments.</li><li>Final fix: the prefill is not limited to symbols. Write guiding words in it, such as 'Here are all three commands in a single block without any comments:' followed by a new line and the opening block.</li></ol><p>Lesson: prefilling can strongly guide <em>how</em> Claude answers, not just where it starts.</p>",
          keyPoints: [
            "Inspect the raw output before choosing a prefill and stop sequence.",
            "Claude may add a language identifier like bash after opening a code block.",
            "Include that identifier in the prefill to avoid it in the output.",
            "A prefill can contain guiding sentences, not only symbols."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A user asks Claude to define quantum computing. In a second, separate request you send only 'Write another sentence', and Claude writes about something random. What is the cause?",
            options: ["Claude stores no history, so you must send the earlier messages with each request", "The temperature was too low", "The second request needed a system prompt", "max_tokens was too small for a follow-up"],
            answer: [0],
            explanation: "Each request is independent. To keep context you must keep the message list yourself and send all of it every time.",
            source: "06-multi-turn-conversations.md"
          },
          {
            type: "single",
            q: "Your chat helper always calls client.messages.create(..., system=system) even when system is None. What is the problem?",
            options: ["Nothing; None means no system prompt", "The system prompt would be sent as a user message", "The API does not accept system=None, so add the system key only when it has a value", "Claude would ignore the messages list"],
            answer: [2],
            explanation: "The lesson notes that the API does not accept system=None. Build a params dictionary and add system only when one is provided.",
            source: "08-system-prompts.md"
          },
          {
            type: "single",
            q: "You are extracting invoice fields into a fixed format and want consistent results. Which temperature range fits best?",
            options: ["0.8 to 1.0", "0.0 to 0.3", "0.4 to 0.7", "Temperature has no effect on extraction"],
            answer: [1],
            explanation: "Low temperature makes output more predictable and is recommended for data extraction. High values are for brainstorming and creative work.",
            source: "10-temperature.md"
          },
          {
            type: "single",
            q: "While streaming a response, which event type carries the chunks of generated text you should show the user?",
            options: ["MessageStart", "ContentBlockStop", "MessageDelta", "ContentBlockDelta"],
            answer: [3],
            explanation: "ContentBlockDelta events contain the actual text pieces. MessageDelta and the stop events only signal that parts are complete.",
            source: "12-response-streaming.md"
          },
          {
            type: "multi",
            q: "You prefill the assistant message with ```json and set ``` as a stop sequence. Which statements are true? (Select all that apply.)",
            options: ["Claude acts as if it already opened a JSON code block", "Generation ends when Claude tries to close the block", "It only works if the prompt also says 'no commentary'", "The same idea works for other formats, such as code or CSV"],
            answer: [0, 1, 3],
            explanation: "The prefill starts the block and the stop sequence cuts off the closing fence. No prompt change is needed, and the trick works for many formats.",
            source: "13-structured-data.md"
          },
          {
            type: "single",
            q: "You prefill with three backticks and stop on three backticks, but the output starts with the word 'bash'. What is the simplest fix?",
            options: ["Put 'bash' into the prefill right after the backticks", "Raise the temperature to 1.0", "Remove the stop sequence", "Add 'bash' as a second stop sequence"],
            answer: [0],
            explanation: "Claude was adding a language identifier after opening the code block. Including it in the prefill means Claude does not write it again.",
            source: "14-structured-data-exercise.md"
          },
          {
            type: "single",
            q: "You stream text to users but also need the complete message to save in a database. Which call gives you that?",
            options: ["stream.text_stream", "client.messages.create(stream=False) a second time", "stream.get_final_message()", "message.content[0].text inside the loop"],
            answer: [2],
            explanation: "After streaming, get_final_message() returns the fully assembled message. A second request would cost more and could return a different answer.",
            source: "12-response-streaming.md"
          },
          {
            type: "single",
            q: "Claude's code answers are too long, and you cannot change what users type. What does the system prompts exercise suggest?",
            options: ["Lower max_tokens until the code fits", "Add a system prompt with a role such as 'a Python engineer who writes very concise code'", "Prefill the answer with 'def'", "Switch to streaming"],
            answer: [1],
            explanation: "A role in the system prompt changes the style of every answer without touching the user message. Cutting max_tokens would just truncate the code.",
            source: "09-system-prompts-exercise.md"
          }
        ]
      }
    },
    {
      id: "prompt-evaluation",
      title: "Prompt Evaluation",
      lessons: [
        {
          title: "Prompt evaluation",
          source: "16-prompt-evaluation.md",
          html: "<p>Two ideas work together when you build with Claude:</p><ul><li><strong>Prompt engineering</strong>: techniques for <em>writing</em> better prompts (for example multishot prompting and XML tags).</li><li><strong>Prompt evaluation</strong>: <em>measuring</em> how well a prompt works with automated tests, comparing versions, and checking outputs for errors.</li></ul><h4>Three paths after writing a prompt</h4><ol><li>Test it once and call it done. High risk: it can break in production on unexpected input.</li><li>Test a few times and fix a corner case or two. Better, but real users still find inputs you never thought of.</li><li>Run it through an <strong>evaluation pipeline</strong>, get a score, and improve it based on objective numbers. More work and cost, but much more confidence.</li></ol><p>Paths 1 and 2 are traps that almost every engineer falls into. We underestimate how many edge cases real users bring.</p><h4>Why evaluate first</h4><ul><li>Find weaknesses before users do.</li><li>Compare prompt versions objectively.</li><li>Improve with measurable progress, not guesses.</li></ul>",
          keyPoints: [
            "Prompt engineering improves prompts; prompt evaluation measures them.",
            "Testing a prompt once or a few times is a common trap.",
            "An eval pipeline gives objective scores across many inputs.",
            "Evals cost more up front but catch problems before production."
          ]
        },
        {
          title: "A typical eval workflow",
          source: "17-a-typical-eval-workflow.md",
          html: "<p>A typical prompt evaluation has five steps. You can start small and grow it later.</p><ol><li><strong>Draft a prompt.</strong> For example: 'Please answer the user's question: {question}'.</li><li><strong>Create an eval dataset.</strong> Sample inputs that look like real usage, e.g. 'What's 2+2?', 'How do I make oatmeal?', 'How far away is the Moon?'. Real datasets can have hundreds or thousands of items. You can write them by hand or have Claude generate them.</li><li><strong>Feed each input through Claude.</strong> Merge it into the prompt template and collect the answers.</li><li><strong>Grade the answers.</strong> A grader looks at the question and the answer and gives a score, for example 1 to 10. Scores 10, 4 and 9 average to about 7.66.</li><li><strong>Change the prompt and repeat.</strong> For example, add 'Answer the question with ample detail' and run the same dataset again. If the average rises (say to 8.7), the change helped.</li></ol><h4>Why this matters</h4><p>You get a number you can compare. Keep the best-scoring version and keep iterating. This removes guesswork: you know a change is an improvement, not just a difference.</p>",
          keyPoints: [
            "Five steps: draft, dataset, run through Claude, grade, change and repeat.",
            "Datasets can be hand-written or generated by Claude.",
            "Average scores let you compare prompt versions objectively.",
            "Always re-run the same dataset after changing the prompt."
          ]
        },
        {
          title: "Generating test datasets",
          source: "18-generating-test-datasets.md",
          html: "<p>The example project: a prompt that helps users write AWS-related code. Output should be one of <strong>Python</strong>, <strong>JSON</strong> or a <strong>regular expression</strong>, with no extra explanation, header or footer.</p><h4>The dataset</h4><p>The dataset is an array of JSON objects. Each one has a <code>task</code> describing what Claude must do. You can build it by hand or ask Claude to create it. For generating test data, a faster model such as Haiku is a good choice.</p><h4>Generating with code</h4><p>The <code>chat</code> helper now also accepts <code>temperature</code> and <code>stop_sequences</code>. The generation prompt asks for an array of tasks, shows an example output shape, and adds rules such as 'tasks solvable with a single function, JSON object or regex' and 'tasks that do not need much code'.</p><pre><code>messages = []\nadd_user_message(messages, prompt)\nadd_assistant_message(messages, \"```json\")\ntext = chat(messages, stop_sequences=[\"```\"])\ndataset = json.loads(text)</code></pre><p>Notice the reuse of <strong>prefill + stop sequence</strong> to get clean JSON.</p><h4>Save it</h4><pre><code>with open('dataset.json', 'w') as f:\n    json.dump(dataset, f, indent=2)</code></pre><p>Saving the file lets you load the same dataset every time you evaluate.</p>",
          keyPoints: [
            "An eval dataset is a list of inputs, here objects with a task field.",
            "Claude can generate the dataset; a faster model like Haiku suits this.",
            "Use prefill + stop sequence to get parseable JSON.",
            "Save the dataset to a file so every run uses the same cases."
          ]
        },
        {
          title: "Running the eval",
          source: "19-running-the-eval.md",
          html: "<p>The core pipeline is three small functions:</p><ul><li><code>run_prompt(test_case)</code>: merges the test case into the prompt template, sends it to Claude, returns the output.</li><li><code>run_test_case(test_case)</code>: calls <code>run_prompt</code>, grades the output, returns a result.</li><li><code>run_eval(dataset)</code>: loops over every test case and collects all results.</li></ul><pre><code>def run_test_case(test_case):\n    output = run_prompt(test_case)\n    score = 10  # TODO: real grading\n    return {\"output\": output, \"test_case\": test_case, \"score\": score}\n\ndef run_eval(dataset):\n    return [run_test_case(tc) for tc in dataset]</code></pre><p>Each result holds the <strong>output</strong>, the <strong>test case</strong> and a <strong>score</strong>. At first the score is a hard-coded placeholder, so you can test the pipeline before building graders.</p><p>The first prompt is very simple, so Claude's answers are long and wordy. That is fine; it gives you a baseline to improve. Even with Haiku, a full run may take around 30 seconds.</p><p>This small pipeline is most of what an eval system does. The hard parts are better prompts, good grading and speed.</p>",
          keyPoints: [
            "run_prompt builds the prompt and calls Claude.",
            "run_test_case runs one case and grades it.",
            "run_eval loops over the dataset and collects results.",
            "Start with a placeholder score, then add real graders."
          ]
        },
        {
          title: "Model based grading",
          source: "20-model-based-grading.md",
          html: "<p>A <strong>grader</strong> turns an output into a measurable signal, usually a number from 1 to 10.</p><table><tr><th>Grader</th><th>Good for</th></tr><tr><td>Code grader</td><td>Length checks, required or banned words, syntax validation (JSON, Python, regex), readability scores</td></tr><tr><td>Model grader</td><td>Response quality, instruction following, completeness, helpfulness, safety</td></tr><tr><td>Human grader</td><td>Most flexible (quality, depth, conciseness, relevance) but slow and tedious</td></tr></table><h4>Define criteria first</h4><p>For the code-generation prompt: <strong>Format</strong> (only code, no explanation), <strong>Valid syntax</strong>, and <strong>Task following</strong>. The first two suit a code grader. Task following needs the flexibility of a model grader.</p><h4>A model grader</h4><p>Send the task and the solution to Claude and ask for JSON with <code>strengths</code>, <code>weaknesses</code>, <code>reasoning</code> and <code>score</code>. Use prefill + stop sequence to parse it.</p><p><strong>Key insight:</strong> if you ask only for a score, models tend to give middling scores around 6. Asking for strengths, weaknesses and reasoning gives more useful grades.</p><p>Finally, compute the average with <code>statistics.mean</code> over all results. Model graders can be a bit unpredictable, but they give a consistent baseline for tracking progress.</p>",
          keyPoints: [
            "Three grader types: code, model and human.",
            "Write clear evaluation criteria before building a grader.",
            "Ask a model grader for strengths, weaknesses and reasoning, not just a score.",
            "Average the scores to get one number to track."
          ]
        },
        {
          title: "Code based grading",
          source: "21-code-based-grading.md",
          html: "<p>For code output you also need to know if the code is <em>valid</em>. A code grader checks <strong>format</strong> and <strong>syntax</strong>; the model grader still checks <strong>task following</strong>.</p><h4>Syntax validators</h4><pre><code>def validate_json(text):\n    try:\n        json.loads(text.strip()); return 10\n    except json.JSONDecodeError:\n        return 0\n\ndef validate_python(text):\n    try:\n        ast.parse(text.strip()); return 10\n    except SyntaxError:\n        return 0</code></pre><p>A regex validator works the same way with <code>re.compile</code>. Parse succeeds: 10. Parse fails: 0.</p><h4>Tell the grader which format to expect</h4><p>Add a <code>format</code> field to each test case, e.g. <code>{\"task\": \"...\", \"format\": \"python\"}</code>. You can update the dataset prompt so Claude includes it.</p><h4>Improve the prompt too</h4><p>Add clear rules ('Respond only with Python, JSON, or a plain Regex', 'Do not add any comments or commentary or explanation') and prefill the assistant message with a code block opener such as three backticks plus <code>code</code>.</p><h4>Combine scores</h4><pre><code>score = (model_score + syntax_score) / 2</code></pre><p>This gives equal weight to quality and correctness; adjust the weights for your needs. The first score is a baseline. What matters is whether prompt changes raise it.</p>",
          keyPoints: [
            "Code graders check format and syntax by trying to parse the output.",
            "Add a format field to test cases so the right validator runs.",
            "Combine model and code scores, for example with a simple average.",
            "A baseline score is not good or bad; improvement is what counts."
          ]
        },
        {
          title: "Exercise on prompt evals",
          source: "22-exercise-on-prompt-evals.md",
          html: "<p>Goal: make the <strong>model grader</strong> smarter by telling it what a good solution looks like. It takes two steps.</p><ol><li><strong>Update the dataset prompt.</strong> In <code>generate_dataset</code>, ask for a <code>solution_criteria</code> field in every test case, next to <code>task</code> and <code>format</code>. Describe it as key criteria for evaluating the solution. Regenerate <code>dataset.json</code>.</li><li><strong>Update the grader prompt.</strong> In <code>grade_by_model</code>, after the task and the solution, add a line such as 'Criteria you should use to evaluate the solution' and insert the test case's <code>solution_criteria</code>, wrapped in tags.</li></ol><p>Then run the evaluation again and print the results. The grader's <code>reasoning</code> section becomes more detailed because it now knows what to look for.</p><h4>Why it helps</h4><p>A grader without criteria has to guess what 'good' means. Giving each test case its own criteria makes grading more focused and more consistent.</p>",
          keyPoints: [
            "Generate solution criteria for each test case.",
            "Insert those criteria into the model grader's prompt.",
            "Criteria make grader reasoning more specific and useful."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You wrote a prompt for a support bot and want to be confident it works for real users. Which approach does the course recommend?",
            options: ["Test it once; if the answer looks good, ship it", "Test it a few times and patch one or two corner cases", "Ask a teammate to read the prompt", "Run it through an evaluation pipeline, score it, and iterate on the scores"],
            answer: [3],
            explanation: "Options 1 and 2 are common traps because real users bring unexpected inputs. An eval pipeline gives objective scores across many cases.",
            source: "16-prompt-evaluation.md"
          },
          {
            type: "single",
            q: "Your baseline prompt averages 7.66 on your dataset. You add one instruction. What is the correct next step?",
            options: ["Ship the new version, since more instructions are always better", "Write a new dataset that fits the new prompt", "Run the same dataset and grader again and compare the average", "Increase temperature to test creativity"],
            answer: [2],
            explanation: "Step 5 of the workflow is to change the prompt and repeat the same evaluation. Only the same dataset gives a fair comparison.",
            source: "17-a-typical-eval-workflow.md"
          },
          {
            type: "single",
            q: "When generating an eval dataset with Claude, why does the course suggest a model like Haiku?",
            options: ["Generating test data is a good place to use a faster model", "Only Haiku can output JSON", "Haiku gives higher grades", "Larger models refuse to create test data"],
            answer: [0],
            explanation: "The lesson says dataset generation is a perfect chance to use a faster model. Any model can output JSON.",
            source: "18-generating-test-datasets.md"
          },
          {
            type: "single",
            q: "Your model grader prompt asks only for a score from 1 to 10. Almost every output gets about 6. What change does the course suggest?",
            options: ["Use a scale of 1 to 100", "Ask for strengths, weaknesses and reasoning along with the score", "Run the grader at temperature 1.0", "Remove the task from the grader prompt"],
            answer: [1],
            explanation: "Without extra context, models tend to default to middling scores around 6. Asking for strengths, weaknesses and reasoning makes grades more meaningful.",
            source: "20-model-based-grading.md"
          },
          {
            type: "multi",
            q: "Which checks are a good fit for a code grader? (Select all that apply.)",
            options: ["Checking that JSON output parses without errors", "Checking the output length", "Judging if the code really solves the user's task", "Judging the overall helpfulness of the answer"],
            answer: [0, 1],
            explanation: "Code graders handle programmatic checks like syntax and length. Task following and helpfulness need the flexibility of a model grader.",
            source: "20-model-based-grading.md"
          },
          {
            type: "single",
            q: "For one test case the model grader gives 8 and the syntax validator gives 0. Using the simple average from the course, what is the final score?",
            options: ["8", "0", "10", "4"],
            answer: [3],
            explanation: "The course combines scores as (model_score + syntax_score) / 2, so (8 + 0) / 2 = 4.",
            source: "21-code-based-grading.md"
          },
          {
            type: "single",
            q: "Your grader's reasoning is vague because it does not know what a good solution looks like. What did the exercise do to fix this?",
            options: ["Raised max_tokens for the grader", "Replaced the model grader with a human grader", "Added solution criteria to each test case and inserted them into the grader prompt", "Removed the format field from the dataset"],
            answer: [2],
            explanation: "The exercise generates solution_criteria for each test case and passes them to grade_by_model, giving the grader a clear target.",
            source: "22-exercise-on-prompt-evals.md"
          },
          {
            type: "single",
            q: "In the eval pipeline, which function merges one test case into the prompt template and calls Claude?",
            options: ["run_prompt", "run_eval", "run_test_case", "generate_dataset"],
            answer: [0],
            explanation: "run_prompt builds the prompt and returns Claude's output. run_test_case grades it, and run_eval loops over the dataset.",
            source: "19-running-the-eval.md"
          }
        ]
      }
    },
    {
      id: "prompt-engineering",
      title: "Prompt Engineering Techniques",
      lessons: [
        {
          title: "Prompt engineering",
          source: "24-prompt-engineering.md",
          html: "<p>Prompt engineering means improving a prompt so it gives more reliable, higher-quality output. It is an <strong>iterative</strong> cycle:</p><ol><li>Set a goal.</li><li>Write a simple first prompt.</li><li>Evaluate it.</li><li>Apply a prompt engineering technique.</li><li>Re-evaluate to check the change really helped.</li></ol><p>Repeat steps 4 and 5 until you are happy. Change one thing at a time so you know which technique made the difference.</p><h4>The running example</h4><p>A prompt that writes a one-day meal plan for an athlete, using height, weight, goal and dietary restrictions. The course uses a <code>PromptEvaluator</code> helper that generates a dataset and grades outputs with a model.</p><ul><li><code>max_concurrent_tasks</code> controls how many requests run at once. Start low (around 3) to avoid rate limit errors.</li><li>Keep test cases few (2 or 3) while developing so each cycle is fast. Use more for final checks.</li><li><code>extra_criteria</code> lets you tell the grader what must be in the output (for example daily calories, macronutrients, meals with portions and timing).</li></ul><p>The first, deliberately weak prompt ('What should this person eat?') scored about 2.3 out of 10. That is normal. The point is a baseline you can improve, and the HTML report explains why each case scored as it did.</p>",
          keyPoints: [
            "Prompt engineering is a loop: write, evaluate, apply a technique, re-evaluate.",
            "Change one thing at a time to see what helped.",
            "Start with low concurrency to avoid rate limits, and few test cases for speed.",
            "A low first score is normal; it is your baseline."
          ]
        },
        {
          title: "Being clear and direct",
          source: "25-being-clear-and-direct.md",
          html: "<p>The <strong>first line</strong> of your prompt is the most important part. It sets up everything that follows.</p><h4>Clear</h4><ul><li>Use simple language anyone can understand.</li><li>Say exactly what you want.</li><li>Start with a plain statement of the task.</li></ul><p>Weak: 'I need to know about those things people put on their roofs that use sun...'<br>Better: 'Write three paragraphs about how solar panels work.'</p><h4>Direct</h4><ul><li>Give <strong>instructions</strong>, not questions.</li><li>Start with an action verb such as <em>Write</em>, <em>Create</em> or <em>Generate</em>.</li></ul><p>Weak: 'Geothermal energy sounds neat. What countries use it?'<br>Better: 'Identify three countries that use geothermal energy. Include generation stats for each.'</p><h4>Result in the meal-plan example</h4><p>Changing 'What should this person eat?' to 'Generate a one-day meal plan for an athlete that meets their dietary restrictions.' raised the score from 2.32 to 3.92. The new line states the action (generate), the thing to make (a meal plan) and the key limits (one day, athlete, restrictions).</p>",
          keyPoints: [
            "The first line of a prompt matters most.",
            "Use simple, exact language.",
            "Use instructions with action verbs, not questions.",
            "In the example, this alone raised the score from 2.32 to 3.92."
          ]
        },
        {
          title: "Being specific",
          source: "26-being-specific.md",
          html: "<p>If you only say 'write a short story about a character who discovers a hidden talent', Claude can go in many directions: any length, any number of characters. Adding guidelines gives a clear target and makes output more consistent.</p><h4>Two kinds of guidance</h4><ul><li><strong>Output quality guidelines</strong>: qualities the result must have, such as length, structure, format, elements to include, tone. Example: under 1,000 words, a clear action that reveals the talent, at least one supporting character.</li><li><strong>Process steps</strong>: steps Claude should follow before answering. Example: brainstorm three talents, pick the most interesting, outline the key scene, brainstorm supporting characters.</li></ul><h4>Impact</h4><p>Adding a numbered guideline list to the meal-plan prompt raised the score from 3.92 to 7.86:</p><pre><code>Guidelines:\n1. Include accurate daily calorie amount\n2. Show protein, fat, and carb amounts\n3. Specify when to eat each meal\n4. Use only foods that fit restrictions\n5. List all portion sizes in grams\n6. Keep budget-friendly if mentioned</code></pre><h4>When to use which</h4><ul><li>Use output guidelines in <strong>almost every prompt</strong>.</li><li>Add process steps for complex problems: troubleshooting, decisions, critical thinking, or when Claude should consider several angles (for example, why sales dropped: look at market, industry, individuals, organization, customer feedback).</li></ul><p>Professional prompts often combine both.</p>",
          keyPoints: [
            "Specific guidelines give Claude a clear target.",
            "Output guidelines control length, format, content and tone.",
            "Process steps make Claude think through complex problems from several angles.",
            "Use guidelines almost always; add steps for complex tasks."
          ]
        },
        {
          title: "Structure with XML tags",
          source: "27-structure-with-xml-tags.md",
          html: "<p>When a prompt contains a lot of content, Claude may not see where your instructions end and your data begins. <strong>XML tags</strong> add clear boundaries.</p><h4>Example</h4><p>If you paste 20 pages of sales records into a prompt, wrap them in <code>&lt;sales_records&gt;</code> and <code>&lt;/sales_records&gt;</code>. If you ask Claude to debug code using some documentation, put them in separate tags such as <code>&lt;my_code&gt;</code> and <code>&lt;docs&gt;</code>. Mixed together, it is hard to tell code from documentation.</p><pre><code>&lt;athlete_information&gt;\n- Height: 6'2\"\n- Weight: 180 lbs\n- Goal: Build muscle\n- Dietary restrictions: Vegetarian\n&lt;/athlete_information&gt;\n\nGenerate a meal plan based on the athlete information above.</code></pre><h4>Tag names</h4><p>There are no official tag names. Pick descriptive ones: <code>&lt;sales_records&gt;</code> is better than <code>&lt;data&gt;</code>.</p><h4>When to use tags</h4><ul><li>Large amounts of context or data.</li><li>Different kinds of content mixed together (code, docs, data).</li><li>Complex prompts that insert several variables.</li></ul><p>For short prompts the gain may be small, but tags become more valuable as prompts grow.</p>",
          keyPoints: [
            "XML tags separate instructions from data and one kind of content from another.",
            "Use descriptive tag names; there is no fixed list.",
            "Tags help most with long prompts and mixed content.",
            "Refer to the tagged content in your instructions."
          ]
        },
        {
          title: "Providing examples",
          source: "28-providing-examples.md",
          html: "<p>One of the strongest prompt techniques is to <strong>show</strong> Claude what you want instead of only describing it. You add sample input and ideal output pairs to the prompt. One example is called <strong>one-shot</strong> prompting; several examples is <strong>multi-shot</strong> prompting.</p><h4>Why it helps: tricky cases</h4><p>Say you ask Claude to label a tweet as positive or negative. A sarcastic tweet can sound happy on the surface but really be negative. If your prompt includes a sarcastic example labelled <em>Negative</em>, Claude learns how to treat that corner case.</p><pre><code>&lt;sample_input&gt;Great game tonight!&lt;/sample_input&gt;\n&lt;ideal_output&gt;Positive&lt;/ideal_output&gt;\n\n&lt;sample_input&gt;Oh great, another flight delay. Just what I needed!&lt;/sample_input&gt;\n&lt;ideal_output&gt;Negative&lt;/ideal_output&gt;</code></pre><h4>When to use examples</h4><ul><li>Corner cases and edge scenarios, like sarcasm.</li><li>Complex output formats, such as a specific JSON structure.</li><li>The exact style or tone you want.</li><li>Ambiguous inputs.</li></ul><p>Use multi-shot when you need to cover several different scenarios.</p><h4>Good habits</h4><ul><li>Wrap examples in XML tags so Claude can see which part is input and which is output.</li><li>Pick examples from your prompt evaluations: the outputs that got the highest score show what \"perfect\" looks like.</li><li>After an example, add a sentence explaining <em>why</em> that output is good, so Claude learns the reasoning, not just the format.</li><li>Include examples for your most common failure cases.</li></ul>",
          keyPoints: [
            "One-shot = one example; multi-shot = several examples.",
            "Examples are best for corner cases, complex formats and tone.",
            "Wrap examples in XML tags such as sample_input and ideal_output.",
            "Take examples from your highest-scoring eval outputs and say why they are good."
          ]
        },
        {
          title: "Exercise on prompting",
          source: "29-exercise-on-prompting.md",
          html: "<p>Task: improve a prompt that takes a passage from a scholarly article (the <code>content</code> input) and extracts all its topics into a <strong>JSON array of strings</strong>. The weak starter prompt scored about 2.8.</p><h4>How the solution improved it</h4><ol><li><strong>Read the report first.</strong> The grader's reasoning showed a common problem: the output was not a JSON array of strings.</li><li><strong>Clear and direct first line.</strong> 'Extract key topics mentioned from a passage of text from a scholarly journal into a JSON array of strings.' The score jumped to about 9.5.</li><li><strong>XML tags.</strong> Wrap the passage in <code>&lt;text&gt;</code> tags. The name matches the word 'text' used in the first line, linking instruction and data.</li><li><strong>Specific steps.</strong> Examine the text closely, identify each topic, add each to a JSON array, respond with only the array and no other commentary.</li></ol><p>The final score stayed around 9.5, giving a strong, trustworthy prompt. Examples (one-shot or multi-shot) could also be added if needed.</p><h4>Takeaway</h4><p>Always look at <em>why</em> outputs fail before changing the prompt. Then apply the technique that fixes that exact failure.</p>",
          keyPoints: [
            "Read the eval report to find the most common failure.",
            "A clear, direct first line fixed the biggest problem.",
            "Tag names can match words used in the instructions.",
            "Steps plus 'no other commentary' make output format reliable."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your sentiment classifier keeps labelling sarcastic complaints as positive. Which change fits the 'providing examples' technique best?",
            options: ["Raise the temperature so Claude thinks more creatively", "Add a sarcastic sample input with its ideal output labelled Negative", "Shorten the prompt to one sentence", "Ask Claude to answer in JSON"],
            answer: [1],
            explanation: "Examples are especially useful for corner cases. Showing a sarcastic input paired with the correct label teaches Claude how to handle it.",
            source: "28-providing-examples.md"
          },
          {
            type: "single",
            q: "What is the difference between one-shot and multi-shot prompting?",
            options: ["One-shot sends one request; multi-shot sends several requests in parallel", "One-shot uses no system prompt; multi-shot uses one", "One-shot gives one example in the prompt; multi-shot gives several examples", "One-shot is for images; multi-shot is for text"],
            answer: [2],
            explanation: "The names count the examples inside the prompt. Multi-shot is useful when you need to cover several different scenarios.",
            source: "28-providing-examples.md"
          },
          {
            type: "multi",
            q: "Which are good habits when adding examples to a prompt? (Select all that apply.)",
            options: ["Wrap each example in XML tags such as sample_input and ideal_output", "Use high-scoring outputs from your evaluations as examples", "Explain why the example output is considered good", "Choose random outputs so Claude sees average quality"],
            answer: [0, 1, 2],
            explanation: "Tags make the parts clear, top-scoring eval outputs show what ideal looks like, and a short explanation teaches the reasoning. Average outputs teach the wrong target.",
            source: "28-providing-examples.md"
          },
          {
            type: "single",
            q: "Which first line best follows the 'clear and direct' advice?",
            options: ["What do you think an athlete like this might want to eat?", "Generate a one-day meal plan for an athlete that meets their dietary restrictions.", "I was wondering about food for sports people.", "Meal plans are interesting. Can you help?"],
            answer: [1],
            explanation: "It starts with an action verb and states the task and its limits. The others are questions or vague statements.",
            source: "25-being-clear-and-direct.md"
          },
          {
            type: "single",
            q: "You ask Claude why a sales team's results dropped, and it only discusses one possible cause. What technique fits best?",
            options: ["Raise the temperature", "Remove all guidelines", "Wrap the question in XML tags", "Add process steps that make Claude examine several factors before concluding"],
            answer: [3],
            explanation: "Process steps are recommended for troubleshooting and decisions where Claude should look at several angles, such as market, individuals and customer feedback.",
            source: "26-being-specific.md"
          },
          {
            type: "multi",
            q: "Which of these are output quality guidelines (not process steps)? (Select all that apply.)",
            options: ["Keep the story under 1,000 words", "Include at least one supporting character", "First brainstorm three talents, then pick the most interesting", "List all portion sizes in grams"],
            answer: [0, 1, 3],
            explanation: "Length, required elements and units describe qualities of the output. 'Brainstorm then pick' is a step Claude follows while working.",
            source: "26-being-specific.md"
          },
          {
            type: "single",
            q: "You include 20 pages of sales records in a prompt. Which tag choice follows the course advice?",
            options: ["No tags; Claude will work it out", "Wrap the records in a tag named data", "Wrap the records in a tag named sales_records", "Put the records in the system prompt with no tags"],
            answer: [2],
            explanation: "XML tags make boundaries clear, and descriptive names like sales_records are better than generic names like data.",
            source: "27-structure-with-xml-tags.md"
          },
          {
            type: "single",
            q: "Your evaluation run keeps failing with rate limit errors. What should you change first?",
            options: ["Lower max_concurrent_tasks", "Add more test cases", "Use a longer prompt", "Remove the extra_criteria"],
            answer: [0],
            explanation: "max_concurrent_tasks controls how many requests run at once. The course suggests starting low, around 3, to avoid rate limits.",
            source: "24-prompt-engineering.md"
          },
          {
            type: "single",
            q: "In the topic-extraction exercise, the report shows outputs are not JSON arrays. What did the solution do first?",
            options: ["Added a long multishot example", "Rewrote the first line to clearly ask for topics in a JSON array of strings", "Raised max_tokens", "Changed the grader's criteria"],
            answer: [1],
            explanation: "A clear and direct first line fixed the main failure and raised the score from about 2.8 to about 9.5.",
            source: "29-exercise-on-prompting.md"
          },
          {
            type: "single",
            q: "Your first naive prompt scores 2.3 out of 10 in the evaluator. What is the right way to see this?",
            options: ["The evaluator is broken and must be replaced", "The task is impossible for Claude", "It is a normal baseline; improve the prompt and measure again", "You should increase the dataset to 1,000 cases first"],
            answer: [2],
            explanation: "The lesson says a low first score is typical. It is the baseline you measure improvements against.",
            source: "24-prompt-engineering.md"
          }
        ]
      }
    },
    {
      id: "tool-use-basics",
      title: "Tool Use Basics",
      lessons: [
        {
          title: "Introducing tool use",
          source: "31-introducing-tool-use.md",
          html: "<p>By default Claude only knows what it learned in training. It cannot see current events, live data or your systems. Ask 'What's the weather in San Francisco?' and it must say it has no up-to-date weather information.</p><p><strong>Tools</strong> fix this. They give Claude a structured way to ask your application for fresh information.</p><h4>The tool use flow</h4><ol><li><strong>Initial request</strong>: you send the question plus instructions on how Claude can ask for extra data.</li><li><strong>Tool request</strong>: Claude decides it needs more data and asks for it, with specific details (for example the location).</li><li><strong>Data retrieval</strong>: <em>your server</em> runs code to get the data, for example by calling a weather API.</li><li><strong>Final response</strong>: you send the data back, and Claude writes an answer using the question and the new data.</li></ol><h4>Benefits</h4><ul><li>Real-time information not in the training data.</li><li>Connections to databases, APIs and other services.</li><li>Answers based on the latest data.</li><li>Structured requests: Claude states exactly what it needs.</li></ul>",
          keyPoints: [
            "Without tools, Claude only has its training data.",
            "Claude requests data; your code actually fetches it.",
            "Flow: request with tools, tool request, your code runs, send result, final answer.",
            "Tools connect Claude to live data and external systems."
          ]
        },
        {
          title: "Project overview",
          source: "32-project-overview.md",
          html: "<p>The tool use project teaches Claude to set <strong>reminders</strong>. The goal: a user says 'Set a reminder for my doctor's appointment. It's a week from Thursday' and Claude replies that it will remind them.</p><h4>Why this is harder than it looks</h4><ul><li><strong>Limited time awareness</strong>: Claude may know the current date but not the exact time.</li><li><strong>Date maths</strong>: Claude does not always add durations to dates correctly, especially far into the future.</li><li><strong>No reminder ability</strong>: Claude has no built-in way to set a reminder.</li></ul><h4>Three tools</h4><ol><li>Get the current date and time.</li><li>Add a duration to a date and time.</li><li>Set a reminder.</li></ol><p>The tools are built one at a time, starting with the simplest, so you learn how tool calling works before the complex parts.</p><p><strong>Key principle:</strong> when the model has a limitation, extend it with a tool instead of trying to work around the limitation inside the prompt.</p>",
          keyPoints: [
            "The project builds a reminder assistant with three tools.",
            "Tools cover exact time, reliable date maths, and setting reminders.",
            "Fix model limits with tools rather than prompt workarounds."
          ]
        },
        {
          title: "Tool functions",
          source: "33-tool-functions.md",
          html: "<p>A <strong>tool function</strong> is a normal Python function that your code runs when Claude asks for it. For example, if a user asks 'What time is it?', Claude can ask for your date/time tool.</p><h4>Best practices</h4><ul><li><strong>Descriptive names</strong> for the function and its parameters.</li><li><strong>Validate inputs</strong>: check that required values are not empty or invalid, and raise an error if they are.</li><li><strong>Meaningful error messages</strong>: Claude can see the error and may retry with corrected arguments.</li></ul><h4>First tool</h4><pre><code>def get_current_datetime(date_format=\"%Y-%m-%d %H:%M:%S\"):\n    if not date_format:\n        raise ValueError(\"date_format cannot be empty\")\n    return datetime.now().strftime(date_format)</code></pre><p>Calling it with no argument returns something like <code>2024-01-15 14:30:25</code>. Calling <code>get_current_datetime(\"%H:%M\")</code> returns just hour and minute.</p><p>An empty format is unlikely, but the check shows the pattern: validate and give a clear error Claude can learn from.</p><p>Next step: describe the function to Claude with a JSON schema.</p>",
          keyPoints: [
            "Tool functions are plain functions your code runs on Claude's request.",
            "Use clear names for functions and parameters.",
            "Validate inputs and raise clear errors.",
            "Claude sees error messages and may retry with better input."
          ]
        },
        {
          title: "Tool schemas",
          source: "34-tool-schemas.md",
          html: "<p>Claude needs a description of each tool. This is the <strong>tool schema</strong>. It uses JSON Schema, a general data validation standard that existed long before AI tool calling.</p><h4>Three parts</h4><ul><li><strong>name</strong>: clear and descriptive, e.g. <code>get_weather</code>.</li><li><strong>description</strong>: what the tool does, when to use it, and what it returns. Aim for 3 to 4 sentences.</li><li><strong>input_schema</strong>: the JSON schema for the arguments, with a description for each one.</li></ul><pre><code>get_current_datetime_schema = {\n    \"name\": \"get_current_datetime\",\n    \"description\": \"Returns the current date and time formatted according to the specified format\",\n    \"input_schema\": {\n        \"type\": \"object\",\n        \"properties\": {\n            \"date_format\": {\"type\": \"string\", \"description\": \"...strftime format...\",\n                            \"default\": \"%Y-%m-%d %H:%M:%S\"}\n        },\n        \"required\": []\n    }\n}</code></pre><h4>The easy way</h4><p>Ask Claude to write the schema. Paste the function, attach Anthropic's tool use documentation, and ask for a valid JSON schema for tool calling that follows the documented best practices.</p><h4>Tips</h4><ul><li>Name schemas <code>function_name_schema</code> so they are easy to match.</li><li>Optionally wrap the schema in <code>ToolParam</code> from <code>anthropic.types</code> for better type checking.</li></ul>",
          keyPoints: [
            "A tool schema has a name, a description and an input_schema.",
            "Good descriptions say what, when, and what is returned.",
            "Claude can generate schemas for you from your function and the docs.",
            "Use the function_name_schema naming pattern."
          ]
        },
        {
          title: "Handling message blocks",
          source: "35-handling-message-blocks.md",
          html: "<p>To let Claude use tools, pass a list of schemas in the <code>tools</code> argument:</p><pre><code>response = client.messages.create(\n    model=model, max_tokens=1000, messages=messages,\n    tools=[get_current_datetime_schema])</code></pre><h4>Multi-block messages</h4><p>When Claude decides to use a tool, its assistant message has <strong>several blocks</strong> in <code>content</code>:</p><ul><li>A <strong>text block</strong>: readable text such as 'Let me find that information for you'.</li><li>A <strong>tool use block</strong>: an <code>id</code>, the tool <code>name</code>, the <code>input</code> arguments as a dictionary, and type <code>tool_use</code>.</li></ul><h4>Keep the whole message</h4><p>Claude stores no history, so you must save the assistant message yourself, <strong>with all its blocks</strong>:</p><pre><code>messages.append({\"role\": \"assistant\", \"content\": response.content})</code></pre><p>If you save only the text, the tool use block is lost and the next request will not make sense.</p><h4>Full flow</h4><ol><li>Send the user message with tool schemas.</li><li>Receive text + tool use blocks.</li><li>Run the real function.</li><li>Send the tool result plus the full history.</li><li>Receive the final answer.</li></ol><p>The old helpers that only handle plain text must be updated to handle block lists.</p>",
          keyPoints: [
            "Pass tool schemas in the tools argument.",
            "A tool-using reply contains text blocks and tool_use blocks.",
            "A tool_use block has an id, a name and an input dictionary.",
            "Append response.content (all blocks) to the history, not just the text."
          ]
        },
        {
          title: "Sending tool results",
          source: "36-sending-tool-results.md",
          html: "<p>After Claude asks for a tool, run it and send the result back.</p><h4>Run the function</h4><pre><code>get_current_datetime(**response.content[1].input)</code></pre><p><code>input</code> is a dictionary; <code>**</code> unpacks it into keyword arguments.</p><h4>The tool result block</h4><p>Send it inside a <strong>user</strong> message. Its fields:</p><ul><li><code>tool_use_id</code>: must match the <code>id</code> of the tool use block it answers.</li><li><code>content</code>: the tool's output as a string.</li><li><code>is_error</code>: True if something went wrong.</li></ul><pre><code>messages.append({\"role\": \"user\", \"content\": [{\n    \"type\": \"tool_result\",\n    \"tool_use_id\": response.content[1].id,\n    \"content\": \"15:04:22\",\n    \"is_error\": False}]})</code></pre><h4>Multiple tool calls</h4><p>Claude may ask for several tools in one reply (e.g. 'What's 10 + 10 and 30 + 30?'). Each request has its own id. Matching ids tells Claude which result belongs to which request.</p><h4>The follow-up request</h4><p>The history now holds: the user question, the assistant tool use message, and the user tool result message. Send it <strong>with the tools list again</strong>, even if you do not expect another tool call. Claude needs the schemas to understand the tool references in the history.</p>",
          keyPoints: [
            "Unpack Claude's input dictionary into your function with **.",
            "Tool results go in a user message as tool_result blocks.",
            "tool_use_id must match the id of the tool_use block.",
            "Always include the tools list in follow-up requests."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A user asks for today's weather. Claude replies with a request for weather data for 'San Francisco'. Who actually calls the weather API?",
            options: ["Claude calls it directly over the internet", "Anthropic's servers call it automatically", "Nobody; Claude guesses the weather", "Your server runs code that fetches the data and sends it back"],
            answer: [3],
            explanation: "In tool use, Claude only requests data. Your server runs the code and returns the result so Claude can answer.",
            source: "31-introducing-tool-use.md"
          },
          {
            type: "multi",
            q: "Why does the reminder project need custom tools? (Select all that apply.)",
            options: ["Claude may know the date but not the exact time", "Claude is not always reliable at adding many days to a date", "Claude has no built-in way to set a reminder", "Claude cannot read a phrase like 'a week from Thursday'"],
            answer: [0, 1, 2],
            explanation: "The lesson lists three gaps: time awareness, date maths and reminder ability. Understanding the phrase is not the problem.",
            source: "32-project-overview.md"
          },
          {
            type: "single",
            q: "Why should a tool function raise a clear error such as 'Location cannot be empty'?",
            options: ["Claude can see the error and may retry the call with corrected arguments", "Errors make the API respond faster", "The error is shown to the end user instead of Claude", "It stops Claude from ever calling the tool again"],
            answer: [0],
            explanation: "Claude sees error messages and can learn from them, for example by calling the tool again with a proper value.",
            source: "33-tool-functions.md"
          },
          {
            type: "single",
            q: "In a tool specification, which field holds the JSON schema that describes the function's arguments?",
            options: ["name", "description", "input_schema", "tool_use_id"],
            answer: [2],
            explanation: "input_schema describes the arguments. name and description identify the tool and explain when to use it.",
            source: "34-tool-schemas.md"
          },
          {
            type: "single",
            q: "After a tool-using reply, a developer saves only response.content[0].text into the history as the assistant message. What goes wrong?",
            options: ["Nothing; the text is all Claude needs", "The tool_use block is lost, so the history no longer matches the tool result", "Claude will answer in a different language", "The request will use more tokens than before"],
            answer: [1],
            explanation: "You must keep the whole content list, including the tool_use block. Otherwise the tool result you send next refers to a request that is missing.",
            source: "35-handling-message-blocks.md"
          },
          {
            type: "single",
            q: "Which statement about a tool_result block is correct?",
            options: ["It is sent in an assistant message", "Its tool_use_id can be any unique string you choose", "It is sent in a user message, and its tool_use_id matches the id of the tool_use block", "It must contain a Python dictionary, not a string"],
            answer: [2],
            explanation: "Tool results go in a user message, and tool_use_id must match the request's id. The content is the tool's output serialized as a string.",
            source: "36-sending-tool-results.md"
          },
          {
            type: "single",
            q: "You send the tool result back but leave out the tools argument, since you expect no more tool calls. What does the course say?",
            options: ["That is correct; tools are only needed in the first request", "It is fine if you also set a system prompt", "You must switch to streaming instead", "Include the tool schemas anyway; Claude needs them to understand the tool references in the history"],
            answer: [3],
            explanation: "The lesson says to still include the tool schema in the follow-up request so Claude understands the earlier tool blocks.",
            source: "36-sending-tool-results.md"
          }
        ]
      }
    },
    {
      id: "multi-turn-and-built-in-tools",
      title: "Multi-Turn Tool Use and Built-in Tools",
      lessons: [
        {
          title: "Multi-turn conversations with tools",
          source: "37-multi-turn-conversations-with-tools.md",
          html: "<p>Some questions need several tools in a row. For 'What day is 103 days from today?' Claude first asks for <code>get_current_datetime</code>, gets the result, then asks for <code>add_duration_to_datetime</code>, and only then answers. Your app must handle this automatically with a <strong>loop</strong>.</p><pre><code>def run_conversation(messages):\n    while True:\n        response = chat(messages)\n        add_assistant_message(messages, response)\n        # if response is not asking for a tool: break\n        tool_result_blocks = run_tools(response)\n        add_user_message(messages, tool_result_blocks)\n    return messages</code></pre><h4>Refactor the helpers first</h4><ul><li><code>add_user_message</code> / <code>add_assistant_message</code> now accept a string, a list of blocks, or a full <code>Message</code> object (they use <code>message.content</code> when given a Message).</li><li><code>chat</code> accepts a <code>tools</code> argument and returns the <strong>whole message</strong>, not only text, so no blocks are lost.</li><li>A new <code>text_from_message</code> helper joins all text blocks for display:</li></ul><pre><code>def text_from_message(message):\n    return \"\\n\".join(\n        [b.text for b in message.content if b.type == \"text\"])</code></pre>",
          keyPoints: [
            "One question may need several tool calls in sequence.",
            "Use a loop that runs until Claude stops asking for tools.",
            "chat should return the full message so tool blocks are kept.",
            "text_from_message extracts readable text from multi-block messages."
          ]
        },
        {
          title: "Implementing multiple turns",
          source: "38-implementing-multiple-turns.md",
          html: "<h4>When to stop the loop</h4><p>Check the response's <code>stop_reason</code>. If Claude wants a tool, it is <code>\"tool_use\"</code>. Anything else means Claude has a final answer.</p><pre><code>if response.stop_reason != \"tool_use\":\n    break</code></pre><h4>Running every tool request</h4><p>One reply can contain several tool use blocks. <code>run_tools</code> filters for them and builds one result block for each, with a matching <code>tool_use_id</code>:</p><pre><code>try:\n    output = run_tool(req.name, req.input)\n    block = {\"type\": \"tool_result\", \"tool_use_id\": req.id,\n             \"content\": json.dumps(output), \"is_error\": False}\nexcept Exception as e:\n    block = {\"type\": \"tool_result\", \"tool_use_id\": req.id,\n             \"content\": f\"Error: {e}\", \"is_error\": True}</code></pre><p>Even when a tool fails, you still send a result block, marked <code>is_error: True</code>, so Claude knows what happened.</p><h4>Routing by name</h4><pre><code>def run_tool(tool_name, tool_input):\n    if tool_name == \"get_current_datetime\":\n        return get_current_datetime(**tool_input)\n    elif tool_name == \"another_tool\":\n        return another_tool(**tool_input)</code></pre><p>The loop: send the message with tools, run every requested tool, send results as a user message, repeat until Claude gives a final answer.</p>",
          keyPoints: [
            "stop_reason == \"tool_use\" means Claude wants a tool; otherwise stop the loop.",
            "Answer every tool_use block with a tool_result block.",
            "On failure, send a result with is_error True and the error text.",
            "A run_tool router maps tool names to functions."
          ]
        },
        {
          title: "Using multiple tools",
          source: "39-using-multiple-tools.md",
          html: "<p>Once the loop and router exist, adding tools is easy. The reminder project adds <code>add_duration_to_datetime</code> and <code>set_reminder</code> next to <code>get_current_datetime</code>.</p><h4>Two changes</h4><pre><code># 1. Tell Claude about all tools\nresponse = chat(messages, tools=[\n    get_current_datetime_schema,\n    add_duration_to_datetime_schema,\n    set_reminder_schema])\n\n# 2. Route the new names\nelif tool_name == \"add_duration_to_datetime\":\n    return add_duration_to_datetime(**tool_input)\nelif tool_name == \"set_reminder\":\n    return set_reminder(**tool_input)</code></pre><h4>Test</h4><p>'Set a reminder for my doctors appointment. Its 177 days after Jan 1st, 2050.' Claude first calculates the date with <code>add_duration_to_datetime</code> (June 27, 2050), then calls <code>set_reminder</code>. The history shows user messages, assistant messages with text plus tool use blocks, and tool result messages.</p><h4>The pattern for any new tool</h4><ol><li>Write the tool function.</li><li>Write its schema.</li><li>Add the schema to the tools list in <code>run_conversation</code>.</li><li>Add a case for it in <code>run_tool</code>.</li></ol><p>The core loop does not change.</p>",
          keyPoints: [
            "Adding a tool = function + schema + tools list entry + run_tool case.",
            "The conversation loop stays the same as you add tools.",
            "Claude can chain tools, e.g. compute a date, then set a reminder."
          ]
        },
        {
          title: "Fine grained tool calling",
          source: "40-fine-grained-tool-calling.md",
          html: "<p>You can stream tool use too. Besides text deltas, you receive <code>InputJsonEvent</code> events with:</p><ul><li><code>partial_json</code>: a chunk of the tool arguments.</li><li><code>snapshot</code>: all the JSON received so far.</li></ul><h4>Why there are pauses</h4><p>By default the API <strong>buffers and validates</strong>. It waits until a complete <em>top-level</em> key-value pair is ready, checks it against your schema, then sends those chunks together. So you see a delay, then a burst.</p><h4>Fine-grained tool calling</h4><p>Turning it on (the course passes <code>fine_grained=True</code> through its helper) does one main thing: it <strong>disables JSON validation on the API side</strong>. You get chunks as soon as Claude writes them, with no buffering between top-level keys.</p><p><strong>Cost:</strong> your code must handle invalid JSON. For example Claude might write <code>\"word_count\": undefined</code>.</p><pre><code>try:\n    args = json.loads(chunk.snapshot)\nexcept json.JSONDecodeError:\n    print(\"Received invalid JSON, continuing...\")</code></pre><h4>When to use it</h4><ul><li>You want to show live progress of tool arguments.</li><li>You want to start processing partial results early.</li><li>Buffering delays hurt the user experience.</li><li>You are ready to write robust JSON error handling.</li></ul><p>For most apps, the default (with validation) is fine.</p>",
          keyPoints: [
            "Tool argument chunks arrive as InputJsonEvent with partial_json and snapshot.",
            "By default the API buffers until a top-level key-value pair is valid.",
            "Fine-grained tool calling turns off that validation for faster chunks.",
            "With it on, your code must handle invalid JSON."
          ]
        },
        {
          title: "The text edit tool",
          source: "41-the-text-edit-tool.md",
          html: "<p>Claude has a built-in <strong>text editor tool</strong>. It lets Claude work with files and directories like a normal text editor:</p><ul><li>View a file or directory.</li><li>View a range of lines.</li><li>Replace text in a file.</li><li>Create new files.</li><li>Insert text at a line.</li><li>Undo recent edits.</li></ul><h4>What is built in, and what is not</h4><p>The <strong>schema</strong> is built into Claude. You only send a small stub with a <code>type</code> (a dated version string that depends on the model) and a <code>name</code>. Claude expands it into the full tool spec.</p><p>But the <strong>implementation is yours</strong>. Claude only asks for file operations. Your code must actually read files, create files, replace text and so on. The version string for each model is listed in Anthropic's text editor tool documentation.</p><h4>Example</h4><p>'Open the ./main.py file and write out a function to calculate pi to the 5th digit. Then create a ./test.py file to test your implementation.' Claude views <code>main.py</code>, replaces its contents with the new function, and creates <code>test.py</code> with tests.</p><h4>Why use it</h4><p>It lets you build file-editing features into your own apps, even where no AI code editor exists, with full control over how Claude touches your file system.</p>",
          keyPoints: [
            "The text editor tool can view, create, replace, insert and undo.",
            "You send a small schema stub; Claude knows the full schema.",
            "You must write the code that performs each file operation.",
            "The stub's type string depends on the model version."
          ]
        },
        {
          title: "The web search tool",
          source: "42-the-web-search-tool.md",
          html: "<p>Claude also has a built-in <strong>web search tool</strong>. Unlike other tools, <strong>Claude runs the whole search itself</strong>; you only provide a small schema. Your organization must first enable web search in the Console settings.</p><pre><code>web_search_schema = {\n    \"type\": \"web_search_20250305\",\n    \"name\": \"web_search\",\n    \"max_uses\": 5\n}</code></pre><p><code>max_uses</code> limits how many searches Claude may run. One search returns several results, but Claude may decide to search again.</p><h4>Response blocks</h4><ul><li><strong>Text blocks</strong>: Claude's explanation and answer.</li><li><strong>ServerToolUseBlock</strong>: the exact query Claude used.</li><li><strong>WebSearchToolResultBlock</strong> and <strong>WebSearchResultBlock</strong>: the results, with titles and URLs.</li><li><strong>Citations</strong>: the source text that supports Claude's statements.</li></ul><p>In a UI, show text normally, list sources at the top, and show citations inline with domain, page title, URL and quoted text.</p><h4>Restricting domains</h4><p>Add <code>\"allowed_domains\": [\"nih.gov\"]</code> to search only trusted sites, for example evidence-based medical sources instead of random blogs.</p><p>Good uses: current events, specialized information, fact-checking, research.</p>",
          keyPoints: [
            "Web search is executed by Claude; you only add a schema.",
            "Your organization must enable it in the Console first.",
            "max_uses caps the number of searches.",
            "allowed_domains restricts results to chosen sites.",
            "Responses include the query, results and citations."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "In your conversation loop, how do you know Claude wants another tool call?",
            options: ["response.stop_reason is \"tool_use\"", "response.content has more than one block", "The text contains the word 'tool'", "max_tokens was reached"],
            answer: [0],
            explanation: "Claude sets stop_reason to \"tool_use\" when it wants a tool. Any other stop reason means it has a final answer.",
            source: "38-implementing-multiple-turns.md"
          },
          {
            type: "single",
            q: "One of the tools Claude requested raises an exception. What should run_tools do?",
            options: ["Skip that tool and send nothing for it", "Send a tool_result for that id with the error text and is_error set to True", "Stop the whole conversation and return an empty answer", "Retry the tool forever until it works"],
            answer: [1],
            explanation: "Every tool_use block needs a matching tool_result. On failure you send the error message with is_error True so Claude can react.",
            source: "38-implementing-multiple-turns.md"
          },
          {
            type: "single",
            q: "Why does run_conversation need a while loop instead of a single follow-up request?",
            options: ["The API forces at least three requests per question", "Streaming only works inside a loop", "The loop is needed to keep the API key valid", "Claude may need several tools one after another, e.g. get the date and then add days to it"],
            answer: [3],
            explanation: "For questions like '103 days from today', Claude first gets the date, then calls the add-duration tool. The loop keeps going until no more tools are requested.",
            source: "37-multi-turn-conversations-with-tools.md"
          },
          {
            type: "multi",
            q: "With the loop and router already built, what must you do to add a new tool? (Select all that apply.)",
            options: ["Write the tool function", "Write the tool's schema", "Add the schema to the tools list and a case in run_tool", "Rewrite the while loop in run_conversation"],
            answer: [0, 1, 2],
            explanation: "The pattern is function, schema, tools list entry and router case. The conversation loop does not change.",
            source: "39-using-multiple-tools.md"
          },
          {
            type: "single",
            q: "What is the main effect of turning on fine-grained tool calling?",
            options: ["Claude uses fewer tokens", "Claude can call more tools per request", "Tool results are cached for one hour", "The API stops validating tool-argument JSON, so chunks arrive sooner but may be invalid"],
            answer: [3],
            explanation: "Fine-grained tool calling disables API-side JSON validation. You get faster chunks but must handle invalid JSON yourself.",
            source: "40-fine-grained-tool-calling.md"
          },
          {
            type: "single",
            q: "With normal tool streaming you notice a pause, then a burst of argument text. Why?",
            options: ["Your network is slow", "The API buffers chunks until a complete top-level key-value pair is ready and validated", "Claude is running a web search in between", "The temperature is set too low"],
            answer: [1],
            explanation: "By default the API holds chunks until a full top-level key-value pair can be validated against your schema, then sends them together.",
            source: "40-fine-grained-tool-calling.md"
          },
          {
            type: "single",
            q: "You add the text editor tool stub to your request. Claude asks to create test.py, but nothing appears on disk. Why?",
            options: ["The text editor tool only reads files", "The stub's name must be test.py", "Claude knows the schema, but your code must implement the file operations", "Files can only be created with the web search tool"],
            answer: [2],
            explanation: "The schema is built into Claude, but you must write the code that actually creates, reads and edits files.",
            source: "41-the-text-edit-tool.md"
          },
          {
            type: "single",
            q: "You want health answers to use only results from nih.gov. What do you add to the web search schema?",
            options: ["\"allowed_domains\": [\"nih.gov\"]", "\"max_uses\": 1", "A system prompt saying 'trust nih.gov'", "A tool_result block with the domain"],
            answer: [0],
            explanation: "allowed_domains limits searches to the listed domains. max_uses only limits how many searches run.",
            source: "42-the-web-search-tool.md"
          }
        ]
      }
    },
    {
      id: "rag",
      title: "Retrieval Augmented Generation (RAG)",
      lessons: [
        {
          title: "Introducing Retrieval Augmented Generation",
          source: "44-introducing-retrieval-augmented-generation.md",
          html: "<p>Imagine an 800-page financial report and the question 'What risk factors does this company have?'. How do you get the right information to Claude?</p><h4>Option 1: put everything in the prompt</h4><p>Extract all the text and add it to the prompt with the question. Problems:</p><ul><li>There is a hard limit on prompt length.</li><li>Claude becomes less effective with very long prompts.</li><li>Bigger prompts cost more and take longer.</li></ul><h4>Option 2: RAG</h4><p><strong>Retrieval Augmented Generation</strong> splits the document into <strong>chunks</strong> ahead of time. When a question arrives, you find the most relevant chunks (for example the 'Risk Factors' section) and put only those in the prompt.</p><h4>Benefits</h4><ul><li>Claude focuses on relevant content only.</li><li>Scales to very large documents and to many documents.</li><li>Smaller prompts are cheaper and faster.</li></ul><h4>Challenges</h4><ul><li>You need a preprocessing step to chunk documents.</li><li>You need a search method to find 'relevant' chunks.</li><li>A chunk may miss context Claude needs.</li><li>There are many ways to chunk; you must choose.</li></ul><p>RAG trades simplicity for scale and efficiency. Decide if the benefits are worth the extra work for your app.</p>",
          keyPoints: [
            "Putting a whole large document in a prompt hits limits and costs more.",
            "RAG chunks documents and inserts only the relevant chunks.",
            "RAG scales to huge or many documents and keeps prompts small.",
            "RAG adds work: chunking, search, and possible missing context."
          ]
        },
        {
          title: "Text chunking strategies",
          source: "45-text-chunking-strategies.md",
          html: "<p>How you chunk text strongly affects RAG quality. Bad chunks can put the wrong context in the prompt. Example: a question about software 'bugs' might pull a medical research section that uses the word 'bug' in another sense.</p><h4>Size-based</h4><p>Split text into pieces of equal length. Simple and works on any content, including code. Downsides: words and sentences get cut, and headers can be separated from their content. Fix this with <strong>overlap</strong>: each chunk repeats some characters from its neighbours.</p><h4>Structure-based</h4><p>Split on the document's own structure, such as Markdown headers (<code>re.split(r\"\\n## \", text)</code>). Gives the cleanest chunks, but only when you can rely on the format.</p><h4>Semantic-based</h4><p>Split into sentences, then group related sentences using natural language processing. Most relevant chunks, but expensive and complex.</p><h4>Sentence-based</h4><p>Split into sentences with a regular expression, then group a few sentences per chunk, optionally with overlap. A practical middle ground.</p><h4>Choosing</h4><ul><li><strong>Structure-based</strong>: when you control the formatting (e.g. internal reports).</li><li><strong>Sentence-based</strong>: good for most text.</li><li><strong>Size-based with overlap</strong>: the reliable fallback, common in production.</li></ul><p>There is no single best strategy; it depends on your documents.</p>",
          keyPoints: [
            "Chunking quality directly affects answer quality.",
            "Size-based chunking is simple; overlap keeps context across boundaries.",
            "Structure-based is cleanest but needs a known format.",
            "Semantic chunking is most relevant but expensive; sentence-based is a middle ground."
          ]
        },
        {
          title: "Text embeddings",
          source: "46-text-embeddings.md",
          html: "<p>After chunking, you must find which chunks relate to the user's question. The usual method is <strong>semantic search</strong>, which compares meaning rather than exact words. It uses <strong>text embeddings</strong>.</p><h4>What an embedding is</h4><ul><li>You feed text into an <strong>embedding model</strong>.</li><li>It returns a long list of numbers, each between -1 and +1.</li><li>The numbers represent qualities or features of the text.</li></ul><p>It helps to imagine that one number means 'how happy is this text' and another 'how much is it about oceans'. But that is only an illustration. <strong>We do not know exactly what each number means</strong>; the model learns this during training.</p><h4>Getting embeddings</h4><p>Anthropic does not currently provide embedding generation. The course recommends <strong>VoyageAI</strong>. You need a separate account and API key (stored as <code>VOYAGE_API_KEY</code> in <code>.env</code>).</p><pre><code>import voyageai\nclient = voyageai.Client()\n\ndef generate_embedding(text, model=\"voyage-3-large\", input_type=\"query\"):\n    result = client.embed([text], model=model, input_type=input_type)\n    return result.embeddings[0]</code></pre><p>Creating embeddings is quick. The real work is comparing them to find the closest chunks.</p>",
          keyPoints: [
            "Semantic search compares meaning using embeddings.",
            "An embedding is a list of numbers between -1 and +1.",
            "The meaning of each individual number is not directly known.",
            "The course uses VoyageAI because Anthropic does not provide embeddings."
          ]
        },
        {
          title: "The full RAG flow",
          source: "47-the-full-rag-flow.md",
          html: "<h4>Preprocessing (done ahead of time)</h4><ol><li><strong>Chunk</strong> the source text, e.g. a Medical Research section and a Software Engineering section.</li><li><strong>Embed</strong> each chunk. With an imaginary 2-number model (medical, software): medical chunk ~ [0.97, 0.34], software chunk ~ [0.30, 0.97]. The embedding API usually <strong>normalizes</strong> vectors to length 1.0.</li><li><strong>Store</strong> the embeddings in a <strong>vector database</strong>, built to store and search long lists of numbers.</li></ol><h4>At question time</h4><ol start=\"4\"><li>Embed the user's question with the <strong>same</strong> model. A software question might be ~ [0.1, 0.89].</li><li>Ask the vector database for the most similar stored embeddings.</li><li>Put the question and the best chunk(s) into a prompt for Claude.</li></ol><h4>Measuring similarity</h4><p><strong>Cosine similarity</strong> is the cosine of the angle between two vectors. It ranges from -1 to 1: close to 1 = very similar, 0 = unrelated, close to -1 = very different. In the example, the question scores 0.983 with the software chunk and 0.398 with the medical chunk.</p><p><strong>Cosine distance</strong> = 1 - cosine similarity. Here, values <strong>close to 0</strong> mean very similar; bigger values mean less similar. Many vector databases report distance.</p>",
          keyPoints: [
            "Preprocess: chunk, embed, store in a vector database.",
            "At query time: embed the question with the same model and search.",
            "Cosine similarity near 1 means similar.",
            "Cosine distance = 1 - similarity; near 0 means similar."
          ]
        },
        {
          title: "Implementing the RAG flow",
          source: "48-implementing-the-rag-flow.md",
          html: "<p>The implementation follows five steps:</p><ol><li>Chunk the text by section.</li><li>Generate embeddings for every chunk (the helper now accepts a list, so it can embed many at once).</li><li>Create a vector store and add each embedding.</li><li>Embed the user's question.</li><li>Search the store for the closest chunks.</li></ol><pre><code>chunks = chunk_by_section(text)\nembeddings = generate_embedding(chunks)\n\nstore = VectorIndex()\nfor embedding, chunk in zip(embeddings, chunks):\n    store.add_vector(embedding, {\"content\": chunk})\n\nuser_embedding = generate_embedding(\"What did the software engineering dept do last year?\")\nresults = store.search(user_embedding, 2)</code></pre><h4>Store the text, not only the numbers</h4><p>A search that returns only embedding numbers is useless. You need the original text to put into the prompt. So store the chunk text (or a reference to it) together with each embedding.</p><h4>Reading results</h4><p>The search returns documents with their cosine distances. In the example, the Software Engineering section had distance 0.71 and the Methodology section 0.72. <strong>Lower distance = more relevant</strong>, so Software Engineering wins.</p><p>This basic version works but can fail in some cases, which the next lessons improve.</p>",
          keyPoints: [
            "Five steps: chunk, embed, store, embed query, search.",
            "Store the original chunk text with each embedding.",
            "Search results come with distances; lower is more relevant.",
            "Basic semantic search works but has weak spots."
          ]
        },
        {
          title: "BM25 lexical search",
          source: "49-bm25-lexical-search.md",
          html: "<p>Semantic search finds related <em>meaning</em> but can miss <strong>exact terms</strong>. Searching for incident ID 'INC-2023-Q4-011' returned the right cybersecurity section, but also a financial section that never mentions the ID.</p><h4>Hybrid search</h4><p>Run <strong>semantic search</strong> (embeddings) and <strong>lexical search</strong> (classic text matching) side by side and merge the results.</p><h4>How BM25 works</h4><ol><li><strong>Tokenize</strong> the query into terms, e.g. ['a', 'INC-2023-Q4-011'].</li><li><strong>Count</strong> how often each term appears across all documents.</li><li><strong>Weight</strong> terms: rare terms get high importance; common words like 'a' get low importance.</li><li><strong>Rank</strong> documents that contain more of the high-weight terms higher.</li></ol><pre><code>store = BM25Index()\nfor chunk in chunks:\n    store.add_document({\"content\": chunk})\nresults = store.search(\"What happened with INC-2023-Q4-011?\", 3)</code></pre><p>Now the sections that really contain the ID rank first.</p><h4>Strengths</h4><p>BM25 is great for technical terms, IDs and exact phrases. Semantic search is great for meaning. Together they cover each other's weak spots.</p>",
          keyPoints: [
            "Semantic search can miss exact terms such as IDs.",
            "BM25 is a lexical search that weights rare terms highly.",
            "Common words get low weight in BM25.",
            "Hybrid search combines semantic and lexical results."
          ]
        },
        {
          title: "A Multi-Index RAG pipeline",
          source: "50-a-multi-index-rag-pipeline.md",
          html: "<p><code>VectorIndex</code> and <code>BM25Index</code> share the same API: <code>add_document()</code> and <code>search()</code>. So a <code>Retriever</code> class can wrap both: it sends each document and each query to every index, then merges the results.</p><h4>Reciprocal Rank Fusion (RRF)</h4><p>Each index scores differently, so you cannot just join the lists. RRF uses <strong>ranks</strong> instead:</p><pre><code>RRF_score(d) = sum over indexes of 1 / (k + rank_i(d))</code></pre><p>k is a constant (often 60; the example uses 1 for clarity).</p><table><tr><th>Section</th><th>Vector rank</th><th>BM25 rank</th><th>Score (k=1)</th></tr><tr><td>2</td><td>1</td><td>2</td><td>1/2 + 1/3 = 0.833</td></tr><tr><td>6</td><td>3</td><td>1</td><td>1/4 + 1/2 = 0.75</td></tr><tr><td>7</td><td>2</td><td>3</td><td>1/3 + 1/4 = 0.583</td></tr></table><p>Section 2 did well in both, so it ranks first.</p><h4>Result</h4><p>For the incident ID query, the hybrid retriever ranked Cybersecurity first and Software Engineering second, fixing the earlier problem where an unrelated financial section came second.</p><h4>Extensible design</h4><p>Any new index that implements the same <code>add_document()</code> and <code>search()</code> interface can be added to the Retriever and joins the fusion automatically.</p>",
          keyPoints: [
            "A Retriever wraps several indexes with the same interface.",
            "Reciprocal Rank Fusion merges results using ranks, not raw scores.",
            "Documents ranked well by several indexes rise to the top.",
            "New search methods plug in if they share the interface."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "multi",
            q: "Why is putting an entire 800-page document into one prompt a problem? (Select all that apply.)",
            options: ["There is a hard limit on prompt length", "Claude becomes less effective with very long prompts", "Larger prompts cost more and take longer", "Claude can only read one page per request"],
            answer: [0, 1, 2],
            explanation: "The course lists length limits, lower effectiveness, higher cost and more time. There is no one-page rule.",
            source: "44-introducing-retrieval-augmented-generation.md"
          },
          {
            type: "single",
            q: "You must chunk a mix of source code files and plain text with no reliable structure. Which strategy does the course call the reliable fallback?",
            options: ["Size-based chunking with overlap", "Structure-based chunking on Markdown headers", "Semantic chunking for every file", "No chunking; send whole files"],
            answer: [0],
            explanation: "Size-based chunking with overlap works with any content, including code, and is common in production. Structure-based needs a known format.",
            source: "45-text-chunking-strategies.md"
          },
          {
            type: "single",
            q: "When is structure-based chunking the best choice?",
            options: ["When documents are scanned images", "When you need the cheapest possible method", "When the text has no paragraphs", "When you control the document format, such as Markdown reports with headers"],
            answer: [3],
            explanation: "Structure-based chunking gives the cleanest chunks but only works when you can rely on the document's structure.",
            source: "45-text-chunking-strategies.md"
          },
          {
            type: "single",
            q: "Which statement about the numbers in a text embedding is correct?",
            options: ["Each number is a word count", "The first number always measures sentiment", "We do not know exactly what each number represents; the model learns it", "Each number is between 0 and 100"],
            answer: [2],
            explanation: "Ideas like 'one number means happiness' are only illustrations. The values range from -1 to +1 and their exact meaning is learned, not known.",
            source: "46-text-embeddings.md"
          },
          {
            type: "single",
            q: "A vector database returns cosine distances for three chunks: A = 0.05, B = 0.40, C = 0.90. Which chunk is most similar to the question?",
            options: ["C, because the biggest number wins", "A, because a distance near 0 means high similarity", "B, because it is in the middle", "They are equally similar"],
            answer: [1],
            explanation: "Cosine distance is 1 minus cosine similarity, so smaller distance means more similar. Bigger is better only for similarity, not distance.",
            source: "47-the-full-rag-flow.md"
          },
          {
            type: "single",
            q: "Why does the RAG implementation store {\"content\": chunk} together with each embedding?",
            options: ["So the search can return the actual text to put into the prompt", "Because the vector database cannot store numbers alone", "To make the embedding more accurate", "To avoid using cosine distance"],
            answer: [0],
            explanation: "Embedding numbers alone are not useful to Claude. You need the original chunk text (or a reference to it) to build the prompt.",
            source: "48-implementing-the-rag-flow.md"
          },
          {
            type: "single",
            q: "Users search for exact incident IDs like INC-2023-Q4-011, and semantic search returns related but wrong sections. What does the course add?",
            options: ["A higher temperature", "A bigger embedding model only", "Smaller chunks only", "A BM25 lexical index alongside semantic search"],
            answer: [3],
            explanation: "BM25 gives high weight to rare terms like IDs, so sections that really contain the ID rank higher. Combined with semantic search it forms a hybrid.",
            source: "49-bm25-lexical-search.md"
          },
          {
            type: "single",
            q: "Using RRF with k = 1, a section is ranked 1st by the vector index and 3rd by BM25. What is its RRF score?",
            options: ["0.583", "0.833", "0.75", "1.0"],
            answer: [2],
            explanation: "1/(1+1) + 1/(1+3) = 0.5 + 0.25 = 0.75. This matches Section 6 in the lesson, which had ranks 3 and 1.",
            source: "50-a-multi-index-rag-pipeline.md"
          }
        ]
      }
    },
    {
      id: "claude-features",
      title: "Features of Claude: Thinking, Vision, PDFs, Citations, Caching, Code Execution",
      lessons: [
        {
          title: "Extended thinking",
          source: "51-extended-thinking.md",
          html: "<p><strong>Extended thinking</strong> gives Claude time to reason before it answers, like scratch paper. The response then contains a <strong>thinking block</strong> (the reasoning) and a <strong>text block</strong> (the final answer).</p><h4>Trade-offs</h4><ul><li>Pros: better reasoning on complex tasks, higher accuracy on hard problems, visibility into the reasoning.</li><li>Cons: higher cost (you pay for thinking tokens), more latency, more complex response handling.</li></ul><h4>When to use it</h4><p>Let your <strong>evals</strong> decide. First optimize your prompt without thinking. If accuracy is still not good enough, then try extended thinking.</p><h4>Signatures and redacted thinking</h4><ul><li>Thinking blocks carry a cryptographic <strong>signature</strong>. It proves the thinking text was not modified, so developers cannot tamper with Claude's reasoning.</li><li>Sometimes you get a <strong>redacted thinking</strong> block: the reasoning was flagged by safety systems and is encrypted. You can still pass it back in later requests without losing context. A special test string can force a redacted block so you can check your app handles it.</li></ul><h4>Settings</h4><ul><li>The thinking budget is the maximum tokens for reasoning. Minimum: <strong>1024</strong>.</li><li><code>max_tokens</code> must be <strong>greater</strong> than the thinking budget.</li><li>Extended thinking is not compatible with some features, notably <strong>message prefilling</strong> and <strong>temperature</strong>.</li></ul>",
          keyPoints: [
            "Extended thinking adds a reasoning block before the answer.",
            "It costs more and adds latency; use it when evals show you need it.",
            "Budget minimum is 1024 tokens, and max_tokens must be larger than the budget.",
            "Signatures prevent tampering; redacted thinking must still be passed back.",
            "It does not work with prefilling or temperature."
          ]
        },
        {
          title: "Image support",
          source: "52-image-support.md",
          html: "<p>Claude can analyze images: describe them, compare several, count objects and more.</p><h4>Limits</h4><ul><li>Up to 100 images across all messages in one request.</li><li>Max 5MB per image.</li><li>One image: max 8000px height/width. Several images: max 2000px.</li><li>Send as base64 data or as a URL.</li><li>Token cost per image is about (width x height) / 750.</li></ul><h4>Sending an image</h4><pre><code>add_user_message(messages, [\n    {\"type\": \"image\", \"source\": {\"type\": \"base64\",\n        \"media_type\": \"image/png\", \"data\": image_bytes}},\n    {\"type\": \"text\", \"text\": \"What do you see in this image?\"}\n])</code></pre><h4>Prompting still matters</h4><p>Simple prompts give weak results. 'How many marbles are in this image?' may get a wrong count. Improve it with the same techniques as text:</p><ul><li>Give a step-by-step method (number each marble; then verify by counting row by row from the bottom-left).</li><li>Use one-shot or multi-shot examples: show an image with a known count first.</li><li>Break complex tasks into smaller steps.</li></ul><h4>Real example</h4><p>An insurance fire-risk check from satellite images. A good prompt lists steps: find the main residence, analyze overhanging trees, assess fire risk, check defensible space, then give a rating from 1 to 4 with defined criteria.</p>",
          keyPoints: [
            "Images are sent as image blocks (base64 or URL) next to text blocks.",
            "Limits: 100 images per request, 5MB each, size limits per image.",
            "Image tokens are roughly width x height / 750.",
            "Use step-by-step instructions and examples for accurate image analysis."
          ]
        },
        {
          title: "PDF support",
          source: "53-pdf-support.md",
          html: "<p>Claude can read PDF files directly. The code is almost the same as for images.</p><pre><code>with open(\"earth.pdf\", \"rb\") as f:\n    file_bytes = base64.standard_b64encode(f.read()).decode(\"utf-8\")\n\nadd_user_message(messages, [\n    {\"type\": \"document\", \"source\": {\"type\": \"base64\",\n        \"media_type\": \"application/pdf\", \"data\": file_bytes}},\n    {\"type\": \"text\", \"text\": \"Summarize the document in one sentence\"}\n])</code></pre><h4>What changes from images</h4><ul><li>The block <code>type</code> is <code>\"document\"</code> instead of <code>\"image\"</code>.</li><li>The <code>media_type</code> is <code>\"application/pdf\"</code> instead of <code>\"image/png\"</code>.</li><li>Use a <code>.pdf</code> file, and a clearer variable name like <code>file_bytes</code>.</li></ul><h4>What Claude can understand in a PDF</h4><ul><li>The text throughout the document.</li><li>Images and charts inside it.</li><li>Tables and their data.</li><li>The document's structure and formatting.</li></ul><p>This makes Claude a one-stop tool for summaries, data extraction and analysis of PDFs.</p>",
          keyPoints: [
            "PDFs use a document block with media_type application/pdf.",
            "The code mirrors image handling with base64 data.",
            "Claude reads text, images, charts, tables and structure in PDFs."
          ]
        },
        {
          title: "Citations",
          source: "54-citations.md",
          html: "<p>When Claude answers from your documents, users may think it is using its training data. <strong>Citations</strong> show exactly which part of your document supports each statement.</p><h4>Turning it on</h4><pre><code>{\"type\": \"document\",\n \"source\": {\"type\": \"base64\", \"media_type\": \"application/pdf\", \"data\": file_bytes},\n \"title\": \"earth.pdf\",\n \"citations\": {\"enabled\": True}}</code></pre><h4>What a citation contains</h4><ul><li><code>cited_text</code>: the exact supporting text.</li><li><code>document_index</code>: which document (useful with several).</li><li><code>document_title</code>: the title you gave.</li><li><code>start_page_number</code> / <code>end_page_number</code>: where the text is.</li></ul><h4>Plain text sources</h4><p>Citations also work with text: use <code>source</code> type <code>\"text\"</code> and media type <code>\"text/plain\"</code>. Instead of page numbers you get <strong>character positions</strong>.</p><h4>Why it matters</h4><p>You can build a UI where users hover over a citation marker to see the source. Users can verify facts, see the context, and trust that answers come from real sources. Use citations when accuracy and transparency matter.</p>",
          keyPoints: [
            "Enable citations with a title and citations: {enabled: True} on the document block.",
            "Each citation includes cited_text, document info and location.",
            "PDF citations give page numbers; plain text citations give character positions.",
            "Citations let users verify where answers come from."
          ]
        },
        {
          title: "Prompt caching",
          source: "55-prompt-caching.md",
          html: "<p>Before Claude writes anything, it does a lot of work on your input: tokenizing, creating embeddings, adding context. Normally all that work is <strong>thrown away</strong> after the response.</p><p>That is wasteful when your next request repeats the same content, for example asking several questions about the same long document.</p><h4>What prompt caching does</h4><p>The first request does the work and <strong>saves</strong> it in a cache. Follow-up requests with the same content <strong>reuse</strong> it.</p><h4>Benefits</h4><ul><li>Faster responses.</li><li>Lower cost for the cached part.</li><li>The first request writes to the cache; later requests read from it.</li></ul><h4>Limits</h4><ul><li>The cache lives for <strong>one hour</strong>.</li><li>It only helps when you send the <strong>same content again</strong>.</li><li>It is most useful when that content repeats very often.</li></ul><p>Good fits: many questions about one large document, or repeated editing where the base content stays the same.</p>",
          keyPoints: [
            "Without caching, Claude discards its input processing after each request.",
            "Caching saves that work so repeated content is faster and cheaper.",
            "The cache lasts one hour.",
            "It only helps when identical content is sent repeatedly."
          ]
        },
        {
          title: "Rules of prompt caching",
          source: "56-rules-of-prompt-caching.md",
          html: "<h4>Breakpoints</h4><ul><li>Caching is <strong>not automatic</strong>. You add a <strong>cache breakpoint</strong> to a block.</li><li>Everything <strong>before</strong> (and including) the breakpoint is cached.</li><li>A later request uses the cache only if the content up to the breakpoint is <strong>identical</strong>. Adding even one word such as 'please' breaks it.</li></ul><p>To add a breakpoint, use the long form of a text block with <code>\"cache_control\": {\"type\": \"ephemeral\"}</code>. The short string form has no place for it.</p><pre><code>{\"type\": \"text\", \"text\": long_text,\n \"cache_control\": {\"type\": \"ephemeral\"}}</code></pre><h4>Where breakpoints can go</h4><p>Text blocks, system prompts, tool definitions, image blocks, tool use and tool result blocks. A breakpoint in a later message also caches all earlier messages. System prompts and tools change rarely, so they are great to cache.</p><h4>Order and count</h4><ul><li>Processing order: <strong>tools, then system prompt, then messages</strong>.</li><li>You can use up to <strong>four</strong> breakpoints.</li></ul><h4>Minimum size</h4><p>The cached content must be at least <strong>1024 tokens</strong> in total (all blocks up to the breakpoint together). A short 'Hi there!' will not be cached.</p>",
          keyPoints: [
            "Add cache_control: {type: ephemeral} to mark a breakpoint.",
            "Content up to the breakpoint must be identical for a cache hit.",
            "Order is tools, system, messages; up to four breakpoints.",
            "At least 1024 tokens are needed for caching."
          ]
        },
        {
          title: "Prompt caching in action",
          source: "57-prompt-caching-in-action.md",
          html: "<p>Large system prompts (for example a 6K-token coding assistant prompt) and big tool lists (around 1.7K tokens) are sent again and again. They are ideal for caching.</p><h4>Caching tools</h4><p>Put <code>cache_control</code> on the <strong>last tool</strong> in the list. Copy the list and the last tool first, so your original definitions are not changed:</p><pre><code>if tools:\n    tools_clone = tools.copy()\n    last_tool = tools_clone[-1].copy()\n    last_tool[\"cache_control\"] = {\"type\": \"ephemeral\"}\n    tools_clone[-1] = last_tool\n    params[\"tools\"] = tools_clone</code></pre><h4>Caching the system prompt</h4><pre><code>params[\"system\"] = [{\"type\": \"text\", \"text\": system,\n                     \"cache_control\": {\"type\": \"ephemeral\"}}]</code></pre><h4>Reading the usage</h4><ul><li>First request: <code>cache_creation_input_tokens</code> (written to cache).</li><li>Repeat request: <code>cache_read_input_tokens</code> (read from cache).</li><li>Change a single character in tools or system prompt and that part is written again.</li></ul><p>Because the order is tools, system, messages, changing only the system prompt gives a <strong>cache read for the tools</strong> and a <strong>cache write for the new system prompt</strong>. You only pay full processing for what changed.</p>",
          keyPoints: [
            "Cache tools by adding cache_control to the last tool (on a copy).",
            "Cache the system prompt by turning it into a text block with cache_control.",
            "Check usage for cache_creation_input_tokens and cache_read_input_tokens.",
            "Any tiny change invalidates the cache for that part."
          ]
        },
        {
          title: "Code execution and the Files API",
          source: "58-code-execution-and-the-files-api.md",
          html: "<h4>Files API</h4><p>Instead of putting base64 data into every message, you can <strong>upload</strong> a file (image, PDF, text, etc.) once. You get back metadata with a <strong>file ID</strong>, and you reference that ID in later messages. Useful for large files or files used many times.</p><h4>Code execution tool</h4><p>A server-side tool: you add a predefined schema and do <strong>not</strong> write an implementation. Claude can run Python code in an <strong>isolated Docker container</strong>.</p><ul><li>No network access in the container.</li><li>Claude can run code several times in one conversation.</li><li>Claude reads the results and uses them in its answer.</li></ul><h4>Using them together</h4><p>Because the container has no network, the Files API is the way to get data in and out.</p><ol><li>Upload a data file (e.g. a CSV).</li><li>Add a <code>container_upload</code> block with the file ID to your message.</li><li>Ask Claude to analyze it, with the code execution tool enabled.</li><li>Claude writes and runs code, maybe several times.</li><li>Generated files such as plots can be downloaded with the Files API.</li></ol><pre><code>add_user_message(messages, [\n    {\"type\": \"text\", \"text\": \"Run a detailed analysis to determine major drivers of churn...\"},\n    {\"type\": \"container_upload\", \"file_id\": file_metadata.id}])</code></pre><p>The response contains text blocks, server tool use blocks (the code) and code execution result blocks. Look for <code>code_execution_output</code> blocks to find IDs of generated files.</p>",
          keyPoints: [
            "The Files API uploads a file once and lets you reference it by ID.",
            "Code execution runs Python in an isolated container with no network.",
            "Use a container_upload block to give the container your file.",
            "Generated files can be downloaded through the Files API."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "When does the course recommend turning on extended thinking?",
            options: ["Always, because it is free", "After you have optimized the prompt and evals show accuracy is still not good enough", "Only when you use temperature 1.0", "Whenever you use prefilling"],
            answer: [1],
            explanation: "Thinking adds cost and latency, so use evals to decide. It is also not compatible with prefilling or temperature.",
            source: "51-extended-thinking.md"
          },
          {
            type: "single",
            q: "Which extended thinking setup follows the rules in the lesson?",
            options: ["Thinking budget 500, max_tokens 4000", "Thinking budget 2048, max_tokens 1000", "Thinking budget 1024 with an assistant prefill", "Thinking budget 1024, max_tokens 4000"],
            answer: [3],
            explanation: "The budget must be at least 1024 and max_tokens must be greater than the budget. Prefilling is not compatible with extended thinking.",
            source: "51-extended-thinking.md"
          },
          {
            type: "single",
            q: "Claude keeps miscounting marbles in a photo. Which change is most likely to help?",
            options: ["Give a step-by-step counting method, or an example image with a known count", "Send the image twice in the same message", "Lower max_tokens", "Ask the same short question again"],
            answer: [0],
            explanation: "The lesson shows that the same prompting techniques as for text, like steps and one-shot examples, improve image accuracy.",
            source: "52-image-support.md"
          },
          {
            type: "single",
            q: "A developer sends a PDF using {\"type\": \"image\", \"source\": {\"type\": \"base64\", \"media_type\": \"application/pdf\", ...}}. What is wrong?",
            options: ["PDFs cannot be sent as base64", "The media_type must be image/png", "The block type should be \"document\", not \"image\"", "PDFs must be split into images first"],
            answer: [2],
            explanation: "For PDFs the block type is document and the media type is application/pdf. The rest of the code is the same as for images.",
            source: "53-pdf-support.md"
          },
          {
            type: "single",
            q: "You enable citations on a plain text document instead of a PDF. How will the location of cited text be given?",
            options: ["As page numbers", "As character positions", "As line numbers only", "No location is given for text"],
            answer: [1],
            explanation: "With plain text sources, citations use character positions instead of page numbers.",
            source: "54-citations.md"
          },
          {
            type: "multi",
            q: "Which statements about prompt caching rules are true? (Select all that apply.)",
            options: ["Caching happens automatically on every request", "Work on content before the breakpoint is cached", "The content up to the breakpoint must be identical for a cache hit", "You can use up to four cache breakpoints"],
            answer: [1, 2, 3],
            explanation: "Caching is not automatic; you must add a breakpoint. The other three are stated rules.",
            source: "56-rules-of-prompt-caching.md"
          },
          {
            type: "single",
            q: "Tools and system prompt are both cached. You change only the system prompt and send again. What happens?",
            options: ["Tools are read from cache, and the new system prompt is written to cache", "Nothing is cached any more for one hour", "Both are read from cache", "Only the messages are cached"],
            answer: [0],
            explanation: "Order is tools, then system, then messages. The unchanged tools still hit the cache; the changed system prompt is written fresh.",
            source: "57-prompt-caching-in-action.md"
          },
          {
            type: "single",
            q: "You want Claude to analyze a CSV with the code execution tool. How does the data get into the container?",
            options: ["Claude downloads it from your website", "Paste the CSV into the system prompt only", "Code execution reads files from your laptop automatically", "Upload it with the Files API and add a container_upload block with the file ID"],
            answer: [3],
            explanation: "The container has no network access, so the Files API is the main way to move files in and out.",
            source: "58-code-execution-and-the-files-api.md"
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
          source: "60-introducing-mcp.md",
          html: "<p><strong>Model Context Protocol (MCP)</strong> is a communication layer that gives Claude context and tools without you writing lots of integration code. An <strong>MCP client</strong> (your server) connects to <strong>MCP servers</strong>. Each MCP server is an interface to some outside service and offers <strong>tools</strong>, <strong>prompts</strong> and <strong>resources</strong>.</p><h4>The problem it solves</h4><p>Say users want to ask Claude about their GitHub data: 'What open pull requests are there across all my repositories?'. Without MCP you must write a schema and a function for every GitHub feature: repositories, pull requests, issues, projects and more. That is a lot of code to write, test and maintain.</p><p>With MCP, those tools are written and executed inside a <strong>GitHub MCP server</strong>. You just connect to it.</p><h4>Common questions</h4><ul><li><strong>Who writes MCP servers?</strong> Anyone. Often the service provider publishes an official one.</li><li><strong>How is it different from calling an API directly?</strong> With a direct API you must write the tool definitions yourself. An MCP server already has them.</li><li><strong>Isn't it just tool use?</strong> No. They work together, but MCP is about <em>who</em> does the work of creating and maintaining the tools. With MCP, someone else already packaged them.</li></ul>",
          keyPoints: [
            "MCP moves tool definitions and execution from your server into MCP servers.",
            "MCP servers wrap outside services and expose tools, prompts and resources.",
            "Anyone can write an MCP server; providers often publish official ones.",
            "MCP complements tool use: it changes who builds and maintains the tools."
          ]
        },
        {
          title: "MCP clients",
          source: "61-mcp-clients.md",
          html: "<p>The <strong>MCP client</strong> is the bridge between your server and an MCP server. It handles the messages and protocol details.</p><h4>Transport agnostic</h4><p>Client and server can talk in different ways. The most common setup runs both on the same machine and talks over <strong>standard input/output</strong>. They can also use HTTP, WebSockets or other network protocols.</p><h4>Main message types</h4><ul><li><code>ListToolsRequest</code> / <code>ListToolsResult</code>: 'which tools do you have?'</li><li><code>CallToolRequest</code> / <code>CallToolResult</code>: 'run this tool with these arguments'.</li></ul><h4>Full flow for 'What repositories do I have?'</h4><ol><li>The user's question reaches your server.</li><li>Your server asks the MCP client for tools; the client sends <code>ListToolsRequest</code> and gets <code>ListToolsResult</code>.</li><li>Your server sends the question and tools to Claude.</li><li>Claude replies with a tool use request.</li><li>Your server asks the client to run it; the client sends <code>CallToolRequest</code>; the MCP server calls GitHub.</li><li>The data returns as <code>CallToolResult</code> to the client and then your server.</li><li>Your server sends the tool result to Claude.</li><li>Claude writes the final answer, which goes back to the user.</li></ol><p>Many steps, but each part has one clear job.</p>",
          keyPoints: [
            "The MCP client connects your server to MCP servers.",
            "MCP is transport agnostic: stdio, HTTP, WebSockets and more.",
            "ListTools gets available tools; CallTool runs a tool.",
            "Claude still decides which tool to use; the MCP server runs it."
          ]
        },
        {
          title: "Project setup",
          source: "62-project-setup.md",
          html: "<p>The MCP project is a <strong>command-line chatbot</strong> that works with a collection of documents. It has two parts:</p><ul><li>An <strong>MCP client</strong> that handles user interaction.</li><li>A custom <strong>MCP server</strong> with two tools: one to read a document and one to update it. Documents are kept in memory, with no database.</li></ul><h4>Note on real projects</h4><p>In real work you usually build <strong>either</strong> a client <strong>or</strong> a server, not both. You might build a server to expose your service to other developers, or a client to use existing servers. This project builds both only for learning.</p><h4>Setup</h4><ol><li>Download and extract the <code>cli_project.zip</code> starter.</li><li>Add your Anthropic API key to <code>.env</code>.</li><li>Install dependencies with <code>uv</code> (recommended) or pip.</li><li>Run <code>uv run main.py</code> (or <code>python main.py</code>).</li></ol><p>Files include <code>main.py</code>, <code>mcp_client.py</code> and <code>mcp_server.py</code>. If you see a chat prompt and a quick answer to 'what's 1+1?', setup is done.</p>",
          keyPoints: [
            "The project is a CLI chatbot over in-memory documents.",
            "The server offers a read tool and an edit tool.",
            "Real projects usually build either an MCP client or an MCP server.",
            "Run the starter with uv run main.py after adding your API key."
          ]
        },
        {
          title: "Defining tools with MCP",
          source: "63-defining-tools-with-mcp.md",
          html: "<p>The official MCP Python SDK makes servers simple. You do <strong>not</strong> write JSON schemas by hand; decorators and type hints generate them.</p><pre><code>from mcp.server.fastmcp import FastMCP\nmcp = FastMCP(\"DocumentMCP\", log_level=\"ERROR\")\n\ndocs = {\"report.pdf\": \"The report details the state of a 20m condenser tower.\", ...}</code></pre><h4>A read tool</h4><pre><code>@mcp.tool(name=\"read_doc_contents\",\n    description=\"Read the contents of a document and return it as a string.\")\ndef read_document(doc_id: str = Field(description=\"Id of the document to read\")):\n    if doc_id not in docs:\n        raise ValueError(f\"Doc with id {doc_id} not found\")\n    return docs[doc_id]</code></pre><p><code>@mcp.tool</code> builds the schema. Pydantic's <code>Field</code> adds argument descriptions.</p><h4>An edit tool</h4><p><code>edit_document</code> takes <code>doc_id</code>, <code>old_str</code> (must match exactly, including whitespace) and <code>new_str</code>, and uses Python's <code>replace()</code>.</p><h4>Errors</h4><p>Both tools raise a <code>ValueError</code> with a clear message if the document does not exist, so Claude understands what went wrong.</p><h4>Benefits</h4><ul><li>Automatic schemas from type hints.</li><li>Clean, readable code with less boilerplate.</li><li>Validation through Pydantic.</li></ul>",
          keyPoints: [
            "FastMCP creates an MCP server in one line.",
            "@mcp.tool turns a Python function into a tool with an auto-generated schema.",
            "Pydantic Field adds parameter descriptions.",
            "Raise clear errors for bad input such as unknown document ids."
          ]
        },
        {
          title: "The server inspector",
          source: "64-the-server-inspector.md",
          html: "<p>You can test an MCP server without wiring it to Claude or an app. The Python MCP SDK includes a browser-based <strong>MCP Inspector</strong>.</p><h4>Start it</h4><pre><code>mcp dev mcp_server.py</code></pre><p>(Activate your Python environment first.) It starts a local development server and prints a URL to open in your browser.</p><h4>Test tools</h4><ol><li>Click <strong>Connect</strong> to start your server.</li><li>Open the <strong>Tools</strong> section and click <strong>List Tools</strong>.</li><li>Choose a tool, fill in the parameters (e.g. <code>deposition.md</code>), and click <strong>Run Tool</strong>.</li></ol><p>You can chain checks: run the edit tool, then run the read tool to confirm the change.</p><p>The inspector also has sections for Resources and Prompts. Its look may change over time because it is under active development, but the core features stay similar.</p><h4>Why use it</h4><p>It gives a fast loop: change server code, test one tool, see the result, debug in isolation.</p>",
          keyPoints: [
            "Run mcp dev mcp_server.py to open the MCP Inspector.",
            "Connect, list tools, fill parameters and run a tool in the browser.",
            "Test tools, resources and prompts without a full app.",
            "Chain tool runs to verify changes, e.g. edit then read."
          ]
        },
        {
          title: "Implementing a client",
          source: "65-implementing-a-client.md",
          html: "<p>The client side has two layers:</p><ul><li><strong>Client Session</strong>: the real connection to the server, from the MCP Python SDK. It needs proper cleanup when done.</li><li><strong>MCPClient</strong>: a custom wrapper class that makes the session easier to use and handles cleanup.</li></ul><p>Your app needs two things from the server: the tool list (to send to Claude) and a way to run tools Claude asks for.</p><pre><code>async def list_tools(self) -&gt; list[types.Tool]:\n    result = await self.session().list_tools()\n    return result.tools\n\nasync def call_tool(self, tool_name: str, tool_input: dict):\n    return await self.session().call_tool(tool_name, tool_input)</code></pre><h4>Testing</h4><pre><code>async with MCPClient(command=\"uv\", args=[\"run\", \"mcp_server.py\"]) as client:\n    print(await client.list_tools())</code></pre><p>You should see <code>read_doc_contents</code> and <code>edit_document</code>.</p><h4>Full flow</h4><p>Ask 'What is the contents of the report.pdf document?'. The app lists tools, sends them to Claude, Claude asks for <code>read_doc_contents</code>, the client runs it, and the result goes back to Claude, which answers about the 20m condenser tower.</p>",
          keyPoints: [
            "ClientSession is the SDK connection; MCPClient wraps it and handles cleanup.",
            "list_tools returns the server's tools for Claude.",
            "call_tool runs a tool by name with Claude's input.",
            "The client is the bridge between app logic and the MCP server."
          ]
        },
        {
          title: "Defining resources",
          source: "66-defining-resources.md",
          html: "<p><strong>Resources</strong> expose <em>data</em> from an MCP server, a bit like GET handlers in a web server. Use them to fetch information, not to perform actions.</p><h4>Example: @mentions</h4><p>When a user types <code>@</code>, show a list of documents (autocomplete). When they send a message with <code>@report.pdf</code>, insert that document's content into the prompt.</p><h4>Two kinds</h4><ul><li><strong>Direct resources</strong>: fixed URIs, e.g. <code>docs://documents</code>.</li><li><strong>Templated resources</strong>: URIs with parameters, e.g. <code>docs://documents/{doc_id}</code>. The SDK parses the parameter and passes it to your function as a keyword argument.</li></ul><pre><code>@mcp.resource(\"docs://documents\", mime_type=\"application/json\")\ndef list_docs() -&gt; list[str]:\n    return list(docs.keys())\n\n@mcp.resource(\"docs://documents/{doc_id}\", mime_type=\"text/plain\")\ndef fetch_doc(doc_id: str) -&gt; str:\n    return docs[doc_id]</code></pre><p>The client sends a <code>ReadResourceRequest</code> with the URI and gets the data back.</p><h4>MIME types</h4><p><code>mime_type</code> hints what kind of data is returned (<code>application/json</code>, <code>text/plain</code>, etc.). The SDK serializes return values for you.</p><p>In the Inspector, direct resources appear under Resources and templated ones under Resource Templates.</p>",
          keyPoints: [
            "Resources expose data; tools perform actions.",
            "Direct resources have fixed URIs; templated ones have parameters.",
            "URI parameters become function arguments.",
            "mime_type tells the client how to read the data."
          ]
        },
        {
          title: "Accessing resources",
          source: "67-accessing-resources.md",
          html: "<p>On the client, a <code>read_resource</code> method fetches a resource by URI so the app can put its content <strong>directly into the prompt</strong>. Claude then does not need a tool call to read the document.</p><pre><code>async def read_resource(self, uri: str) -&gt; Any:\n    result = await self.session().read_resource(AnyUrl(uri))\n    resource = result.contents[0]\n    if isinstance(resource, types.TextResourceContents):\n        if resource.mimeType == \"application/json\":\n            return json.loads(resource.text)\n        return resource.text</code></pre><h4>How it works</h4><ul><li>The response has a <code>contents</code> list; usually you need the first item.</li><li>The item includes the data and its MIME type.</li><li>Use the MIME type to decide how to parse: JSON becomes Python objects, plain text stays a string.</li></ul><p>You need <code>import json</code> and <code>from pydantic import AnyUrl</code>.</p><h4>In the CLI</h4><p>Typing '@' shows the document list. Choosing <code>@report.pdf</code> fetches its content and adds it to the prompt. Answers are faster because no tool round-trip is needed.</p><p>The client handles server communication; the rest of the app decides how to use the data.</p>",
          keyPoints: [
            "read_resource fetches a resource by URI through the session.",
            "Use the first item of contents and check its MIME type.",
            "Parse JSON resources; return text resources as strings.",
            "Injecting resource content into the prompt avoids a tool call."
          ]
        },
        {
          title: "Defining prompts",
          source: "68-defining-prompts.md",
          html: "<p>MCP <strong>prompts</strong> are pre-built, well-tested instructions that clients can use instead of writing their own. A user could type 'convert report.pdf to markdown' themselves, but a carefully crafted, tested prompt gives more consistent, higher-quality results.</p><h4>How they work</h4><ul><li>Define them with <code>@mcp.prompt()</code>, with a name and a description.</li><li>The function returns a <strong>list of messages</strong> that can be sent straight to Claude.</li></ul><pre><code>from mcp.server.fastmcp import base\n\n@mcp.prompt(name=\"format\",\n    description=\"Rewrites the contents of the document in Markdown format.\")\ndef format_document(doc_id: str = Field(description=\"Id of the document to format\")) -&gt; list[base.Message]:\n    prompt = f\"Your goal is to reformat a document to be written with markdown syntax. The id is: {doc_id} ... Use the 'edit_document' tool ...\"\n    return [base.UserMessage(prompt)]</code></pre><p>Test it in the Inspector's Prompts section: give a <code>doc_id</code> and check the generated messages.</p><h4>Best practices</h4><ul><li>Focus on tasks central to your server's purpose.</li><li>Write detailed, specific instructions.</li><li>Test with different inputs.</li><li>Design prompts to work with your server's tools and resources.</li></ul>",
          keyPoints: [
            "MCP prompts are tested templates offered by the server.",
            "@mcp.prompt functions return a list of messages.",
            "Prompts can take arguments, such as doc_id.",
            "Good prompts encode the server author's expertise."
          ]
        },
        {
          title: "Prompts in the client",
          source: "69-prompts-in-the-client.md",
          html: "<p>The client needs two methods for prompts.</p><pre><code>async def list_prompts(self) -&gt; list[types.Prompt]:\n    result = await self.session().list_prompts()\n    return result.prompts\n\nasync def get_prompt(self, prompt_name, args: dict[str, str]):\n    result = await self.session().get_prompt(prompt_name, args)\n    return result.messages</code></pre><h4>Arguments</h4><p>The <code>args</code> dictionary must contain the keys the server's prompt function expects, for example <code>doc_id</code>. The server passes them as keyword arguments and inserts them into the prompt text.</p><h4>In the CLI</h4><ol><li>The user types <code>/</code> and the prompts appear as commands.</li><li>They pick one, e.g. <code>format</code>.</li><li>They choose the required argument, e.g. which document.</li><li>The finished messages go to Claude.</li><li>Claude may then use tools (such as reading and editing the document) to finish the task.</li></ol><p>Prompts give Claude a strong, structured starting point while arguments keep them flexible.</p>",
          keyPoints: [
            "list_prompts shows available prompts.",
            "get_prompt returns messages with your arguments filled in.",
            "Argument keys must match what the prompt function expects.",
            "In the CLI, prompts appear as slash commands."
          ]
        },
        {
          title: "MCP review",
          source: "70-mcp-review.md",
          html: "<p>The three MCP server primitives each serve a different part of your app. Ask: <em>who decides when it runs?</em></p><table><tr><th>Primitive</th><th>Controlled by</th><th>Use it when</th></tr><tr><td>Tools</td><td><strong>The model</strong>. Claude decides when to call a tool.</td><td>You want to add capabilities to Claude.</td></tr><tr><td>Resources</td><td><strong>The app</strong>. Your code decides to fetch data.</td><td>You need data in your app, e.g. for UI lists or to add context to a prompt.</td></tr><tr><td>Prompts</td><td><strong>The user</strong>. A user starts it with a button, menu or slash command.</td><td>You want predefined workflows.</td></tr></table><h4>Examples in a chat interface</h4><ul><li>Clicking a suggested-task button that starts an optimized chat: user-controlled, so a <strong>prompt</strong>.</li><li>A list of documents to attach as context (like adding from a drive): app-controlled, so a <strong>resource</strong>.</li><li>Asking 'what is 3 squared? Use JavaScript to calculate it' and Claude decides to run code: model-controlled, so a <strong>tool</strong>.</li></ul><p>In short: tools serve the model, resources serve the app, prompts serve the user. These are guidelines to help you choose.</p>",
          keyPoints: [
            "Tools are model-controlled.",
            "Resources are app-controlled.",
            "Prompts are user-controlled.",
            "Pick the primitive based on who should trigger it."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A colleague says 'MCP is just tool use with a new name.' What is the best correction?",
            options: ["MCP replaces tool use, so Claude no longer calls tools", "MCP only works with GitHub", "MCP is about who builds and maintains the tools: an MCP server already packages the schemas and functions", "MCP is a new Claude model"],
            answer: [2],
            explanation: "MCP and tool use work together. The difference is that MCP servers come with tool definitions and execution already written.",
            source: "60-introducing-mcp.md"
          },
          {
            type: "single",
            q: "Before sending the user's question to Claude, your server needs to know which tools an MCP server offers. Which message does the MCP client send?",
            options: ["CallToolRequest", "ListToolsRequest", "ReadResourceRequest", "GetPromptRequest"],
            answer: [1],
            explanation: "ListToolsRequest asks for the available tools. CallToolRequest is used later, after Claude asks for a tool.",
            source: "61-mcp-clients.md"
          },
          {
            type: "single",
            q: "What is the most common way for an MCP client and server to communicate, according to the course?",
            options: ["On the same machine, over standard input/output", "Only over WebSockets", "Only over HTTP", "Through the Anthropic API"],
            answer: [0],
            explanation: "MCP is transport agnostic. The most common setup runs both on one machine using standard input/output, but HTTP and WebSockets also work.",
            source: "61-mcp-clients.md"
          },
          {
            type: "single",
            q: "With the MCP Python SDK, how is the JSON schema for a tool like read_doc_contents created?",
            options: ["You write it by hand in a separate JSON file", "Claude generates it at runtime", "The MCP Inspector writes it", "The @mcp.tool decorator generates it from the function's type hints and Field descriptions"],
            answer: [3],
            explanation: "The SDK builds the schema automatically from the decorator, type hints and Pydantic Field descriptions.",
            source: "63-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "You changed your MCP server's edit tool and want to test it quickly without connecting Claude. What do you do?",
            options: ["Deploy it to production and watch logs", "Ask Claude Code to guess the result", "Run mcp dev mcp_server.py and use the MCP Inspector in the browser", "Write a new MCP client first"],
            answer: [2],
            explanation: "The MCP Inspector lets you connect, list tools and run them with parameters, without a full app.",
            source: "64-the-server-inspector.md"
          },
          {
            type: "single",
            q: "Which resource URI is a templated resource?",
            options: ["docs://documents/{doc_id}", "docs://documents", "docs://all", "docs://index"],
            answer: [0],
            explanation: "Templated resources contain parameters in braces; the SDK passes doc_id to your function as a keyword argument. The others are fixed, direct URIs.",
            source: "66-defining-resources.md"
          },
          {
            type: "single",
            q: "You want users to start a tested 'summarize this document' workflow by typing a slash command. Which MCP primitive fits best?",
            options: ["A tool", "A prompt", "A resource", "A tool_result block"],
            answer: [1],
            explanation: "Prompts are user-controlled predefined workflows, often started with buttons or slash commands. Tools are model-controlled.",
            source: "70-mcp-review.md"
          },
          {
            type: "multi",
            q: "Which pairings of MCP primitive and controller are correct? (Select all that apply.)",
            options: ["Tools: model-controlled", "Resources: app-controlled", "Prompts: user-controlled", "Resources: model-controlled"],
            answer: [0, 1, 2],
            explanation: "Claude decides when to use tools, your app code fetches resources, and users trigger prompts.",
            source: "70-mcp-review.md"
          },
          {
            type: "single",
            q: "You are adding MCP support to a company product. According to the course, what is most typical in real projects?",
            options: ["Always build both a client and a server", "Build only the MCP Inspector", "MCP needs no code at all", "Build either an MCP server (to expose your service) or an MCP client (to use servers)"],
            answer: [3],
            explanation: "The course builds both only for learning. Real projects usually implement one side.",
            source: "62-project-setup.md"
          }
        ]
      }
    },
    {
      id: "claude-code-and-agents",
      title: "Claude Code, Workflows and Agents",
      lessons: [
        {
          title: "Anthropic apps",
          source: "72-anthropic-apps.md",
          html: "<p>This part looks at two applications built by Anthropic, <strong>Claude Code</strong> and <strong>Computer Use</strong>. They are useful tools, and they are also good examples of <strong>AI agents</strong>. Studying them prepares you to build your own agents.</p><h4>Claude Code</h4><p>A coding assistant that runs in your <strong>terminal</strong>. It can edit files, fix bugs, answer coding questions and help with development workflows.</p><h4>Computer Use</h4><p>A set of tools that lets Claude work with a full desktop environment: browse websites, use desktop apps, and do tasks that need a visual interface.</p><h4>Why they matter for agents</h4><p>Both show key agent ideas:</p><ul><li>Using and combining tools.</li><li>Carrying out multi-step tasks.</li><li>Interacting with an environment.</li><li>Solving problems on their own.</li></ul><p>The plan: set up Claude Code, use it on a small project, then study what makes these apps work well as agents.</p>",
          keyPoints: [
            "Claude Code is a terminal-based coding assistant.",
            "Computer Use lets Claude operate a desktop environment.",
            "Both are real-world examples of AI agents.",
            "They show tool use, multi-step work and environment interaction."
          ]
        },
        {
          title: "Claude Code setup",
          source: "73-claude-code-setup.md",
          html: "<p>Claude Code brings Claude into your command line to help with coding tasks.</p><h4>What it can do</h4><ul><li><strong>File operations</strong>: search, read and edit project files.</li><li><strong>Terminal access</strong>: run commands from the conversation.</li><li><strong>Web access</strong>: search documentation and fetch examples.</li><li><strong>MCP server support</strong>: add more tools by connecting MCP servers (for databases, APIs and other services).</li></ul><p>It works on macOS, Windows (WSL) and Linux.</p><h4>Install in three steps</h4><ol><li>Install Node.js (run <code>npm help</code> to check if you already have it).</li><li>Install Claude Code: <code>npm install -g @anthropic-ai/claude-code</code></li><li>Run <code>claude</code> in your terminal and log in to your Anthropic account when asked.</li></ol><p>After that, Claude is available in your terminal for any project.</p>",
          keyPoints: [
            "Claude Code can work with files, run commands and access the web.",
            "MCP servers can extend Claude Code with more tools.",
            "Install Node.js, then npm install -g @anthropic-ai/claude-code.",
            "Start it with the claude command and log in."
          ]
        },
        {
          title: "Claude Code in action",
          source: "74-claude-code-in-action.md",
          html: "<p>Think of Claude Code as another engineer on the team, useful in every phase of a project.</p><h4>/init and CLAUDE.md</h4><p>Run <code>/init</code> first. Claude scans the codebase (structure, dependencies, style, architecture) and writes a summary to <strong>CLAUDE.md</strong>. This file is included as context in future conversations. There are three scopes:</p><ul><li><strong>Project</strong>: shared with all engineers.</li><li><strong>Local</strong>: your personal notes, not checked into git.</li><li><strong>User</strong>: used across all your projects.</li></ul><p>Use <code>#</code> to add a note quickly, e.g. <code># Always use descriptive variable names</code>. <code>/clear</code> resets the conversation.</p><h4>A reliable workflow</h4><ol><li><strong>Feed context</strong>: ask Claude to read the relevant files.</li><li><strong>Plan</strong>: ask for a plan and tell Claude not to write code yet.</li><li><strong>Implement</strong>: ask Claude to carry out the plan.</li></ol><h4>Test-driven variant</h4><ol><li>Feed context.</li><li>Ask Claude to think of test cases.</li><li>Ask it to implement the most relevant tests.</li><li>Ask it to write code until the tests pass.</li></ol><p>Claude can also stage and commit changes, run tests and manage dependencies. More context and structure from you means better results.</p>",
          keyPoints: [
            "/init scans the project and writes CLAUDE.md.",
            "CLAUDE.md has project, local and user scopes; # adds notes.",
            "Workflow: give context, ask for a plan, then implement.",
            "A test-first workflow gives Claude clear success criteria."
          ]
        },
        {
          title: "Enhancements with MCP servers",
          source: "75-enhancements-with-mcp-servers.md",
          html: "<p>Claude Code has an <strong>MCP client built in</strong>. Connect MCP servers to give it new tools, prompts and resources.</p><h4>Adding a server</h4><pre><code>claude mcp add [server-name] [command-to-start-server]\n\n# example\nclaude mcp add documents uv run main.py</code></pre><p>After registering, Claude Code connects to the server automatically when it starts.</p><h4>Example</h4><p>A server with a <code>document_path_to_markdown</code> tool lets you say 'Convert the tests/fixtures/mcp_docs.docx file to markdown', and Claude uses your tool to read the document.</p><h4>Popular servers mentioned</h4><ul><li><strong>sentry-mcp</strong>: find and fix bugs logged in Sentry.</li><li><strong>playwright-mcp</strong>: browser automation for testing.</li><li><strong>figma-context-mcp</strong>: Figma designs.</li><li><strong>mcp-atlassian</strong>: Confluence and Jira.</li><li><strong>firecrawl-mcp-server</strong>: web scraping.</li><li><strong>slack-mcp</strong>: post messages or reply in threads.</li></ul><h4>Build your own workflow</h4><p>Combine servers that match how you work: fetch errors from Sentry, read tickets from Jira, notify the team in Slack, and add custom servers for internal tools.</p>",
          keyPoints: [
            "Claude Code includes an MCP client.",
            "Register servers with claude mcp add name command.",
            "Servers add tools such as document conversion, browser automation or ticket access.",
            "Combine several servers to match your team's workflow."
          ]
        },
        {
          title: "Agents and workflows",
          source: "76-agents-and-workflows.md",
          html: "<p><strong>Workflows</strong> and <strong>agents</strong> are strategies for tasks Claude cannot finish in a single request.</p><ul><li><strong>Workflow</strong>: a series of calls to Claude following predetermined steps. Use it when you can picture the exact steps, or when your app limits users to certain tasks.</li><li><strong>Agent</strong>: Claude gets a goal and a set of tools and works out how to reach the goal. Use it when you are not sure what tasks or parameters Claude will get.</li></ul><p>When you let Claude use tools to figure out a task earlier in the course, that was already an agent.</p><h4>Example workflow: image to CAD</h4><p>A user drops in a picture of a metal part and wants a STEP file (a standard 3D model format). The steps are known:</p><ol><li>Ask Claude to describe the object in the image.</li><li>Ask Claude to model it with the CadQuery library.</li><li>Create a rendering.</li><li>Ask Claude to compare the rendering with the original; fix any issues.</li></ol><h4>Evaluator-optimizer pattern</h4><p>A <strong>producer</strong> creates output; a <strong>grader</strong> checks it against criteria; if it is not accepted, feedback goes back to the producer; repeat until accepted.</p><p>Workflow patterns are recipes. You still write the code, but these recipes have worked well for many engineers.</p>",
          keyPoints: [
            "Workflows follow known steps; agents get a goal and tools.",
            "Use a workflow when you can picture the steps in advance.",
            "Evaluator-optimizer: produce, grade, give feedback, repeat.",
            "Patterns are reusable recipes, not automatic solutions."
          ]
        },
        {
          title: "Parallelization workflows",
          source: "77-parallelization-workflows.md",
          html: "<p>Example: a material designer app. Users upload a picture of a part and want the best material: metal, polymer, ceramic, composite, elastomer or wood.</p><p>One prompt that asks Claude to choose is weak. One giant prompt with criteria for <em>every</em> material makes Claude juggle too much at once.</p><h4>The parallel approach</h4><ul><li>Send the same image in several requests <strong>at the same time</strong>.</li><li>Each request has specialized criteria for <strong>one</strong> material.</li><li>Collect all the analyses.</li><li>Send them to Claude in a final <strong>aggregation</strong> step to compare and recommend.</li></ul><h4>Pattern</h4><ol><li>Split one task into sub-tasks.</li><li>Run the sub-tasks in parallel.</li><li>Aggregate the results.</li></ol><p>The sub-tasks do not need to be identical: each can have its own prompt, tools or criteria.</p><h4>Benefits</h4><ul><li><strong>Focus</strong>: one aspect per request.</li><li><strong>Easier optimization</strong>: improve the metal prompt without touching the others.</li><li><strong>Scalability</strong>: add a new material by adding one more request.</li><li><strong>Reliability</strong>: less load per request, more consistent results.</li></ul><p>Use it when a decision can be split into <strong>independent</strong> evaluations.</p>",
          keyPoints: [
            "Parallelization splits a task into independent sub-tasks run at the same time.",
            "Each sub-task can have its own specialized prompt.",
            "A final step aggregates the results into one decision.",
            "Benefits: focus, easy tuning, easy scaling, reliability."
          ]
        },
        {
          title: "Chaining workflows",
          source: "78-chaining-workflows.md",
          html: "<p><strong>Chaining</strong> splits a large task into smaller <strong>sequential</strong> steps, each building on the last.</p><h4>Example: a video marketing tool</h4><ol><li>Find trending topics.</li><li>Select the most interesting one (Claude).</li><li>Research it (Claude).</li><li>Write a short video script (Claude).</li><li>Create the video with an AI avatar and text-to-speech.</li><li>Post it.</li></ol><p>Benefits: Claude focuses on one thing at a time, you can split tasks that cannot run in parallel, and you can run normal (non-LLM) code between steps.</p><h4>The long prompt problem</h4><p>You ask for a technical article and list constraints: do not mention AI authorship, no emojis, no cliched language, professional tone. Claude may still break some rules.</p><h4>The chaining fix</h4><ol><li>Generate the article and accept it may be imperfect.</li><li>Send a second request with the article and focused revision steps: remove any text identifying the author as an AI, remove all emojis, replace awkward writing with text a technical writer would use.</li></ol><p>Revision works better because Claude only has to focus on fixing.</p><h4>Use chaining when</h4><ul><li>A task has many requirements.</li><li>Claude keeps ignoring constraints in a long prompt.</li><li>You need to process or check output between steps.</li></ul>",
          keyPoints: [
            "Chaining runs focused steps one after another.",
            "Non-LLM processing can happen between steps.",
            "If a long prompt's constraints are ignored, add a separate revision step.",
            "Each step lets Claude focus on one job."
          ]
        },
        {
          title: "Routing workflows",
          source: "79-routing-workflows.md",
          html: "<p>Different requests need different handling. A video script about 'programming' should be educational; one about 'surfing' should be exciting entertainment. One generic prompt cannot do both well.</p><h4>Set up categories</h4><p>Define categories, each with its own specialized prompt, for example: Entertainment, Educational, Comedy, Personal vlog, Reviews, Storytelling.</p><h4>Two steps</h4><ol><li><strong>Categorize</strong>: ask Claude to put the input into one category.</li><li><strong>Process</strong>: use the matching specialized prompt or pipeline.</li></ol><pre><code>Categorize the topic of a video into one of the listed categories:\n&lt;topic&gt;Python functions&lt;/topic&gt;\n&lt;categories&gt;\n- Educational\n- Entertainment\n- Comedy\n...\n&lt;/categories&gt;</code></pre><p>Claude answers 'Educational', so you use the educational template.</p><h4>Key point</h4><p>The input goes to <strong>only one</strong> pipeline, not all of them. That lets each pipeline be highly optimized for its case. (Compare: in parallelization the input goes to all sub-tasks.)</p><h4>Use routing when</h4><ul><li>Requests are varied and need different approaches.</li><li>You can define clear categories.</li><li>Claude can categorize reliably.</li><li>The gain from specialization is worth the extra routing call.</li></ul>",
          keyPoints: [
            "Routing first categorizes the request with Claude.",
            "Each category has its own specialized prompt or pipeline.",
            "The input goes to only one pipeline.",
            "Good for varied requests such as support bots or content tools."
          ]
        },
        {
          title: "Agents and tools",
          source: "80-agents-and-tools.md",
          html: "<p>Agents fit when you do <strong>not</strong> know the steps in advance. You give Claude a goal and tools, and it decides how to combine them. One agent can handle many kinds of tasks, but with trade-offs in reliability and cost.</p><h4>Simple tools, many uses</h4><p>With <code>get_current_datetime</code>, <code>add_duration_to_datetime</code> and <code>set_reminder</code>:</p><ul><li>'What's the time?' uses one tool.</li><li>'What day of the week is it in 11 days?' chains two tools.</li><li>'Remind me about the gym next Wednesday' may use all three.</li><li>'When does my 90-day warranty expire?' makes Claude ask when you bought the item.</li></ul><h4>Keep tools abstract</h4><p>Claude Code uses generic tools: <code>bash</code>, <code>read</code>, <code>write</code>, <code>edit</code>, <code>glob</code>, <code>grep</code>. It has no special 'refactor code' or 'install dependencies' tool. Claude combines the basic tools to do those jobs, which covers many cases the developers never planned for.</p><h4>Best practice: combinable tools</h4><p>A social media video agent might get <code>bash</code> (for FFMPEG), <code>generate_image</code>, <code>text_to_speech</code> and <code>post_media</code>. It can make and post a video in one go, or first show a sample image, wait for approval, and then continue.</p>",
          keyPoints: [
            "Agents get a goal and tools and plan the steps themselves.",
            "Simple tools can be chained to solve complex requests.",
            "Prefer abstract, general tools over hyper-specialized ones.",
            "Combinable tools let agents adapt to user feedback."
          ]
        },
        {
          title: "Environment inspection",
          source: "81-environment-inspection.md",
          html: "<p>Claude works 'blind' unless it can <strong>observe the results of its actions</strong>. This is called <strong>environment inspection</strong>.</p><h4>Examples</h4><ul><li><strong>Computer use</strong>: after every click or typed text, Claude gets a screenshot. A click might open a page or a menu, or do nothing; without the screenshot Claude cannot know.</li><li><strong>Files</strong>: before changing a file, Claude should <strong>read</strong> it. To add a route to a Python file, it first reads the current code so it does not break anything.</li></ul><h4>Guide it in the system prompt</h4><p>For a video-making agent you might instruct Claude to:</p><ul><li>Use bash to run whisper.cpp and create caption files with timestamps, to check that dialogue is placed correctly.</li><li>Use FFmpeg to extract screenshots at intervals, to check the visuals.</li><li>Compare the result with the original requirements.</li></ul><h4>Benefits</h4><ul><li>Better progress tracking.</li><li>Errors are noticed and fixed.</li><li>Output is verified before the task is called done.</li><li>Claude adapts based on what it sees.</li></ul><p>Always ask: <strong>how will Claude know if this action worked?</strong> Then give it tools and instructions to check.</p>",
          keyPoints: [
            "Agents need to observe the results of their actions.",
            "Computer use sends a screenshot after each action.",
            "Read a file before editing it.",
            "Ask: how will Claude know whether this action worked?"
          ]
        },
        {
          title: "Workflows vs agents",
          source: "82-workflows-vs-agents.md",
          html: "<table><tr><th></th><th>Workflows</th><th>Agents</th></tr><tr><td>What</td><td>A predefined series of Claude calls for a known problem</td><td>Claude gets basic tools and makes its own plan</td></tr><tr><td>Strengths</td><td>Higher accuracy (one subtask at a time); far easier to test and evaluate; predictable and reliable</td><td>Flexible user experience; combine tools in unexpected ways; handle new situations; can ask the user for more input</td></tr><tr><td>Weaknesses</td><td>Less flexible; more constrained user experience (you must know the exact inputs); more upfront design</td><td>Lower task completion rate; harder to instrument, test and evaluate; less predictable</td></tr></table><h4>Which to choose</h4><p>Your main goal is to solve problems <strong>reliably</strong>. Users do not care that you built a fancy agent; they want something that works every time.</p><p>The course recommendation: <strong>use workflows wherever possible</strong>, and use agents only when they are truly needed, for example when requests are unpredictable and need creative problem-solving.</p>",
          keyPoints: [
            "Workflows: predictable, accurate, easier to test, but less flexible.",
            "Agents: flexible and adaptive, but less reliable and harder to test.",
            "Prefer workflows; use agents only when truly required.",
            "Reliability matters more to users than architecture."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You open Claude Code in an existing project for the first time. Which command scans the codebase and writes a CLAUDE.md summary?",
            options: ["/clear", "/init", "# summary", "claude mcp add"],
            answer: [1],
            explanation: "/init scans the project and creates CLAUDE.md, which is included as context later. /clear resets the conversation.",
            source: "74-claude-code-in-action.md"
          },
          {
            type: "single",
            q: "You want Claude Code to add a feature that should follow your existing patterns. What is the best first step in the course's workflow?",
            options: ["Ask Claude to read the relevant files in the codebase", "Ask Claude to implement the feature right away", "Run /clear and describe the feature in one line", "Ask Claude to write the final commit message"],
            answer: [0],
            explanation: "The workflow is: feed context, ask for a plan without code, then implement. Context first gives Claude examples to build on.",
            source: "74-claude-code-in-action.md"
          },
          {
            type: "single",
            q: "Your MCP server starts with 'uv run main.py'. How do you register it in Claude Code under the name documents?",
            options: ["claude add-server main.py", "npm install documents", "claude mcp add documents uv run main.py", "/init documents"],
            answer: [2],
            explanation: "The format is claude mcp add [server-name] [command-to-start-server]. Claude Code then connects to it at start-up.",
            source: "75-enhancements-with-mcp-servers.md"
          },
          {
            type: "single",
            q: "A material-selection app must judge a part against six material types, each with its own detailed criteria. Which pattern does the course suggest?",
            options: ["One giant prompt with all criteria", "Routing to a single material", "An agent with only a bash tool", "Parallelization: one focused request per material, then an aggregation step"],
            answer: [3],
            explanation: "Parallel focused requests avoid making Claude juggle everything at once, and a final step compares the results.",
            source: "77-parallelization-workflows.md"
          },
          {
            type: "single",
            q: "Your long article prompt says 'no emojis' and 'do not mention AI', but outputs still break these rules. What does the chaining lesson recommend?",
            options: ["Add a second request that revises the article with focused fix-up steps", "Repeat the rules three times in the same prompt", "Raise the temperature", "Switch to an agent"],
            answer: [0],
            explanation: "Chaining accepts an imperfect first draft, then uses a separate revision step so Claude can focus only on fixing the problems.",
            source: "78-chaining-workflows.md"
          },
          {
            type: "single",
            q: "In a routing workflow, where does the user's input go after it is categorized?",
            options: ["To all pipelines at the same time", "Back to the user for approval", "Only to the one pipeline that matches its category", "To a grader that rejects it"],
            answer: [2],
            explanation: "Routing sends the input to one specialized pipeline. Sending it to all sub-tasks is parallelization.",
            source: "79-routing-workflows.md"
          },
          {
            type: "single",
            q: "You are designing tools for a coding agent. Which tool set follows the course's advice?",
            options: ["refactor_code, install_dependencies, fix_tests", "bash, read, write, edit, glob, grep", "One tool per possible user request", "No tools; let Claude describe the changes"],
            answer: [1],
            explanation: "Claude Code uses abstract, combinable tools rather than hyper-specialized ones, so it can handle tasks nobody planned for.",
            source: "80-agents-and-tools.md"
          },
          {
            type: "single",
            q: "An agent edits files without looking at them first and often breaks existing code. Which principle is missing?",
            options: ["Routing", "Prompt caching", "Parallelization", "Environment inspection: read the file before changing it"],
            answer: [3],
            explanation: "Agents must observe their environment. Reading before writing lets Claude understand the current code and change it safely.",
            source: "81-environment-inspection.md"
          },
          {
            type: "multi",
            q: "Which are benefits of workflows compared with agents? (Select all that apply.)",
            options: ["Higher accuracy because Claude focuses on one subtask at a time", "Far easier to test and evaluate", "More predictable execution", "Better at handling completely new kinds of tasks"],
            answer: [0, 1, 2],
            explanation: "Workflows are focused, testable and predictable. Handling novel tasks is a strength of agents.",
            source: "82-workflows-vs-agents.md"
          }
        ]
      }
    }
  ]
});

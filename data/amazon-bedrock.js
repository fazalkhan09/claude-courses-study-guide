window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "amazon-bedrock",
  title: "Claude with Amazon Bedrock",
  level: "Intermediate",
  order: 8,
  summary: "This course shows Python developers how to use Claude models through Amazon Bedrock: making requests with the Bedrock Runtime client and the converse API, evaluating and improving prompts, tool use, RAG, extended thinking, images and PDFs, prompt caching, MCP, Claude Code and computer use. It is for developers who know basic Python and have access to Amazon Bedrock. Most ideas match the Claude API course, so these notes point out the Bedrock-specific parts.",
  modules: [
    {
      id: "getting-started",
      title: "Getting started with Claude on Bedrock",
      lessons: [
        {
          title: "Overview of Claude models",
          source: "02-overview-of-claude-models.md",
          html: "<p>Claude comes in three core model families: <strong>Opus</strong>, <strong>Sonnet</strong> and <strong>Haiku</strong>. The course also describes <strong>Claude Fable 5</strong>, a newer tier that sits above Opus. All of them can generate text, write code and analyze images. The difference is the balance between <em>intelligence</em>, <em>speed</em> and <em>cost</em>.</p><ul><li><strong>Fable 5</strong>: the most capable option, for the hardest tasks. It costs much more than Opus, so it is not the default choice. On Bedrock its model ID is <code>anthropic.claude-fable-5</code>.</li><li><strong>Opus</strong>: the most capable of the three core families. It is good for complex, multi-step work and supports reasoning. The trade-off is moderate latency and higher cost.</li><li><strong>Sonnet</strong>: a balance of intelligence, speed and cost. It has strong coding ability and works well for most applications.</li><li><strong>Haiku</strong>: the fastest and most cost-efficient. It does <em>not</em> support the reasoning feature that Opus and Sonnet have, so it fits real-time, user-facing tasks better than hard problem solving.</li></ul><h4>Using more than one model</h4><p>Many teams mix models in one app. For example: Haiku for fast user-facing replies, Sonnet for the main business logic, Opus for deep reasoning, and Fable 5 only for the hardest problems where the extra cost is worth it.</p>",
          keyPoints: [
            "All Claude models share core abilities; they differ in intelligence, speed and cost.",
            "Opus = most capable core family; Sonnet = balance; Haiku = fastest and cheapest.",
            "Haiku does not support reasoning; Opus and Sonnet do.",
            "Fable 5 sits above Opus but costs much more, so use it selectively.",
            "One app can use different models for different parts."
          ]
        },
        {
          title: "Accessing the API",
          source: "03-accessing-the-api.md",
          html: "<p>Imagine a simple chat web app. The user types a message and clicks send. Behind the scenes the message travels like this:</p><ol><li>The browser sends the text to <strong>your server</strong>.</li><li>Your server uses the <strong>Bedrock client</strong> to call the AWS Bedrock service, where the Claude models are hosted.</li><li>The request contains a <strong>user message</strong> (the text) and a <strong>model ID</strong> (which model to run).</li><li>The model generates text, and Bedrock sends it back inside an <strong>assistant message</strong>.</li><li>Your server forwards the text to the browser.</li></ol><h4>Bedrock API vs Anthropic API</h4><p>Claude models are offered through two different services: <strong>AWS Bedrock</strong> and the <strong>official Anthropic API</strong>. The course stresses that these really are different services. They use different SDKs and have different documentation. When you look something up, make sure you are reading the Bedrock documentation, not the Anthropic API documentation.</p>",
          keyPoints: [
            "Your server sits between the user's browser and Bedrock.",
            "A request needs at least a user message and a model ID.",
            "Bedrock returns the generated text in an assistant message.",
            "Bedrock and the Anthropic API are separate services with different SDKs and docs."
          ]
        },
        {
          title: "Making a request",
          source: "04-making-a-request.md",
          html: "<p>Your first Bedrock request needs three things: a <strong>Bedrock Runtime client</strong>, a <strong>model ID</strong> and a <strong>user message</strong>.</p><pre><code>import boto3\nclient = boto3.client(\"bedrock-runtime\", region_name=\"us-west-2\")\n\nuser_message = {\"role\": \"user\", \"content\": [{\"text\": \"What's 1+1?\"}]}\nresponse = client.converse(modelId=model_id, messages=[user_message])\nprint(response[\"output\"][\"message\"][\"content\"][0][\"text\"])</code></pre><h4>Regions and inference profiles</h4><p>Not every model is available in every AWS region. If you call a model that is not hosted in your region, you get a confusing error that says the model does not exist. <strong>Inference profiles</strong> fix this: they route your request to a region where the model is hosted. In the Bedrock console, look under <em>Cross-region inference</em> to copy the inference profile ID, instead of taking the ID from the main model catalog page.</p><h4>Message structure</h4><p>The <code>content</code> field is a <em>list</em> because one message can hold different kinds of content, such as text and images. User messages have the role <code>user</code>; replies from the model have the role <code>assistant</code>. Both use the same shape, which makes it easy to chain them into a conversation.</p>",
          keyPoints: [
            "Create the client with boto3.client(\"bedrock-runtime\", region_name=...).",
            "Call client.converse(modelId=..., messages=[...]).",
            "The text is at response[\"output\"][\"message\"][\"content\"][0][\"text\"].",
            "Use an inference profile ID (Cross-region inference) to avoid region availability errors.",
            "content is a list so a message can mix text, images and other media."
          ]
        },
        {
          title: "Multi-turn conversations",
          source: "05-multi-turn-conversations.md",
          html: "<p>Bedrock and Claude <strong>do not store any messages</strong>. Every API call is independent. If you send only a follow-up like <em>\"And 3 more?\"</em>, Claude has no idea what it refers to.</p><p>To hold a conversation you must:</p><ul><li>Keep a list of all messages in your own code.</li><li>Send the <strong>whole list</strong> with every request.</li></ul><h4>Helper functions</h4><p>The course builds small helpers so this is easy:</p><pre><code>def add_user_message(messages, text):\n    messages.append({\"role\": \"user\", \"content\": [{\"text\": text}]})\n\ndef add_assistant_message(messages, text):\n    messages.append({\"role\": \"assistant\", \"content\": [{\"text\": text}]})\n\ndef chat(messages):\n    response = client.converse(modelId=model_id, messages=messages)\n    return response[\"output\"][\"message\"][\"content\"][0][\"text\"]</code></pre><p>Flow: add the user question, call <code>chat</code>, add the answer as an assistant message, add the follow-up, call <code>chat</code> again. Now Claude sees the full history and answers correctly.</p><h4>Alternate the roles</h4><p>The list must go user, assistant, user, assistant. Never put two user messages or two assistant messages in a row.</p>",
          keyPoints: [
            "Bedrock and Claude keep no memory between calls.",
            "You store the message list and resend all of it each time.",
            "Add Claude's reply to the list as an assistant message.",
            "Roles must alternate: user, assistant, user, assistant."
          ]
        },
        {
          title: "System prompts",
          source: "07-system-prompts.md",
          html: "<p>A <strong>system prompt</strong> tells Claude what role to play before it reads any user message. Instead of listing every rule in each user message, you say something like <em>\"You are an AWS cloud support specialist.\"</em> Claude then answers the way that professional would.</p><p>Putting rules in the user message has problems: you cannot predict every question, the list grows long, and users see all your internal instructions.</p><h4>Passing a system prompt on Bedrock</h4><pre><code>def chat(messages, system=None):\n    params = {\"modelId\": model_id, \"messages\": messages}\n    if system:\n        params[\"system\"] = [{\"text\": system}]\n    response = client.converse(**params)\n    return response[\"output\"][\"message\"][\"content\"][0][\"text\"]</code></pre><p>Note the format: a <strong>list</strong> of dictionaries with a <code>text</code> key, not a plain string.</p><h4>Effect</h4><p>Without a system prompt, a question about hosting Postgres gets an answer that covers many providers. With the AWS specialist prompt, the answer focuses on AWS services, and an off-topic request (a bread recipe) is politely declined.</p><h4>Rules to remember</h4><ul><li>A system prompt cannot be an empty string.</li><li>It is processed before the user messages.</li><li>You can change it between conversations, but not in the middle of one.</li></ul>",
          keyPoints: [
            "A system prompt gives Claude a role so answers stay consistent and on topic.",
            "On Bedrock pass system=[{\"text\": ...}] to converse.",
            "System prompts cannot be empty strings.",
            "Only add the system parameter when you actually have a prompt."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your chatbot answers the first question well, but for the follow-up \"And 3 more?\" it gives a confused reply. What is the most likely cause?",
            options: [
              "The temperature was left at its default value",
              "The code sent only the newest message instead of the full history",
              "The system prompt was written as a role instead of rules",
              "The response text was read from the wrong index"
            ],
            answer: [1],
            explanation: "Bedrock and Claude store no messages, so every request must contain the full conversation. Temperature or system prompt style would not make Claude forget the earlier question.",
            source: "05-multi-turn-conversations.md"
          },
          {
            type: "single",
            q: "Your client is set to us-east-1 and calls a model ID copied from the model catalog page. You get an error saying the model does not exist. What does the course recommend?",
            options: [
              "Use an inference profile ID from the Cross-region inference section",
              "Add a system prompt that names the model",
              "Switch from converse to converse_stream",
              "Wrap the user text in a plain string instead of a list"
            ],
            answer: [0],
            explanation: "Not every model is in every region. An inference profile routes the request to a region where the model is hosted. The other changes do not affect where the model runs.",
            source: "04-making-a-request.md"
          },
          {
            type: "single",
            q: "Why is the content of a Bedrock message a list, like [{\"text\": \"...\"}], instead of a single string?",
            options: [
              "So Bedrock can store each part in its history",
              "Because each list item is sent to a different model",
              "Because one message can contain several types of content, such as text and images",
              "So the API can sort the parts by length"
            ],
            answer: [2],
            explanation: "The list lets a single message carry multiple content parts, for example an image plus a question about it. Bedrock does not store history at all.",
            source: "04-making-a-request.md"
          },
          {
            type: "single",
            q: "Spot the mistake: client.converse(modelId=model_id, messages=messages, system=\"You are an AWS support specialist.\")",
            options: [
              "The system prompt must be placed inside the messages list",
              "The system prompt must be passed as a list like [{\"text\": \"...\"}]",
              "System prompts are only allowed with converse_stream",
              "The system prompt must start with the word System"
            ],
            answer: [1],
            explanation: "On Bedrock the system parameter expects a list of dictionaries with a text key. It is a separate parameter, not a message in the list.",
            source: "07-system-prompts.md"
          },
          {
            type: "multi",
            q: "Which statements about the Bedrock API and the Anthropic API match the course? (Select all that apply.)",
            options: [
              "They are different services",
              "They are accessed through different SDKs",
              "They have different documentation",
              "Bedrock keeps the conversation history for you"
            ],
            answer: [0, 1, 2],
            explanation: "The course says they are truly different services with different SDKs and docs, so read the Bedrock docs. Neither service stores your messages.",
            source: "03-accessing-the-api.md"
          },
          {
            type: "single",
            q: "You need very fast replies for a live, user-facing chat, and the tasks are simple. Which model family fits best according to the course?",
            options: [
              "Opus",
              "Fable 5",
              "Sonnet",
              "Haiku"
            ],
            answer: [3],
            explanation: "Haiku is built for speed and cost efficiency, which suits real-time interactions. Opus and Fable 5 trade speed and cost for more capability.",
            source: "02-overview-of-claude-models.md"
          },
          {
            type: "single",
            q: "Which list order is valid for a conversation you send to converse?",
            options: [
              "user, user, assistant",
              "user, assistant, assistant, user",
              "user, assistant, user",
              "assistant, assistant, user"
            ],
            answer: [2],
            explanation: "Roles must alternate between user and assistant. Two messages with the same role in a row break the required pattern.",
            source: "05-multi-turn-conversations.md"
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
          source: "09-temperature.md",
          html: "<p>Claude generates text in three phases: <strong>tokenization</strong> (split input into tokens), <strong>prediction</strong> (give each possible next token a probability) and <strong>sampling</strong> (pick one token). This repeats until the answer is done.</p><p><strong>Temperature</strong> is a number from 0 to 1 that changes how the next token is picked.</p><ul><li><strong>Near 0</strong>: the most likely token is almost always chosen. Output is predictable. At 0 it is deterministic.</li><li><strong>Near 1</strong>: less likely tokens get a real chance. Output is more varied and creative.</li></ul><table><tr><th>Range</th><th>Good for</th></tr><tr><td>0.0 to 0.3</td><td>facts, coding help, data extraction, content moderation</td></tr><tr><td>0.4 to 0.7</td><td>summaries, educational content, problem solving</td></tr><tr><td>0.8 to 1.0</td><td>brainstorming, creative writing, marketing, jokes</td></tr></table><h4>On Bedrock</h4><p>The default temperature is <strong>1.0</strong>. You change it inside <code>inferenceConfig</code>:</p><pre><code>params = {\n    \"modelId\": model_id,\n    \"messages\": messages,\n    \"inferenceConfig\": {\"temperature\": 0.0}\n}</code></pre><p>In the course demo, movie ideas at temperature 0 kept repeating the same theme, while 1.0 gave much more varied ideas.</p>",
          keyPoints: [
            "Text generation = tokenization, prediction, sampling, repeated.",
            "Low temperature = consistent; high temperature = creative.",
            "Default temperature on Bedrock is 1.0.",
            "Set it in inferenceConfig: {\"temperature\": value}."
          ]
        },
        {
          title: "Streaming",
          source: "10-streaming.md",
          html: "<p>A full answer can take 10 to 30 seconds. Users do not want to stare at a spinner. <strong>Streaming</strong> sends text back piece by piece while it is being generated.</p><p>On Bedrock you call <code>converse_stream</code> instead of <code>converse</code>. The response contains a <code>stream</code> you can loop over. Each item is an event.</p><h4>Event order</h4><p><code>messageStart</code>, then many <code>contentBlockDelta</code> events, then <code>contentBlockStop</code>, <code>messageStop</code> and finally <code>metadata</code>. For plain text you only need the <code>contentBlockDelta</code> events.</p><pre><code>response = client.converse_stream(messages=messages, modelId=model_id)\ntext = \"\"\nfor event in response[\"stream\"]:\n    if \"contentBlockDelta\" in event:\n        chunk = event[\"contentBlockDelta\"][\"delta\"][\"text\"]\n        print(chunk, end=\"\")\n        text += chunk</code></pre><p><code>end=\"\"</code> stops Python from adding a new line after each chunk.</p><h4>In a real app</h4><ul><li>Send each chunk to the browser (for example with WebSockets or Server-Sent Events).</li><li>Show the growing answer in the UI.</li><li>Save the full message when streaming ends.</li><li>Handle errors that happen during the stream.</li></ul>",
          keyPoints: [
            "Use converse_stream to show text as it is generated.",
            "Loop over response[\"stream\"] to read events.",
            "Text chunks live in contentBlockDelta events.",
            "Join the chunks yourself if you need the full message."
          ]
        },
        {
          title: "Controlling model output",
          source: "11-controlling-model-output.md",
          html: "<p>Besides better prompts, two techniques give you direct control: <strong>prefilled assistant messages</strong> and <strong>stop sequences</strong>.</p><h4>Prefilling</h4><p>Add an assistant message at the <em>end</em> of the list with the start of the answer you want. Claude thinks it already started answering and continues from exactly where your text ends. It does not repeat your text.</p><pre><code>add_user_message(messages, \"Is coffee or tea better for breakfast?\")\nadd_assistant_message(messages, \"Coffee is better because\")\nchat(messages)   # e.g. \"it has more caffeine.\"</code></pre><p>You must join the prefill and the reply yourself to get the full sentence. Change the prefill (\"Tea is better because\", \"They are the same because\") to steer the answer.</p><h4>Stop sequences</h4><p>Give a list of strings. As soon as Claude generates one of them, it stops. The stop sequence itself is <strong>not</strong> included. On Bedrock they go in <code>inferenceConfig</code> as <code>stopSequences</code>.</p><pre><code>\"inferenceConfig\": {\"temperature\": 1.0, \"stopSequences\": [\"5\"]}</code></pre><p>Asking to count from 1 to 10 with stop sequence \"5\" returns \"1, 2, 3, 4,\". With several stop sequences, Claude stops at whichever appears first.</p>",
          keyPoints: [
            "A final assistant message prefills the start of Claude's answer.",
            "Claude continues after the prefill and does not repeat it.",
            "Stop sequences end generation; the stop text is not returned.",
            "On Bedrock, stopSequences go inside inferenceConfig."
          ]
        },
        {
          title: "Structured data",
          source: "12-structured-data.md",
          html: "<p>When you ask for JSON, code or a list, Claude often adds a header, a markdown code block and an explanation. That is nice for reading, but bad when your app needs only the raw data (for example, a tool that generates AWS EventBridge rules that users copy).</p><h4>Prefill plus stop sequence</h4><pre><code>add_user_message(messages, \"Generate a very short event bridge rule as json\")\nadd_assistant_message(messages, \"```json\")\ntext = chat(messages, stop_sequences=[\"```\"])</code></pre><p>How it works:</p><ol><li>The prefill makes Claude believe it already opened a JSON code block, so it writes the JSON right away.</li><li>When Claude tries to close the block with three backticks, the stop sequence ends the generation.</li><li>You get only the content between the two markers.</li></ol><p>Clean up extra new lines with <code>text.strip()</code>, and use <code>json.loads()</code> to check that the JSON is valid.</p><h4>Not only JSON</h4><p>The same idea works for Python code, bulleted lists, CSV and config files. Find the delimiter Claude would naturally put around the content, prefill the opening one and stop at the closing one.</p>",
          keyPoints: [
            "Claude tends to wrap structured output in extra text.",
            "Prefill the opening delimiter and stop at the closing one.",
            "Strip whitespace and parse with json.loads to validate.",
            "Works for any format with clear delimiters."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You are building a feature that extracts invoice numbers from emails and must give the same result every time. Which temperature range fits best?",
            options: [
              "0.0 to 0.3",
              "0.4 to 0.7",
              "0.8 to 1.0",
              "Leave the default because it is the most precise"
            ],
            answer: [0],
            explanation: "Data extraction is listed under low temperature, which makes the most likely token win. The default on Bedrock is 1.0, which is the most creative setting, not the most precise.",
            source: "09-temperature.md"
          },
          {
            type: "single",
            q: "While looping over response[\"stream\"] from converse_stream, which events contain the generated text chunks?",
            options: [
              "messageStart",
              "metadata",
              "messageStop",
              "contentBlockDelta"
            ],
            answer: [3],
            explanation: "The text pieces are inside contentBlockDelta events at event[\"contentBlockDelta\"][\"delta\"][\"text\"]. The other events mark the start, end or extra data.",
            source: "10-streaming.md"
          },
          {
            type: "single",
            q: "You prefill the assistant message with \"Tea is better because\" and Claude returns \"it is gentler on the stomach.\" What should your app show the user?",
            options: [
              "Only Claude's returned text",
              "The prefill text joined with Claude's returned text",
              "The prefill text only, because Claude repeats it",
              "Nothing, because prefilled answers are invalid"
            ],
            answer: [1],
            explanation: "Claude continues right after the prefill and does not repeat it, so you combine both parts to get the full sentence.",
            source: "11-controlling-model-output.md"
          },
          {
            type: "single",
            q: "You ask Claude to list the planets in order and set the stop sequence to \"Mars\". What happens?",
            options: [
              "Claude returns the full list and removes the word Mars",
              "Claude returns the list up to and including Mars",
              "Claude stops just before Mars, and Mars is not in the output",
              "Claude ignores the stop sequence because it is a word"
            ],
            answer: [2],
            explanation: "Generation stops as soon as the stop sequence appears, and the stop sequence itself is not included in the response.",
            source: "11-controlling-model-output.md"
          },
          {
            type: "single",
            q: "Users must be able to copy only the generated JSON with one click. Which approach from the course gives you clean JSON?",
            options: [
              "Set temperature to 1.0 and ask politely",
              "Prefill the assistant message with ```json and use ``` as a stop sequence",
              "Use converse_stream and print every event",
              "Put the JSON request inside the system prompt only"
            ],
            answer: [1],
            explanation: "The prefill makes Claude skip the header and start writing JSON, and the stop sequence ends output before the closing fence and any explanation.",
            source: "12-structured-data.md"
          },
          {
            type: "multi",
            q: "Which tasks does the course place in the high temperature range (0.8 to 1.0)? (Select all that apply.)",
            options: [
              "Brainstorming",
              "Content moderation",
              "Joke generation",
              "Coding assistance"
            ],
            answer: [0, 2],
            explanation: "Brainstorming and joke generation benefit from variety. Content moderation and coding help are listed under low temperature.",
            source: "09-temperature.md"
          },
          {
            type: "single",
            q: "On Bedrock, where do you put temperature and stop sequences in a converse call?",
            options: [
              "Inside each user message's content list",
              "In the system parameter",
              "As top-level arguments named temperature and stop",
              "Inside the inferenceConfig dictionary"
            ],
            answer: [3],
            explanation: "The course adds both to inferenceConfig, as temperature and stopSequences.",
            source: "11-controlling-model-output.md"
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
          source: "15-prompt-evaluation.md",
          html: "<p>Two skills work together:</p><ul><li><strong>Prompt engineering</strong>: techniques for writing better prompts (clear instructions, XML tags, examples and more).</li><li><strong>Prompt evaluation</strong>: automated testing that gives you <em>objective scores</em> for a prompt. You can test against expected answers, compare prompt versions and look for errors.</li></ul><h4>Three paths after writing a prompt</h4><ol><li>Test it once and ship it. High risk: real users send inputs you never imagined.</li><li>Test it a few times and fix one or two corner cases. Better, but still risky.</li><li>Run it through an <strong>evaluation pipeline</strong>, get a score, and improve it based on data. More work and cost at first, but much more confidence.</li></ol><p>The course says options 1 and 2 are traps that every engineer falls into. We test with inputs that seem obvious to us. Evaluation gives you a way to measure whether each change really helps, which is the base for all the prompt engineering techniques that follow.</p>",
          keyPoints: [
            "Engineering improves prompts; evaluation measures them.",
            "Testing a prompt only once or twice is a common trap.",
            "An eval pipeline gives objective scores to compare versions.",
            "Measure first so you can prove each change helps."
          ]
        },
        {
          title: "A typical eval workflow",
          source: "16-a-typical-eval-workflow.md",
          html: "<p>A basic evaluation has five steps:</p><ol><li><strong>Draft a prompt</strong> with a placeholder for the input, e.g. <code>Please answer the user's question: {question}</code>.</li><li><strong>Create a dataset</strong> of sample inputs. You can write it by hand or have Claude generate it. Real datasets may have hundreds or thousands of records; the demo uses three questions.</li><li><strong>Run each input through Claude</strong> by merging it into the prompt.</li><li><strong>Grade each answer</strong>, for example from 1 to 10 (10 = perfect, 1 = poor). Average the scores. In the example, scores 10, 4 and 9 average 7.66.</li><li><strong>Change the prompt and repeat.</strong> Adding \"Answer the question with ample detail\" raised the score to 8.7.</li></ol><p>Because both versions are scored the same way, you can compare them objectively instead of guessing. Start small and add more advanced grading as you need it.</p><h4>Building it in code</h4><p>The course writes three functions: <code>run_prompt</code> (merge a test case into the prompt and call Claude), <code>run_test_case</code> (run the prompt and grade it) and <code>run_eval</code> (loop over the dataset and collect results). Using a faster model such as Haiku is a good fit for generating test data.</p>",
          keyPoints: [
            "Steps: draft prompt, build dataset, run through Claude, grade, iterate.",
            "Datasets can be written by hand or generated by Claude.",
            "Average the grades to get one score per prompt version.",
            "Compare versions using the same dataset and grader."
          ]
        },
        {
          title: "Model based grading",
          source: "19-model-based-grading.md",
          html: "<p>A <strong>grader</strong> takes the model's output and returns a measurable signal, usually a number from 1 to 10.</p><table><tr><th>Grader</th><th>How</th><th>Good for</th></tr><tr><td>Code</td><td>Your own code checks the output</td><td>length, required or banned words, JSON/Python/regex syntax, readability</td></tr><tr><td>Model</td><td>Another API call asks a model to judge</td><td>quality, instruction following, completeness, helpfulness, safety</td></tr><tr><td>Human</td><td>People review outputs</td><td>very flexible, but slow and tedious</td></tr></table><h4>Define criteria first</h4><p>For a code-generation prompt the course uses: <strong>format</strong> (only code, no explanation), <strong>valid syntax</strong> and <strong>task following</strong>. Format and syntax suit code graders; task following suits a model grader.</p><h4>Ask for more than a number</h4><p>The model grader prompt asks for <em>strengths</em>, <em>weaknesses</em>, <em>reasoning</em> and a <em>score</em>, returned as JSON (using the prefill and stop sequence trick). Without that context, models tend to give middling scores around 6. Then use <code>statistics.mean</code> to average all scores. Model graders can be somewhat inconsistent, but they are a useful starting point.</p>",
          keyPoints: [
            "Three grader types: code, model, human.",
            "Write clear evaluation criteria before building graders.",
            "Model graders handle fuzzy criteria like task following.",
            "Ask the grader for strengths, weaknesses and reasoning with the score."
          ]
        },
        {
          title: "Code based grading",
          source: "20-code-based-grading.md",
          html: "<p>A code grader checks <strong>format</strong> and <strong>syntax</strong>. If the output parses, it scores 10; if parsing fails, it scores 0.</p><pre><code>def validate_json(text):\n    try:\n        json.loads(text.strip())\n        return 10\n    except json.JSONDecodeError:\n        return 0</code></pre><p>Similar functions use <code>ast.parse()</code> for Python and <code>re.compile()</code> for regular expressions.</p><h4>Tell the grader what to expect</h4><p>Add a <code>format</code> field (json, python or regex) to each test case so the grader knows which validator to use.</p><h4>Improve the prompt</h4><p>Add instructions like \"Respond only with Python, JSON, or a plain Regex\" and \"Do not add any comments or commentary or explanation\". A prefill with a code fence plus a stop sequence also helps.</p><h4>Combine scores</h4><pre><code>score = (model_score + syntax_score) / 2</code></pre><p>This gives equal weight to content quality and technical correctness. You can change the weights. Remember: one score alone means little. The value comes from comparing scores as you change the prompt.</p>",
          keyPoints: [
            "Code graders check that output parses: 10 if valid, 0 if not.",
            "Use json.loads, ast.parse and re.compile as validators.",
            "Store the expected format in each test case.",
            "Average model and code scores, then compare across versions."
          ]
        },
        {
          title: "Being clear and direct",
          source: "24-being-clear-and-direct.md",
          html: "<p>The course improves a meal-plan prompt for athletes step by step, using an evaluator to score each version. The first naive prompt, <em>\"What should this person eat?\"</em>, scored very low.</p><p>The <strong>first line</strong> of your prompt matters most. Make it:</p><ul><li><strong>Clear</strong>: simple language, say exactly what you want, lead with the task.</li><li><strong>Direct</strong>: use instructions, not questions, and start with an action verb like Write, Create or Generate.</li></ul><h4>Examples</h4><table><tr><th>Weak</th><th>Better</th></tr><tr><td>I need to know about those sun panel things on roofs...</td><td>Write three paragraphs about how solar panels work.</td></tr><tr><td>Geothermal sounds neat. What countries use it?</td><td>Identify three countries that use geothermal energy. Include generation stats for each.</td></tr></table><p>For the meal plan, the first line became: <code>Generate a one-day meal plan for an athlete that meets their dietary restrictions.</code> It says the action, the thing to create and the key limits. The eval score rose from 2.32 to 3.92 from this change alone.</p>",
          keyPoints: [
            "The first line of the prompt sets up everything.",
            "Use simple language and state the task up front.",
            "Give instructions with action verbs, not vague questions.",
            "Measure the change with your eval."
          ]
        },
        {
          title: "Being specific",
          source: "25-being-specific.md",
          html: "<p>If you only say \"write a short story\", Claude can go in many directions. Being specific shapes the output. There are two kinds of guidance, often used together:</p><ul><li><strong>Quality guidelines</strong>: qualities the output must have, such as length limits, structure or required content. They control <em>what</em> the output looks like.</li><li><strong>Process steps</strong>: steps Claude should follow, such as \"brainstorm three options, pick the best, outline it\". They control <em>how</em> Claude reaches the output.</li></ul><h4>Result in the course</h4><p>Adding a numbered list of guidelines to the meal-plan prompt (calorie total, protein/fat/carbs, meal timing, only allowed foods, portions in grams, budget-friendly if asked) raised the score from 3.92 to 7.86. A process-steps version scored 7.3.</p><h4>When to add steps</h4><ul><li>Troubleshooting hard problems</li><li>Decision making</li><li>Critical thinking</li><li>Any time you want Claude to consider a wider view</li></ul><p>Example: when asking why sales dropped 30%, steps make Claude check market conditions, individual performance, organization changes and customer feedback, instead of jumping to the first idea.</p>",
          keyPoints: [
            "Quality guidelines define what the output should contain.",
            "Process steps define how Claude should work through the task.",
            "Specific guidelines more than doubled the meal-plan score.",
            "Use steps for troubleshooting, decisions and critical thinking."
          ]
        },
        {
          title: "Structure with XML tags",
          source: "26-structure-with-xml-tags.md",
          html: "<p>When a prompt contains a lot of pasted content, Claude may not know where your instructions end and the data begins. <strong>XML tags</strong> act as clear delimiters.</p><pre><code>&lt;sales_records&gt;\n{sales_records}\n&lt;/sales_records&gt;</code></pre><p>Tag names do not follow any official XML standard. Make up descriptive names; specific names work better than generic ones.</p><h4>Example</h4><p>A debugging prompt that pastes your code and some library docs is confusing if both are mixed together. Wrapping them as <code>&lt;my_code&gt;...&lt;/my_code&gt;</code> and <code>&lt;docs&gt;...&lt;/docs&gt;</code> tells Claude which is the buggy code and which is the reference.</p><p>Even small inputs can benefit. In the meal plan prompt, the athlete details go inside <code>&lt;athlete_information&gt;</code>.</p><h4>Use XML tags when</h4><ul><li>you include large amounts of context or data,</li><li>the prompt has several different kinds of content,</li><li>you want obvious boundaries between sections,</li><li>pasted content could be confused with your instructions.</li></ul>",
          keyPoints: [
            "XML tags separate instructions from pasted data.",
            "Tag names are your choice; make them descriptive.",
            "Use separate tags for different kinds of content.",
            "Most useful with large or mixed inputs."
          ]
        },
        {
          title: "Providing examples",
          source: "27-providing-examples.md",
          html: "<p>Giving Claude sample input and ideal output pairs is called <strong>one-shot</strong> (one example) or <strong>multi-shot</strong> (several examples) prompting. It is one of the most effective techniques.</p><h4>Corner cases</h4><p>For tweet sentiment, sarcasm is tricky: a tweet can sound positive but mean the opposite. Show Claude an example:</p><pre><code>Be especially careful with tweets that contain sarcasm.\n&lt;sample_input&gt;\nOh yeah, I really needed a flight delay tonight! Excellent!\n&lt;/sample_input&gt;\n&lt;ideal_output&gt;\nNegative\n&lt;/ideal_output&gt;</code></pre><h4>Where to get good examples</h4><p>Open your eval report and pick the <strong>highest-scoring</strong> output (ideally a 10). Copy its input and output into the prompt as an example.</p><h4>Explain why it is good</h4><p>After the example, add a sentence that explains what makes it ideal, for example that it is well structured and fits the athlete's goals and restrictions.</p><h4>Best practices</h4><ul><li>Wrap examples in XML tags.</li><li>Say clearly what you are showing.</li><li>Pick representative examples and include tricky corner cases.</li><li>Use examples to define complex output formats, such as a specific JSON shape.</li></ul>",
          keyPoints: [
            "One-shot = one example; multi-shot = several.",
            "Examples are great for corner cases and output formats.",
            "Take your best-scoring eval outputs as examples.",
            "Explain why an example is ideal."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your model grader gives a score of 8 and your syntax grader gives 0 for the same output. Using the course's simple combining method, what is the final score?",
            options: [
              "0",
              "4",
              "8",
              "10"
            ],
            answer: [1],
            explanation: "The course averages the two scores: (8 + 0) / 2 = 4. This gives equal weight to quality and correctness.",
            source: "20-code-based-grading.md"
          },
          {
            type: "single",
            q: "For a prompt that writes Python, JSON or regex, which criterion is the best fit for a model grader rather than a code grader?",
            options: [
              "Whether the output is valid JSON",
              "Whether the output contains only code with no explanation",
              "Whether the regex compiles",
              "Whether the code actually solves the user's task"
            ],
            answer: [3],
            explanation: "Task following needs judgment, so the course gives it to a model grader. Format and syntax can be checked by code.",
            source: "19-model-based-grading.md"
          },
          {
            type: "single",
            q: "Which rewrite best follows the \"clear and direct\" advice?",
            options: [
              "I was reading about geothermal energy. Which countries use it, do you know?",
              "Geothermal energy seems interesting, maybe tell me something about it",
              "Identify three countries that use geothermal energy. Include generation stats for each.",
              "Can you possibly look into geothermal usage around the world?"
            ],
            answer: [2],
            explanation: "It starts with an action verb, states the exact task and adds a clear requirement. The others are vague questions.",
            source: "24-being-clear-and-direct.md"
          },
          {
            type: "multi",
            q: "According to the course, in which situations should you consider adding process steps to a prompt? (Select all that apply.)",
            options: [
              "Troubleshooting hard problems",
              "Decision making",
              "Critical thinking tasks",
              "Any prompt shorter than one sentence"
            ],
            answer: [0, 1, 2],
            explanation: "Steps help when you want Claude to consider a wider view, such as troubleshooting, decisions and critical thinking. Prompt length is not the reason.",
            source: "25-being-specific.md"
          },
          {
            type: "single",
            q: "A prompt pastes 200 lines of your code and then 100 lines of library docs, with no separation. Claude starts \"fixing\" the docs. What is the best fix?",
            options: [
              "Wrap the code in <my_code> tags and the docs in <docs> tags",
              "Raise the temperature so Claude explores more",
              "Move both blocks into the system prompt",
              "Remove the docs and add more code"
            ],
            answer: [0],
            explanation: "XML tags give clear boundaries so Claude can tell the code to debug from the reference docs.",
            source: "26-structure-with-xml-tags.md"
          },
          {
            type: "single",
            q: "You want to add a one-shot example to your meal-plan prompt. Where does the course suggest finding a strong example?",
            options: [
              "Write a new example by hand without testing it",
              "Use the lowest-scoring output so Claude learns what to avoid",
              "Ask the user to paste an example into the chat",
              "Pick the highest-scoring output from your eval report"
            ],
            answer: [3],
            explanation: "The eval report shows which outputs scored best; a 10 (or your top score) makes a good example input/output pair.",
            source: "27-providing-examples.md"
          },
          {
            type: "single",
            q: "Prompt v1 averaged 7.66 and prompt v2 averaged 8.7 on the same dataset and grader. What is the right conclusion?",
            options: [
              "v2 performed better on these test cases, so it is the better choice for now",
              "Both prompts are equal because both are above 7",
              "v1 is better because lower scores mean fewer errors",
              "Scores cannot be compared between versions"
            ],
            answer: [0],
            explanation: "The point of the workflow is to compare versions objectively with the same dataset and grader. Higher is better on the 1 to 10 scale.",
            source: "16-a-typical-eval-workflow.md"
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
          source: "30-introducing-tool-use.md",
          html: "<p>By default Claude only knows what it learned in training. Ask it about today's weather and it will say it has no up-to-date data. <strong>Tools</strong> connect Claude to outside data and actions.</p><h4>The flow</h4><ol><li><strong>Initial request</strong>: you send the question plus a description of the tools Claude may ask for.</li><li><strong>Tool request</strong>: Claude decides it needs data and asks for a specific tool with specific inputs.</li><li><strong>Data retrieval</strong>: your server runs the code (for example, calls a weather API).</li><li><strong>Final response</strong>: you send the result back and Claude writes the answer.</li></ol><h4>Why it feels confusing</h4><p>The code is not written in the same order as the flow. You usually write the tool function first, then its JSON schema, then the code that handles the tool use part and the tool result part, and finally you include the schema in the request. Keep the flow in mind while you build each piece.</p>",
          keyPoints: [
            "Tools give Claude access to live data and real actions.",
            "Claude asks for a tool; your server runs it.",
            "You send the result back so Claude can finish the answer.",
            "Code is written in a different order from the runtime flow."
          ]
        },
        {
          title: "Tool functions and schemas",
          source: "31-tool-functions.md",
          html: "<p>The course project is a reminder assistant. Claude may know the date but not the exact time, it is not always good at date arithmetic, and it cannot set reminders. So we build three tools: <strong>get the current date time</strong>, <strong>add a duration to a date time</strong> and <strong>set a reminder</strong>.</p><h4>Tool functions</h4><p>A tool function is a plain Python function that runs when Claude asks for it.</p><pre><code>def get_current_datetime(date_format=\"%Y-%m-%d %H:%M:%S\"):\n    return datetime.now().strftime(date_format)</code></pre><ul><li>Use clear, descriptive argument names.</li><li>Validate inputs and raise an error if they are wrong.</li><li>Return meaningful error messages: Claude may try the call again if it gets an error.</li></ul><h4>JSON Schema</h4><p>Each tool also needs a JSON Schema that tells Claude what arguments it takes. JSON Schema is a general data-validation standard, not an AI invention. Good descriptions matter:</p><ul><li>Explain what the tool does, when to use it and what it returns.</li><li>Aim for 3 to 4 sentences.</li><li>Describe each parameter in detail.</li></ul><p>On Bedrock the schema sits in a <code>toolSpec</code> with a name, description and <code>inputSchema</code>. If you are stuck, you can paste your function into Claude and ask it to write the descriptions.</p>",
          keyPoints: [
            "Tool functions are normal Python functions.",
            "Validate inputs and return useful errors so Claude can retry.",
            "A JSON Schema describes the tool's name, purpose and arguments.",
            "On Bedrock the schema uses toolSpec with an inputSchema."
          ]
        },
        {
          title: "Handling tool use responses",
          source: "33-handling-tool-use-responses.md",
          html: "<p>When Claude wants a tool, it returns an assistant message with several <strong>parts</strong>, usually a text part (\"Let me find that for you\") and a <strong>toolUse</strong> part.</p><h4>The toolUse part</h4><ul><li><code>toolUseId</code>: a unique ID; you need it when you send the result back.</li><li><code>name</code>: the tool name from your schema.</li><li><code>input</code>: a dictionary of arguments for your function.</li></ul><h4>toolChoice</h4><ul><li><strong>auto</strong>: Claude decides whether to use a tool (default).</li><li><strong>any</strong>: Claude must use a tool but picks which.</li><li><strong>specific tool</strong>: Claude must use the named tool. Handy for testing.</li></ul><h4>Updating helpers</h4><p>Change <code>add_user_message</code> and <code>add_assistant_message</code> so they accept either a string or a list of parts, and make <code>chat</code> return the full list of parts, not just the first text.</p><h4>Check the stop reason</h4><p>Look at <code>stopReason</code> in the response. If it is <code>\"tool_use\"</code>, Claude wants you to run a tool.</p>",
          keyPoints: [
            "Tool requests come as multi-part assistant messages.",
            "A toolUse part has toolUseId, name and input.",
            "toolChoice can be auto, any or a specific tool.",
            "stopReason \"tool_use\" means run the tool."
          ]
        },
        {
          title: "Running tools and sending results",
          source: "34-running-tool-functions.md",
          html: "<p>Claude can put <strong>more than one</strong> toolUse part in a single reply, so loop over all of them.</p><pre><code>def run_tools(parts):\n    results = []\n    for part in [p for p in parts if \"toolUse\" in p]:\n        use = part[\"toolUse\"]\n        try:\n            output = run_tool(use[\"name\"], use[\"input\"])\n            results.append({\"toolResult\": {\"toolUseId\": use[\"toolUseId\"],\n                \"content\": [{\"text\": json.dumps(output)}], \"status\": \"success\"}})\n        except Exception as e:\n            results.append({\"toolResult\": {\"toolUseId\": use[\"toolUseId\"],\n                \"content\": [{\"text\": f\"Error: {e}\"}], \"status\": \"error\"}})\n    return results</code></pre><p><code>run_tool</code> picks the right function by name and calls it with <code>**tool_input</code>, because Claude always sends arguments as a dictionary.</p><h4>The toolResult part</h4><ul><li><code>toolUseId</code> must match the request, so Claude knows which result belongs to which call.</li><li><code>content</code>: the tool output as a string.</li><li><code>status</code>: <code>success</code> or <code>error</code>.</li></ul><h4>Sending results back</h4><p>Add Claude's tool request to the history as an assistant message, then add the tool results as a <strong>user</strong> message, and call Claude again. Include the <strong>tool schemas again</strong> in this call; without them Claude cannot understand the tool references in the history.</p>",
          keyPoints: [
            "Handle every toolUse part, not just the first one.",
            "Unpack inputs with **tool_input.",
            "toolResult needs a matching toolUseId, content and status.",
            "Send results in a user message and include the tool schemas again."
          ]
        },
        {
          title: "Multi-turn conversations with tools",
          source: "36-multi-turn-conversations-with-tools.md",
          html: "<p>Some questions need tools and some do not. Some need several tools in a row. Your code must handle all cases. The key is the <strong>stop reason</strong>:</p><ul><li><code>tool_use</code>: Claude wants a tool.</li><li><code>end_turn</code>: Claude finished its answer.</li><li><code>max_tokens</code>: hit the output limit.</li><li><code>stop_sequence</code>: hit one of your stop sequences.</li></ul><h4>The conversation loop</h4><pre><code>def run_conversation(messages):\n    while True:\n        result = chat(messages, tools=[get_current_datetime_schema])\n        add_assistant_message(messages, result[\"parts\"])\n        if result[\"stop_reason\"] != \"tool_use\":\n            break\n        add_user_message(messages, run_tools(result[\"parts\"]))\n    return messages</code></pre><p>The loop keeps going until Claude stops for any reason other than tool use. \"What time is it?\" triggers the date tool; \"What is 1+1?\" is answered directly.</p><p>Also, the improved <code>chat</code> joins the text of <em>all</em> text parts instead of assuming the first part is text.</p><h4>Adding more tools</h4><p>Once the loop works, a new tool needs only two changes: add its schema to the tools list and add a branch for its name in <code>run_tool</code>. Then a request like \"remind me about the doctor in 100 days\" can chain all three tools.</p>",
          keyPoints: [
            "Check the stop reason after every response.",
            "Loop until the stop reason is not tool_use.",
            "Collect text from all text parts.",
            "New tool = add schema + add a case in run_tool."
          ]
        },
        {
          title: "Batch tool use",
          source: "38-batch-tool-use.md",
          html: "<p>Claude <em>can</em> request several tools in one message, but it often calls them one after another instead, even when they are independent (for example, two separate date calculations). That adds extra round trips.</p><p>The <strong>batch tool</strong> is a normal tool whose job is to run other tools. Its input is a list of <code>invocations</code>; each has a tool <code>name</code> and its <code>arguments</code> encoded as a JSON string.</p><pre><code>def run_batch(tool_input):\n    output = []\n    for inv in tool_input[\"invocations\"]:\n        args = json.loads(inv[\"arguments\"])\n        output.append({\"tool_name\": inv[\"name\"],\n                       \"output\": run_tool(inv[\"name\"], args)})\n    return output</code></pre><p>Add a branch in <code>run_tool</code>: for <code>batch_tool</code>, pass <code>tool_input</code> directly, without the <code>**</code> unpacking, because the batch tool needs the raw structure.</p><p>Result: instead of two separate tool calls, you see one batch call that contains both calculations. This pattern works well whenever you have several independent operations.</p>",
          keyPoints: [
            "Claude may call independent tools one by one.",
            "A batch tool accepts a list of tool invocations.",
            "Each invocation has a name and JSON-string arguments.",
            "One batch call replaces several round trips."
          ]
        },
        {
          title: "Structured data with tools",
          source: "39-structured-data-with-tools.md",
          html: "<p>Prefill plus stop sequences is quick, but <strong>tools give more reliable structured output</strong>. The idea: make a tool whose input schema is exactly the data shape you want. Claude \"calls\" the tool, and the arguments are your data.</p><ol><li>Write a JSON schema for the data.</li><li>Create a tool with that schema.</li><li>Send the data and the tool to Claude.</li><li>Force the tool with <code>toolChoice</code>.</li><li>Read the structured data from the tool call input. No follow-up request is needed.</li></ol><h4>toolChoice options on Bedrock</h4><ul><li><code>{\"auto\": {}}</code>: Claude decides (default).</li><li><code>{\"any\": {}}</code>: must use some tool.</li><li><code>{\"tool\": {\"name\": \"article_details\"}}</code>: must use this tool. Use this for extraction.</li></ul><h4>A flexible shortcut</h4><p>Writing big schemas is tiring. The course also shows a generic <code>to_json</code> tool that accepts any properties; you describe the wanted structure in the prompt instead. It gives roughly 90% of the quality with 10% of the setup. Keep dedicated schemas for critical production extraction and complex nested data.</p>",
          keyPoints: [
            "A tool's input schema can define the exact output shape.",
            "Force the tool with toolChoice set to that tool's name.",
            "Read the data from the tool call; no follow-up call needed.",
            "A flexible to_json tool trades some accuracy for less setup."
          ]
        },
        {
          title: "The text editor tool",
          source: "41-the-text-editor-tool.md",
          html: "<p>The <strong>text editor tool</strong> is built into Claude. It lets Claude work with files like a software engineer:</p><ul><li>view a file or directory, or a range of lines,</li><li>replace text in a file,</li><li>create new files,</li><li>insert text at a line number,</li><li>undo recent edits.</li></ul><h4>What is built in and what is not</h4><p>Only the <strong>schema</strong> is built into Claude. You still write the <strong>implementation</strong>: the functions that really read and change files when Claude asks. With custom tools you write both sides; with the text editor tool you write only the handler.</p><p>You enable it with a version-specific tool type string. The lesson notes that the current tool IDs for Bedrock are listed in the AWS documentation. Claude's requests arrive with a <code>command</code> (such as <code>view</code> or <code>str_replace</code>) and a <code>path</code>, and your <code>run_tool</code> routes each command to your code.</p><h4>Example</h4><p>Ask \"Write a one sentence description of the code in ./main.py\". Claude sends <code>{\"command\": \"view\", \"path\": \"./main.py\"}</code>, your code returns the file, and Claude describes it. Bigger requests can add a function and create a test file automatically.</p>",
          keyPoints: [
            "The text editor tool lets Claude view, create and edit files.",
            "The schema is built in; you must write the handlers.",
            "Requests carry a command and a path.",
            "Check the AWS docs for the current tool IDs."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You want Claude to always call your article_details tool so you can extract structured data. Which toolChoice should you send?",
            options: [
              "{\"auto\": {}}",
              "{\"any\": {}}",
              "{\"tool\": {\"name\": \"article_details\"}}",
              "Leave toolChoice out and ask nicely in the prompt"
            ],
            answer: [2],
            explanation: "Naming the tool forces Claude to use it. auto lets Claude skip tools, and any lets it pick a different tool.",
            source: "39-structured-data-with-tools.md"
          },
          {
            type: "single",
            q: "After a converse call, how does your loop know that Claude wants a tool to be run?",
            options: [
              "The response text contains the word \"tool\"",
              "The stopReason is \"tool_use\"",
              "The stopReason is \"end_turn\"",
              "The response has more than one text part"
            ],
            answer: [1],
            explanation: "stopReason tool_use signals a tool request. end_turn means Claude finished its answer.",
            source: "36-multi-turn-conversations-with-tools.md"
          },
          {
            type: "single",
            q: "Spot the problem: after running the tool, the second chat call sends the full message history but no tools parameter. What will likely go wrong?",
            options: [
              "Nothing, tools are only needed in the first call",
              "Bedrock will run the tool again automatically",
              "The tool result will be ignored because it is in a user message",
              "Claude will be confused by the tool references in the history because it lacks the schemas"
            ],
            answer: [3],
            explanation: "The course says to include the original tool schemas in the follow-up so Claude understands the tool use and result parts in the history.",
            source: "35-sending-tool-results.md"
          },
          {
            type: "multi",
            q: "Which fields does a Bedrock toolResult part need? (Select all that apply.)",
            options: [
              "toolUseId matching the original request",
              "content holding the tool output",
              "status set to success or error",
              "temperature used for the tool"
            ],
            answer: [0, 1, 2],
            explanation: "A tool result needs the matching ID, the output as content and a status. Temperature is a model setting, not part of a tool result.",
            source: "34-running-tool-functions.md"
          },
          {
            type: "single",
            q: "Why should a tool function raise clear errors when its inputs are invalid?",
            options: [
              "Claude may try calling the function again with better input",
              "Bedrock refuses to accept tools without errors",
              "Errors make the tool run faster",
              "Errors are needed to end the conversation loop"
            ],
            answer: [0],
            explanation: "The course notes that Claude will try again if it gets an error, so a meaningful message helps it correct the call.",
            source: "31-tool-functions.md"
          },
          {
            type: "single",
            q: "A user asks for two independent date calculations, and Claude keeps doing them in two separate rounds. What does the course suggest?",
            options: [
              "Lower the temperature to 0",
              "Add a batch tool that can invoke several tools in one call",
              "Remove the date tool and let Claude guess",
              "Split the user question into two chats"
            ],
            answer: [1],
            explanation: "A batch tool encourages Claude to group independent calls into one request, which reduces round trips.",
            source: "38-batch-tool-use.md"
          },
          {
            type: "single",
            q: "What is true about the text editor tool?",
            options: [
              "Claude edits your files directly without any code from you",
              "You must write both a full schema and the implementation",
              "Its schema is built into Claude, but you must implement the file operations",
              "It can only view files, not change them"
            ],
            answer: [2],
            explanation: "Claude already knows the schema, but your code has to perform the view, replace, create, insert and undo actions.",
            source: "41-the-text-editor-tool.md"
          },
          {
            type: "single",
            q: "In run_tool, how should you pass Claude's input to a normal tool like get_current_datetime?",
            options: [
              "Pass the input as one string argument",
              "Convert it to a list first",
              "Ignore the input and use defaults",
              "Unpack the dictionary with **tool_input"
            ],
            answer: [3],
            explanation: "Claude always sends arguments as a dictionary, so you splat it into keyword arguments. Only the batch tool takes the raw input.",
            source: "34-running-tool-functions.md"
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
          source: "43-introducing-retrieval-augmented-generation.md",
          html: "<p>Imagine an 800-page financial report and a question like \"What risk factors does this company have?\".</p><h4>Option 1: put everything in the prompt</h4><ul><li>Very long documents may not fit (hard token limits).</li><li>Claude becomes less effective with extremely long prompts.</li><li>Bigger prompts cost more and are slower.</li></ul><h4>Option 2: RAG</h4><p><strong>Retrieval Augmented Generation</strong> splits the document into chunks ahead of time. For each question, you find the most relevant chunks and put only those in the prompt.</p><p>Benefits: Claude focuses on relevant text, it scales to huge documents and many documents, and prompts are smaller, faster and cheaper.</p><p>Challenges: you need a preprocessing step, a search method, the retrieved chunks may miss some context, and there are many ways to chunk text.</p><p>RAG is worth it when users ask specific questions about large documents or collections. Sometimes the simple \"put it all in the prompt\" approach is fine; decide based on your app.</p>",
          keyPoints: [
            "Stuffing a whole document into the prompt hits limits and costs more.",
            "RAG retrieves only the chunks relevant to each question.",
            "RAG adds work: chunking and search.",
            "Choose RAG when documents are large or many."
          ]
        },
        {
          title: "Text chunking strategies",
          source: "44-text-chunking-strategies.md",
          html: "<p>How you chunk text strongly affects RAG quality. Bad chunks can put the wrong context in the prompt. For example, a medical section that uses the word \"bug\" could be retrieved for a question about software bugs.</p><h4>Three strategies</h4><ul><li><strong>Size-based</strong>: equal-length pieces. Easy and works on any text, but can cut sentences and lose context. Adding <strong>overlap</strong> (some characters from neighbor chunks) helps keep context at the edges.</li><li><strong>Structure-based</strong>: split on headers, paragraphs or sections. Excellent for well-formatted documents such as markdown, but needs guaranteed structure.</li><li><strong>Semantic-based</strong>: group related sentences using NLP techniques.</li></ul><pre><code>def chunk_by_section(document_text):\n    return re.split(r\"\\n## \", document_text)</code></pre><h4>Choosing</h4><ul><li>Character-based: the safest fallback, for example for user uploads with unknown formatting.</li><li>Sentence-based: good for prose, but can struggle with code or text that uses periods in unusual ways.</li><li>Section-based: best when documents are consistently structured.</li></ul><p>Start simple, test with your real documents and refine.</p>",
          keyPoints: [
            "Chunking quality drives retrieval quality.",
            "Size-based is simple; overlap reduces lost context.",
            "Structure-based needs reliably formatted documents.",
            "Character-based chunking is the safest fallback."
          ]
        },
        {
          title: "Text embeddings",
          source: "45-text-embeddings.md",
          html: "<p>After chunking, you need to find the chunks related to the user's question. The common method is <strong>semantic search</strong>, which uses <strong>text embeddings</strong>.</p><p>An embedding is a list of numbers that represents the <em>meaning</em> of a text. You feed text to an embedding model and get back a long list of numbers (typically 1024), each between -1 and +1. You can imagine each number as a score for some quality, but in reality we do not know what each number means; the model learns them in training.</p><h4>Embeddings on Bedrock</h4><p>The course uses the Amazon Titan embedding model through <code>invoke_model</code>:</p><pre><code>body = json.dumps({\"inputText\": text, \"dimensions\": 1024, \"normalize\": True})\nresponse = client.invoke_model(modelId=\"amazon.titan-embed-text-v2:0\", body=body,\n    accept=\"application/json\", contentType=\"application/json\")\nembedding = json.loads(response.get(\"body\").read())[\"embedding\"]</code></pre><p>You may need to request access to the Titan model in the Bedrock console. If version 2 is not available, version 1 is fine for learning.</p><p>Similar texts get similar numbers, so you can compare a question with chunks mathematically, even when they share no exact words.</p>",
          keyPoints: [
            "Embeddings turn text meaning into numbers.",
            "Values range from -1 to +1; their exact meaning is unknown.",
            "On Bedrock the course uses Titan embeddings via invoke_model.",
            "Similar meaning gives similar embeddings."
          ]
        },
        {
          title: "The full RAG flow",
          source: "46-the-full-rag-flow.md",
          html: "<ol><li><strong>Chunk</strong> the source documents.</li><li><strong>Embed</strong> each chunk.</li><li><strong>Store</strong> the embeddings in a <em>vector database</em>. Embeddings are usually <em>normalized</em> to length 1 first (the API often does this for you).</li><li>When a user asks a question, <strong>embed the query</strong> with the same model.</li><li><strong>Find the most similar</strong> stored embeddings.</li><li><strong>Build a prompt</strong> with the question and the best chunks.</li><li>Send it to Claude.</li></ol><p>Steps 1 to 3 are preprocessing, done ahead of time.</p><h4>Cosine similarity and distance</h4><p>Vector databases compare embeddings with <strong>cosine similarity</strong>, the cosine of the angle between two vectors. It ranges from -1 to 1: near 1 = very similar, near 0 = unrelated, near -1 = opposite.</p><p>Many databases report <strong>cosine distance</strong> = 1 - cosine similarity. Here <em>smaller</em> means <em>more similar</em>.</p><p>In the lesson, a question about software engineering had similarity 0.983 with the software chunk and only 0.398 with the medical chunk.</p><h4>Store the text too</h4><p>When implementing it, store each chunk's text with its embedding. A search that returns only numbers is useless for building a prompt.</p>",
          keyPoints: [
            "Preprocess: chunk, embed, store in a vector database.",
            "At query time: embed the question, search, build the prompt.",
            "Cosine similarity near 1 means similar.",
            "Cosine distance = 1 - similarity; lower means closer."
          ]
        },
        {
          title: "BM25 lexical search",
          source: "48-bm25-lexical-search.md",
          html: "<p>Semantic search looks for <em>meaning</em>, so it can miss <strong>exact terms</strong>. Searching for an incident ID like <code>INC-2023-Q4-011</code> may return sections that feel similar but do not mention it.</p><p>The fix is <strong>hybrid search</strong>: run semantic search and <strong>lexical search</strong> side by side, then merge the results.</p><h4>How BM25 works</h4><ol><li>Tokenize the query into terms.</li><li>Count how often each term appears across all documents.</li><li>Give <strong>rare terms more weight</strong> (a rare ID matters more than \"the\").</li><li>Score chunks that contain more of the high-weight terms higher.</li></ol><pre><code>store = BM25Index()\nfor chunk in chunks:\n    store.add_document({\"content\": chunk})\nresults = store.search(\"What happened with INC-2023-Q4-011?\", 3)</code></pre><p>The BM25 index has the same <code>add_document</code> and <code>search</code> API as the vector index, which makes it easy to combine them. With BM25 the sections that really mention the incident rank at the top.</p>",
          keyPoints: [
            "Semantic search can miss exact keywords and IDs.",
            "BM25 is a lexical search that weights rare terms higher.",
            "Hybrid search runs both and merges the results.",
            "Matching APIs make indexes easy to combine."
          ]
        },
        {
          title: "A multi-search RAG pipeline",
          source: "49-a-multi-search-rag-pipeline.md",
          html: "<p>A <code>Retriever</code> class wraps several indexes (for example a VectorIndex and a BM25Index). It sends documents and queries to all of them and merges the results.</p><h4>Reciprocal Rank Fusion (RRF)</h4><p>Each index scores results in its own way, so you cannot just add the scores. RRF uses <strong>ranks</strong> instead:</p><pre><code>RRF_score(d) = sum of 1 / (k + rank_i(d))</code></pre><p><code>k</code> is a constant, typically 60; the lesson uses 1 to make the math easy.</p><p>Example with k = 1. Vector results: Section 2, 7, 6. BM25 results: Section 6, 2, 7.</p><ul><li>Section 2: 1/(1+1) + 1/(1+2) = 0.833</li><li>Section 6: 1/(1+3) + 1/(1+1) = 0.75</li><li>Section 7: 1/(1+2) + 1/(1+3) = 0.583</li></ul><p>Final order: Section 2, Section 6, Section 7.</p><h4>Easy to extend</h4><p>Because every index has <code>add_document()</code> and <code>search()</code>, you can add new search methods to the retriever without changing the rest.</p>",
          keyPoints: [
            "A Retriever coordinates several search indexes.",
            "RRF merges results by rank, not raw score.",
            "Score = sum of 1/(k + rank) across indexes.",
            "A shared interface makes new indexes plug-and-play."
          ]
        },
        {
          title: "Reranking results",
          source: "50-reranking-results.md",
          html: "<p>Hybrid search can still put a less relevant chunk first. For \"What did the eng team do with INC-2023-Q4-011?\", the cybersecurity section may rank above the software engineering section.</p><p><strong>Re-ranking</strong> adds one more step: send the merged results and the question to Claude and ask it to return the most relevant documents in order.</p><h4>Return IDs, not text</h4><p>Asking Claude to copy whole chunks back would be slow. Instead, give each chunk a unique ID ahead of time and ask Claude to return only the IDs in order, like <code>[\"1p5g\", \"51n3\", \"ab83\"]</code>.</p><pre><code>&lt;user_question&gt;...&lt;/user_question&gt;\n&lt;documents&gt;\n  &lt;document&gt;&lt;document_id&gt;...&lt;/document_id&gt;&lt;document_content&gt;...&lt;/document_content&gt;&lt;/document&gt;\n&lt;/documents&gt;\nReturn the 3 most relevant docs, in order of decreasing relevance.</code></pre><h4>Trade-off</h4><p>Re-ranking adds <strong>latency</strong> (you wait for another Claude call) but improves <strong>accuracy</strong>, because Claude understands that a question about the engineering team should favor the engineering section.</p>",
          keyPoints: [
            "Re-ranking asks Claude to reorder retrieved chunks by relevance.",
            "Give chunks IDs and ask Claude to return only IDs.",
            "It costs extra latency but improves accuracy."
          ]
        },
        {
          title: "Contextual retrieval",
          source: "51-contextual-retrieval.md",
          html: "<p>When you split a document, each chunk loses its link to the whole document. <strong>Contextual retrieval</strong> fixes this during preprocessing.</p><p>For each chunk, send Claude the chunk and the source document, and ask for a short snippet that places the chunk in the document \"for the purposes of improving search retrieval\". Then store <em>context + chunk</em> together in both the vector and BM25 indexes.</p><p>Generated context might say that a chunk is Section 2 of an annual research review, that it is about software engineering, and that the same incident ID also appears in the Cybersecurity section.</p><h4>Very large documents</h4><p>If the whole document does not fit, give Claude a reduced context:</p><ul><li>a few chunks from the <strong>start</strong> of the document (often a summary or abstract), and</li><li>the chunks <strong>just before</strong> the target chunk.</li></ul><p>For simple documents the gain may be small. It becomes more valuable as documents get more complex, with many cross-references between sections.</p>",
          keyPoints: [
            "Chunks lose context when split from the document.",
            "Ask Claude to write a short situating context for each chunk.",
            "Store the context plus chunk in your indexes.",
            "For huge documents, use starting chunks plus preceding chunks."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "multi",
            q: "Why can putting an entire 800-page report into one prompt be a bad idea? (Select all that apply.)",
            options: [
              "It may exceed hard token limits",
              "Claude becomes less effective with extremely long prompts",
              "Larger prompts cost more and take longer",
              "Claude cannot read text that came from a PDF report"
            ],
            answer: [0, 1, 2],
            explanation: "The course lists limits, reduced effectiveness, cost and speed. It does not say Claude cannot read report text.",
            source: "43-introducing-retrieval-augmented-generation.md"
          },
          {
            type: "single",
            q: "Your app lets users upload any kind of text file, with no guarantee of headers or formatting. Which chunking strategy does the course call the safest bet?",
            options: [
              "Character-based chunking",
              "Section-based chunking on ## headers",
              "Sentence-based chunking only",
              "No chunking at all"
            ],
            answer: [0],
            explanation: "Character-based chunking works on any text. Section-based needs reliable structure, and sentence splitting can struggle with code or odd punctuation.",
            source: "44-text-chunking-strategies.md"
          },
          {
            type: "single",
            q: "Your vector database returns cosine distances of 0.71 for chunk A and 0.92 for chunk B. Which chunk is more similar to the query?",
            options: [
              "Chunk B, because a higher number means more similar",
              "They are equally similar",
              "Chunk A, because a lower distance means more similar",
              "You cannot tell without the raw embeddings"
            ],
            answer: [2],
            explanation: "Cosine distance is 1 minus cosine similarity, so smaller distances mean closer matches.",
            source: "46-the-full-rag-flow.md"
          },
          {
            type: "single",
            q: "Users often search for exact ticket IDs, and semantic search keeps returning sections that do not mention the ID. What should you add?",
            options: [
              "A larger embedding dimension",
              "A higher temperature",
              "More overlap between chunks",
              "A BM25 lexical index combined with the vector index"
            ],
            answer: [3],
            explanation: "BM25 gives rare exact terms like IDs high weight. Combining it with semantic search gives hybrid retrieval.",
            source: "48-bm25-lexical-search.md"
          },
          {
            type: "single",
            q: "Using Reciprocal Rank Fusion with k = 1, a chunk is ranked 1st by one index and 3rd by another. What is its RRF score?",
            options: [
              "0.583",
              "0.75",
              "0.833",
              "1.0"
            ],
            answer: [1],
            explanation: "1/(1+1) + 1/(1+3) = 0.5 + 0.25 = 0.75.",
            source: "49-a-multi-search-rag-pipeline.md"
          },
          {
            type: "single",
            q: "When re-ranking with Claude, why does the course give each chunk an ID?",
            options: [
              "So Claude can return a short list of IDs instead of copying whole chunks",
              "Because Bedrock rejects documents without IDs",
              "So the embeddings can be normalized",
              "To make BM25 ignore common words"
            ],
            answer: [0],
            explanation: "Returning IDs is much faster than waiting for Claude to copy large chunks of text back.",
            source: "50-reranking-results.md"
          },
          {
            type: "single",
            q: "In contextual retrieval, what do you store in the retriever for each chunk?",
            options: [
              "Only the embedding numbers",
              "The whole source document",
              "Only Claude's summary of the document",
              "Claude's short situating context joined with the original chunk text"
            ],
            answer: [3],
            explanation: "The generated context is combined with the chunk to form a contextualized chunk, which is added to the vector and BM25 indexes.",
            source: "51-contextual-retrieval.md"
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
          source: "53-extended-thinking.md",
          html: "<p><strong>Extended thinking</strong> gives Claude time to reason before it answers. The response then has two parts: a <strong>reasoning content</strong> part (its thinking) and a <strong>text</strong> part (the final answer).</p><h4>Trade-offs</h4><ul><li>Better accuracy on complex tasks.</li><li>Higher cost: you pay for the thinking tokens.</li><li>More latency: thinking takes time.</li></ul><p>Decide with your evaluations: first optimize the prompt, and only turn on thinking if accuracy is still not good enough.</p><h4>Signatures and redaction</h4><p>Reasoning content comes with a cryptographic <strong>signature</strong>. It proves the thinking was not changed when you send it back in later turns, which prevents safety issues from edited reasoning. If safety systems flag the thinking, you get <code>redactedContent</code> instead: encrypted, not readable, but you can still pass it back so Claude keeps its context. There is a special test string that forces a redacted response so you can test this case.</p><h4>Turning it on</h4><pre><code>additional_model_fields[\"thinking\"] = {\n    \"type\": \"enabled\",\n    \"budget_tokens\": thinking_budget\n}</code></pre><p>The budget is how many tokens Claude may spend thinking. The minimum is <strong>1024</strong>. Use your evals to pick the right budget.</p>",
          keyPoints: [
            "Thinking adds a reasoning part before the final text.",
            "It improves hard tasks but costs more and is slower.",
            "Signatures stop edits to thinking; redacted thinking can still be sent back.",
            "Minimum thinking budget is 1024 tokens."
          ]
        },
        {
          title: "Image support",
          source: "54-image-support.md",
          html: "<p>Claude can analyze, compare and count things in images.</p><h4>Limits on Bedrock (from the lesson)</h4><ul><li>Up to 20 images across all messages in one request.</li><li>Max size 3.75MB; max width/height 8000px.</li><li>Token cost per image is about (width x height) / 750.</li></ul><h4>Sending an image</h4><pre><code>with open(\"image.png\", \"rb\") as f:\n    image_bytes = f.read()\nadd_user_message(messages, [\n    {\"image\": {\"format\": \"png\", \"source\": {\"bytes\": image_bytes}}},\n    {\"text\": \"What do you see in this image?\"}\n])</code></pre><p>Add one image part per image. With several images, Claude can compare them.</p><h4>Prompting still matters</h4><p>All prompt engineering techniques apply to images. Instead of \"How many marbles are there?\", give a method: number each marble one at a time, then verify by counting again row by row. One-shot examples (an example image with its correct answer) also help.</p><p>Real example: fire risk checks for insurers using satellite images, looking at dense trees near the house, hard access for emergency vehicles and branches over the roof. Detailed step-by-step prompts work much better than a simple \"give a risk score\".</p>",
          keyPoints: [
            "Images are sent as image parts with format and bytes.",
            "Lesson limits: 20 images, 3.75MB, 8000px.",
            "Tokens per image are about width x height / 750.",
            "Use steps and examples to improve vision accuracy."
          ]
        },
        {
          title: "PDF support",
          source: "55-pdf-support.md",
          html: "<p>Claude can read PDFs much like images. Read the file as bytes and send a <strong>document</strong> part:</p><pre><code>with open(\"./earth.pdf\", \"rb\") as f:\n    file_bytes = f.read()\nadd_user_message(messages, [\n    {\"document\": {\"format\": \"pdf\", \"name\": \"earth\",\n                  \"source\": {\"bytes\": file_bytes}}},\n    {\"text\": \"Summarize this document in one sentence\"}\n])</code></pre><h4>Differences from images</h4><ul><li>Use <code>\"document\"</code> instead of <code>\"image\"</code>.</li><li>Set <code>\"format\": \"pdf\"</code>.</li><li>Add a <code>\"name\"</code>: the file name without the extension.</li><li><code>\"source\"</code> holds the bytes.</li></ul><h4>What Claude can do</h4><p>Summarize, answer questions, analyze structure, handle multi-page documents, and work with PDFs that contain both text and images. Combined with citations, this is useful for research and document analysis.</p>",
          keyPoints: [
            "Send PDFs as a document part with format pdf.",
            "Include a name (file name without extension).",
            "Claude handles multi-page PDFs with text and images.",
            "PDF support pairs well with citations."
          ]
        },
        {
          title: "Citations",
          source: "56-citations.md",
          html: "<p>Users often have to trust that the AI read a document correctly. <strong>Citations</strong> show exactly where each piece of information came from.</p><p>Turn them on with one extra field in the document part:</p><pre><code>{\"document\": {\"format\": \"pdf\", \"name\": \"earth\",\n              \"source\": {\"bytes\": file_bytes},\n              \"citations\": {\"enabled\": True}}}</code></pre><h4>What changes in the response</h4><p>Instead of only text parts, you also get <strong>citations content</strong> parts. They link statements to the source: which document, which pages, and the exact text that supports the statement.</p><h4>Why it matters</h4><ul><li><strong>Verification</strong>: users can check the source.</li><li><strong>Confidence</strong>: knowing the source builds trust.</li><li><strong>Transparency</strong>: the answer becomes auditable.</li><li><strong>Accuracy</strong>: citations encourage careful extraction.</li></ul><p>Citations are especially valuable in professional, academic and research settings.</p>",
          keyPoints: [
            "Add \"citations\": {\"enabled\": True} to the document part.",
            "Responses then include citation parts pointing to source text.",
            "Citations let users verify answers.",
            "Useful wherever accuracy and attribution matter."
          ]
        },
        {
          title: "Prompt caching",
          source: "57-prompt-caching.md",
          html: "<p>Before generating text, Claude does a lot of work on your input: it tokenizes the prompt, creates embeddings and adds context from surrounding text. Normally, all that work is thrown away after the response.</p><p>In a conversation you resend the same earlier messages each time, so Claude repeats the same work again and again.</p><p><strong>Prompt caching</strong> saves that work. The first request <em>writes</em> to the cache; later requests with the same content <em>read</em> from it.</p><ul><li>Requests using the cache are <strong>cheaper and faster</strong>.</li><li>The cache lives for <strong>5 minutes</strong>.</li><li>It only helps when you resend the same content, which happens very often: system prompts, conversation history, large documents.</li></ul>",
          keyPoints: [
            "Caching reuses the input-processing work from earlier requests.",
            "First request writes; follow-ups read.",
            "Cached requests are cheaper and faster.",
            "The cache lasts 5 minutes."
          ]
        },
        {
          title: "Rules of prompt caching",
          source: "58-rules-of-prompt-caching.md",
          html: "<p>Caching is <strong>not automatic</strong>. You add a <strong>cache point</strong> part. Everything <em>before</em> the cache point is cached; anything after it is not.</p><pre><code>{\"role\": \"user\", \"content\": [\n    {\"text\": long_text},\n    {\"cachePoint\": {\"type\": \"default\"}}\n]}</code></pre><h4>The rules</h4><ul><li>The cache is used only if the content before the cache point is <strong>exactly identical</strong>. Adding even one word such as \"Please\" at the start means no cache hit.</li><li>Cache points can span several messages, including assistant messages.</li><li>The cached content must be at least <strong>1024 tokens</strong> in total.</li><li>Cache points also work in <strong>system prompts</strong> and <strong>tool lists</strong>. These are the best places, because they rarely change.</li></ul><pre><code>system = [{\"text\": \"You are a senior software...\"},\n          {\"cachePoint\": {\"type\": \"default\"}}]\ntools = [{\"toolSpec\": schema_a}, {\"toolSpec\": schema_b},\n         {\"cachePoint\": {\"type\": \"default\"}}]</code></pre><p>In the follow-up demo, the response usage shows a cache write on the first request and a cache read on the next one within five minutes.</p>",
          keyPoints: [
            "Add a cachePoint part to choose what gets cached.",
            "Everything before the cache point must be identical to hit.",
            "Minimum of 1024 tokens to cache.",
            "System prompts and tool lists are the best cache targets."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Your prompt is already well optimized, but your evals still show too many mistakes on a complex reasoning task. What does the course suggest trying?",
            options: [
              "Switch off the system prompt",
              "Raise the temperature to 1.0",
              "Enable extended thinking and tune the budget with evals",
              "Send the same request twice and pick one"
            ],
            answer: [2],
            explanation: "Extended thinking is recommended after prompt optimization, when accuracy is still not enough; evals guide the budget.",
            source: "53-extended-thinking.md"
          },
          {
            type: "single",
            q: "What is the purpose of the signature attached to Claude's reasoning content?",
            options: [
              "To prove the thinking text was not modified when you send it back",
              "To identify which AWS region produced the answer",
              "To encrypt the final answer for the user",
              "To count how many tokens were used"
            ],
            answer: [0],
            explanation: "The signature verifies the thinking has not been tampered with, which prevents safety issues from edited reasoning.",
            source: "53-extended-thinking.md"
          },
          {
            type: "single",
            q: "Using the course formula, about how many tokens does a 1500 x 1000 pixel image use?",
            options: [
              "750",
              "2,000",
              "1,000",
              "1,500"
            ],
            answer: [1],
            explanation: "(1500 x 1000) / 750 = 2,000 tokens.",
            source: "54-image-support.md"
          },
          {
            type: "single",
            q: "Spot the mistake in this PDF part: {\"image\": {\"format\": \"pdf\", \"name\": \"earth\", \"source\": {\"bytes\": file_bytes}}}",
            options: [
              "The name must include the .pdf extension",
              "It should use the key \"document\" instead of \"image\"",
              "PDF bytes must be converted to text first",
              "The format must be \"application\""
            ],
            answer: [1],
            explanation: "PDFs are sent as a document part. The name is given without the extension.",
            source: "55-pdf-support.md"
          },
          {
            type: "single",
            q: "You placed a cache point after a long system prompt. On the next request you add \"Please\" at the start of that system prompt. What happens?",
            options: [
              "The cache is read anyway because most text is the same",
              "Only the word Please is processed again",
              "The cache lasts longer because the prompt changed",
              "The cache is not used, because content before the cache point must be identical"
            ],
            answer: [3],
            explanation: "Any change before the cache point, even one word, prevents a cache hit, so everything is processed again.",
            source: "58-rules-of-prompt-caching.md"
          },
          {
            type: "multi",
            q: "Which statements about prompt caching match the course? (Select all that apply.)",
            options: [
              "Cached content must be at least 1024 tokens",
              "The cache lives for about 5 minutes",
              "System prompts and tool definitions are good cache targets",
              "Caching is turned on automatically for every request"
            ],
            answer: [0, 1, 2],
            explanation: "You must add cache points yourself; caching is not automatic. The other three are rules from the lessons.",
            source: "58-rules-of-prompt-caching.md"
          },
          {
            type: "single",
            q: "How do you turn on citations for a PDF you send to Claude on Bedrock?",
            options: [
              "Set temperature to 0",
              "Ask for sources in the system prompt",
              "Add \"citations\": {\"enabled\": True} inside the document part",
              "Use converse_stream instead of converse"
            ],
            answer: [2],
            explanation: "Citations are enabled with one field in the document dictionary; the response then includes citation parts.",
            source: "56-citations.md"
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
          source: "61-introducing-mcp.md",
          html: "<p><strong>Model Context Protocol (MCP)</strong> is a communication layer that gives Claude tools and context without you writing all the integration code.</p><p>Without MCP, letting users ask about their GitHub data means writing a schema and a function for every GitHub feature: repos, pull requests, issues, projects and more. That is a lot of code to write, test and maintain.</p><p>With MCP, an <strong>MCP Server</strong> wraps an outside service (GitHub, AWS, a database) and already provides the tools. Your app is the <strong>MCP Client</strong> and connects to it. MCP servers can offer <em>tools</em>, <em>prompts</em> and <em>resources</em>.</p><h4>Common questions</h4><ul><li><strong>Who writes MCP servers?</strong> Anyone. Often the service provider makes an official one.</li><li><strong>How is it different from calling an API directly?</strong> With a direct API you still write the tool schemas and functions; an MCP server has them ready.</li><li><strong>Is MCP the same as tool use?</strong> No. Tool use is Claude calling functions. MCP is about <em>who provides</em> those functions: someone else has already built them.</li></ul>",
          keyPoints: [
            "MCP moves tool definitions and execution into MCP servers.",
            "Your app acts as the MCP client.",
            "Servers can provide tools, prompts and resources.",
            "MCP and tool use work together; MCP changes who writes the tools."
          ]
        },
        {
          title: "MCP clients",
          source: "62-mcp-clients.md",
          html: "<p>The <strong>MCP client</strong> is the bridge between your server and an MCP server. It handles messages and protocol details.</p><p>MCP is <strong>transport agnostic</strong>: client and server can talk in different ways. Most commonly they run on the same machine and talk through standard input/output, but HTTP, WebSockets and other protocols are possible.</p><h4>Main message types</h4><ul><li><code>ListToolsRequest</code> / <code>ListToolsResult</code>: \"which tools do you have?\"</li><li><code>CallToolRequest</code> / <code>CallToolResult</code>: \"run this tool with these arguments\".</li></ul><h4>Full flow for \"What repositories do I have?\"</h4><ol><li>Your server asks the MCP client for the tool list (ListToolsRequest).</li><li>Your server sends the question and the tools to Claude.</li><li>Claude replies with a tool use request.</li><li>Your server asks the MCP client to run the tool (CallToolRequest).</li><li>The MCP server calls GitHub and returns a CallToolResult.</li><li>Your server sends the result to Claude, which writes the final answer.</li></ol>",
          keyPoints: [
            "The client handles communication with MCP servers.",
            "MCP works over stdio, HTTP, WebSockets and more.",
            "ListTools gets the tools; CallTool runs one.",
            "Claude still decides which tool to use."
          ]
        },
        {
          title: "Defining tools with MCP",
          source: "64-defining-tools-with-mcp.md",
          html: "<p>The course builds a small CLI chatbot that works with in-memory documents. It builds both a client and a server only for learning; in real projects you usually build one or the other.</p><p>The official <strong>MCP Python SDK</strong> makes servers easy. You write normal functions with type hints and a decorator; the SDK generates the JSON schema for you.</p><pre><code>from mcp.server.fastmcp import FastMCP\nfrom pydantic import Field\nmcp = FastMCP(\"DocumentMCP\", log_level=\"ERROR\")\n\n@mcp.tool(name=\"read_doc_contents\",\n          description=\"Read the contents of a document and return it as a string.\")\ndef read_document(doc_id: str = Field(description=\"Id of the document to read\")):\n    if doc_id not in docs:\n        raise ValueError(f\"Doc with id {doc_id} not found\")\n    return docs[doc_id]</code></pre><p>A second tool, <code>edit_document</code>, takes <code>doc_id</code>, <code>old_str</code> and <code>new_str</code> and does a find-and-replace.</p><h4>Testing with the inspector</h4><p>Run <code>mcp dev mcp_server.py</code> to open a browser-based <strong>inspector</strong>. Click Connect, open Tools, list them, fill in arguments and run them, without wiring up a full app.</p>",
          keyPoints: [
            "Use @mcp.tool with type hints and Field descriptions.",
            "The SDK turns function signatures into JSON schemas.",
            "Raise clear errors for bad inputs.",
            "Test servers with the MCP inspector (mcp dev)."
          ]
        },
        {
          title: "Implementing a client",
          source: "66-implementing-a-client.md",
          html: "<p>The client has two layers: a <strong>Client Session</strong> from the SDK (the real connection, which needs careful cleanup) and a custom <strong>MCP Client</strong> class that wraps it and manages that cleanup.</p><pre><code>async def list_tools(self):\n    result = await self.session().list_tools()\n    return result.tools\n\nasync def call_tool(self, tool_name, tool_input):\n    return await self.session().call_tool(tool_name, tool_input)</code></pre><p>The app uses the client to get the tool list for Claude and to run tools when Claude asks.</p><h4>A Bedrock-specific detail</h4><p>MCP tool definitions are not exactly in the format Bedrock expects. The project includes a <code>to_bedrock_tools</code> function in <code>core/bedrock.py</code> that converts MCP tool definitions into the Bedrock format.</p><p>Test with <code>uv run mcp_client.py</code> to print the tools, then <code>uv run main.py</code> and ask about a document. Claude picks <code>read_doc_contents</code>, the client runs it on the server, and Claude answers with the content.</p>",
          keyPoints: [
            "Wrap the SDK's ClientSession in your own client class.",
            "list_tools and call_tool are the core client functions.",
            "MCP tool schemas must be converted to the Bedrock format.",
            "The project's to_bedrock_tools does the conversion."
          ]
        },
        {
          title: "Defining resources",
          source: "67-defining-resources.md",
          html: "<p><strong>Resources</strong> expose data, like GET handlers in a web server. They are read-only and can return text, JSON or binary data. You set a <code>mime_type</code> to hint what kind of data it is. A client reads a resource by sending a ReadResourceRequest with a URI.</p><h4>Two kinds</h4><ul><li><strong>Direct resources</strong>: fixed URI, e.g. <code>docs://documents</code>.</li><li><strong>Templated resources</strong>: URI with parameters, e.g. <code>docs://documents/{doc_id}</code>. The SDK passes the parameter to your function as a keyword argument.</li></ul><pre><code>@mcp.resource(\"docs://documents\", mime_type=\"application/json\")\ndef list_docs() -&gt; list[str]:\n    return list(docs.keys())\n\n@mcp.resource(\"docs://documents/{doc_id}\", mime_type=\"text/plain\")\ndef fetch_doc(doc_id: str) -&gt; str:\n    return docs[doc_id]</code></pre><p>The SDK serializes return values for you. On the client side, <code>read_resource</code> checks the MIME type and parses JSON when needed.</p><h4>Why resources</h4><p>In the chatbot, typing <code>@</code> shows a list of documents (from a resource), and the chosen document's content is put straight into the prompt. Claude does not need an extra tool call.</p>",
          keyPoints: [
            "Resources are read-only data addressed by URIs.",
            "Direct resources have fixed URIs; templated ones take parameters.",
            "Set mime_type so the client can parse the data.",
            "Resources can add content to prompts without tool calls."
          ]
        },
        {
          title: "Defining prompts",
          source: "69-defining-prompts.md",
          html: "<p>MCP servers can offer <strong>prompts</strong>: pre-written, tested instructions that clients can use. A user could just type \"convert report.pdf to markdown\", but a carefully tested prompt from the server author will usually give better results.</p><pre><code>from mcp.server.fastmcp.prompts import base\n\n@mcp.prompt(name=\"format\",\n            description=\"Rewrites the contents of the document in Markdown format.\")\ndef format_document(doc_id: str = Field(description=\"Id of the document to format\")):\n    prompt = f\"Reformat the document {doc_id} using markdown...\"\n    return [base.UserMessage(prompt)]</code></pre><p>The function returns a <strong>list of messages</strong> ready to send to Claude. The client calls <code>list_prompts</code> and <code>get_prompt(name, args)</code>; the arguments are passed into the prompt function. In the CLI, prompts appear as <code>/</code> commands.</p><h4>Benefits</h4><ul><li>Quality control: the author tests prompts first.</li><li>Consistency: everyone gets the same good prompt.</li><li>Specialization for the server's domain.</li><li>Reusable across many client apps.</li></ul>",
          keyPoints: [
            "MCP prompts are tested, reusable instructions from the server.",
            "Define them with @mcp.prompt; they return a list of messages.",
            "Clients pass arguments with get_prompt.",
            "In the course CLI they run as slash commands."
          ]
        },
        {
          title: "MCP review",
          source: "71-mcp-review.md",
          html: "<p>Each of the three server primitives is controlled by a different part of your app:</p><table><tr><th>Primitive</th><th>Controlled by</th><th>Use when</th></tr><tr><td>Tools</td><td>The model</td><td>you want to give Claude new abilities; Claude decides when to call them</td></tr><tr><td>Resources</td><td>The app</td><td>your app needs data, e.g. autocomplete lists or adding context to a message</td></tr><tr><td>Prompts</td><td>The user</td><td>users should trigger ready-made workflows with buttons, menus or slash commands</td></tr></table><p>Examples in Claude's own interface: the \"Add from Google Drive\" option fetches a list of documents and adds the chosen content (resources). The workflow buttons under the chat input start common tasks (prompts). Claude deciding to run code to compute something is a tool.</p><p>Summary: <strong>tools serve the model, resources serve the app, prompts serve the user</strong>.</p>",
          keyPoints: [
            "Tools are model-controlled.",
            "Resources are app-controlled.",
            "Prompts are user-controlled.",
            "Pick the primitive by asking who needs control."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A teammate says: \"MCP is just another name for tool use.\" Which reply matches the course?",
            options: [
              "Correct, they are identical features",
              "Tool use is Claude calling functions; MCP is about who provides those functions, already built in a server",
              "MCP replaces Claude's ability to call tools",
              "MCP only works for GitHub data"
            ],
            answer: [1],
            explanation: "MCP and tool use are complementary. MCP servers ship ready-made tool schemas and functions so you do not write them yourself.",
            source: "61-introducing-mcp.md"
          },
          {
            type: "single",
            q: "Before your server sends the user's question to Claude, what does it first need from the MCP client?",
            options: [
              "The list of available tools, via ListToolsRequest",
              "The result of every tool, via CallToolRequest",
              "A new system prompt from the server",
              "The user's GitHub password"
            ],
            answer: [0],
            explanation: "Claude needs the tool list in the initial request. Tools are only called later, after Claude asks for one.",
            source: "62-mcp-clients.md"
          },
          {
            type: "single",
            q: "Your chat UI should show a dropdown of document names when the user types @. Which MCP primitive fits best?",
            options: [
              "A tool, because Claude should decide",
              "A prompt, because the user types a symbol",
              "A resource, because the app needs to fetch data for the UI",
              "None; MCP cannot help with UI"
            ],
            answer: [2],
            explanation: "Resources are app-controlled and are ideal for things like autocomplete lists and adding content to prompts.",
            source: "71-mcp-review.md"
          },
          {
            type: "single",
            q: "What is the difference between docs://documents and docs://documents/{doc_id}?",
            options: [
              "The first is a tool and the second is a prompt",
              "The first is read-only and the second can edit documents",
              "There is no difference; both are templated",
              "The first is a direct resource; the second is a templated resource with a parameter"
            ],
            answer: [3],
            explanation: "Direct resources have fixed URIs. Templated ones include parameters, which the SDK passes to your function.",
            source: "67-defining-resources.md"
          },
          {
            type: "single",
            q: "In the course project, MCP tools listed by the client cannot be sent to Bedrock as they are. Why?",
            options: [
              "MCP tool definitions use a slightly different format, so they are converted with to_bedrock_tools",
              "Bedrock does not support tool use",
              "MCP tools must first be uploaded to S3",
              "MCP tools only work with streaming"
            ],
            answer: [0],
            explanation: "The MCP spec has its own tool schema format; core/bedrock.py converts it into what Bedrock expects.",
            source: "66-implementing-a-client.md"
          },
          {
            type: "multi",
            q: "Which statements about the MCP Python SDK are true according to the course? (Select all that apply.)",
            options: [
              "It generates JSON schemas from function signatures",
              "You define tools with the @mcp.tool decorator",
              "Prompts defined with @mcp.prompt return a list of messages",
              "You must hand-write every tool schema in JSON"
            ],
            answer: [0, 1, 2],
            explanation: "The SDK's decorators and type hints remove the need to hand-write schemas.",
            source: "64-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "Which primitive is user-controlled, for example started with a slash command?",
            options: [
              "Tools",
              "Resources",
              "Sampling",
              "Prompts"
            ],
            answer: [3],
            explanation: "Prompts are predefined workflows that users trigger. Tools are model-controlled and resources are app-controlled.",
            source: "71-mcp-review.md"
          }
        ]
      }
    },
    {
      id: "agents",
      title: "Agents: Claude Code and computer use",
      lessons: [
        {
          title: "Claude Code setup",
          source: "74-claude-code-setup.md",
          html: "<p>There is no single agreed definition of an agent, so the course studies two agents built by Anthropic, <strong>Claude Code</strong> and <strong>computer use</strong>, to learn what makes agents work.</p><p><strong>Claude Code</strong> is a terminal-based coding assistant. It has basic tools (search, read and edit files) and advanced tools (web fetching, terminal access). It can also act as an <strong>MCP client</strong>, so you can add MCP servers to extend it.</p><h4>Setup steps from the lesson</h4><ol><li>Install Node.js (run <code>npm help</code> to check if you already have it).</li><li>Install Claude Code with an npm install command.</li><li>By default Claude Code calls Anthropic's API. To use <strong>Bedrock</strong>, set three environment variables (shown in the video).</li></ol><p>You also need AWS credentials set up, or the AWS access key and secret key set. The full setup guide is in the official Anthropic documentation.</p>",
          keyPoints: [
            "Claude Code is a terminal coding assistant with file, web and terminal tools.",
            "It can act as an MCP client.",
            "Install Node.js, then install Claude Code with npm.",
            "For Bedrock, set three environment variables plus AWS credentials."
          ]
        },
        {
          title: "Claude Code in action",
          source: "75-claude-code-in-action.md",
          html: "<p>Treat Claude Code as a partner for the whole project: setup, features, tests, commits and support.</p><h4>/init and CLAUDE.md</h4><p><code>/init</code> scans your codebase and writes a <code>CLAUDE.md</code> summary that Claude reads automatically later. There are three scopes:</p><ul><li><strong>Project</strong>: checked into git, shared with the team.</li><li><strong>Local</strong>: not checked into git, your personal notes.</li><li><strong>User</strong>: used across all your projects.</li></ul><p>The <code>#</code> shortcut appends a quick note to a CLAUDE.md file.</p><h4>Two effective workflows</h4><p><strong>Plan first</strong>: (1) ask Claude to read the relevant files, (2) ask it to plan the feature but not write code yet, (3) ask it to implement the plan.</p><p><strong>Test-driven</strong>: (1) feed context, (2) ask for test ideas without code, (3) implement the tests you choose, (4) ask Claude to write code until the tests pass.</p><p>Claude Code is an <em>effort multiplier</em>: more context and structure from you gives much better results. It can also set up environments, commit with good messages and run tests. <code>/clear</code> resets the conversation context.</p>",
          keyPoints: [
            "/init creates CLAUDE.md, which Claude reads automatically.",
            "CLAUDE.md scopes: project, local, user.",
            "Plan-first and test-driven workflows give better results.",
            "/clear resets context; # adds a quick note."
          ]
        },
        {
          title: "Enhancements with MCP servers",
          source: "76-enhancements-with-mcp-servers.md",
          html: "<p>Claude Code has an MCP client built in, so you can plug in MCP servers to give it new abilities.</p><pre><code>claude mcp add documents uv run main.py</code></pre><p>The first argument is any <strong>name</strong> you like (here \"documents\"). The rest is the <strong>command</strong> that starts the server. Restart Claude Code and it connects automatically. In the course, this adds a document-conversion tool so Claude can turn PDF and Word files into markdown.</p><h4>Useful servers mentioned</h4><ul><li>sentry-mcp: find and fix bugs logged in Sentry.</li><li>playwright-mcp: browser automation for testing.</li><li>figma-context-mcp: expose Figma designs.</li><li>mcp-atlassian: Confluence and Jira access.</li><li>firecrawl-mcp-server: web scraping.</li><li>slack-mcp: post messages or reply in threads.</li></ul><p>Combine servers to match your workflow, for example Sentry for production errors, Jira for ticket details and Slack to tell the team when work is done.</p>",
          keyPoints: [
            "Claude Code includes an MCP client.",
            "claude mcp add NAME COMMAND registers a server.",
            "Restart Claude Code to connect.",
            "Combine servers to fit your dev workflow."
          ]
        },
        {
          title: "Parallelizing Claude Code",
          source: "77-parallelizing-claude-code.md",
          html: "<p>Claude Code is lightweight, so you can run several copies at once, each on its own task. It is like having a team of virtual engineers.</p><h4>The problem: file conflicts</h4><p>Two instances editing the same files at the same time can produce conflicting or broken code. The fix is to give each instance its own workspace.</p><h4>Git worktrees</h4><p>A worktree is a complete copy of your project in another folder, tied to its own branch. Run one Claude Code instance per worktree. When a feature is done, commit it and merge the branch back, like any normal branch.</p><h4>Automate it</h4><p>You can ask Claude to create the worktree, symlink dependencies that git does not track, and open an editor there. Save that prompt as a <strong>custom command</strong>: a <code>.md</code> file in <code>.claude/commands</code>. Use <code>$ARGUMENTS</code> in the file to insert what you type after the command, e.g. <code>/project:create_worktree feature_a</code>.</p><p>A second custom command can merge a worktree back: look at its latest commit, return to the root, merge, and resolve conflicts. Claude can resolve merge conflicts automatically.</p>",
          keyPoints: [
            "Run several Claude Code instances in parallel.",
            "Give each one an isolated git worktree to avoid conflicts.",
            "Custom commands live in .claude/commands as .md files.",
            "$ARGUMENTS passes values into a custom command."
          ]
        },
        {
          title: "Automated debugging",
          source: "78-automated-debugging.md",
          html: "<p>Some bugs appear only in production. In the course example, a chatbot works locally, but after deploying to AWS Amplify the spreadsheet feature returns no data. The real error, \"The provided model identifier is invalid\", is buried in CloudWatch logs.</p><h4>Let Claude do it</h4><p>A <strong>GitHub Action</strong> runs every day:</p><ol><li>Check out the repo, install dependencies and set up Claude.</li><li>Use the AWS CLI to fetch the last 24 hours of CloudWatch logs.</li><li>Claude removes duplicate errors and finds the unique ones.</li><li>Claude tries to fix each error in the code.</li><li>It commits the fixes and opens a <strong>pull request</strong> for review.</li></ol><p>In the example, Claude found a typo in a model ID used only in production config and fixed it, with a clear explanation.</p><h4>Things to set up</h4><ul><li>AWS permissions for CloudWatch.</li><li>A limit on how many errors to process, to fit the context window.</li><li>Deduplication of similar errors.</li><li>Repository write permission to open pull requests.</li></ul>",
          keyPoints: [
            "Production-only errors can hide in CloudWatch logs.",
            "A scheduled GitHub Action can have Claude find and fix them.",
            "Fixes arrive as pull requests you review.",
            "Limit and deduplicate errors to fit the context window."
          ]
        },
        {
          title: "Computer use",
          source: "79-computer-use.md",
          html: "<p><strong>Computer use</strong> lets Claude operate a desktop: take screenshots, click, type and move between apps and tabs. It is great for tasks like QA testing.</p><h4>Example: testing a React component</h4><p>A text area supports <code>@</code> mentions with autocomplete. Claude gets three test cases: autocomplete appears after typing @, Enter inserts a mention, and after Backspace the list appears in the right place. Claude opens a browser, runs each test, takes screenshots, refreshes between tests and writes a report. Tests 1 and 2 passed; test 3 failed because the list appeared in the wrong place.</p><h4>Runs in isolation</h4><p>The setup uses a <strong>Docker container</strong> with a desktop and a browser, plus a chat window for instructions. It is isolated from your main system, so your data stays safe.</p><h4>Good practices</h4><ul><li>Be specific and give clear success criteria.</li><li>Break complex workflows into small steps.</li><li>Always run it in an isolated environment.</li><li>Review the findings and verify important results yourself.</li></ul>",
          keyPoints: [
            "Computer use lets Claude see the screen, click and type.",
            "It suits tasks like automated QA testing.",
            "Run it inside an isolated Docker environment.",
            "Give clear test steps and success criteria."
          ]
        },
        {
          title: "How computer use works",
          source: "80-how-computer-use-works.md",
          html: "<p>Computer use is built on normal <strong>tool use</strong>. The flow is the same: you send a request with a tool schema, Claude replies with a tool use request, your code does the action and returns the result.</p><p>The difference is the tool. You send a small special schema, and it is automatically expanded behind the scenes into a detailed spec. That spec tells Claude it can move and click the mouse, type and press key combinations, take screenshots and scroll.</p><p>Claude does <strong>not</strong> control a computer directly. It sends tool requests, and <em>your infrastructure</em> carries them out. The reference implementation uses a Docker container running Firefox with code that simulates key presses and mouse movement.</p><h4>Getting started (Bedrock version)</h4><ol><li>A Docker runtime on your machine.</li><li>An AWS profile configured locally (usually \"default\").</li><li>The reference implementation from Anthropic's quickstarts repository on GitHub.</li></ol><p>Start the container with one command and you get a chat panel and a browser that Claude can use.</p>",
          keyPoints: [
            "Computer use is ordinary tool use with a special tool.",
            "A small schema expands into mouse, keyboard and screenshot actions.",
            "Your environment executes the actions, not Claude.",
            "Bedrock setup: Docker, a local AWS profile and the reference implementation."
          ]
        },
        {
          title: "Qualities of agents",
          source: "81-qualities-of-agents.md",
          html: "<p>Looking at Claude Code and computer use shows common patterns. When Claude Code added a test, it made four tool calls: two reads, one update and one test run. Three of four only <strong>gathered information</strong>. Computer use also gets a screenshot after each action. Agents <em>observe first, then act</em>.</p><h4>Four qualities of effective agents</h4><ul><li><strong>Focused tool sets running in loops</strong>: a small number of simple, clear tools, run again and again until success, an error or an iteration limit.</li><li><strong>Context is everything</strong>: Claude knows nothing about your environment; it needs tools to read the current state.</li><li><strong>High value tasks with low error costs</strong>: complex knowledge work where mistakes can be caught and fixed, like writing code. Avoid high-stakes decisions with serious economic or safety impact.</li><li><strong>Continuous evaluation</strong>: test the agent against real scenarios to find weaknesses and improve reliability.</li></ul><p>The course notes that computer use has very low error costs, and Claude Code has low but not zero error costs.</p>",
          keyPoints: [
            "Agents gather context with tools before changing things.",
            "Use a small, focused set of tools in a loop.",
            "Pick high-value tasks where errors are cheap to fix.",
            "Evaluate agents continuously."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "You installed Claude Code, but it keeps trying to reach Anthropic's API instead of Bedrock. What does the course say you need?",
            options: [
              "Reinstall Node.js with a Bedrock option",
              "Run /init in the project",
              "Set the three environment variables for Bedrock and have AWS credentials configured",
              "Add a Bedrock MCP server with claude mcp add"
            ],
            answer: [2],
            explanation: "By default Claude Code uses Anthropic's API; the course sets three environment variables plus AWS credentials to use Bedrock.",
            source: "74-claude-code-setup.md"
          },
          {
            type: "single",
            q: "You want to keep personal notes for Claude in a project without sharing them with your team. Which CLAUDE.md scope fits?",
            options: [
              "Local",
              "Project",
              "User",
              "Global team"
            ],
            answer: [0],
            explanation: "Local CLAUDE.md is not checked into git. Project is shared through git, and User applies to all your projects.",
            source: "75-claude-code-in-action.md"
          },
          {
            type: "single",
            q: "Two Claude Code instances keep overwriting each other's changes in the same folder. What does the course recommend?",
            options: [
              "Run them one at a time only",
              "Give each instance its own git worktree, then merge the branches",
              "Turn off file editing for one instance",
              "Use /clear before every request"
            ],
            answer: [1],
            explanation: "Worktrees give each instance an isolated copy of the project on its own branch, avoiding file conflicts.",
            source: "77-parallelizing-claude-code.md"
          },
          {
            type: "single",
            q: "In the command claude mcp add documents uv run main.py, what is \"uv run main.py\"?",
            options: [
              "The name of the server",
              "The tool Claude will call",
              "The command that starts the MCP server",
              "The folder for the CLAUDE.md file"
            ],
            answer: [2],
            explanation: "The first argument (documents) is a name you choose; the rest is the command used to start the server.",
            source: "76-enhancements-with-mcp-servers.md"
          },
          {
            type: "single",
            q: "How does Claude actually click buttons during computer use?",
            options: [
              "It sends tool use requests, and your environment performs the actions",
              "It connects directly to your operating system",
              "It writes a script and asks the user to run it",
              "It uses the text editor tool to edit the page"
            ],
            answer: [0],
            explanation: "Computer use is implemented with the tool system. Claude asks for actions, and the container code executes them.",
            source: "80-how-computer-use-works.md"
          },
          {
            type: "multi",
            q: "Which are qualities of effective agents listed in the course? (Select all that apply.)",
            options: [
              "A small, focused set of tools run in loops",
              "Gathering context about the environment with tools",
              "Tasks with high value and low error costs",
              "As many highly specialized tools as possible"
            ],
            answer: [0, 1, 2],
            explanation: "The course stresses focused tool sets, context and low error costs (plus continuous evaluation), not a large set of tools.",
            source: "81-qualities-of-agents.md"
          },
          {
            type: "single",
            q: "In the automated debugging workflow, how do Claude's fixes reach the main code?",
            options: [
              "Claude pushes directly to production",
              "Claude emails the fixes to the team",
              "Claude edits CloudWatch logs",
              "Claude commits the fixes and opens a pull request for review"
            ],
            answer: [3],
            explanation: "The GitHub Action ends by opening a pull request, so a human can review the fix before merging.",
            source: "78-automated-debugging.md"
          }
        ]
      }
    }
  ]
});

window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "mcp",
  title: "Introduction to Model Context Protocol",
  level: "Intermediate",
  order: 4,
  summary: "Learn what the Model Context Protocol (MCP) is and how to build an MCP server and an MCP client in Python. You will work with the three server primitives (tools, resources and prompts) and learn when to use each one. It is for developers who know some Python and basic JSON and HTTP ideas.",
  modules: [
    {
      id: "introduction",
      title: "Introduction: what MCP is and how clients work",
      lessons: [
        {
          title: "Welcome to the course",
          source: "01-welcome-to-the-course.md",
          html: "<p>This course teaches you the basics of the <strong>Model Context Protocol (MCP)</strong>. You will learn what problem MCP solves, and then you will build a small project with both an MCP server and an MCP client.</p><h4>What the course covers</h4><ol><li>An overview of MCP and the problems it is meant to solve.</li><li>The basic architecture: what an <strong>MCP client</strong> does and what an <strong>MCP server</strong> does.</li><li>The three parts of an MCP server: <strong>tools</strong> (used by the language model), <strong>resources</strong> (data that a server shares with clients) and <strong>prompts</strong> (ready-made instructions for the model).</li></ol><h4>What you need</h4><ul><li>Basic Python knowledge.</li><li>Python installed on your computer, because you will write and run code.</li><li>The <code>uv</code> command-line tool, which the course uses to manage the project. You can also run the project with plain Python if you do not use uv.</li></ul><p>Tip: keep these three words in mind from the start: tools, resources, prompts. The whole course is built around them.</p>",
          keyPoints: [
            "The course covers MCP basics, clients and servers, and the three server primitives.",
            "The three primitives are tools, resources and prompts.",
            "You need basic Python and a local Python install; the course uses the uv CLI."
          ]
        },
        {
          title: "Introducing MCP",
          source: "02-introducing-mcp.md",
          html: "<p><strong>MCP (Model Context Protocol)</strong> is a communication layer. It gives Claude context and tools, so you do not have to write a lot of boring integration code yourself.</p><h4>The basic picture</h4><p>There are two main parts. The <strong>MCP client</strong> lives in your own server (your app). It connects to one or more <strong>MCP servers</strong>. Each MCP server is an interface to some outside service, and it can contain <em>tools</em>, <em>resources</em> and <em>prompts</em>.</p><h4>The problem MCP solves</h4><p>Imagine a chat app where users ask Claude about their GitHub data, for example: <em>\"What open pull requests do I have in all my repositories?\"</em> Claude needs tools to reach GitHub. But GitHub has a huge number of features: repositories, pull requests, issues, projects and more. Without MCP, <strong>you</strong> must write, test and maintain a tool schema and a function for each feature. That is a lot of work.</p><h4>How MCP helps</h4><p>MCP moves the job of <strong>defining and running tools</strong> away from your server and into an MCP server. A GitHub MCP server already wraps GitHub's features as a standard set of tools (for example a tool like <code>get_repos()</code>). Your app just connects to it.</p><h4>Common questions</h4><ul><li><strong>Who writes MCP servers?</strong> Anyone can. Often the service provider makes an official one (for example, AWS might release its own).</li><li><strong>How is this different from calling an API directly?</strong> If you call the API directly, you must write the tool schemas and functions yourself. With an MCP server, that work is already done.</li><li><strong>Is MCP the same as tool use?</strong> No. They are <em>complementary</em>. Tool use is how Claude calls tools. MCP is about <em>who</em> builds the tools: someone else has already written them for you.</li></ul>",
          keyPoints: [
            "MCP is a communication layer that gives Claude tools and context without lots of custom integration code.",
            "MCP moves tool definitions and tool execution from your server into MCP servers.",
            "An MCP server is an interface to an outside service and can expose tools, resources and prompts.",
            "Anyone can write an MCP server; service providers often publish official ones.",
            "MCP and tool use are complementary, not the same thing."
          ]
        },
        {
          title: "MCP clients",
          source: "03-mcp-clients.md",
          html: "<p>The <strong>MCP client</strong> is the bridge between your server and an MCP server. It is your access point to the tools that the MCP server provides. It handles the messages and protocol details so your app does not have to.</p><h4>Transport agnostic</h4><p>MCP is <strong>transport agnostic</strong>. This means the client and server can talk over different kinds of connection. A common setup runs the client and server on the <em>same machine</em>, talking through <strong>standard input/output</strong>. They can also connect over <strong>HTTP</strong>, <strong>WebSockets</strong> or other network methods.</p><h4>Message types</h4><p>The MCP specification defines the messages they exchange. The main ones in this course:</p><ul><li><code>ListToolsRequest</code> / <code>ListToolsResult</code>: the client asks \"what tools do you have?\" and gets a list back.</li><li><code>CallToolRequest</code> / <code>CallToolResult</code>: the client asks the server to run one tool with some arguments and gets the result back.</li></ul><h4>The full flow (example: \"What repositories do I have?\")</h4><ol><li>The user sends the question to your server.</li><li>Your server needs the list of tools to send to Claude, so it asks the MCP client.</li><li>The client sends a <code>ListToolsRequest</code> to the MCP server and gets a <code>ListToolsResult</code>.</li><li>Your server sends the question <em>plus</em> the tools to Claude.</li><li>Claude decides it needs a tool and replies with a tool use request.</li><li>Your server asks the MCP client to run that tool with Claude's arguments.</li><li>The client sends a <code>CallToolRequest</code>. The MCP server calls the GitHub API.</li><li>The data comes back as a <code>CallToolResult</code>, through the client, to your server.</li><li>Your server sends the tool result to Claude. Claude writes the final answer, and your server returns it to the user.</li></ol><p>There are many steps, but each part has one clear job. Note that your server no longer runs the tools itself; the MCP server does.</p>",
          keyPoints: [
            "The MCP client connects your server to an MCP server and handles the protocol messages.",
            "MCP is transport agnostic: stdio on one machine, or HTTP, WebSockets and others.",
            "ListToolsRequest/Result discovers tools; CallToolRequest/Result runs a tool.",
            "Your server gets the tool list before calling Claude, then runs tools through the client when Claude asks."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "A team wants Claude to answer questions about their GitHub account. What main problem does using an MCP server for GitHub solve for them?",
            options: [
              "It makes Claude's answers faster by caching GitHub pages locally",
              "They no longer have to write, test and maintain tool schemas and functions for all of GitHub's features",
              "It lets Claude read GitHub data without any tools at all",
              "It replaces the Claude API, so no model request is needed"
            ],
            answer: [1],
            explanation: "MCP moves the work of defining and running tools into an MCP server, so the team does not have to build all those integrations themselves. Claude still uses tools and still needs model requests.",
            source: "02-introducing-mcp.md"
          },
          {
            type: "single",
            q: "A colleague says: \"MCP is just tool use with a new name.\" Which reply matches the course?",
            options: [
              "Correct, MCP and tool use are exactly the same feature",
              "Wrong, MCP replaces tool use, so Claude no longer calls tools",
              "Wrong, MCP only works with prompts and resources, never with tools",
              "Wrong, they are complementary: tool use is how Claude calls tools, while MCP is about someone else having already built the tools"
            ],
            answer: [3],
            explanation: "The course calls this a common misconception. Tool use and MCP work together; the key difference with MCP is who does the work of authoring the tool schemas and functions.",
            source: "02-introducing-mcp.md"
          },
          {
            type: "single",
            q: "Who can create an MCP server?",
            options: [
              "Anyone, though service providers often publish their own official servers",
              "Only Anthropic",
              "Only the company that owns the outside service",
              "Only developers who are approved in the MCP specification"
            ],
            answer: [0],
            explanation: "Anyone can write an MCP server implementation. Often a service provider (for example AWS) makes an official one, but that is not required.",
            source: "02-introducing-mcp.md"
          },
          {
            type: "multi",
            q: "MCP is described as \"transport agnostic\". Over which of these can an MCP client and server communicate? (Select all that apply.)",
            options: [
              "Standard input/output, when both run on the same machine",
              "Only through messages sent inside the Claude API",
              "HTTP",
              "WebSockets"
            ],
            answer: [0, 2, 3],
            explanation: "Transport agnostic means the connection method can vary: stdio is common on one machine, and HTTP or WebSockets also work. The client and server do not talk through the Claude API.",
            source: "03-mcp-clients.md"
          },
          {
            type: "single",
            q: "Your MCP client wants to find out which tools an MCP server offers. Which message does it send?",
            options: [
              "CallToolRequest",
              "ReadResourceRequest",
              "ListToolsRequest",
              "GetPromptRequest"
            ],
            answer: [2],
            explanation: "ListToolsRequest asks the server for its tools, and the server answers with ListToolsResult. CallToolRequest is for running one specific tool.",
            source: "03-mcp-clients.md"
          },
          {
            type: "single",
            q: "In the course's GitHub example, which component actually calls the GitHub API to get the user's repositories?",
            options: [
              "Claude",
              "The MCP server",
              "The MCP client",
              "Your own server, directly"
            ],
            answer: [1],
            explanation: "The MCP client only sends a CallToolRequest. The MCP server receives it and makes the real request to GitHub, then wraps the data in a CallToolResult.",
            source: "03-mcp-clients.md"
          },
          {
            type: "single",
            q: "Claude has just replied with a tool use request. In an MCP setup, what should your server do next?",
            options: [
              "Run the tool function that lives in your own server's code",
              "Send the user's question to Claude again without tools",
              "Ask the user to run the tool by hand",
              "Ask the MCP client to run the tool with Claude's arguments, which sends a CallToolRequest to the MCP server"
            ],
            answer: [3],
            explanation: "With MCP, your server no longer executes tools itself. It asks the MCP client, and the client sends a CallToolRequest to the MCP server, which runs the tool.",
            source: "03-mcp-clients.md"
          },
          {
            type: "single",
            q: "Why does your server talk to the MCP client before it sends the user's first message to Claude?",
            options: [
              "To get the list of available tools, so it can include them in the request to Claude",
              "To ask the MCP server to write the final answer",
              "To check the user's password with the MCP server",
              "To download the full contents of every GitHub repository"
            ],
            answer: [0],
            explanation: "Claude needs to know which tools exist. So your server first gets the tools (ListToolsRequest/Result) and sends them to Claude together with the user's query.",
            source: "03-mcp-clients.md"
          }
        ]
      }
    },
    {
      id: "mcp-servers",
      title: "Hands-on with MCP servers",
      lessons: [
        {
          title: "Project setup",
          source: "04-project-setup.md",
          html: "<p>In this part of the course you build a <strong>command-line (CLI) chatbot</strong>. It helps you see how an MCP client and an MCP server work together.</p><h4>What you will build</h4><ul><li>A chatbot that lets users work with a collection of documents.</li><li>The documents are <em>fake</em> and stored <strong>only in memory</strong>.</li><li>A small <strong>MCP client</strong> that connects to your own custom <strong>MCP server</strong>.</li><li>At first, the server has two tools: one to <strong>read</strong> a document and one to <strong>update</strong> a document.</li></ul><h4>An important note</h4><p>In a normal real project you usually build <strong>either</strong> a client <strong>or</strong> a server, not both. For example, you might write only an MCP server so other developers can use your service. Or you might write only an MCP client that connects to servers other people already made. This course builds both in one project only so you can see both sides.</p><h4>Setup steps</h4><ol><li>Download the starter project zip from the lesson and extract it.</li><li>Open the folder in your code editor and read the <code>README.md</code>.</li><li>Put your API key in the <code>.env</code> file and install the dependencies (with or without uv).</li><li>Run the app: <code>uv run main.py</code> (or <code>python main.py</code> without uv).</li></ol><p>You should see a chat prompt. Ask something simple like \"what's one plus one\" to check it works.</p>",
          keyPoints: [
            "The project is a CLI chatbot that works with fake, in-memory documents.",
            "The server starts with two tools: read a document and edit a document.",
            "Real projects usually build either an MCP client or an MCP server, not both.",
            "Run the starter with uv run main.py (or python main.py)."
          ]
        },
        {
          title: "Defining tools with MCP",
          source: "05-defining-tools-with-mcp.md",
          html: "<p>The official <strong>MCP Python SDK</strong> makes server code much shorter. You do not write big JSON schemas by hand. You write normal Python functions with a <strong>decorator</strong>, and the SDK creates the tool schema for Claude.</p><h4>Create the server</h4><p>One line creates the server:</p><pre><code>from mcp.server.fastmcp import FastMCP\nmcp = FastMCP(\"DocumentMCP\", log_level=\"ERROR\")</code></pre><p>The documents are a simple dictionary: the key is the document ID (like <code>\"report.pdf\"</code>) and the value is the text.</p><h4>A tool to read a document</h4><pre><code>@mcp.tool(name=\"read_doc_contents\",\n          description=\"Read the contents of a document and return it as a string.\")\ndef read_document(doc_id: str = Field(description=\"Id of the document to read\")):\n    if doc_id not in docs:\n        raise ValueError(f\"Doc with id {doc_id} not found\")\n    return docs[doc_id]</code></pre><ul><li>The decorator gives the tool its <strong>name</strong> and <strong>description</strong>.</li><li>The function parameters are the tool's <strong>arguments</strong>. The type hint (<code>str</code>) sets the type.</li><li><code>Field</code> comes from Pydantic. Its <code>description</code> tells Claude what each argument means.</li><li>If the ID is missing, the tool raises a <code>ValueError</code>. Normal Python exceptions work for error handling.</li></ul><h4>A tool to edit a document</h4><p>The <code>edit_document</code> tool does a simple <em>find and replace</em>. It takes three arguments: <code>doc_id</code>, <code>old_str</code> (the text to replace; it must match exactly, including whitespace) and <code>new_str</code> (the new text). It checks the document exists, then sets <code>docs[doc_id] = docs[doc_id].replace(old_str, new_str)</code>.</p><p>Tip: in a real project, write a fuller tool description so Claude knows exactly when to use the tool. The course keeps them short to save time.</p>",
          keyPoints: [
            "The MCP Python SDK creates a server in one line with FastMCP.",
            "@mcp.tool plus type hints and Field descriptions replace hand-written JSON schemas.",
            "Field descriptions help Claude understand each argument.",
            "Raise normal Python exceptions (like ValueError) for errors such as a missing document."
          ]
        },
        {
          title: "The server inspector",
          source: "06-the-server-inspector.md",
          html: "<p>After you write a server, you need to test it. You do not need a full app for this. The Python MCP SDK includes a <strong>browser-based inspector</strong> for testing and debugging.</p><h4>Start the inspector</h4><ol><li>Activate your Python environment (the project README shows the command).</li><li>Run <code>mcp dev mcp_server.py</code>.</li><li>Open the local address it prints in your browser.</li></ol><h4>Use it</h4><ul><li>Click <strong>Connect</strong> first. This starts your MCP server. The status changes from \"Disconnected\" to \"Connected\".</li><li>Go to the <strong>Tools</strong> section and click <strong>List Tools</strong>.</li><li>Select a tool. The right panel shows its details and input fields.</li><li>Fill in the arguments (for example the document ID <code>deposition.md</code>) and click <strong>Run Tool</strong>. You see whether it succeeded and what it returned.</li></ul><p>Note: the inspector is in active development, so its screens may look different from the course. Look for the same main features (Connect, and a Tools section).</p><h4>Test tools together</h4><p>The server <strong>keeps its state</strong> between tool calls. So you can run the edit tool, then run the read tool on the same document to check the edit worked. This matters because the edit tool only reports success; it does not return the document text.</p><h4>Why it helps</h4><ul><li>Fast changes and re-tests while you build.</li><li>Easy testing of edge cases and errors.</li><li>No need to write separate test scripts or connect a real app.</li></ul>",
          keyPoints: [
            "Run mcp dev mcp_server.py to open the MCP Inspector in your browser.",
            "Click Connect first, then List Tools, pick a tool and Run Tool.",
            "Server state persists between calls, so you can edit and then read to verify.",
            "The inspector lets you test a server without wiring it into a real app."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "What is the main advantage of defining tools with the MCP Python SDK decorators?",
            options: [
              "Claude runs the tool code inside its own model",
              "Tools no longer need names or descriptions",
              "The SDK builds the tool's JSON schema from your function, type hints and Field descriptions",
              "Tools automatically connect to any outside API without code"
            ],
            answer: [2],
            explanation: "With @mcp.tool, you write a normal Python function and the SDK generates the JSON schema for Claude. You still give a name and description, and you still write the function body.",
            source: "05-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "In a tool parameter like doc_id: str = Field(description=\"Id of the document to read\"), what is the job of the Field description?",
            options: [
              "It sets a default document ID for every call",
              "It tells Claude what the argument means, so it knows what value to pass",
              "It encrypts the argument before it is sent",
              "It makes the argument optional"
            ],
            answer: [1],
            explanation: "Field (from Pydantic) adds a description to the argument. This text ends up in the tool schema and helps Claude understand what each parameter expects.",
            source: "05-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "In the course's read tool, what happens when Claude asks for a document ID that is not in the docs dictionary?",
            options: [
              "The tool raises a ValueError saying the doc was not found",
              "The tool returns an empty string",
              "The tool creates a new empty document with that ID",
              "The tool returns the first document in the dictionary instead"
            ],
            answer: [0],
            explanation: "The function checks if doc_id is in docs; if not, it raises ValueError with a 'not found' message. The course uses normal Python exceptions for error handling.",
            source: "05-defining-tools-with-mcp.md"
          },
          {
            type: "single",
            q: "You wrote your MCP server in mcp_server.py and want to test it in the browser before building any client. Which command do you run (with your environment active)?",
            options: [
              "python main.py --inspect",
              "uv run mcp_client.py",
              "mcp test mcp_server.py",
              "mcp dev mcp_server.py"
            ],
            answer: [3],
            explanation: "mcp dev with the server file starts the MCP Inspector. main.py runs the chatbot and mcp_client.py runs the client's test harness, not the inspector.",
            source: "06-the-server-inspector.md"
          },
          {
            type: "single",
            q: "In the inspector you run edit_document and it shows success, but no document text. How do you confirm the edit really happened?",
            options: [
              "Restart the inspector and run edit_document again",
              "Open the Claude chat and ask Claude to guess",
              "Run the read tool with the same document ID; the server keeps its state between calls",
              "You cannot check it in the inspector"
            ],
            answer: [2],
            explanation: "The edit tool only edits and does not return the contents. Because the server keeps state between tool calls, running the read tool afterwards shows the changed text.",
            source: "06-the-server-inspector.md"
          },
          {
            type: "single",
            q: "Your company wants other developers to use its service through MCP. Based on the course, what would you usually build?",
            options: [
              "Both a client and a server in one project, every time",
              "Only a new Claude model",
              "Only a client that connects to other people's servers",
              "Only an MCP server that you share with other developers"
            ],
            answer: [3],
            explanation: "The course says real projects usually build either a client or a server. To expose your own service to others, you would author an MCP server. Building both is only done in the course for learning.",
            source: "04-project-setup.md"
          },
          {
            type: "multi",
            q: "Which statements about the course's edit_document tool are true? (Select all that apply.)",
            options: [
              "It takes a document ID, the old text and the new text",
              "The old text must match exactly, including whitespace",
              "It returns the full updated document after the edit",
              "It creates the document if the ID does not exist"
            ],
            answer: [0, 1],
            explanation: "The tool does a simple find-and-replace with doc_id, old_str and new_str, and old_str must match exactly. It does not return the document contents, and it raises an error for a missing ID.",
            source: "05-defining-tools-with-mcp.md"
          }
        ]
      }
    },
    {
      id: "client-and-resources",
      title: "Building the client and using resources",
      lessons: [
        {
          title: "Implementing a client",
          source: "08-implementing-a-client.md",
          html: "<p>The <strong>client</strong> lets your application code talk to the MCP server and use what it offers. Remember: real projects usually build only one side, but this course builds both so you can see how they fit.</p><h4>Two layers</h4><ul><li><strong>Client session</strong> (<code>ClientSession</code>): the real connection to the server. It is part of the MCP Python SDK.</li><li><strong>Your MCP client class</strong>: a wrapper you write around the session. The session needs careful <em>resource cleanup</em> when the program closes, so the wrapper handles connecting and cleaning up. Wrapping the session like this is common practice.</li></ul><h4>Why the app needs the client</h4><p>The rest of the CLI code uses the client at two moments:</p><ol><li>To <strong>get the list of tools</strong> to send to Claude.</li><li>To <strong>run a tool</strong> when Claude asks for one.</li></ol><h4>The two functions</h4><pre><code>async def list_tools(self) -&gt; list[types.Tool]:\n    result = await self.session().list_tools()\n    return result.tools\n\nasync def call_tool(self, tool_name: str, tool_input: dict):\n    return await self.session().call_tool(tool_name, tool_input)</code></pre><p>Both use the session and call built-in SDK methods. They are <code>async</code>, so you must <code>await</code> them. <code>call_tool</code> passes the tool name and the input that Claude provided.</p><h4>Test it</h4><ul><li><code>uv run mcp_client.py</code> runs a small test harness at the bottom of the file. It starts the server and prints the tool definitions (names, descriptions and input schemas).</li><li><code>uv run main.py</code> runs the full chatbot. Ask \"What is the contents of the report.pdf document?\" Claude gets the tools, chooses the read tool, your app runs it through the client, and Claude answers with the document text.</li></ul>",
          keyPoints: [
            "ClientSession (from the SDK) is the real connection; a wrapper class handles cleanup.",
            "The app uses the client to list tools for Claude and to run tools Claude asks for.",
            "list_tools returns result.tools; call_tool passes the tool name and Claude's input.",
            "Test with the client's harness first, then with the full app."
          ]
        },
        {
          title: "Defining resources",
          source: "09-defining-resources.md",
          html: "<p><strong>Resources</strong> let an MCP server <em>expose data</em> to clients. They are like <strong>GET request handlers</strong> in a normal web server: good for fetching information, not for doing actions.</p><h4>Example feature: @mentions</h4><p>In the chatbot, a user can type <code>@</code> and a document name. This needs two read operations:</p><ul><li>A <strong>list of all document names</strong>, to show in an autocomplete list.</li><li>The <strong>contents of one document</strong>, when the user mentions it.</li></ul><p>The app then puts the document's text straight into the prompt. Claude does not need to call a tool to read it. A common pattern is <strong>one resource per distinct read operation</strong>, so here we make two.</p><h4>How it works</h4><p>The client sends a <code>ReadResourceRequest</code> with a <strong>URI</strong> (the address of the resource). The server finds the matching function, runs it and sends back a <code>ReadResourceResult</code>.</p><h4>Two kinds of resources</h4><ul><li><strong>Direct (static)</strong>: the URI never changes, e.g. <code>docs://documents</code>.</li><li><strong>Templated</strong>: the URI has parameters, e.g. <code>docs://documents/{doc_id}</code>. The SDK reads the value from the URI and passes it to your function as a <strong>keyword argument with the same name</strong>.</li></ul><pre><code>@mcp.resource(\"docs://documents/{doc_id}\", mime_type=\"text/plain\")\ndef fetch_doc(doc_id: str) -&gt; str:\n    if doc_id not in docs:\n        raise ValueError(f\"Doc with id {doc_id} not found\")\n    return docs[doc_id]</code></pre><h4>MIME types</h4><p>A resource can return any kind of data. The <code>mime_type</code> is a <em>hint</em> to the client about what it is: <code>application/json</code> for structured data, <code>text/plain</code> for plain text, <code>application/pdf</code> for binary files. You do not need to turn objects into JSON strings yourself; the SDK serializes the return value for you.</p><h4>Testing</h4><p>In the MCP Inspector, direct resources appear under <strong>Resources</strong> and templated ones under <strong>Resource Templates</strong>. For a template, you type in the parameter values.</p>",
          keyPoints: [
            "Resources expose read-only data, like GET handlers in an HTTP server.",
            "The client sends ReadResourceRequest with a URI and gets ReadResourceResult.",
            "Direct resources have fixed URIs; templated URIs have parameters passed as keyword arguments.",
            "mime_type tells the client what kind of data comes back; the SDK serializes for you."
          ]
        },
        {
          title: "Accessing resources",
          source: "10-accessing-resources.md",
          html: "<p>Now the client needs a way to <strong>read</strong> the resources the server defines. You add one function, <code>read_resource</code>, to the MCP client. Other code in the project already calls it.</p><h4>The function</h4><pre><code>import json\nfrom pydantic import AnyUrl\n\nasync def read_resource(self, uri: str) -&gt; Any:\n    result = await self.session().read_resource(AnyUrl(uri))\n    resource = result.contents[0]\n    if isinstance(resource, types.TextResourceContents):\n        if resource.mimeType == \"application/json\":\n            return json.loads(resource.text)\n    return resource.text</code></pre><h4>What it does</h4><ol><li>Sends the request for the given URI (wrapped in <code>AnyUrl</code> so the types match).</li><li>The result has a <code>contents</code> list. We only need the <strong>first item</strong>.</li><li>It checks the <strong>MIME type</strong>. If it is <code>application/json</code>, it parses the text with <code>json.loads</code> and returns a Python object (for example, the list of document names).</li><li>Otherwise it returns the raw text (for example, one document's contents).</li></ol><h4>Trying it in the CLI</h4><p>Type <code>@</code> in the chat. An autocomplete list of documents appears. Use the arrow keys to move and space to choose. When you send the message, the document's contents go <strong>directly into the prompt</strong>. Claude answers at once, with <strong>no tool call</strong> needed to read the document.</p><p>Why it matters: putting the data into the context up front gives a smoother, faster experience than making Claude fetch it with a tool.</p>",
          keyPoints: [
            "read_resource calls session.read_resource with the URI and takes contents[0].",
            "If the MIME type is application/json, parse the text with json.loads; otherwise return the text.",
            "@mentions use resources to fill the autocomplete and inject document text into the prompt.",
            "With the content already in the prompt, Claude does not need a tool call to read it."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Why does the course wrap the SDK's ClientSession inside its own MCP client class?",
            options: [
              "Because ClientSession cannot list tools on its own",
              "To let Claude talk to the MCP server without your app",
              "To change the MCP message format",
              "Because the session needs proper resource cleanup, and the wrapper handles connecting and cleaning up"
            ],
            answer: [3],
            explanation: "The session is the real connection and needs cleanup when the program ends. Wrapping it in a class that manages this is described as common practice.",
            source: "08-implementing-a-client.md"
          },
          {
            type: "single",
            q: "Find the mistake in this client method:\n\nasync def list_tools(self):\n    result = self.session().list_tools()\n    return result.tools",
            options: [
              "It should return result.prompts instead of result.tools",
              "The session call is async, so it is missing await",
              "list_tools must take a tool name as an argument",
              "It should send a CallToolRequest instead"
            ],
            answer: [1],
            explanation: "The course's version uses result = await self.session().list_tools(). The session methods are async, so the call must be awaited to get the result. Listing tools needs no tool name and does not use CallToolRequest.",
            source: "08-implementing-a-client.md"
          },
          {
            type: "single",
            q: "The course compares MCP resources to which part of a typical HTTP server?",
            options: [
              "GET request handlers that return data",
              "Database migrations",
              "Login and password checks",
              "Background jobs that change data on a schedule"
            ],
            answer: [0],
            explanation: "Resources are for exposing data that a client fetches, like GET handlers. They are meant for reading information rather than performing actions.",
            source: "09-defining-resources.md"
          },
          {
            type: "single",
            q: "A resource is defined with the URI \"docs://documents/{doc_id}\". A client reads \"docs://documents/plan.md\". What happens?",
            options: [
              "The request fails, because URIs cannot contain parameters",
              "The function receives the whole URI as one string named uri",
              "The SDK extracts plan.md and passes it to the function as the keyword argument doc_id",
              "The server returns the list of all document IDs"
            ],
            answer: [2],
            explanation: "This is a templated resource. The Python SDK parses the parameter from the URI and passes it as a keyword argument with the same name as in the template.",
            source: "09-defining-resources.md"
          },
          {
            type: "single",
            q: "What is the purpose of the mime_type argument in @mcp.resource(...)?",
            options: [
              "It sets how long the client may cache the resource",
              "It decides whether Claude is allowed to read the resource",
              "It turns the resource into a tool",
              "It gives the client a hint about what kind of data is returned, such as JSON or plain text"
            ],
            answer: [3],
            explanation: "Resources can return any data. The MIME type is a hint so the client knows how to handle it, for example parse application/json or keep text/plain as text.",
            source: "09-defining-resources.md"
          },
          {
            type: "single",
            q: "The server's list resource has mime_type \"application/json\" and returns the document IDs. What does the course's read_resource function give back for it?",
            options: [
              "The raw JSON string, unchanged",
              "A Python list, because it parses the text with json.loads",
              "A CallToolResult object",
              "Nothing, because JSON resources are not supported"
            ],
            answer: [1],
            explanation: "read_resource checks the MIME type. For application/json it returns json.loads(resource.text), a usable data structure. Only other types are returned as raw text.",
            source: "10-accessing-resources.md"
          },
          {
            type: "single",
            q: "A user types \"What's in @report.pdf?\" and the app reads the document through a resource. Why is this nicer than letting Claude use a read tool?",
            options: [
              "The document text is already in the prompt, so Claude can answer at once without a tool call",
              "Resources let Claude edit the document at the same time",
              "Claude cannot use tools when a user mentions a file",
              "Resources skip the MCP server and read the file from disk"
            ],
            answer: [0],
            explanation: "The app injects the document's contents into the prompt up front, so Claude responds immediately. The data still comes from the MCP server through the client.",
            source: "10-accessing-resources.md"
          },
          {
            type: "multi",
            q: "Which of these does the MCP Python SDK do for you when you define resources? (Select all that apply.)",
            options: [
              "Requires you to call json.dumps on every return value",
              "Parses parameters from a templated URI into keyword arguments",
              "Registers each resource as a tool in Claude's tool list",
              "Serializes your function's return value for the client"
            ],
            answer: [1, 3],
            explanation: "The SDK parses template parameters and serializes return values automatically, so you do not need to convert to JSON yourself. Resources are not turned into tools.",
            source: "09-defining-resources.md"
          }
        ]
      }
    },
    {
      id: "prompts",
      title: "Prompts: server and client",
      lessons: [
        {
          title: "Defining prompts",
          source: "11-defining-prompts.md",
          html: "<p><strong>Prompts</strong> in an MCP server are ready-made, high-quality instructions that clients can use. Users do not have to write their own prompt from zero.</p><h4>Why have prompts?</h4><p>A user could just type \"reformat report.pdf in markdown\" and get an OK result. But a prompt that the server author has <strong>carefully written, tested and evaluated</strong> handles edge cases and gives better, more consistent results. Users get this expertise without being prompt experts.</p><h4>Example: a format command</h4><p>The user types <code>/</code> to see commands, chooses <code>format</code>, and picks a document. Claude then uses the server's prompt to rewrite that document in Markdown with headers, lists and tables.</p><h4>Defining a prompt</h4><p>It uses the same decorator style as tools and resources:</p><pre><code>@mcp.prompt(name=\"format\",\n            description=\"Rewrites the contents of the document in Markdown format.\")\ndef format_document(doc_id: str = Field(description=\"Id of the document to format\")) -&gt; list[base.Message]:\n    prompt = f\"Reformat the document with id {doc_id} using markdown. Use the edit_document tool to edit it.\"\n    return [base.UserMessage(prompt)]</code></pre><ul><li>The function returns a <strong>list of messages</strong> that are sent to Claude.</li><li>You can return several user and assistant messages to build a longer conversation.</li><li>Arguments like <code>doc_id</code> are put into the prompt text.</li></ul><h4>Test it</h4><p>The MCP Inspector shows exactly which messages will go to Claude, with the variables filled in. Check this before users rely on the prompt.</p><h4>Benefits</h4><ul><li><strong>Consistency</strong>: reliable results every time.</li><li><strong>Expertise</strong>: domain knowledge built into the prompt.</li><li><strong>Reusability</strong>: many client apps can use the same prompt.</li><li><strong>Maintenance</strong>: update it in one place to improve every client.</li></ul><p>Prompts work best when they fit the server's own domain (for a document server: formatting, summarizing, analyzing documents).</p>",
          keyPoints: [
            "Prompts are pre-written, tested instructions that a server offers to clients.",
            "Define them with @mcp.prompt; the function returns a list of messages.",
            "Arguments such as doc_id are interpolated into the prompt text.",
            "Use the inspector to see the final messages before users rely on them.",
            "Benefits: consistency, expertise, reusability and single-place maintenance."
          ]
        },
        {
          title: "Prompts in the client",
          source: "12-prompts-in-the-client.md",
          html: "<p>The last client step is to support prompts: <strong>list</strong> the prompts the server has, and <strong>get</strong> one prompt with its variables filled in.</p><h4>List prompts</h4><pre><code>async def list_prompts(self) -&gt; list[types.Prompt]:\n    result = await self.session().list_prompts()\n    return result.prompts</code></pre><h4>Get one prompt</h4><pre><code>async def get_prompt(self, prompt_name, args: dict[str, str]):\n    result = await self.session().get_prompt(prompt_name, args)\n    return result.messages</code></pre><p>The <code>args</code> dictionary is passed to the server's prompt function as <strong>keyword arguments</strong>. For the format prompt you might send <code>{\"doc_id\": \"plan.md\"}</code>, and that value is placed into the prompt text. The result's <code>messages</code> form a conversation you feed straight to Claude.</p><h4>In the CLI</h4><ol><li>Type <code>/</code>. Available prompts show up as commands, such as <code>format</code>.</li><li>Choose it, then choose a document (for example <code>plan.md</code>).</li><li>The prompt's messages are sent to Claude. They contain the instructions and the document <em>ID</em>, not the text.</li><li>So Claude first uses a tool to fetch the document, then replies with a Markdown version.</li></ol><h4>The full workflow</h4><ul><li>Write and evaluate a prompt that fits your server's purpose.</li><li>Define it in the server with <code>@mcp.prompt</code>.</li><li>A client can request it at any time, passing arguments.</li><li>The function uses those arguments and returns messages ready for the model.</li></ul>",
          keyPoints: [
            "list_prompts returns result.prompts; get_prompt returns result.messages.",
            "The args dict becomes keyword arguments in the server's prompt function.",
            "In the CLI, prompts appear as slash commands.",
            "The format prompt sends the document ID, so Claude uses a tool to read the content."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Users can already ask Claude to reformat a document in their own words. Why would a server author still define a \"format\" prompt?",
            options: [
              "Because Claude refuses formatting requests that are not MCP prompts",
              "Because prompts run without sending anything to Claude",
              "Because a carefully written and tested prompt gives better, more consistent results than most users would write",
              "Because prompts are the only way to pass a document ID"
            ],
            answer: [2],
            explanation: "The value of a server prompt is the expertise in it: the author crafts, tests and evaluates it so users get reliable results without becoming prompt experts.",
            source: "11-defining-prompts.md"
          },
          {
            type: "single",
            q: "What does a function decorated with @mcp.prompt return?",
            options: [
              "A list of messages (such as user and assistant messages) to send to Claude",
              "A JSON schema for a new tool",
              "A URI for a resource",
              "The final answer that Claude would have written"
            ],
            answer: [0],
            explanation: "The prompt function returns a list of messages, for example [base.UserMessage(prompt)]. These are sent to Claude. It may include several user and assistant messages.",
            source: "11-defining-prompts.md"
          },
          {
            type: "single",
            q: "The client calls get_prompt(\"format\", {\"doc_id\": \"plan.md\"}). What happens to {\"doc_id\": \"plan.md\"}?",
            options: [
              "It is ignored; prompts cannot take arguments",
              "It is passed to the server's prompt function as the keyword argument doc_id and inserted into the prompt",
              "It is sent to Claude as a separate tool call",
              "It is saved as a new document named doc_id"
            ],
            answer: [1],
            explanation: "Arguments from the client become keyword arguments of the prompt function, and the function interpolates them into the prompt text.",
            source: "12-prompts-in-the-client.md"
          },
          {
            type: "single",
            q: "In the course's CLI chatbot, how does a user start a server prompt such as \"format\"?",
            options: [
              "By typing @ and a document name",
              "By clicking Run Tool in the inspector",
              "By typing / and choosing the prompt as a command",
              "Claude starts it automatically when it sees a document"
            ],
            answer: [2],
            explanation: "Prompts show up as slash commands. The @ symbol is for resource mentions, and Claude does not trigger prompts on its own.",
            source: "12-prompts-in-the-client.md"
          },
          {
            type: "single",
            q: "After the user runs /format on plan.md, Claude's first action is to call a tool. Why?",
            options: [
              "Because the prompt contains the full document text twice",
              "Because get_prompt failed and Claude is retrying",
              "Because tools must always run before any prompt",
              "Because the prompt contains only the instructions and the document ID, so Claude must fetch the contents"
            ],
            answer: [3],
            explanation: "The format prompt gives Claude the instructions and the doc ID, not the document text. Claude therefore uses a tool to read the document before rewriting it.",
            source: "12-prompts-in-the-client.md"
          },
          {
            type: "multi",
            q: "Which of these are benefits of defining prompts in an MCP server, according to the course? (Select all that apply.)",
            options: [
              "Users get consistent, reliable results",
              "Many client applications can reuse the same prompt",
              "Claude never needs to use tools after a prompt runs",
              "You can improve a prompt in one place for all clients"
            ],
            answer: [0, 1, 3],
            explanation: "The course lists consistency, expertise, reusability and maintenance in one place. Prompts do not stop Claude from using tools; the format prompt even tells Claude to use edit_document.",
            source: "11-defining-prompts.md"
          }
        ]
      }
    },
    {
      id: "review",
      title: "Review: choosing the right primitive",
      lessons: [
        {
          title: "MCP review",
          source: "14-mcp-review.md",
          html: "<p>An MCP server has three primitives: <strong>tools</strong>, <strong>resources</strong> and <strong>prompts</strong>. A simple way to tell them apart is to ask: <em>which part of the app controls it?</em></p><table><tr><th>Primitive</th><th>Controlled by</th><th>Serves</th></tr><tr><td>Tools</td><td>The model (Claude)</td><td>The model</td></tr><tr><td>Resources</td><td>Your app's code</td><td>Your app</td></tr><tr><td>Prompts</td><td>The user</td><td>Your users</td></tr></table><h4>Tools: model-controlled</h4><p>Claude alone decides when to call a tool, and Claude uses the result. Example: you ask Claude to calculate the square root of 3 using JavaScript. Claude decides to use a code execution tool.</p><h4>Resources: app-controlled</h4><p>Your app's code decides when to fetch resource data and what to do with it, often for the UI or to add context. In the project, resources filled the autocomplete list and added document text to a prompt. In Claude's own interface, the <em>Add from Google Drive</em> feature is like this: the app decides which documents to list and injects the chosen one into the chat.</p><h4>Prompts: user-controlled</h4><p>The user decides when a prompt runs, by a button, a menu option or a slash command. In Claude's interface, the workflow buttons under the chat input are examples: ready-made, optimized workflows started with one click.</p><h4>Quick decision guide</h4><ul><li>Need to give Claude <strong>new capabilities</strong>? Use <strong>tools</strong>.</li><li>Need to get <strong>data into your app</strong> for the UI or for context? Use <strong>resources</strong>.</li><li>Want <strong>predefined workflows</strong> users can start? Use <strong>prompts</strong>.</li></ul><p>These are high-level guidelines to help you choose, not strict laws.</p>",
          keyPoints: [
            "Tools are model-controlled: Claude decides when to call them.",
            "Resources are app-controlled: your code fetches data for the UI or context.",
            "Prompts are user-controlled: users start them with buttons, menus or slash commands.",
            "Tools serve the model, resources serve the app, prompts serve the users."
          ]
        }
      ],
      quiz: {
        questions: [
          {
            type: "single",
            q: "Who decides when an MCP tool is called?",
            options: [
              "The model (Claude)",
              "The user, by clicking a button",
              "The app's UI code, before sending the message",
              "The MCP server, on a timer"
            ],
            answer: [0],
            explanation: "Tools are model-controlled: Claude alone decides when to use them. User-triggered actions describe prompts, and app-triggered fetches describe resources.",
            source: "14-mcp-review.md"
          },
          {
            type: "single",
            q: "Your app shows a list of a user's files to pick from and then injects the chosen file's text into the chat. Which primitive fits best?",
            options: [
              "A tool, because Claude should decide which files to list",
              "A prompt, because the user clicks something",
              "A resource, because your app's code fetches the data for the UI and context",
              "None; this cannot be done with MCP"
            ],
            answer: [2],
            explanation: "Deciding which documents to show and injecting their contents is app-controlled work, which is what resources are for. The course uses 'Add from Google Drive' as this example.",
            source: "14-mcp-review.md"
          },
          {
            type: "single",
            q: "You want buttons under the chat box that start ready-made, well-tested workflows when a user clicks them. Which primitive should you implement?",
            options: [
              "Tools",
              "Prompts",
              "Resources",
              "Transports"
            ],
            answer: [1],
            explanation: "User-started, predefined workflows are prompts. The course points to the workflow buttons under the chat input in Claude's interface as examples of prompts.",
            source: "14-mcp-review.md"
          },
          {
            type: "single",
            q: "A user asks: \"Calculate the square root of 3 using JavaScript.\" Claude decides on its own to run code. Which primitive would provide this ability?",
            options: [
              "A prompt",
              "A resource",
              "A templated resource",
              "A tool"
            ],
            answer: [3],
            explanation: "Adding a new capability that Claude chooses to use is the job of a tool, which is model-controlled. Resources and prompts are controlled by the app and the user.",
            source: "14-mcp-review.md"
          },
          {
            type: "single",
            q: "Which sentence best sums up the three primitives?",
            options: [
              "Tools serve the model, resources serve the app, prompts serve the users",
              "Tools serve the users, resources serve the model, prompts serve the app",
              "All three are controlled only by the model",
              "Resources and prompts are the same thing with different names"
            ],
            answer: [0],
            explanation: "The course's summary: tools are for the model, resources are for your app, and prompts are for your users. Each serves a different part of the stack.",
            source: "14-mcp-review.md"
          },
          {
            type: "multi",
            q: "In the course project, how were resources used? (Select all that apply.)",
            options: [
              "To fill the autocomplete list of documents when the user types @",
              "To let Claude decide on its own to edit documents",
              "To add a mentioned document's contents into the prompt",
              "To define the /format slash command"
            ],
            answer: [0, 2],
            explanation: "Resources were used for autocomplete options and for adding document text to the prompt. Editing was a tool, and /format was a prompt.",
            source: "14-mcp-review.md"
          }
        ]
      }
    }
  ]
});

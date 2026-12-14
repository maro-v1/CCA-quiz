// Generated from ccaf_questions_consolidated.json by scripts/build-questions.js. Do not edit by hand.
const QUESTIONS = [
  {
    "id": 1,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "You are designing the coordinator for the multi-agent research system using a hub-and-spoke architecture. Which set of responsibilities should the coordinator own?",
    "options": [
      "Running the web searches and document parsing itself and delegating only report formatting, so that fewer handoffs are needed",
      "Decomposing the query, choosing which subagents to invoke, routing all information and errors between them, and aggregating results",
      "Hosting a shared memory store that subagents read and write directly, so each one can see the others' progress without any handoffs",
      "Sending every query through all four subagents in a fixed order and returning the report agent's output to the user unchanged"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "In a hub-and-spoke design the coordinator owns task decomposition, dynamic selection of subagents, all inter-subagent communication and error handling, and aggregation of results, which gives observability and controlled information flow. Option {A} collapses the specialized work back into the coordinator, so the subagents add nothing. Option {C} lets subagents communicate around the coordinator, losing the central routing and consistent error handling the pattern exists to provide. Option {D} always runs the full pipeline instead of selecting subagents based on query complexity, and skips the coordinator's aggregation role."
  },
  {
    "id": 2,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "In the multi-agent research system, the web search subagent's calls to a news API occasionally time out; most succeed on a second attempt. Today the subagent returns every timeout straight to the coordinator, which restarts the whole search task. How should responsibility for these failures be divided?",
    "options": [
      "The coordinator should own all retries because it sees the whole workflow, so the subagent should return each timeout at once with a generic failure status.",
      "The subagent should retry the transient timeout itself and, if it still fails, return a structured error with the attempted query and any partial results.",
      "The subagent should keep retrying until the call succeeds, however long that takes, so the coordinator never has to handle a search failure at all.",
      "The subagent should treat a timed-out source as having no results and report success, so the coordinator can continue to synthesis without delay."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Transient failures that usually succeed on retry should be recovered locally inside the subagent, and only errors it cannot resolve are propagated, with structured context (failure type, what was attempted, partial results) so the coordinator can choose a recovery strategy. Option {A} pushes routine recovery onto the coordinator, and the generic status hides the context it needs to decide. Option {C} has no bound, so a persistent outage stalls the research task instead of being reported. Option {D} silently turns an access failure into a valid empty result, so the coordinator can neither recover nor annotate the coverage gap."
  },
  {
    "id": 3,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "single",
    "question": "Your support agent's loop treats any response that contains a text block as the final answer and sends it to the customer. Some customers receive only \"Let me pull up that order for you.\" and nothing further. Logs show those responses also contained a tool_use block for lookup_order. What is the correct fix?",
    "options": [
      "Continue while stop_reason is \"tool_use\", running the requested tools and returning their results, and stop only on \"end_turn\".",
      "Add a system prompt instruction telling Claude never to include explanatory text in the same response as a tool call.",
      "Stop the loop only when the text contains a closing phrase such as \"anything else I can help with\", and continue otherwise.",
      "Cap the loop at a fixed number of iterations and send the customer the last text block produced once the cap is reached."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The loop should be driven by stop_reason: when it is \"tool_use\" the response is requesting tool execution, even if it also contains text, so the loop must run the tools and send the results back, ending only on \"end_turn\". Option {B} bends the model's behavior to fit a flawed check instead of fixing the control flow, and text alongside tool calls is normal. Option {C} parses natural language to decide termination, which is unreliable because phrasing varies. Option {D} makes an arbitrary iteration cap the primary stopping mechanism, when a cap should only be a safety net."
  },
  {
    "id": 6,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer says they were charged twice for one order. The agent has called get_customer and lookup_order: the order record shows a single charge, repeated lookups return the same data, and the agent has no tool that can query the payment processor's transaction records. What should the agent do?",
    "options": [
      "Keep calling lookup_order with different parameters until the second charge appears, since the case would be within policy once confirmed.",
      "Refund the second charge based on the customer's description, since the amount falls within the agent's own refund authority.",
      "Escalate to a human with a structured handoff (customer ID, order, what was checked, the discrepancy), since it cannot make progress.",
      "Escalate only if the customer grows frustrated; while they stay calm, ask them to wait a few days for the duplicate charge to settle."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Inability to make meaningful progress is a valid escalation trigger: the agent has exhausted what its tools can show, and a human with payment-processor access can resolve the discrepancy, so it should escalate with a structured handoff the human can act on without the transcript. Option {A} repeats calls that cannot return new information. Option {B} takes a financial action on an unverified claim that the available data contradicts. Option {D} uses sentiment as the trigger, which does not reflect whether the case can actually be resolved."
  },
  {
    "id": 8,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": null,
    "type": "single",
    "question": "An orchestrator must pass state across multiple agent turns without exceeding context limits. What is the correct pattern?",
    "options": [
      "Truncate earlier messages to fit the window",
      "Include the full conversation history in every turn",
      "Summarise completed work into a structured state object and pass only the delta forward",
      "Use a global in-memory store shared by all agents"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Structured state summaries (handoff pattern) preserve continuity across context boundaries. Truncation loses critical history. Full history inclusion hits token limits. A shared in-memory store creates tight coupling and race conditions."
  },
  {
    "id": 12,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": null,
    "type": "single",
    "question": "When is a simple prompt chain preferable to a full multi-agent system?",
    "options": [
      "When the task has more than 10 steps",
      "When tasks are sequential with clear data handoffs and no need for parallel execution or specialised models",
      "When cost is the primary concern",
      "When the task requires web browsing"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Prompt chains are simpler, cheaper, and easier to debug than full multi-agent systems. Use them when: sequential flow is sufficient, tasks share the same model, and no parallelisation is needed."
  },
  {
    "id": 13,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": null,
    "type": "single",
    "question": "A subagent returns a result with low confidence. What is the correct reliability pattern in a production pipeline?",
    "options": [
      "Discard the result and re-run the subagent until confidence is high",
      "Include the result with provenance metadata and an uncertainty marker; let downstream logic decide",
      "Ask the user if the result looks correct",
      "Automatically escalate to a more expensive model"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Confidence should be propagated, not suppressed. Tag results with provenance and uncertainty markers so downstream agents and humans can make informed decisions. Discarding silently loses potentially useful signal."
  },
  {
    "id": 16,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent uses the Bash tool to run database migrations in development environments. Policy says it must never run destructive SQL (DROP, TRUNCATE, or unscoped DELETE) against the production connection string, and compliance must be guaranteed rather than merely likely. What should you implement?",
    "options": [
      "A PreToolUse hook that inspects each Bash command, blocks destructive SQL aimed at production, and redirects the request to a human.",
      "A system prompt rule, in capitals near the top, stating that destructive SQL against production is forbidden and must go to a human.",
      "A PostToolUse hook that scans each Bash command's output for signs of dropped or truncated tables and alerts the on-call engineer.",
      "Few-shot examples showing the agent refusing destructive production SQL and asking a human engineer to run the command instead."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a business rule must hold every time, a hook that intercepts the outgoing tool call gives a deterministic guarantee: it sees the command before it runs, blocks the violation, and can redirect to a human. Options {B} and {D} are prompt-based guidance, which lowers but never eliminates the chance of a violation. Option {C} runs after the command has executed, so it can only report the damage rather than prevent it."
  },
  {
    "id": 26,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "A document analysis agent discovers that two credible sources contain directly contradictory statistics for a key metric: a government report states 40% growth, while an industry analysis states 12%. Both sources look credible, and the discrepancy could materially affect the research conclusions. How should the document analysis agent handle this situation most effectively?",
    "options": [
      "Apply credibility heuristics to pick the most likely correct number, finish analysis with that value, and add a footnote mentioning the discrepancy.",
      "Include both numbers in the analysis output without marking them as conflicting, letting the synthesis agent decide which to use based on broader context.",
      "Stop analysis and immediately escalate to the coordinator, asking it to decide which source is more authoritative before continuing.",
      "Complete analysis with both numbers, explicitly annotate the conflict with source attribution, and let the coordinator decide how to reconcile the data before passing to synthesis."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "This approach preserves separation of responsibilities: the analysis agent completes its core work without blocking, preserves both conflicting values with clear attribution, and correctly passes reconciliation to the coordinator, which has broader context."
  },
  {
    "id": 27,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "The web search and document analysis subagents have returned their findings to the coordinator. What should happen next to produce an integrated research report?",
    "options": [
      "Each subagent writes its findings to a shared store, and the synthesis agent is told to read whatever it finds there when it starts.",
      "The document analysis agent is re-invoked with the web search results so it can merge both sets of findings before any synthesis step.",
      "The coordinator invokes the synthesis agent, passing both sets of findings, with their source metadata, directly in its prompt.",
      "The coordinator invokes the synthesis agent with a short task description, relying on it to inherit the findings in the coordinator's history."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "In the coordinator-subagent pattern the coordinator routes information, so it passes the complete findings, including source metadata for attribution, explicitly into the synthesis agent's prompt. Option {A} bypasses the coordinator's control of information flow and leaves the synthesis agent to guess what is complete. Option {B} gives the document analysis agent a synthesis job outside its specialization. Option {D} assumes subagents inherit the coordinator's history, but subagents start with isolated context and see only what is in their prompt."
  },
  {
    "id": 29,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "After running the system on “AI impact on creative industries,” you observe that every subagent completes successfully: the web-search agent finds relevant articles, the document analysis agent summarizes them correctly, and the synthesis agent produces coherent text. However, final reports cover only visual art and completely miss music, literature, and film. In the coordinator logs, you see it decomposed the topic into three subtasks: “AI in digital art,” “AI in graphic design,” and “AI in photography.” What is the most likely root cause?",
    "options": [
      "The synthesis agent lacks instructions to detect coverage gaps.",
      "The document analysis agent filters out non-visual sources due to overly strict relevance criteria.",
      "The coordinator’s task decomposition is too narrow, assigning subagents work that does not cover all relevant areas.",
      "The web-search agent’s queries are insufficient and should be broadened to cover more sectors."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The coordinator decomposed a broad topic only into visual-art subtasks, missing music, literature, and film entirely. Since subagents executed their assignments correctly, the narrow decomposition is the obvious root cause."
  },
  {
    "id": 30,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "The web-search subagent returns results for only 3 of 5 requested source categories (competitor sites and industry reports succeed, but news archives and social feeds time out). The document analysis subagent successfully processes all provided documents. The synthesis subagent must produce a summary from mixed-quality upstream inputs. Which error-propagation strategy is most effective?",
    "options": [
      "Continue synthesis using only successful sources and produce an output without mentioning which data was unavailable.",
      "The synthesis subagent returns an error to the coordinator, triggering a full retry or task failure due to incomplete data.",
      "The synthesis subagent asks the coordinator to retry timed-out sources with a longer timeout before starting synthesis.",
      "Structure the synthesis output with coverage annotations that indicate which conclusions are well-supported and where gaps exist due to unavailable sources."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Coverage annotations implement graceful degradation with transparency, preserving value from completed work while propagating uncertainty to enable informed decisions about confidence."
  },
  {
    "id": 31,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "The document analysis subagent encounters a corrupted PDF file that it cannot parse. When designing the system’s error handling, what is the most effective way to handle this failure?",
    "options": [
      "Return an error with context to the coordinator agent, allowing it to decide how to proceed.",
      "Silently skip the corrupted document and continue processing the remaining files to avoid interrupting the workflow.",
      "Automatically retry parsing the document three times with exponential backoff before reporting a failure.",
      "Throw an exception that terminates the entire research workflow."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Returning an error with context to the coordinator is the most effective approach because it lets the coordinator make an informed decision—skip the file, try an alternative parsing method, or notify the user—while maintaining visibility into the failure."
  },
  {
    "id": 32,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 3,
    "type": "single",
    "question": "Production logs show a persistent pattern: requests like “analyze the uploaded quarterly report” are routed to the web-search agent 45% of the time instead of the document analysis agent. Reviewing tool definitions, you find that the web-search agent has a tool `analyze_content` described as “analyzes content and extracts key information,” while the document analysis agent has a tool `analyze_document` described as “analyzes documents and extracts key information.” How should you fix the misrouting problem?",
    "options": [
      "Add a pre-routing classifier that detects whether the user refers to uploaded files or web content before the coordinator decides on delegation.",
      "Rename the web-search tool to `extract_web_results` and update its description to “processes and returns information retrieved from web search and URLs.”",
      "Add few-shot examples to the coordinator prompt showing correct routing: “User uploads a quarterly report → document analysis agent” and “User asks about a web page → web-search agent.”",
      "Expand the document analysis tool description with usage examples like “Use for uploaded PDFs, Word docs, and spreadsheets,” leaving the web-search tool unchanged."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Renaming the web-search tool to `extract_web_results` and updating its description to explicitly reference web search and URLs directly removes the root cause by eliminating semantic overlap between the two tool names and descriptions. This makes each tool’s purpose unambiguous, enabling the coordinator to reliably distinguish document analysis from web search."
  },
  {
    "id": 33,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "A colleague proposes that the document analysis agent should send its results directly to the synthesis agent, bypassing the coordinator. What is the main advantage of keeping the coordinator as the central hub for all communication between subagents?",
    "options": [
      "The coordinator can observe all interactions, handle errors uniformly, and decide what information each subagent should receive.",
      "The coordinator batches multiple requests to subagents, reducing total API calls and overall latency.",
      "Routing through the coordinator enables automatic retry logic that direct inter-agent calls cannot support.",
      "Subagents use isolated memory, and direct communication would require complex serialization that only the coordinator can perform."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The coordinator pattern provides centralized visibility into all interactions, uniform error handling across the system, and fine-grained control over what information each subagent receives—these are the primary advantages of a star-shaped communication topology."
  },
  {
    "id": 34,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "The web-search subagent times out while researching a complex topic. You need to design how information about this failure is returned to the coordinator. Which error-propagation approach best enables intelligent recovery?",
    "options": [
      "Return structured error context to the coordinator including the failure type, the query executed, any partial results, and potential alternative approaches.",
      "Catch the timeout within the subagent and return an empty result set marked as successful.",
      "Implement automatic exponential-backoff retries inside the subagent, only returning a generic “search unavailable” status after exhausting retries.",
      "Propagate the timeout exception directly to the top-level handler, terminating the entire research workflow."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Returning structured error context—including failure type, executed query, partial results, and alternative approaches—gives the coordinator everything needed to make intelligent recovery decisions (e.g., retry with a modified query or continue with partial results). It preserves maximum context for informed coordination-level decision-making."
  },
  {
    "id": 35,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 3,
    "type": "single",
    "question": "In your system design, you gave the document analysis agent access to a general-purpose tool `fetch_url` so it could download documents by URL. Production logs show this agent now frequently downloads search engine results pages to perform ad hoc web search—behavior that should be routed through the web-search agent—causing inconsistent results. Which fix is most effective?",
    "options": [
      "Replace `fetch_url` with a `load_document` tool that validates that URLs point to document formats.",
      "Remove `fetch_url` from the document analysis agent and route all URL fetching through the coordinator to the web-search agent.",
      "Implement filtering that blocks `fetch_url` calls to known search engine domains while allowing other URLs.",
      "Add instructions to the document analysis agent prompt that `fetch_url` should only be used to download document URLs, not to search."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Replacing a general-purpose tool with a document-specific tool that validates URLs against document formats fixes the root cause by constraining capability at the interface level. This follows the principle of least privilege, making undesired search behavior impossible rather than merely discouraged."
  },
  {
    "id": 36,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "While researching a broad topic, you observe that the web-search agent and the document analysis agent investigate the same subtopics, leading to substantial duplication in their outputs. Token usage nearly doubles without a proportional increase in research breadth or depth. What is the most effective way to address this?",
    "options": [
      "Allow both agents to finish in parallel, then have the coordinator deduplicate overlapping results before passing them to the synthesis agent.",
      "The coordinator explicitly partitions the research space before delegating, assigning each agent distinct subtopics or source types.",
      "Implement a shared-state mechanism where agents log their current focus area so other agents can dynamically avoid duplication during execution.",
      "Switch to sequential execution where document analysis runs only after web search completes, using web-search results as context to avoid duplication."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Having the coordinator explicitly partition the research space before delegating is most effective because it addresses the root cause—unclear task boundaries—before any work begins. It preserves parallelism while preventing duplicated effort and wasted tokens."
  },
  {
    "id": 37,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "During research, the web-search subagent queries three source categories with different outcomes: academic databases return 15 relevant papers, industry reports return “0 results,” and patent databases return “Connection timeout.” When designing error propagation to the coordinator, which approach enables the best recovery decisions?",
    "options": [
      "Aggregate the results into a single success-percentage metric (e.g., “67% source coverage”) with detailed logs available on demand.",
      "Report both “timeout” and “0 results” as failures requiring coordinator intervention.",
      "Retry transient failures internally and report only persistent errors.",
      "Distinguish access failures (timeout) that require a retry decision from valid empty results (“0 results”) that represent successful queries."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "A timeout is an access failure that needs a retry or reroute decision, while \"0 results\" is a successful query that found nothing, which is itself an informative finding. Option {D} keeps that distinction, so the coordinator can retry or replace the patent source while accepting the industry-report result as valid. Option {C} is sound practice for transient failures, but on its own it does not tell the coordinator that \"0 results\" is a valid empty result rather than an error, and if the patent retries keep failing the coordinator still needs to know what was attempted. Option {B} treats a valid empty result as a failure, triggering pointless recovery. Option {A} collapses distinct outcomes into one metric and hides exactly the context the coordinator needs."
  },
  {
    "id": 38,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 3,
    "type": "single",
    "question": "Production monitoring shows inconsistent synthesis quality. When aggregated results are ~75K tokens, the synthesis agent reliably cites information from the first 15K tokens (web-search headlines/snippets) and the last 10K tokens (document analysis conclusions), but often misses critical findings in the middle 50K tokens—even when they directly answer the research question. How should you restructure the aggregated input?",
    "options": [
      "Summarize all subagent outputs to under 20K tokens before aggregation to keep content within the model’s reliable processing range.",
      "Stream subagent results to the synthesis agent incrementally, processing web-search results first to completion, then adding document analysis results.",
      "Place a key-findings summary at the start of the aggregated input and organize detailed results with explicit section headings for easier navigation.",
      "Implement rotation that alternates which subagent’s results appear first across research tasks to ensure both sources get equal top positioning over time."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Putting a key-findings summary at the start leverages primacy effects so critical information sits in the most reliably processed position. Adding explicit section headings throughout helps the model navigate and attend to mid-input content, directly mitigating the “lost in the middle” phenomenon."
  },
  {
    "id": 39,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 3,
    "type": "single",
    "question": "In testing, the combined output of the web-search agent (85K tokens including page content) and the document analysis agent (70K tokens including chains of thought) totals 155K tokens, but the synthesis agent performs best with inputs under 50K tokens. Which solution is most effective?",
    "options": [
      "Modify upstream agents to return structured data (key facts, quotes, relevance scores) instead of verbose content and reasoning.",
      "Add an intermediate summarization agent that condenses findings before passing them to synthesis.",
      "Have the synthesis agent process findings in sequential batches, maintaining state between calls.",
      "Store findings in a vector database and give the synthesis agent search tools to query during its work."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Modifying upstream agents to return structured data fixes the root cause by reducing token volume at the source while preserving essential information. It avoids passing bulky page content and reasoning traces that inflate tokens without improving the synthesis step."
  },
  {
    "id": 40,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 3,
    "type": "single",
    "question": "In testing, you observe that the synthesis agent often needs to verify specific claims while merging results. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which calls the web-search agent and then re-invokes synthesis with the results. This adds 2–3 extra loops per task and increases latency by 40%. Your assessment shows 85% of these verifications are simple fact checks (dates, names, stats) and 15% require deeper research. Which approach most effectively reduces overhead while preserving system reliability?",
    "options": [
      "Give the synthesis agent access to all web-search tools so it can handle any verification need directly without coordinator loops.",
      "Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end, which then sends them all to the web-search agent at once.",
      "Have the web-search agent proactively cache extra context around each source during initial research in anticipation of synthesis needing verification.",
      "Give the synthesis agent a limited-scope `verify_fact` tool for simple checks, while routing complex verifications through the coordinator to the web-search agent."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "A limited-scope fact-verification tool lets the synthesis agent handle 85% of simple checks directly, eliminating most loops, while preserving the coordinator delegation path for the 15% of complex verifications. This applies least privilege while significantly reducing latency."
  },
  {
    "id": 41,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your CI pipeline runs the Claude Code CLI (in `--print` mode) using CLAUDE.md to provide project context for code review, and developers generally find the reviews substantive. However, they report that integrating findings into the workflow is difficult—Claude outputs narrative paragraphs that must be manually copied into PR comments. The team wants to automatically post each finding as a separate inline PR comment at the relevant place in code, which requires structured data with file path, line number, severity level, and suggested fix. Which approach is most effective?",
    "options": [
      "Add an “Output Format for Review” section to CLAUDE.md with examples of structured findings so Claude learns the expected format from project context.",
      "Use the CLI flags `--output-format json` and `--json-schema` to enforce structured findings, then parse the output to post inline comments via the GitHub API.",
      "Include explicit formatting instructions in the review prompt requiring each finding to follow a parseable template like `[FILE:path] [LINE:n] [SEVERITY:level] ...`.",
      "Keep narrative review format but add a summarization step that uses Claude to generate a structured JSON summary of findings."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Using `--output-format json` with `--json-schema` enforces structured output at the CLI level, guaranteeing well-formed JSON with the required fields (file path, line number, severity, suggested fix) that can be reliably parsed and posted as inline PR comments via the GitHub API. It leverages built-in CLI capabilities designed specifically for structured output."
  },
  {
    "id": 42,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "single",
    "question": "Your CI pipeline includes two Claude-based code review modes: a pre-merge-commit hook that blocks PR merge until completion, and a “deep analysis” that runs overnight, polls for batch completion, and posts detailed suggestions to the PR. You want to reduce API cost using the Message Batches API, which offers 50% savings but requires polling and can take up to 24 hours. Which mode should use batch processing?",
    "options": [
      "Only the pre-merge-commit hook.",
      "Only the deep analysis.",
      "Both modes.",
      "Neither mode."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Deep analysis is an ideal candidate for batch processing because it already runs overnight, tolerates delay, and uses a polling model before publishing results—matching the asynchronous, polling-based architecture of the Message Batches API while capturing 50% savings."
  },
  {
    "id": 43,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your pipeline script runs `claude \"Analyze this pull request for security issues\"`, but the job hangs indefinitely. Logs show Claude Code is waiting for interactive input. What is the correct approach to run Claude Code in an automated pipeline?",
    "options": [
      "Add a `--batch` flag: `claude --batch \"Analyze this pull request for security issues\"`.",
      "Add the `-p` flag: `claude -p \"Analyze this pull request for security issues\"`.",
      "Redirect stdin from `/dev/null`: `claude \"Analyze this pull request for security issues\" < /dev/null`.",
      "Set the environment variable `CLAUDE_HEADLESS=true` before running the command."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The `-p` (or `--print`) flag is the documented way to run Claude Code non-interactively. It processes the prompt, prints the result to stdout, and exits without waiting for user input—ideal for CI/CD pipelines."
  },
  {
    "id": 44,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "While testing, you notice the agent often calls `get_customer` when users ask about order status, even though `lookup_order` would be more appropriate. What should you check first to address this problem?",
    "options": [
      "Implement a preprocessing classifier to detect order-related requests and route them directly to `lookup_order`.",
      "Reduce the number of tools available to the agent to simplify choice.",
      "Add few-shot examples to the system prompt covering all possible order request patterns to improve tool selection.",
      "Check the tool descriptions to ensure they clearly differentiate each tool’s purpose."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Tool descriptions are the primary input the model uses to decide which tool to call. When an agent consistently picks the wrong tool, the first diagnostic step is to verify that tool descriptions clearly separate each tool’s purpose and usage boundaries."
  },
  {
    "id": 45,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates simple cases (standard replacements for damaged goods with photo proof) while trying to handle complex situations requiring policy exceptions autonomously. What is the most effective way to improve escalation calibration?",
    "options": [
      "Require the agent to self-rate confidence on a 1–10 scale before each response and automatically route to humans when confidence drops below a threshold.",
      "Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent starts processing.",
      "Add explicit escalation criteria to the system prompt with few-shot examples showing when to escalate versus resolve autonomously.",
      "Implement sentiment analysis to determine customer frustration level and automatically escalate past a negative sentiment threshold."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Explicit escalation criteria with few-shot examples directly address the root cause—unclear decision boundaries between simple and complex cases. It’s the most proportional, effective first intervention that teaches the agent when to escalate and when to resolve autonomously without extra infrastructure."
  },
  {
    "id": 46,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "After calling `get_customer` and `lookup_order`, the agent has all available system data but still faces uncertainty. Which situation is the most justified trigger for calling `escalate_to_human`?",
    "options": [
      "A customer wants to cancel an order shipped yesterday and arriving tomorrow. The agent should escalate because the customer might change their mind after receiving the package.",
      "A customer claims they didn’t receive an order, but tracking shows it was delivered and signed for at their address three days ago. The agent should escalate because presenting contradictory evidence could harm the customer relationship.",
      "A customer requests competitor price matching. Your policies allow price adjustments for price drops on your own site within 14 days, but say nothing about competitor prices. The agent should escalate for policy interpretation.",
      "A customer message contains both a billing question and a product return. The agent should escalate so a human can coordinate both issues in one interaction."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "This is a genuine policy gap: company rules cover price drops on your own site but do not address competitor price matching. The agent must not invent policy and should escalate for human judgment on how to interpret or extend existing rules."
  },
  {
    "id": 47,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show a pattern: customers reference specific amounts (e.g., “the 15% discount I mentioned”), but the agent responds with incorrect values. Investigation shows these details were mentioned 20+ turns ago and condensed into vague summaries like “promotional pricing was discussed.” What fix is most effective?",
    "options": [
      "Increase the summarization threshold from 70% to 85% so conversations have more room before summarization triggers.",
      "Store full conversation history in external storage and implement retrieval when the agent detects references like “as I mentioned.”",
      "Extract transactional facts (amounts, dates, order numbers) into a persistent “case facts” block included in every prompt outside the summarized history.",
      "Revise the summarization prompt to explicitly preserve all numbers, percentages, dates, and customer-stated expectations verbatim."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Summarization inherently loses precise details. Extracting transactional facts into a structured “case facts” block outside the summarized history preserves critical information so it’s reliably available in every prompt regardless of how many turns have been summarized."
  },
  {
    "id": 48,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "Your `get_customer` tool returns all matches when searching by name. Currently, when there are multiple results, Claude picks the customer with the most recent order, but production data shows this selects the wrong account 15% of the time for ambiguous matches. How should you address this?",
    "options": [
      "Implement a confidence scoring system that acts autonomously above 85% confidence and requests clarification below the threshold.",
      "Instruct Claude to request an additional identifier (email, phone, or order number) when `get_customer` returns multiple matches before taking any customer-specific action.",
      "Modify `get_customer` to return only a single most-likely match based on a ranking algorithm, eliminating ambiguity.",
      "Add few-shot examples to the prompt demonstrating correct reasoning and tool sequencing for ambiguous matches."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Asking the user for an additional identifier is the most reliable way to resolve ambiguity because the user has definitive knowledge of their identity. One extra conversational turn is a small price to pay to eliminate a 15% error rate caused by choosing the wrong account."
  },
  {
    "id": 49,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "single",
    "question": "You are implementing the agent loop for your support agent. After each Claude API call, you must decide whether to continue the loop (run requested tools and call Claude again) or stop (present the final answer to the customer). What determines this decision?",
    "options": [
      "Check the `stop_reason` field in Claude’s response—continue if it is `tool_use` and stop if it is `end_turn`.",
      "Parse Claude’s text for phrases like “I’m done” or “Can I help with anything else?”—natural language signals indicate task completion.",
      "Set a maximum iteration count (e.g., 10 calls) and stop when reached, regardless of whether Claude indicates more work is needed.",
      "Check whether the response contains assistant text content—if Claude generated explanatory text, the loop should terminate."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "`stop_reason` is Claude’s explicit structured signal for loop control: `tool_use` indicates Claude wants to run a tool and receive results back, while `end_turn` indicates Claude has completed its response and the loop should end."
  },
  {
    "id": 50,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": null,
    "type": "single",
    "question": "Your `remove_team_member` tool takes a `dry_run: boolean` parameter for previewing impacts. Production monitoring shows the agent sometimes skips the preview and calls with `dry_run=false` directly. The requirement is that every removal is preceded by a preview of exactly those parameters and that the user has explicitly approved that preview. What is the most reliable approach?",
    "options": [
      "Add server-side validation that permits `dry_run=false` only if a `dry_run=true` call with identical parameters occurred in the past 60 seconds.",
      "Annotate the tool as requiring confirmation and have the orchestration layer ask the user to approve each annotated call before forwarding it.",
      "Add instructions and few-shot examples to the tool description telling the agent to always preview first and wait for the user to confirm.",
      "Split it into `preview_remove_member` and `execute_remove_member`; execute needs a token issued only once the user approves that preview."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} enforces both requirements in code: execution is impossible without a token, and the token exists only after a preview of those exact parameters was shown to and approved by the user. Option {A} proves a preview happened but not that the user approved it, and a time window is a weak binding. Option {B} guarantees the user approved the call but not that they saw a preview of its impact first. Option {C} relies on the agent following instructions, which has a non-zero failure rate when compliance must be guaranteed."
  },
  {
    "id": 51,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "Production monitoring shows your `search_catalog` tool fails 12% of the time: 8% are network timeouts that succeed when retried, and 4% are query syntax errors that never succeed. Both are currently returned identically, causing wasted retries and vague apologies to users. How should you change the tool's error handling?",
    "options": [
      "Add few-shot examples to the system prompt showing the agent how to tell network errors from syntax errors in the returned message text.",
      "Retry every failed call inside the tool up to three times with exponential backoff before returning an error to the agent.",
      "Retry timeouts with backoff inside the tool; return anything unresolved as a structured error with errorCategory, isRetryable, and details.",
      "Return both error types with isError: true and the raw backend exception text so the agent can infer whether retrying will help."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Transient timeouts are best recovered locally where they occur, and whatever cannot be resolved (syntax errors, or timeouts that keep failing) should come back with structured metadata so the agent does not retry a non-retryable error and can explain the problem. Option {A} asks the model to infer the error type from unstructured text, which is unreliable. Option {B} wastes retries on syntax errors that can never succeed. Option {D} flags the failure but leaves the retry decision to guesswork from raw exception text instead of an explicit category and isRetryable flag."
  },
  {
    "id": 53,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "Users refine playlist preferences over multiple conversation turns. Two messages after a user said \"I love jazz,\" Claude asks \"What genres do you enjoy?\"\n\nWhat is the most likely cause?",
    "options": [
      "Claude requires a vector database connection to maintain conversation memory.",
      "The model's context window has been exceeded.",
      "The Claude API requires a `session_id` parameter.",
      "Your application isn't including prior messages in the `messages` array."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Claude has no server-side memory—every API call is stateless. Without including the full conversation history in the `messages` array of each request, Claude has no knowledge of prior turns. Vector databases ({A}) and `session_id` ({C}) are not part of Claude's architecture; context window overflow ({B}) is impossible for two-message exchanges."
  },
  {
    "id": 55,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "Users report that latency increases and costs rise when conversations exceed 50 turns.\n\nWhat is the primary cause?",
    "options": [
      "The entire conversation history is included with each API request.",
      "The model generates progressively longer responses.",
      "Database operations slow down as history grows.",
      "The model builds an internal user profile requiring more processing."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Claude's API is fully stateless—every request must include the complete conversation history in the `messages` array. As conversations grow, each request carries more tokens, which directly increases both processing latency and cost. The model does not maintain any internal state between calls (D is false), and response length is not inherently tied to conversation length ({B})."
  },
  {
    "id": 62,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 4,
    "type": "single",
    "question": "A developer productivity agent investigates bug reports by calling `search_codebase`, `read_file`, and `run_tests`. During a code review, a colleague proposes adding an iteration cap: if the loop has not finished after 15 tool calls, terminate with a generic \"investigation incomplete\" response.\n\nWhat is the correct characterization of this design?",
    "options": [
      "Iteration caps are the recommended primary stopping mechanism because they prevent runaway costs in production.",
      "Iteration caps are a reasonable safety boundary for long-running tasks but should not be the primary termination mechanism; `stop_reason: \"end_turn\"` remains the authoritative signal.",
      "The iteration cap should be replaced with a time-based timeout, since token counts are a more reliable measure of completion than iteration count.",
      "Iteration caps are unnecessary if the system prompt instructs the agent to always request only the minimum tools needed."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The agentic loop should terminate primarily when `stop_reason` equals `\"end_turn\"`, which signals that the model has finished its task. An iteration cap can serve as a safety guardrail against runaway loops, but treating it as the primary stopping mechanism means the loop may cut off legitimate multi-step investigations. Options {A} and {C} misstate recommended practice. Option {D} conflates prompt-based guidance with loop control: even a well-prompted agent may legitimately need many tool calls for complex investigations."
  },
  {
    "id": 63,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 3,
    "type": "single",
    "question": "Your multi-agent research system's agentic loop appends each tool result to the conversation history before sending the next request. A teammate suggests instead storing all tool results in a separate database and providing only a summary to the model at each iteration, rather than the full result.\n\nUnder what condition would this change most likely degrade agent performance?",
    "options": [
      "When the tool results contain binary data such as images or file attachments.",
      "When the model needs to reason across multiple tool results simultaneously to determine its next action, since summaries may omit details required for that reasoning.",
      "When the number of tool calls per session exceeds 10, since larger histories slow down the API.",
      "When tools return results faster than 200ms, making history appending redundant."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The agentic loop depends on tool results being present in conversation history so the model can reason about what it has already discovered before deciding its next action. Summaries may omit field values, error codes, or conditional data the model needs to make correct decisions. Option {A} is a valid concern but not the primary performance risk for text-based research tasks. Options {C} and {D} are not recognized failure modes for this architecture."
  },
  {
    "id": 64,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "Your multi-agent research system uses a coordinator that always routes every query through all four subagents (web search, document analysis, synthesis, and report generation) regardless of query complexity. For a simple factual question like \"What year was the Anthropic API released?\", the system takes 45 seconds and incurs unnecessary cost.\n\nWhat design change most directly addresses this?",
    "options": [
      "Replace the coordinator with a static routing table that maps query keywords to specific subagent pipelines.",
      "Have each subagent evaluate its own relevance to the current query and self-select into or out of the pipeline.",
      "Design the coordinator to dynamically select which subagents to invoke based on query complexity and type, rather than always routing through the full pipeline.",
      "Reduce the number of subagents from four to two by merging web search and document analysis into a single \"retrieval\" agent."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "A coordinator that always runs the full pipeline regardless of query complexity wastes resources and adds latency for simple requests. The correct design is a coordinator that evaluates the query and selects only the subagents needed for that specific task. Option {A} replaces adaptive intelligence with a brittle keyword table. Option {B} distributes coordination logic across subagents, breaking the hub-and-spoke pattern and reducing observability. Option {D} reduces capability unnecessarily instead of improving routing logic."
  },
  {
    "id": 65,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "A coordinator agent in your research system has delegated document analysis to a subagent. After the subagent finishes, the coordinator notices the findings are incomplete: the subagent covered only three of the five specified sources. The coordinator needs to get the remaining two sources analyzed.\n\nWhat is the correct approach for re-delegating this work?",
    "options": [
      "Invoke the synthesis agent with the partial findings and instruct it to infer what the missing sources likely contain based on patterns from the three completed analyses.",
      "The coordinator should re-invoke the document analysis subagent with an explicit prompt specifying only the two missing sources, including the previously completed findings as context.",
      "Send all five sources again to a new document analysis subagent instance, which will re-analyze the three already-completed sources along with the two missing ones.",
      "Let the coordinator generate its own analysis of the remaining two sources directly, rather than spawning another subagent delegation."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The coordinator's role includes evaluating output for gaps and re-delegating targeted work to close those gaps. Re-invoking the subagent with only the unfinished sources and providing the completed findings as context is efficient and correct. Option {A} asks synthesis to fabricate content, which undermines report accuracy. Option {C} wastes resources by re-processing already-completed sources. Option {D} bypasses the coordinator-subagent architecture and ignores the subagent's specialization."
  },
  {
    "id": 66,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "You are building a coordinator that delegates research tasks to subagents using the `Task` tool. When you test the system, the coordinator cannot invoke any subagents. Reviewing the coordinator's `AgentDefinition`, you notice the `allowedTools` field is set to `[\"web_search\", \"read_document\"]`.\n\nWhat is the most likely cause of the failure?",
    "options": [
      "The `Task` tool requires an explicit `subagent_endpoint` configuration before it can be invoked.",
      "`\"Task\"` is not included in the coordinator's `allowedTools`, so it cannot spawn subagents.",
      "The coordinator's system prompt does not include instructions to use the `Task` tool, so the model never attempts to call it.",
      "Subagent invocation requires the coordinator to be running in plan mode rather than direct execution mode."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The `Task` tool is the mechanism for spawning subagents in the Claude Agent SDK. For a coordinator to invoke subagents, `\"Task\"` must be explicitly included in its `allowedTools`. Simply having other tools available does not grant subagent spawning capability. Option {A} describes a configuration parameter that does not exist. Option {C} conflates prompt instructions with capability gating: even a well-prompted coordinator cannot call a tool that is not in its allowed set. Option {D} conflates plan mode with subagent spawning."
  },
  {
    "id": 67,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "Your multi-agent research system has a web search subagent that consistently returns findings without identifying which sources correspond to which claims. When the synthesis agent receives these findings, it cannot produce properly cited reports.\n\nWhat is the correct fix during context passing from the web search subagent to the synthesis agent?",
    "options": [
      "Instruct the synthesis agent to run its own web searches to re-locate the original sources.",
      "Use structured data formats that separate claim content from metadata (source URLs, publication dates, page numbers) in the subagent's output, and include this structure when passing context to the synthesis agent.",
      "Have the coordinator concatenate all subagent outputs into a single text block before forwarding to synthesis, since synthesis will extract citations naturally.",
      "Configure the web search subagent to return only source URLs, and have the synthesis agent re-read each source to reconstruct the findings."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Structured data formats that separate content from metadata ensure that claim-source mappings survive the handoff between agents. When context is passed as unstructured text, citation information is easily lost. Option {A} introduces redundant work and potentially different search results. Option {C} risks losing the claim-source associations during concatenation. Option {D} is extremely inefficient and requires the synthesis agent to redo retrieval work."
  },
  {
    "id": 68,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "A coordinator needs to research three independent subtopics in parallel: market trends, competitor analysis, and regulatory environment. Each requires a separate web search subagent. How should the coordinator spawn these subagents to maximize throughput?",
    "options": [
      "Spawn the subtopics sequentially: start the first subagent, wait for its result, then start the second, and so on, to avoid context conflicts.",
      "Emit all three `Task` tool calls in a single coordinator response, which allows the subagents to run in parallel.",
      "Route all three subtopics through a single subagent sequentially, sharing context between them to reduce total memory usage.",
      "Use a single subagent with three separate prompts in sequence, passing prior results as context for each subsequent prompt."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The Claude Agent SDK supports parallel subagent execution by emitting multiple `Task` tool calls in a single coordinator response. This maximizes throughput for independent subtopics that do not depend on each other's results. Option {A} introduces unnecessary serial latency. Option {C} assumes a dependency that the question does not establish. Option {D} collapses three specialists into one sequential process, eliminating parallelism."
  },
  {
    "id": 69,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "A customer contacts your support agent about three issues in a single message: a billing charge dispute, a missing order, and a request to update their email address. The agent processes these sequentially, taking 3-4 minutes per request. A senior architect suggests you redesign the handling approach.\n\nWhat design change would most improve efficiency while maintaining accuracy?",
    "options": [
      "Instruct the agent to address only the highest-priority issue per conversation turn and ask the customer to submit separate tickets for the remaining issues.",
      "Decompose the three concerns into distinct investigation items and process each in parallel using shared customer context, then compile a unified response.",
      "Process the three issues sequentially but cache intermediate results so subsequent issues benefit from data already retrieved.",
      "Delegate all three issues to a single specialized \"multi-issue\" subagent that handles complex requests with multiple concerns."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When a customer presents multiple independent concerns, decomposing them into parallel investigation items dramatically reduces latency. Each concern can be investigated simultaneously using the shared customer context already retrieved. Option {A} creates a poor customer experience and extra work for the customer. Option {C} improves caching but does not eliminate the serial bottleneck. Option {D} creates an undifferentiated subagent that doesn't reflect the coordinator-subagent specialization pattern."
  },
  {
    "id": 70,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support agent integrates with three backend MCP tools: a legacy billing system returning Unix timestamps, an order management system returning ISO 8601 dates, and a subscription service returning numeric status codes (1=active, 2=paused, 3=cancelled). The agent frequently misinterprets these heterogeneous formats when reasoning about customer records.\n\nWhat is the most appropriate architectural fix?",
    "options": [
      "Update each backend system to return a uniform date and status format before the agent calls them.",
      "Add format conversion instructions to the system prompt explaining how to interpret each tool's output conventions.",
      "Implement `PostToolUse` hooks that intercept tool results from each source and normalize timestamps, dates, and status codes into a consistent format before the model processes them.",
      "Add a post-processing step after the agent produces its final response to re-format any dates and statuses that appear in the output."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "`PostToolUse` hooks are the correct mechanism for intercepting and transforming tool results before the model processes them. This ensures the model always sees normalized data regardless of backend heterogeneity. Option {A} requires backend changes that may not be feasible and introduces coupling. Option {B} relies on probabilistic compliance and adds token overhead. Option {D} applies normalization after the model has already reasoned on inconsistent data, which cannot repair any incorrect conclusions already made."
  },
  {
    "id": 71,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support agent has a policy: refunds above $500 require manager approval and must not be processed autonomously. Your system prompt states \"Do not process refunds above $500 without manager approval.\" Production logs show this rule is violated in approximately 3% of cases.\n\nWhat is the most effective way to guarantee compliance?",
    "options": [
      "Strengthen the system prompt language: \"You are strictly forbidden from processing refunds above $500 without explicit manager approval under any circumstances.\"",
      "Add 10 few-shot examples in the system prompt, all demonstrating the agent requesting manager approval for high-value refunds.",
      "Implement a hook that intercepts outgoing `process_refund` tool calls, checks the refund amount, and blocks execution or redirects to the manager approval workflow when the amount exceeds $500.",
      "Implement a validation step that runs after `process_refund` completes and reverses any refunds that exceeded the threshold."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Business rules that require guaranteed compliance must be enforced programmatically, not through prompt instructions alone. A hook that intercepts `process_refund` calls before execution provides deterministic enforcement regardless of how the model interprets the system prompt. Options {A} and {B} both improve adherence probabilistically but cannot guarantee zero violations. Option {D} runs after the action has already been taken, which means the policy violation has already occurred."
  },
  {
    "id": 72,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 4,
    "type": "single",
    "question": "A developer productivity agent has a `PostToolUse` hook that transforms raw Bash output. Currently the hook appends a formatted summary but also preserves the full raw output in the result passed to the model. Sessions exploring large codebases are hitting context limits faster than expected.\n\nWhat change would most effectively reduce unnecessary context consumption from tool results?",
    "options": [
      "Disable the `PostToolUse` hook entirely and let the model process raw Bash output directly.",
      "Modify the hook to return only the formatted summary to the model, trimming the verbose raw output rather than preserving it alongside the summary.",
      "Increase the model's `max_tokens` parameter to accommodate the additional context from both raw and formatted output.",
      "Switch from `PostToolUse` hooks to pre-processing the Bash commands themselves to produce shorter output."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "`PostToolUse` hooks can trim verbose tool outputs to only the relevant data before the model processes them. Keeping both raw and summary output doubles the context consumption from each tool call. Modifying the hook to return only the formatted summary addresses the root cause directly. Option {A} removes normalization benefits. Option {C} increases output capacity but does not address the growing input context. Option {D} would require significant changes to tool invocation patterns and may not be feasible for all commands."
  },
  {
    "id": 73,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 5,
    "type": "single",
    "question": "You are building an automated code review system using Claude. The review must cover three aspects for every pull request: security vulnerabilities, style compliance, and performance implications. Each aspect has clear, defined criteria documented in your engineering handbook.\n\nWhich decomposition strategy is most appropriate?",
    "options": [
      "Dynamic adaptive decomposition: have the agent start by scanning the full PR and generate a review plan based on what it finds.",
      "Prompt chaining with sequential focused passes: one pass per review aspect (security, style, performance), each with dedicated criteria.",
      "A single comprehensive pass that examines all three aspects simultaneously to capture cross-cutting concerns.",
      "Spawn three fully independent agents without shared context, then merge their outputs in a final aggregation step."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When a workflow has predictable, well-defined aspects that must each be covered, prompt chaining with sequential focused passes is the appropriate pattern. Each pass dedicates full attention to one concern rather than dividing attention across all three. Option {A} uses dynamic decomposition for a workflow whose structure is already known, adding unnecessary overhead. Option {C} suffers from the attention dilution problem that prompt chaining is designed to solve. Option {D} loses cross-file integration context by fully isolating the three agents."
  },
  {
    "id": 74,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 4,
    "type": "single",
    "question": "An engineering team asks you to design a Claude-based system to investigate a production incident. The system must root-cause a bug that was introduced somewhere in the past two weeks across an unknown set of files and services. The scope of the investigation cannot be known in advance.\n\nWhich decomposition approach is most appropriate?",
    "options": [
      "Prompt chaining: design a fixed sequence of investigation steps (check logs, read configs, trace service calls) that the agent executes in order.",
      "Dynamic adaptive decomposition: the agent first maps the affected services and symptom timeline, then generates and prioritizes investigation subtasks based on what is discovered at each step.",
      "Split the investigation between two agents: one agent reads logs while the other reads source code, and they report findings independently to a human operator.",
      "Have the agent run a comprehensive search of all changed files in the past two weeks and produce a ranked list of candidates for manual review."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Open-ended investigation tasks with unknown scope require dynamic adaptive decomposition, where the agent builds its investigation plan based on intermediate findings rather than following a fixed sequence. A static prompt chain cannot adapt when the investigation reveals unexpected service dependencies or anomalous patterns. Option {A} is appropriate for predictable multi-aspect reviews, not exploratory investigations. Option {C} removes the coordinating intelligence and requires human intervention for synthesis. Option {D} is a single-pass heuristic that does not apply the model's reasoning capability."
  },
  {
    "id": 75,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "A developer has been using Claude Code to investigate a legacy authentication service. After several hours, they have built up a detailed session with findings about the service's token validation logic. They need to step away and return tomorrow. Three core files in the authentication module will be modified overnight by another team.\n\nWhat is the most reliable approach for resuming the investigation productively the next day?",
    "options": [
      "Resume the named session with `--resume <session-name>` and notify the agent about the specific files that were changed, so it can re-analyze those files in the context of its prior understanding.",
      "Start a completely new session each time, since stale tool results from the previous session make resumption unreliable for any scenario.",
      "Resume the named session without any notification about file changes; the agent will detect modifications automatically when it next reads those files.",
      "Use `fork_session` to create a branch of the current session before stepping away, then resume from the fork the next day."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When resuming a session after code modifications, the correct approach is to use `--resume <session-name>` to continue the named session and explicitly inform the agent about which files changed so it can target re-analysis appropriately. Option {B} is overly conservative: starting fresh is appropriate when prior tool results are broadly stale, but when only a few known files changed, resumption with targeted context about those changes is more efficient. Option {C} is incorrect because the agent does not automatically detect file changes on resume. Option {D} misuses `fork_session`, which is designed for exploring divergent approaches from a shared baseline, not for session continuity across time gaps."
  },
  {
    "id": 76,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": null,
    "type": "single",
    "question": "You are leading a research investigation using Claude Code. You have completed an initial analysis of a competitor's public API documentation and want to explore two divergent architectural approaches for your response strategy: one focused on feature parity, one focused on differentiation. You want both explorations to start from the same analysis baseline.\n\nWhich session management approach best fits this scenario?",
    "options": [
      "Run two separate new sessions, each with a copy of the analysis findings injected as context in the initial prompt.",
      "Use `--resume` to resume the current session twice in parallel, once for each exploration direction.",
      "Use `fork_session` to create two independent branches from the current session, then explore each approach in its respective branch.",
      "Continue in the same session, exploring one approach, then using `/compact` to clear context before exploring the second approach."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "`fork_session` is designed precisely for this scenario: creating independent branches from a shared analysis baseline to explore divergent approaches. Each branch inherits the common findings and can be explored independently without contaminating the other. Option {A} requires duplicating context and does not preserve the live session state. Option {B} describes a mechanism that does not work this way: `--resume` continues a single session sequentially, not in parallel branches. Option {D} uses `/compact` destructively, losing the baseline context needed for the second exploration."
  },
  {
    "id": 80,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 3,
    "type": "single",
    "question": "All subagents in your research system connect to a shared MCP server that exposes 20 tools. The synthesis subagent should be able to call only 3 of them, and the restriction must hold without changing the MCP server. How should you enforce this?",
    "options": [
      "List the 17 tools it must not use in the synthesis subagent's system prompt, with a short reason for each exclusion.",
      "Set the synthesis subagent's AgentDefinition tools list to only the 3 permitted MCP tools, e.g. mcp__research__verify_fact.",
      "Set tool_choice to \"any\" for the synthesis subagent so that it is constrained to calling the tools relevant to its role.",
      "Leave all 20 tools available and add few-shot examples showing the synthesis subagent choosing among the 3 appropriate ones."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Restricting each subagent's tool set in its AgentDefinition removes the other tools from its view entirely, which enforces the restriction and also improves selection reliability by shrinking the choice set. Options {A} and {D} are prompt-based and leave all 20 tools available, so misuse remains possible and the large tool set still degrades selection. Option {C} only forces the model to call some tool; it does not limit which tools are available."
  },
  {
    "id": 85,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "You are designing a file_manager tool with operations: read, write, delete, list. What is the best design approach?",
    "options": [
      "One tool with an 'operation' parameter selecting the action",
      "Four separate tools (read_file, write_file, delete_file, list_files) with clear individual schemas",
      "Two tools: read_only and write_operations",
      "One tool with a free-text 'command' field"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Separate tools per operation are preferred: cleaner schemas, easier permission scoping (e.g. only expose read_file to read-only subagents), and more accurate tool selection by the model."
  },
  {
    "id": 89,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Your get_customer MCP tool returns {\"customers\": []} both when the database query succeeds with no match and when the database connection times out. During a recent outage, the agent told dozens of existing customers it could not find their account and offered to open a new one. How should the tool's responses change?",
    "options": [
      "Return the timeout as an error (isError: true, transient, retryable) and keep the empty list only for successful searches with no match.",
      "Keep the empty list for both cases and add a system prompt instruction to ask customers to try again later when no account is found.",
      "Retry the database query inside the tool until it succeeds, so the tool never has to report a connection failure to the agent.",
      "Return {\"customers\": [], \"success\": false} for both cases so the agent treats every empty result as a possible failure."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "An access failure and a successful query with no matches mean different things: the timeout should be reported as a retryable error so the agent can retry or tell the customer about a system problem, while an empty list remains a trustworthy 'no match'. Option {B} keeps the two cases indistinguishable and relies on prompt behavior. Option {C} hides persistent outages and can stall the conversation indefinitely. Option {D} makes every genuine no-match look like a possible failure, so the agent can no longer trust real empty results."
  },
  {
    "id": 92,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "In the Claude API, what does a tool_use content block in the assistant's response indicate?",
    "options": [
      "The model has completed its response",
      "The model wants to call a tool and is providing the tool name and input parameters",
      "The model encountered an error",
      "The model is requesting more context from the user"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A tool_use block signals Claude's intent to call a specific tool with specific parameters. The host application must execute the tool and return a tool_result block in the next user turn."
  },
  {
    "id": 95,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show a consistent pattern: when customers include the word “account” in their message (e.g., “I want to check my account for an order I made yesterday”), the agent calls `get_customer` first 78% of the time. When customers phrase similar requests without “account” (e.g., “I want to check an order I made yesterday”), it calls `lookup_order` first 93% of the time. Tool descriptions are clear and unambiguous. What is the most likely root cause of this discrepancy?",
    "options": [
      "The system prompt contains keyword-sensitive instructions that steer behavior based on terms like “account,” creating unintended tool-selection patterns.",
      "The model’s base training creates associations between “account” terminology and customer-related operations that override tool descriptions.",
      "The model needs more training data on multi-concept messages and should be fine-tuned on examples containing both account and order terminology.",
      "Tool descriptions need additional negative examples specifying when NOT to use each tool to prevent this keyword-induced confusion."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The systematic keyword-driven pattern (78% vs 93%) strongly indicates explicit routing logic in the system prompt reacting to the word “account” and steering the agent toward customer-related tools. Since tool descriptions are already clear, the discrepancy points to prompt-level instructions creating unintended behavioral steering."
  },
  {
    "id": 96,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support agent has a `lookup_order` tool that is called at the right times, but frequently returns errors. Logs show the agent passes free-text descriptions like \"order from last Tuesday\" instead of the required ISO-8601 timestamp format. The tool description reads: \"Retrieves order details given a date or identifier.\" No examples or format constraints are provided.\n\nWhat change to the tool definition would most directly reduce these input format errors?",
    "options": [
      "Add input format constraints, accepted value formats, and example inputs to the tool description so the model knows exactly how to format its calls.",
      "Add a system prompt instruction: \"Always use ISO-8601 format when calling lookup_order.\"",
      "Add input schema validation that rejects malformed inputs and returns an error to the agent.",
      "Split `lookup_order` into two tools: `lookup_order_by_id` and `lookup_order_by_date` to reduce ambiguity."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Tool descriptions are the primary mechanism the model uses to understand how to call a tool. Adding format constraints and examples directly to the description gives the model the information it needs at decision time. Option {B} adds token overhead in the system prompt but is more fragile than a tool-specific description. Option {C} adds validation but does not prevent the model from sending malformed inputs in the first place, creating unnecessary error cycles. Option {D} addresses a different problem (disambiguation) rather than the format guidance issue."
  },
  {
    "id": 97,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support agent has three tools with overlapping names and descriptions: `get_account_info` (\"Get information about the account\"), `fetch_account_details` (\"Fetch account details\"), and `retrieve_customer_record` (\"Retrieve customer information\"). All three call different backend systems with different data. The agent frequently picks the wrong tool.\n\nWhich approach most effectively resolves the misrouting?",
    "options": [
      "Add a system prompt instruction listing all three tools and specifying exactly when each should be used based on the request type.",
      "Rename the tools to reflect their distinct data sources and rewrite their descriptions to explain what data each returns, what backend it queries, and what use case it serves.",
      "Consolidate all three tools into one tool with a `source` parameter that specifies which backend to query.",
      "Keep the current tools but randomize which one the agent calls, then merge the responses in a post-processing step."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Ambiguous or overlapping tool names and descriptions cause misrouting. Renaming tools to reflect their distinct backends and writing descriptions that explain what each one returns, where its data comes from, and when to use it are the right fixes. Option {A} may reduce misrouting but does not fix the root problem: the tool descriptions themselves are indistinguishable. Option {C} collapses three specialized tools into one generic tool with a parameter, which shifts the burden of correct routing back to the model in a less structured way. Option {D} is not a viable architecture."
  },
  {
    "id": 98,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support MCP tool `process_refund` returns the same error response for all failures: `{\"status\": \"error\", \"message\": \"Operation failed\"}`. The agent currently handles all errors by apologizing to the customer and ending the conversation. Logs show this response is triggered by: network timeouts, invalid refund amounts, refunds blocked by fraud detection, and expired order IDs.\n\nWhat structured error response design would most improve the agent's ability to recover appropriately?",
    "options": [
      "Return different HTTP status codes for each failure type and have the agent interpret the status code to determine recovery action.",
      "Return structured error metadata including `errorCategory` (transient/validation/permission/business), `isRetryable` boolean, and a human-readable explanation specific to the failure reason.",
      "Return a verbose error log with the full stack trace and system state so the agent has maximum information to reason from.",
      "Return a numeric error code and have the system prompt map each code to a recovery action."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Structured error metadata gives the agent the information it needs to choose the correct recovery path: retry a transient failure, ask the customer for corrected input on a validation failure, or explain a policy block on a business rule violation. Option {A} relies on HTTP semantics that may not map cleanly to all failure categories and are not as expressive as structured fields. Option {C} provides excessive detail that consumes context without improving decision quality. Option {D} encodes recovery logic in the system prompt rather than in a principled error structure, making it harder to maintain."
  },
  {
    "id": 99,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "A web search subagent in your research system calls `search_web` and receives the following response: `{\"results\": [], \"status\": \"success\"}`. The subagent reports to the coordinator: \"Web search was successful but no relevant results were found.\" Later you discover the search API was actually down and returning empty results for all queries.\n\nWhat change to the MCP tool's error handling would prevent this confusion?",
    "options": [
      "Always return a non-empty results array by including fallback content when the actual search returns nothing.",
      "Distinguish between access failures (where the backend could not be reached or returned an error) and valid empty results (where the search succeeded but found no matches), using the `isError` flag for the former.",
      "Add a `confidence` field to the response so the agent can infer whether the empty result is a real outcome or a failure.",
      "Implement automatic retry in the MCP tool itself, so the agent never sees an empty result unless all retries were exhausted."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Access failures and valid empty results are fundamentally different conditions that require different agent responses. Using the `isError` flag for access failures while returning `{\"results\": [], \"status\": \"success\"}` only for genuine empty-result queries gives the coordinator accurate information to make retry and recovery decisions. Option {A} masks failures by fabricating content. Option {C} introduces ambiguity; a confidence score on a genuinely empty result is meaningless. Option {D} handles retries locally but does not solve the agent's inability to distinguish the two conditions."
  },
  {
    "id": 100,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Your MCP tool `check_fraud_risk` returns `{\"isError\": true, \"message\": \"Refund blocked\"}` when a refund is flagged by fraud detection. The agent interprets this as a transient failure and retries the refund three times before giving up. Each retry generates a separate fraud alert in your compliance system.\n\nWhat is the missing element in the error response design?",
    "options": [
      "The response should include a `retry_after` timestamp so the agent knows when to retry.",
      "The response should include `isRetryable: false` and a customer-appropriate explanation distinguishing this business rule block from a transient system error.",
      "The tool should suppress the `isError` flag for fraud blocks and instead return the result as a successful response with a `blocked: true` field.",
      "The response should include the fraud risk score so the agent can decide whether the score is high enough to justify blocking."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A business rule block from fraud detection is a non-retryable error. Including `isRetryable: false` signals to the agent that retrying will not resolve the situation, preventing redundant attempts that trigger compliance alerts. A customer-appropriate explanation helps the agent communicate the block appropriately. Option {A} implies the block is temporary and retriable, which is the opposite of the intended behavior. Option {C} hides the error nature of the response and makes recovery logic less clear. Option {D} provides fraud risk data to the agent that it may not be authorized to act on directly."
  },
  {
    "id": 101,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 3,
    "type": "single",
    "question": "You are building a multi-agent research system with a synthesis agent whose sole job is combining findings from subagents and producing a structured report. You have given the synthesis agent access to all 18 tools in your system: web search, file reading, database queries, email sending, calendar access, and more, reasoning that more tools provide more flexibility.\n\nWhat problem does this configuration most likely introduce?",
    "options": [
      "The synthesis agent will refuse to call any tools because it is overwhelmed by the number of choices.",
      "Having access to tools outside its specialization increases the likelihood the synthesis agent will misuse them, such as initiating new web searches instead of synthesizing the provided findings.",
      "18 tools will exceed the context window limit for tool schemas, causing API errors on every request.",
      "The additional tools will slow down the synthesis agent because the model must read all tool descriptions before producing output."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Giving an agent access to tools outside its specialization degrades tool selection reliability. A synthesis agent with web search tools will sometimes initiate new searches rather than working with the findings already provided, breaking the intended workflow. Option {A} overstates the effect: the agent will still call tools, but may call the wrong ones. Option {C} is not a realistic failure mode for 18 tools with typical schema sizes. Option {D} mischaracterizes how tool descriptions affect latency."
  },
  {
    "id": 102,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support system requires that every response from the `draft_response` agent includes a structured JSON summary before the agent returns its output. You want to guarantee the agent calls the `generate_summary` tool on every invocation, not optionally.\n\nWhich `tool_choice` configuration achieves this?",
    "options": [
      "Set `tool_choice: \"auto\"` so the model decides when the summary tool is needed.",
      "Set `tool_choice: \"any\"` so the model must call at least one tool, though it may choose a different tool instead.",
      "Set `tool_choice: {\"type\": \"tool\", \"name\": \"generate_summary\"}` to force the model to call `generate_summary` specifically.",
      "Remove all other tools from the agent's tool list so `generate_summary` is the only option available."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Forced tool selection with `tool_choice: {\"type\": \"tool\", \"name\": \"generate_summary\"}` is the only setting that guarantees the model calls that specific tool on every invocation. Option {A} (`\"auto\"`) lets the model answer in plain text without calling any tool. Option {B} (`\"any\"`) guarantees some tool call but not which one, so the model may pick a different tool. Option {D} guarantees nothing: with `tool_choice` still at the default `\"auto\"`, the model can reply in text even when only one tool is available, and the agent also loses tools it needs for its other work."
  },
  {
    "id": 103,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 2,
    "type": "single",
    "question": "Your team is setting up a shared GitHub MCP server for all engineers on a project. The server requires a GitHub API token for authentication. You want every engineer who clones the repository to have the MCP server available without each person having to manually configure it, and you want to avoid committing the actual token to version control.\n\nWhat is the correct configuration approach?",
    "options": [
      "Add the MCP server to `~/.claude.json` on each developer's machine with their personal token hardcoded.",
      "Add the MCP server to the project-scoped `.mcp.json` file with the token specified using environment variable expansion (e.g., `${GITHUB_TOKEN}`), and commit `.mcp.json` to the repository.",
      "Add the MCP server configuration to the root `CLAUDE.md` file under a `[mcp_servers]` section.",
      "Create a setup script that each developer runs once to add the MCP server to their personal `~/.claude.json` with their token."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Project-scoped `.mcp.json` with environment variable expansion is the correct pattern for shared MCP servers: it is committed to the repository so all team members get the configuration automatically, and tokens are injected via environment variables at runtime rather than committed as plaintext. Option {A} requires manual per-person setup and hardcodes tokens. Option {C} describes a configuration mechanism that does not exist in CLAUDE.md. Option {D} also requires manual setup and does not solve the commit-to-version-control problem."
  },
  {
    "id": 104,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "A developer productivity agent frequently makes multiple exploratory tool calls to discover what data sources are available in your MCP server before it can answer user questions. This pattern increases latency and consumes context for routine requests.\n\nWhat MCP feature most directly addresses this discovery overhead?",
    "options": [
      "Add a `list_tools` meta-tool to the MCP server that returns all available tool names and descriptions.",
      "Expose content catalogs as MCP resources, giving the agent visibility into available data at connection time rather than through exploratory tool calls.",
      "Reduce the number of tools in the MCP server by merging similar tools together to minimize the discovery surface.",
      "Add a caching layer that stores the results of previous exploratory calls and reuses them across sessions."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "MCP resources are designed to expose content catalogs so agents know what data is available without making exploratory tool calls. This gives the agent upfront visibility at connection time, reducing the need for repeated discovery queries. Option {A} would still require a tool call to discover available resources. Option {C} reduces functionality to avoid a structural problem. Option {D} addresses symptom rather than cause, and cross-session caching of content catalogs may return stale data."
  },
  {
    "id": 105,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "A developer productivity agent needs to find all TypeScript files in a project that import from a deprecated module named `legacy-auth`. The project has thousands of files across many directories.\n\nWhich combination of built-in tools is most appropriate for this task?",
    "options": [
      "Use `Bash` to run `find. -name \"*.ts\"` and then `Bash` again to run `grep` on each file found.",
      "Use `Glob` to find all `.ts` files, then use `Read` to open each file and check whether it contains the import.",
      "Use `Grep` to search for the import pattern across all TypeScript files in the codebase.",
      "Use `Read` on the project root directory to get a file listing, then recursively `Read` each subdirectory."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "`Grep` is the correct built-in tool for searching file contents across a codebase. It efficiently searches all TypeScript files for the import pattern without requiring separate file enumeration. Option {A} uses Bash shell commands that should be replaced by dedicated tools when those tools are available. Option {B} uses `Glob` for enumeration and then `Read` on each file, which is far less efficient than `Grep` for a content search. Option {D} uses `Read` for directory traversal, which is not a supported use of that tool."
  },
  {
    "id": 109,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "You want to run Claude Code non-interactively in a GitHub Actions workflow to auto-review PRs. Which flag enables this?",
    "options": [
      "--headless",
      "--ci",
      "--non-interactive",
      "-p (print mode)"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The -p flag (print mode) enables non-interactive, programmatic output to stdout — the correct flag for CI/CD pipelines. --headless and --non-interactive are not valid Claude Code flags."
  },
  {
    "id": 110,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your team keeps all Claude Code conventions in `.claude/rules/`. You added `.claude/rules/api.md` with strict validation and error-handling rules meant only for code under `src/api/`. Developers now report that Claude also applies these rules when writing test helpers under `src/tests/`. The file contains only Markdown headings and bullet points.\n\nWhat change makes these rules load only when Claude works on API files?",
    "options": [
      "Add YAML frontmatter with `paths: [\"src/api/**/*\"]` at the top of `.claude/rules/api.md`.",
      "Rename the file to `.claude/rules/src-api.md` so Claude Code associates it with `src/api/`.",
      "Add a first line to the file stating that these rules apply only to files under `src/api/`.",
      "Move the file to `.claude/rules/src/api/api.md` so its location mirrors the code it governs."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Rule files without a `paths` field in their YAML frontmatter load unconditionally, which is why the API rules show up when Claude edits test helpers; adding `paths: [\"src/api/**/*\"]` makes it load only when Claude works on matching files. Option {B} fails because file names carry no scoping meaning. Option {C} still loads the rules into every session and relies on Claude inferring when to apply them. Option {D} only reorganizes the folder: subdirectories under `.claude/rules/` help organize files but do not restrict when a rule loads."
  },
  {
    "id": 111,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "What is the key functional difference between the Grep and Glob tools in Claude Code?",
    "options": [
      "Grep matches file paths; Glob searches file contents",
      "Grep searches inside file contents by pattern; Glob matches file paths by pattern",
      "They are functionally identical with different syntax",
      "Grep is for remote files; Glob is for local files"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Grep = search INSIDE files (content search). Glob = match FILE PATHS (path patterns). Using the wrong one causes silent failures in agentic workflows."
  },
  {
    "id": 113,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 2,
    "type": "single",
    "question": "A teammate committed a `.mcp.json` entry for a custom test-runner MCP server that exposes a `run_tests` tool; the entry uses a `command` so the server runs over stdio. You pulled the change into a Claude Code session that was already running, and Claude reports that it has no `run_tests` tool.\n\nWhat is the most likely explanation?",
    "options": [
      "Claude Code discovers MCP tools when it connects to configured servers at startup, so the session that was already running has not loaded the new server.",
      "Entries in a project `.mcp.json` only document servers for the team, so each developer must also copy the entry into `~/.claude.json` before it is used.",
      "Claude Code only attaches to MCP servers that are already running, so the test-runner process must first be started by hand in another terminal.",
      "The tool must also be named in the project CLAUDE.md, because Claude Code ignores MCP tools that are not mentioned in any loaded memory file."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Claude Code reads its MCP configuration and discovers each server's tools when it connects, launching stdio servers itself from the `command` entry; a session that started before the entry existed has not connected to the new server, so its tools appear only after Claude Code reconnects, for example in a new session. Option {B} is wrong because `.mcp.json` is the project-scoped configuration that shares servers with the whole team. Option {C} is wrong because stdio servers are started by Claude Code, not attached to after you start them. Option {D} is wrong because MCP tools become available through the server connection, not by being mentioned in memory files."
  },
  {
    "id": 114,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team's `/scaffold-endpoint` skill in `.claude/skills/scaffold-endpoint/SKILL.md` generates boilerplate files for new API endpoints. During one run, Claude also ran a Bash command that deleted a local test database while \"cleaning up\". The skill only ever needs to read existing code and write new files.\n\nWhat change most directly prevents this from happening again?",
    "options": [
      "Add `allowed-tools` to the skill's frontmatter, listing only the read and file-write tools it needs, such as `Read`, `Grep`, and `Write`.",
      "Add `context: fork` to the skill's frontmatter so that it runs in an isolated sub-agent and cannot affect the main session.",
      "Add a line to the SKILL.md body instructing Claude never to run destructive Bash commands while this skill is active.",
      "Move the skill to `~/.claude/skills/` so that it runs under each developer's personal permission settings instead."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "`allowed-tools` in skill frontmatter restricts tool access while the skill runs, so limiting it to read and file-write tools removes the ability to run destructive Bash commands at all. Option {B} isolates the skill's context from the main conversation but does not limit which tools the forked sub-agent can use. Option {C} is a prompt instruction, which Claude follows most but not all of the time. Option {D} changes who can see the skill, not which tools it can use, and would also remove it from teammates."
  },
  {
    "id": 115,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 2,
    "type": "single",
    "question": "Your team requires that Claude Code never commits directly to `main` in your repository. A rule in the project CLAUDE.md is followed most of the time, but logs show Claude occasionally runs `git commit` on `main` during long sessions. The rule must hold for every developer in every session.\n\nWhat should you do?",
    "options": [
      "Add a PreToolUse hook in the project's `.claude/settings.json` that blocks Bash `git commit` and `git push` commands while `main` is checked out.",
      "Rewrite the project CLAUDE.md rule in stronger terms, stating that Claude must always create a feature branch before making any commit.",
      "Add the same rule to each developer's `~/.claude/CLAUDE.md` so that it applies in every project they open, not just this repository.",
      "Create a `/safe-commit` command in `.claude/commands/` that checks the current branch first, and ask developers to use it for commits."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a rule must hold every time, it needs programmatic enforcement: a PreToolUse hook runs before each Bash tool call and can deterministically block a commit or push while `main` is checked out, and committing it in the project's `.claude/settings.json` applies it to every developer. Option {B} is still prompt-based guidance, which has a non-zero failure rate, exactly what the logs already show. Option {C} is the same probabilistic guidance at user level and is not shared through version control. Option {D} still depends on Claude or developers choosing to use the command, so a plain `git commit` on `main` remains possible."
  },
  {
    "id": 116,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks your developer productivity agent to explain how a refund request flows through a 3,000-file monorepo the agent has never seen. In early trials, the agent used Glob to list every file under `services/` and began reading them one by one, exhausting its context before it reached the payment code.\n\nWhich exploration strategy should the agent use instead?",
    "options": [
      "Grep for refund entry points such as route handlers or a `processRefund` function, then Read those files and follow their imports to trace the flow.",
      "Use Glob to list the files under `services/` by size and Read the largest ones first, since core business logic usually concentrates there.",
      "Read every README and CLAUDE.md file in the repository first, then describe the refund flow from that documentation without opening source.",
      "Use Bash to concatenate every file under `services/payments/` into one output so the agent can scan the whole directory in a single call."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Building understanding incrementally is the effective pattern: Grep locates the refund entry points, and Read then follows imports from those files, so only relevant code enters context. Option {B} still reads files upfront, using file size as a poor proxy for relevance. Option {C} relies on documentation that may be incomplete or stale and never confirms the flow in code. Option {D} pours a whole directory into context in one call, which exhausts context just as reading every file did."
  },
  {
    "id": 117,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks your developer productivity agent to list every test file for the checkout UI so they can audit coverage. The test files follow the naming convention `*.test.tsx` and sit next to their components across about 60 subdirectories of `src/checkout/`.\n\nWhich tool use should the agent start with?",
    "options": [
      "Glob with a pattern such as `src/checkout/**/*.test.tsx` to match the test files by name.",
      "Grep for `describe(` across `src/checkout/` to find the files that contain test suites.",
      "Read each component file in `src/checkout/` and check whether it has a sibling test file.",
      "Grep for the string `.test.tsx` across the codebase to locate references to the test files."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Glob matches file paths against name patterns, so `src/checkout/**/*.test.tsx` returns every co-located test file directly, whichever subdirectory it sits in. Option {B} uses content search for a naming question; it can match helpers or fixtures that contain the string and miss tests that do not use `describe(`. Option {C} reads source files one by one, which is slow and fills context with irrelevant code. Option {D} searches file contents for the extension, which finds imports and config entries rather than the test files themselves."
  },
  {
    "id": 118,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team's `/review-pr` skill expects a pull request number as its argument. Developers often invoke it with no argument, and Claude then reviews whatever happens to be in the working tree instead of the intended pull request. You want developers to be prompted for the PR number when they invoke the skill.\n\nWhich frontmatter change does this?",
    "options": [
      "Add `argument-hint: [pr-number]` so the expected parameter is shown when developers invoke the skill.",
      "Add `context: fork` so the skill runs in an isolated context that cannot fall back to the working tree.",
      "Add `allowed-tools` limited to the `gh pr view` command so the skill can only review fetched PRs.",
      "Add `disable-model-invocation: true` so the skill runs only when a developer types it explicitly."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "`argument-hint` frontmatter tells developers which parameter the skill expects when they invoke it, prompting them for the PR number instead of letting the skill run without one. Option {B} isolates the skill's context but does nothing to obtain the missing argument. Option {C} restricts tool access, and the skill would still run without knowing which PR to fetch. Option {D} only stops Claude from invoking the skill on its own; it does not prompt for the argument."
  },
  {
    "id": 119,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "You want a fully unattended nightly job that runs Claude Code against the main branch, produces a code quality report, and loads each finding (file, category, severity, recommendation) into a dashboard database. A scheduled CI workflow will trigger the job.\n\nWhich invocation best fits this job?",
    "options": [
      "Run `claude -p \"<report task>\" --output-format json --json-schema '<schema>'` and load the findings into the database.",
      "Run `claude \"/quality-report\"` from the scheduler with stdout redirected to a file, then parse that file into the database.",
      "Run `claude -p \"<report task>\"` with the default text output, then extract the findings with regular expressions.",
      "Run `claude -p \"<report task>\"` and add a CLAUDE.md section showing a report template so the text is easy to parse."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "An unattended job needs `-p` (`--print`) so Claude Code runs non-interactively and exits, and `--output-format json` with `--json-schema` makes each finding machine-parseable for loading into the database. Option {B} starts Claude Code in interactive mode, so the scheduled job can hang waiting for input. Option {C} depends on regular expressions over free text, which break as the report's wording drifts between runs. Option {D} requests a format through project context, which helps consistency but does not enforce a schema the loader can rely on."
  },
  {
    "id": 122,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your team wants every developer's Claude Code sessions in the repository to follow the same testing and API conventions. Separately, one developer wants Claude to give terse answers without end-of-task summaries in every project they work on, without changing anyone else's experience.\n\nWhere should each instruction go?",
    "options": [
      "Team conventions in the project `CLAUDE.md` committed to the repository; the personal preference in that developer's `~/.claude/CLAUDE.md`.",
      "Both in the project `CLAUDE.md`, with the personal preference under a heading naming the developer so Claude applies it only for them.",
      "Team conventions in each developer's `~/.claude/CLAUDE.md`, installed by a setup script; the personal preference in the project `CLAUDE.md`.",
      "Team conventions in the project `CLAUDE.md`; the personal preference in a `CLAUDE.md` inside a subdirectory that only that developer edits."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The project `CLAUDE.md` is committed to version control, so every developer working in the repository receives it, while `~/.claude/CLAUDE.md` applies only to that one user across all of their projects. Option {B} shares the personal preference with the whole team and relies on Claude inferring who it applies to. Option {C} inverts the scopes: user-level files are not shared through version control, so new teammates miss the conventions, and the personal preference would affect everyone. Option {D} puts the preference in a committed directory-level file that applies only when Claude works in that subdirectory, not in every project."
  },
  {
    "id": 126,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent needs to change a default timeout in a 1,200-line configuration module. It has already used Read on the file, and the line `const DEFAULT_TIMEOUT_MS = 30000;` appears exactly once.\n\nWhich approach should the agent use to make the change?",
    "options": [
      "Use Edit with `old_string` set to that line and `new_string` containing the updated timeout value.",
      "Use Write to save the complete file again, with the timeout changed in the copy loaded by Read.",
      "Use Bash to run `sed -i` with a substitution that swaps the old timeout value for the new one.",
      "Use Write with only the updated declaration line, since that is the single line that must change."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Edit is built for targeted modifications: it replaces a unique `old_string` with a `new_string`, and because the line appears exactly once the match is unambiguous. Option {B} works but rewrites all 1,200 lines, spending far more output and risking accidental changes; Read plus Write is the fallback for when Edit cannot find unique anchor text. Option {C} bypasses the built-in tool and its uniqueness check, so a loose pattern could change other lines too. Option {D} would replace the whole file with that single line, deleting the rest of the module."
  },
  {
    "id": 127,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "Your team uses Claude Code for generating code suggestions, but you notice a pattern: non-obvious issues—performance optimizations that break edge cases, cleanups that unexpectedly change behavior—are only caught when another team member reviews the PR. Claude’s reasoning during generation shows it considered these cases but concluded its approach was correct. Which approach directly addresses the root cause of this self-check limitation?",
    "options": [
      "Run a second independent instance of Claude Code to review the changes without access to the generator’s reasoning.",
      "Enable extended thinking mode for the generation stage to allow more thorough deliberation before producing suggestions.",
      "Add explicit self-review instructions to the generation prompt asking Claude to critique its own suggestions before finalizing output.",
      "Include full test files and documentation in prompt context so Claude better understands expected behavior during generation."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "A second independent Claude Code instance without access to the generator’s reasoning directly addresses the root cause by avoiding confirmation bias. This “fresh eyes” perspective mirrors human peer review, where another reviewer catches issues the author rationalized."
  },
  {
    "id": 128,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "single",
    "question": "Your code review component is iterative: Claude analyzes the changed file, then may request related files (imports, base classes, tests) via tool calls to understand context before providing final feedback. Your application defines a tool that lets Claude request file contents; Claude calls the tool, gets results, and continues analysis. You’re evaluating batch processing to reduce API cost. What is the primary technical limitation when considering batch processing for this workflow?",
    "options": [
      "Batch processing does not include correlation IDs to map outputs back to input requests.",
      "The asynchronous model cannot execute tools mid-request and return results for Claude to continue analysis.",
      "The Batch API does not support tool definitions in request parameters.",
      "The batch processing latency of up to 24 hours is too slow for pull request feedback, although the workflow would otherwise function."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A “fire-and-forget” asynchronous Batch API model has no mechanism to intercept a tool call during a request, execute the tool, and return results for Claude to continue analysis. This is fundamentally incompatible with iterative tool-calling workflows that require multiple tool request/response rounds within a single logical interaction."
  },
  {
    "id": 129,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "single",
    "question": "Your CI/CD system runs three Claude-based analyses: (1) fast style checks on every PR that block merging until completion, (2) comprehensive weekly security audits of the entire codebase, and (3) nightly test-case generation for recently changed modules. The Message Batches API offers 50% savings but processing can take up to 24 hours. You want to optimize API cost while maintaining an acceptable developer experience. Which combination correctly matches each task to an API approach?",
    "options": [
      "Use the Message Batches API for all three tasks to maximize 50% savings, configuring the pipeline to poll for batch completion.",
      "Use synchronous calls for PR style checks; use the Message Batches API for weekly security audits and nightly test generation.",
      "Use synchronous calls for all three tasks for consistent response times, relying on prompt caching to reduce costs across workloads.",
      "Use synchronous calls for PR style checks and nightly test generation; use the Message Batches API only for weekly security audits."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "PR style checks block developers and require immediate responses via synchronous calls, while weekly security audits and nightly test generation are scheduled tasks with flexible deadlines that can tolerate up to a 24-hour batch window—capturing 50% savings for both."
  },
  {
    "id": 130,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 5,
    "type": "single",
    "question": "Your automated reviews find real issues, but developers report the feedback is not actionable. Findings include phrases like “complex ticket routing logic” or “potential null pointer” without specifying what exactly to change. When you add detailed instructions like “always include concrete fix suggestions,” the model still produces inconsistent output—sometimes detailed, sometimes vague. Which prompting technique most reliably produces consistently actionable feedback?",
    "options": [
      "Further refine instructions with more explicit requirements for each part of the feedback format (location, issue, severity, proposed fix).",
      "Expand the context window to include more surrounding codebase so the model has enough information to propose concrete fixes.",
      "Implement a two-pass approach where one prompt identifies issues and a second generates fixes, allowing specialization.",
      "Add 3–4 few-shot examples showing the exact required format: identified issue, location in code, concrete fix suggestion."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Few-shot examples are the most effective technique for achieving consistent output format when instructions alone produce variable results. Providing 3–4 examples that show the exact desired structure (issue, location, concrete fix) gives the model a concrete pattern to follow, which is more reliable than abstract instructions."
  },
  {
    "id": 131,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your automated review analyzes comments and docstrings. The current prompt instructs Claude to “check that comments are accurate and up to date.” Findings often flag acceptable patterns (TODO markers, simple descriptions) while missing comments describing behavior the code no longer implements. What change addresses the root cause of this inconsistent analysis?",
    "options": [
      "Include `git blame` data so Claude can identify comments that predate recent code changes.",
      "Add few-shot examples of misleading comments to help the model recognize similar patterns in the codebase.",
      "Filter TODO, FIXME, and descriptive comment patterns before analysis to reduce noise.",
      "Specify explicit criteria: flag comments only when the behavior they claim contradicts the code’s actual behavior."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Explicit criteria—flagging comments only when claimed behavior contradicts actual code behavior—directly addresses the root cause by replacing a vague instruction with a precise definition of what constitutes a problem. This reduces false positives on acceptable patterns and misses of truly misleading comments."
  },
  {
    "id": 132,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your CI review pipeline reports findings in six categories. Developers have started dismissing findings without reading them because \"half are wrong.\" An audit shows that most false positives come from the style, naming, and documentation categories, while security and correctness findings are usually accurate.\n\nWhich approach best restores developer trust while you work on improving the system?",
    "options": [
      "Temporarily disable the style, naming, and documentation categories, keeping security and correctness enabled while you improve the noisy prompts.",
      "Keep all categories enabled but show a confidence score with each finding so that developers can decide which ones are worth investigating.",
      "Keep all categories enabled and add few-shot examples for each category, rolling the improved prompts out gradually over the next few weeks.",
      "Add an instruction to report only high-confidence findings in every category so that the overall false-positive rate comes down across the board."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Temporarily disabling the categories that produce most false positives stops the trust erosion immediately while preserving the accurate security and correctness findings, and gives you room to improve those prompts before re-enabling them. Option {B} leaves the noise in place and relies on self-reported confidence, which is poorly calibrated and pushes the filtering work onto developers. Option {C} keeps the noisy categories running for weeks while trust keeps falling. Option {D} is a vague confidence-based instruction, which does not improve precision the way specific categorical criteria do."
  },
  {
    "id": 133,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your automated review generates test-case suggestions for each PR. Reviewing a PR that adds course completion tracking, Claude suggests 10 test cases, but developer feedback shows that 6 duplicate scenarios already covered by the existing test suite. What change most effectively reduces duplicate suggestions?",
    "options": [
      "Include the existing test file in context so Claude can determine what scenarios are already covered.",
      "Reduce the requested number of suggestions from 10 to 5, assuming Claude prioritizes the most valuable cases first.",
      "Add instructions directing Claude to focus exclusively on edge cases and error conditions rather than success paths.",
      "Implement post-processing that filters suggestions whose descriptions match existing test names via keyword overlap."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Including the existing test file fixes the root cause of duplication: Claude can only avoid suggesting already-covered scenarios if it knows what tests already exist. This gives Claude the information needed to propose genuinely new, valuable tests."
  },
  {
    "id": 134,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "After an initial automated review identifies 12 findings, a developer pushes new commits to address issues. Re-running review produces 8 findings, but developers report that 5 duplicate previous comments on code that was already fixed in the new commits. What is the most effective way to eliminate this redundant feedback while maintaining thoroughness?",
    "options": [
      "Run review only when the PR is created and in the final pre-merge state, skipping intermediate commits.",
      "Add a post-processing filter that removes findings that match previous ones by file paths and issue descriptions before posting comments.",
      "Restrict review scope to files changed in the most recent push, excluding files from earlier commits.",
      "Include previous review findings in context and instruct Claude to report only new or still-unresolved issues."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Including prior review findings in context lets Claude distinguish new problems from those already addressed in recent commits. This preserves review thoroughness while using Claude’s reasoning to avoid redundant feedback on fixed code."
  },
  {
    "id": 135,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "A pull request changes 14 files in an inventory tracking module. A single-pass review that analyzes all files together produces inconsistent results: detailed feedback on some files but shallow comments on others, missed obvious bugs, and contradictory feedback (a pattern is flagged in one file but identical code is approved in another file in the same PR). How should you restructure the review?",
    "options": [
      "Run three independent full-PR review passes and flag only issues that appear in at least two of the three runs.",
      "Split into focused passes: review each file individually for local issues, then run a separate integration-oriented pass to examine cross-file data flows.",
      "Require developers to split large PRs into smaller submissions of 3–4 files before running automated review.",
      "Switch to a larger model with a bigger context window so it can pay sufficient attention to all 14 files in one pass."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Focused per-file passes address the root cause—attention dilution—by ensuring consistent depth and reliable local issue detection. A separate integration-oriented pass then covers cross-file concerns such as dependency and data-flow interactions."
  },
  {
    "id": 136,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You asked Claude Code to implement a function that transforms API responses into an internal normalized format. After two iterations, the output structure still doesn’t match expectations—some fields are nested differently and timestamps are formatted incorrectly. You described requirements in prose, but Claude interprets them differently each time.\n\nWhich approach is most effective for the next iteration?",
    "options": [
      "Write a JSON schema describing the expected output structure and validate Claude’s output against it after each iteration.",
      "Provide 2–3 concrete input-output examples showing the expected transformation for representative API responses.",
      "Rewrite requirements with more technical precision, specifying exact field mappings, nesting rules, and timestamp format strings.",
      "Ask Claude to explain its current understanding of the requirements to identify where interpretations diverge."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Concrete input-output examples remove ambiguity inherent in prose descriptions by showing Claude the exact expected transformation results. This directly addresses the root cause—misinterpretation of textual requirements—by providing unambiguous patterns for field nesting and timestamp formatting."
  },
  {
    "id": 137,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You need to add Slack as a new notification channel. The existing codebase has clear, established patterns for email, SMS, and push channels. However, Slack’s API offers fundamentally different integration approaches—incoming webhooks (simple, one-way), bot tokens (support delivery confirmation and programmatic control), or Slack Apps (two-way events, requires workspace approval). Your task says “add Slack support” without specifying integration method or requiring advanced features like delivery tracking.\n\nHow should you approach this task?",
    "options": [
      "Start in direct execution mode using incoming webhooks to match the existing one-way notification pattern.",
      "Switch to planning mode to explore integration options and architectural implications, then present a recommendation before implementation.",
      "Start in direct execution mode by scaffolding a Slack channel class using existing patterns, deferring the integration method decision.",
      "Start in direct execution mode using a bot-token approach to ensure delivery confirmation is possible."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Slack integration has multiple valid approaches with significantly different architectural implications, and requirements are ambiguous. Planning mode lets you evaluate trade-offs among webhooks, bot tokens, and Slack Apps and align on an approach before implementation."
  },
  {
    "id": 138,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your CLAUDE.md file has grown to 400+ lines containing coding standards, testing conventions, a detailed PR review checklist, deployment instructions, and database migration procedures. You want Claude to always follow coding standards and testing conventions, but apply PR review, deploy, and migration guidance only when doing those tasks.\n\nWhich restructuring approach is most effective?",
    "options": [
      "Move all guidance into separate Skills files organized by workflow type, leaving only a brief project description in CLAUDE.md.",
      "Keep everything in CLAUDE.md but use `@import` syntax to organize into separately maintained files by category.",
      "Split CLAUDE.md into files under `.claude/rules/` with path-bound glob patterns so each rule loads only for the relevant file types.",
      "Keep universal standards in CLAUDE.md and create Skills for workflow-specific guidance (PR review, deploy, migrations) with trigger keywords."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "CLAUDE.md content loads in every session, ensuring coding standards and testing conventions always apply, while Skills are invoked on demand when Claude detects trigger keywords—ideal for workflow-specific guidance like PR review, deployment, and migrations."
  },
  {
    "id": 139,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You've been assigned to restructure a monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?",
    "options": [
      "Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.",
      "Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.",
      "Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.",
      "Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, and architectural decisions. Option {B} risks costly rework when dependencies are discovered late. Option {C} assumes you already know the right structure without exploring the code. Option {D} ignores that the complexity is already stated."
  },
  {
    "id": 140,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team created a `/analyze-codebase` skill that performs deep code analysis—dependency scanning, test coverage counts, and code quality metrics. After running the command, team members report Claude becomes less responsive in the session and loses the context of the original task.\n\nHow do you most effectively fix this while keeping full analysis capabilities?",
    "options": [
      "Add `context: fork` in the skill frontmatter to run the analysis in an isolated subagent context.",
      "Add `model: haiku` in frontmatter to use a faster, cheaper model for analysis.",
      "Split the skill into three smaller skills, each producing less output.",
      "Add instructions to the skill to compress all results into a short summary before displaying them."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "`context: fork` runs the analysis in an isolated subagent context so the large output does not pollute the main session’s context window and Claude does not lose track of the original task. It preserves full analysis capability while keeping the main session responsive."
  },
  {
    "id": 141,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team uses a `/commit` skill in `.claude/skills/commit/SKILL.md`. A developer wants to customize it for their personal workflow (different commit message format, extra checks) without affecting teammates.\n\nWhat do you recommend?",
    "options": [
      "Create a personal version under `~/.claude/skills/` with a different name, e.g., `/my-commit`.",
      "Add conditional logic to the project skill's frontmatter that switches behavior based on username.",
      "Create a personal version at `~/.claude/skills/commit/SKILL.md` with the same name.",
      "Set `override: true` in the personal skill frontmatter to prioritize it over the project version."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Personal variants of a team skill belong in `~/.claude/skills/` under a different name, so the developer gets their own workflow while the team's `/commit` stays intact and no one else is affected. Option {C} reuses the same name, so the personal copy shadows the team skill for that developer, who loses access to the shared version and silently drifts from its updates. Option {B} pushes per-user logic into the shared project skill that every teammate uses. Option {D} relies on an `override` frontmatter key that does not exist."
  },
  {
    "id": 142,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your team has used Claude Code for months. Recently, three developers report Claude follows the guidance “always include comprehensive error handling,” but a fourth developer who just joined says Claude does not follow it. All four work in the same repo and have up-to-date code.\n\nWhat is the most likely cause and fix?",
    "options": [
      "The guidance lives in the original developers’ user-level `~/.claude/CLAUDE.md` files, not in the project `.claude/CLAUDE.md`. Move the instruction to the project-level file so all team members receive it.",
      "The new developer’s `~/.claude/CLAUDE.md` contains conflicting instructions overriding project settings; they should delete the conflicting section.",
      "Claude Code learns per-user preferences over time; the new developer must repeat the requirement until Claude “remembers” it.",
      "Claude Code caches CLAUDE.md after first read; original developers use cached versions. Everyone should clear the Claude Code cache."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "If the guidance was added only to the original developers’ user-level configs and not to the project-level `.claude/CLAUDE.md`, new team members won’t receive it. Moving it to the project-level configuration ensures all current and future team members automatically get the guidance."
  },
  {
    "id": 143,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "You find that including 2–3 full endpoint implementation examples as context significantly improves consistency when generating new API endpoints. However, this context is useful only when creating new endpoints—not when debugging, reviewing code, or other work in the API directory.\n\nWhich configuration approach is most effective?",
    "options": [
      "Add endpoint examples and pattern documentation to the project CLAUDE.md so they are always available.",
      "Manually reference endpoint examples in every generation request by copying code into the prompt.",
      "Configure path-specific rules in `.claude/rules/api/` that include endpoint examples and activate when working in the API directory.",
      "Create a skill that references the endpoint examples and contains pattern-following instructions, invoked on demand via a slash command."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "A skill invoked on demand loads the example context only when generating new endpoints, not during unrelated tasks like debugging or review. This keeps the main context clean while preserving high-quality generation when needed."
  },
  {
    "id": 144,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team created a `/migration` skill that generates database migration files. It takes the migration name via `$ARGUMENTS`. In production you observe three issues: (1) developers often run the skill without arguments, causing poorly named files, (2) the skill sometimes uses database schema details from unrelated prior conversations, and (3) a developer accidentally ran destructive test cleanup when the skill had broad tool access.\n\nWhich configuration approach fixes all three problems?",
    "options": [
      "Use positional parameters `$1` and `$2` instead of `$ARGUMENTS` to enforce specific inputs, include explicit schema file references via `@` syntax for context control, and add a frontmatter description warning about destructive operations.",
      "Add `argument-hint` in frontmatter to request required parameters, use `context: fork` to isolate execution, and restrict `allowed-tools` to file-write operations.",
      "Split into `/migration-create` and `/migration-apply` skills, add validation instructions to request migration name if missing, and use different `allowed-tools` scopes for each.",
      "Add validation instructions in the skill SKILL.md to ensure `$ARGUMENTS` is a valid name, add prompts to ignore prior conversation context, and list prohibited operations to avoid."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "This uses three separate configuration features to address each problem: `argument-hint` improves argument entry and reduces missing arguments, `context: fork` prevents context leakage from prior conversations, and `allowed-tools` constrains the skill to safe file-writing operations, preventing destructive actions."
  },
  {
    "id": 145,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your codebase contains areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow the repository pattern. Test files are distributed across the codebase next to the code under test (e.g., `Button.test.tsx` next to `Button.tsx`), and you want all tests to follow the same conventions regardless of location.\n\nWhat is the most supported way to ensure Claude automatically applies the correct conventions when generating code?",
    "options": [
      "Put all conventions in the root CLAUDE.md under headings for each area and rely on Claude to infer which section applies.",
      "Create skills in `.claude/skills/` for each code type, embedding conventions in each SKILL.md.",
      "Place a separate CLAUDE.md file in each subdirectory containing conventions for that area.",
      "Create rule files under `.claude/rules/` with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "`.claude/rules/` files with YAML frontmatter and glob patterns (e.g., `**/*.test.tsx`, `src/api/**/*.ts`) enable deterministic, path-based convention application regardless of directory structure. This is the most supported approach for cross-cutting patterns like distributed test files."
  },
  {
    "id": 146,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "You want to create a custom slash command `/review` that runs your team’s standard code review checklist. It should be available to every developer when they clone or update the repository.\n\nWhere should you create the command file?",
    "options": [
      "In `~/.claude/commands/` in each developer’s home directory.",
      "In the project repository under `.claude/commands/`.",
      "In `.claude/config.json` as an array of commands.",
      "In the root project CLAUDE.md."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Putting custom slash commands under `.claude/commands/` inside the project repository ensures they are version-controlled and automatically available to every developer who clones or updates the repo. This is the intended location for project-level custom commands in Claude Code."
  },
  {
    "id": 147,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your team’s CLAUDE.md grew beyond 500 lines mixing TypeScript conventions, testing guidance, API patterns, and deployment procedures. Developers find it hard to locate and update the right sections.\n\nWhat approach does Claude Code support to organize project-level instructions into focused topical modules?",
    "options": [
      "Define a `.claude/config.yaml` mapping file patterns to specific sections inside CLAUDE.md.",
      "Create separate Markdown files in `.claude/rules/`, each covering one topic (e.g., `testing.md`, `api-conventions.md`).",
      "Split instructions into README.md files in relevant subdirectories that Claude automatically loads as instructions.",
      "Create multiple files named CLAUDE.md at different levels of the directory tree, each overriding parent instructions."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Claude Code supports a `.claude/rules/` directory where you can create separate Markdown files for topical guidance (e.g., `testing.md`, `api-conventions.md`), allowing teams to organize large instruction sets into focused, maintainable modules."
  },
  {
    "id": 148,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "You create a custom skill `/explore-alternatives` that your team uses to brainstorm and evaluate implementation approaches before choosing one. Developers report that after running the skill, subsequent Claude responses are influenced by the alternatives discussion—sometimes referencing rejected approaches or retaining exploration context that interferes with actual implementation.\n\nHow should you most effectively configure this skill?",
    "options": [
      "Use the `!` prefix in the skill to run exploration logic as a bash subprocess.",
      "Add `context: fork` in the skill frontmatter.",
      "Split into two skills—`/explore-start` and `/explore-end`—to mark boundaries when exploration context should be discarded.",
      "Create the skill in `~/.claude/skills/` instead of `.claude/skills/`."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "`context: fork` runs the skill in an isolated subagent context so exploration discussions do not pollute the main conversation history. This prevents rejected approaches and brainstorming context from influencing subsequent implementation work."
  },
  {
    "id": 149,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You’re adding error-handling wrappers around external API calls across a 120-file codebase. The work has three phases: (1) discover all call sites and patterns, (2) collaboratively design the error-handling approach, and (3) implement wrappers consistently. In Phase 1, Claude generates large output listing hundreds of call sites with context, quickly filling the context window before discovery finishes.\n\nWhich approach is most effective to complete the task while maintaining implementation consistency?",
    "options": [
      "Use an Explore subagent for Phase 1 to isolate verbose discovery output and return a summary, then continue Phases 2–3 in the main conversation.",
      "Do all phases in the main conversation, periodically using `/compact` to reduce context usage while moving through files.",
      "Switch to headless mode with `--continue`, passing explicit context summaries between batch calls to maintain continuity.",
      "Define the error-handling pattern in CLAUDE.md, then process files in batches across multiple sessions relying on the shared memory file for consistency."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "An Explore subagent isolates the verbose discovery output in a separate context and returns only a concise summary to the main conversation. This preserves the main context window for the collaborative design and consistent implementation phases where retained context is most valuable."
  },
  {
    "id": 150,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your monorepo has a root `CLAUDE.md` that has grown to over 400 lines, covering Python conventions, TypeScript conventions, infrastructure rules, and testing standards. Developers report that Claude sometimes applies the wrong conventions to the wrong files, and the file is difficult to maintain. What is the best approach to reorganize this configuration?",
    "options": [
      "Split the content into multiple files in `.claude/rules/`, with each file covering a focused topic, and use path-scoped YAML frontmatter to activate rules only for relevant files.",
      "Create a separate `CLAUDE.md` in each top-level package directory and delete the root file entirely.",
      "Add inline section headers to the monolithic file and use the `/memory` command to tell Claude which section to prioritize for each task.",
      "Break the root `CLAUDE.md` into topic files and use `@import` directives in the root file to pull them all in unconditionally."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The `.claude/rules/` directory is designed for exactly this scenario: organizing topic-specific rule files with YAML frontmatter path scoping so each rule set activates only when editing relevant files. This reduces irrelevant context and token usage. Option {B} would require duplicating shared rules across package directories. Option {C} relies on manual intervention each session and is not maintainable. Option {D} with unconditional `@import` addresses the maintenance concern but not the wrong-conventions problem, since all rules would still load regardless of context."
  },
  {
    "id": 152,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your Terraform code lives in `infra/`, which also contains Python helper scripts and shell wrappers that follow your general Python and shell conventions. You want Claude to load Terraform naming and module-structure rules only when it edits `.tf` files, and never when it edits the Python or shell files in the same directory.\n\nWhat is the correct approach?",
    "options": [
      "Create a `CLAUDE.md` file inside `infra/` containing the Terraform rules so they apply only when Claude works in that directory.",
      "Create `.claude/rules/terraform.md` with YAML frontmatter `paths: [\"infra/**/*.tf\"]` and list the Terraform conventions in it.",
      "Add the Terraform rules to the root `CLAUDE.md` under a clearly marked section that tells Claude to apply them only to `.tf` files.",
      "Create a skill at `.claude/skills/terraform/SKILL.md` with the Terraform conventions and `allowed-tools` limited to file operations."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Rule files with `paths` frontmatter load only when Claude edits files matching the glob, and `infra/**/*.tf` matches Terraform files by type while excluding the Python and shell files beside them. Option {A} scopes by directory, so the Terraform rules would also load when Claude edits the helper scripts in `infra/`. Option {C} keeps the rules in an always-loaded file and relies on Claude inferring when to apply them. Option {D} creates a skill, which loads on invocation or when Claude judges it relevant rather than automatically by file path."
  },
  {
    "id": 153,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "A developer asks Claude Code to add a single null-check to one function in a utility module. The function signature, expected behavior, and fix are all clear. Should they use plan mode or direct execution?",
    "options": [
      "Plan mode, because any code change could have unexpected side effects that need exploration before committing.",
      "Direct execution, because the task is well-scoped with a clear fix that does not require architectural decisions or multi-file analysis.",
      "Plan mode, because exploring the codebase first prevents Claude from making assumptions about dependencies.",
      "Use direct execution first, but run a quick plan mode scan afterward to catch any side effects before committing."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Direct execution is appropriate for simple, well-understood, single-location changes with clear scope. Plan mode is designed for tasks involving large-scale changes, multiple valid approaches, architectural decisions, or multi-file modifications. A null-check to one function meets none of the criteria for plan mode. Options {A} and {C} describe an over-cautious heuristic that does not reflect the intended use of plan mode. Option {D} inverts the correct workflow: plan mode is used before execution to explore and decide, not after as a post-execution check."
  },
  {
    "id": 154,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You used plan mode to investigate a library migration that affects 45 files. Claude mapped the affected code paths and proposed a plan covering the order of changes and a temporary compatibility shim, and your team approved it.\n\nWhat is the most effective way to carry out the migration?",
    "options": [
      "Exit plan mode and implement the approved plan with direct execution, following the planned order of changes.",
      "Stay in plan mode for the implementation so that every edit is planned again before Claude applies it.",
      "Set the plan aside and switch to direct execution file by file, letting each change reveal the next step.",
      "Hand the implementation to the Explore subagent so that the edits stay out of the main conversation context."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Plan mode is for investigation and design; once the plan is approved, the effective pattern is to switch to direct execution and implement the planned approach. Option {B} fails because plan mode is for read-only exploration and planning, not for applying edits. Option {C} throws away the investigation and goes back to discovering structure through trial and error, the costly rework plan mode exists to prevent. Option {D} misuses the Explore subagent, which isolates verbose discovery output and returns summaries rather than making changes."
  },
  {
    "id": 156,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "A development team is using Claude Code to implement a new authentication module. Before any implementation begins, the team lead wants to ensure Claude surfaces potential security considerations, edge cases, and design tradeoffs that the team may not have anticipated. Which iterative refinement technique is most appropriate here?",
    "options": [
      "Write a detailed specification document and pass it to Claude for direct implementation.",
      "Use the interview pattern: ask Claude to question the team about their requirements, constraints, and assumptions before proposing a design.",
      "Start with a minimal implementation and iterate by describing issues found during code review.",
      "Provide a complete test suite first and ask Claude to write code that passes all tests."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The interview pattern is designed to surface design considerations and uncover assumptions the developer may not have anticipated before any implementation begins. It is particularly valuable in domains like security where overlooked edge cases carry high risk. Option {A} bypasses the opportunity to surface gaps before implementation is locked in. Option {C} defers the discovery of design issues until after implementation, when the cost of changes is higher. Option {D} (test-driven iteration) is effective for well-defined behavior but cannot surface considerations the team has not yet thought of."
  },
  {
    "id": 157,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "Claude Code generated a data transformation function that has three separate issues: an off-by-one error in a loop, a missing null check for an optional field, and an incorrect sort order. Each issue is in a completely different part of the function and none of them interact. What is the recommended approach for addressing these issues?",
    "options": [
      "Report all three issues in a single detailed message so Claude has full context for all fixes at once.",
      "Fix them sequentially: address each issue in a separate message and verify the fix before moving to the next.",
      "Ask Claude to regenerate the entire function from scratch rather than patching the existing code.",
      "Address the off-by-one error and null check together since they are in loops, then fix the sort order separately."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When issues are independent, sequential iteration is appropriate: fixing each one separately and verifying the fix before moving on reduces the chance of fixes interfering with each other and makes each change easier to review. The guidance for sending all issues in a single message applies when the issues interact and Claude needs full context to resolve them together. Option {A} is suited to interacting problems, not independent ones. Option {C} discards working code unnecessarily. Option {D} creates an arbitrary grouping not based on actual interaction."
  },
  {
    "id": 158,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "A developer has found seven issues in a data processing module: two logic bugs that interact because both affect the same intermediate result, and five inconsistent variable names scattered across multiple files. The logic bugs produce incorrect output only when both are present; the naming issues are independent style problems.\n\nHow should the developer use iterative refinement to address these issues?",
    "options": [
      "Report all seven issues in a single message so Claude can resolve them together with full context.",
      "Send the two interacting logic bugs together in one message, then fix the naming issues sequentially in follow-up messages.",
      "Fix all five naming issues first since they are simpler, then tackle the two logic bugs together in one message.",
      "Fix each of the seven issues in seven separate sequential messages, verifying each fix before proceeding."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Issues that interact should be described together in one message so Claude can reason about their combined effect, while independent issues are better fixed one at a time with verification in between. Option {A} mixes unrelated style edits into the logic fix, making it harder to verify the bug fix and isolate regressions. Option {C} orders the work by perceived simplicity rather than by whether issues interact, delaying the fix that matters. Option {D} splits the interacting bugs across messages, so fixing one in isolation can look wrong or break the other."
  },
  {
    "id": 163,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "You want Claude to classify customer support tickets into 5 categories reliably. Which approach produces the most consistent results?",
    "options": [
      "Zero-shot with detailed category descriptions only",
      "Few-shot examples (one per category) + JSON schema enforcement",
      "Chain-of-thought prompting before classification",
      "Ask Claude to rank all 5 categories and take the top"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples ground the model in what each category looks like in practice. JSON schema enforcement makes output programmatically reliable. Zero-shot descriptions are less consistent without grounding examples."
  },
  {
    "id": 181,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show the agent sometimes chooses `get_customer` when `lookup_order` would be more appropriate, especially for ambiguous queries like “I need help with my recent purchase.” You decide to add few-shot examples to the system prompt to improve tool selection. Which approach most effectively addresses the problem?",
    "options": [
      "Add explicit “use when” and “don’t use when” guidance in each tool description covering ambiguous cases.",
      "Add examples grouped by tool—all `get_customer` scenarios together, then all `lookup_order` scenarios.",
      "Add 4–6 examples targeted at ambiguous scenarios, each with rationale for why one tool was chosen over plausible alternatives.",
      "Add 10–15 examples of clear, unambiguous requests demonstrating correct tool choice for typical scenarios for each tool."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Targeting few-shot examples at the specific ambiguous scenarios where errors occur, with explicit rationale for why one tool is preferable to alternatives, teaches the model the comparative decision process needed for edge cases. This is more effective than generic examples or declarative rules."
  },
  {
    "id": 185,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "A CI code review prompt flags 60% of pull requests for \"potential security vulnerabilities.\" Developers have stopped reading the reports because nearly all flags are false positives on standard input validation patterns they consider acceptable. Adding \"only report high-confidence findings\" to the prompt has had no measurable effect. What is the most effective next step?",
    "options": [
      "Replace the security review prompt with a rule-based static analysis tool that has zero false positives.",
      "Temporarily disable the security category and add explicit criteria defining which patterns constitute a reportable vulnerability versus acceptable practice, with concrete code examples for each.",
      "Increase the review model to a larger tier to improve its judgment on security issues.",
      "Add a post-processing confidence threshold: discard any finding where Claude rates its own confidence below 80%."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "General instructions like \"only report high-confidence findings\" fail to reduce false positives because they do not define what counts as a positive. Temporarily disabling the noisy category restores developer trust immediately while explicit criteria with examples give Claude the specificity needed to distinguish real issues from acceptable patterns. Option {A} abandons the AI-based review entirely rather than fixing it. Option {C} is unlikely to change false positive rates when the root cause is imprecise criteria. Option {D} relies on self-reported confidence scores, which are poorly calibrated for LLMs."
  },
  {
    "id": 186,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "A Claude-based pull request reviewer raises \"magic number\" warnings on every numeric literal in the codebase, including well-understood constants like HTTP status codes and standard buffer sizes. Developers want magic numbers flagged only when they appear in business logic with no explanation. How should the prompt be updated?",
    "options": [
      "Add an instruction to \"use good judgment about whether numbers are truly magic numbers.\"",
      "Define explicit criteria: flag numeric literals that appear in business logic calculations with no accompanying comment or named constant; exclude HTTP status codes, standard buffer sizes, and any value documented in a comment.",
      "Add a severity field to findings and instruct Claude to omit any finding with severity \"low.\"",
      "Provide a list of allowed numeric values that should never be flagged."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Explicit, specific criteria that define what to report and what to exclude are far more effective than general guidance or exclusion lists. Describing the precise conditions that make a number \"magic\" gives Claude a clear decision rule rather than requiring inference. Option {A} is the kind of vague instruction that causes the problem in the first place. Option {C} introduces a severity layer that does not address the underlying definitional problem. Option {D} would require maintaining an incomplete and fragile list that does not generalize to new values."
  },
  {
    "id": 187,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "A Claude-based code reviewer is generating inconsistent feedback on documentation quality: sometimes flagging missing docstrings for private helper functions, sometimes not; sometimes requiring full parameter descriptions, sometimes accepting one-line summaries. The team wants consistent, predictable documentation feedback on public API functions only. Which change most directly addresses the inconsistency?",
    "options": [
      "Instruct Claude to \"apply documentation standards consistently and carefully.\"",
      "Define explicit documentation criteria: public API functions must have a docstring with a one-sentence summary, parameter descriptions, and return value description; private functions are excluded from documentation checks.",
      "Run three parallel review instances and accept feedback that appears in at least two of the three.",
      "Restrict the review prompt to only one concern at a time, alternating between security, documentation, and style in separate runs."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Explicit criteria that specify exactly what is required, for which functions, and at what level of detail eliminate the ambiguity that causes inconsistency. Without a clear definition of \"documented,\" Claude must infer the threshold each time, leading to variable results. Option {A} is the type of general instruction that already produces the problem. Option {C} adds overhead and suppresses legitimate feedback that may only appear in one instance. Option {D} separates concerns but does not fix the definition of what counts as adequate documentation."
  },
  {
    "id": 188,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 5,
    "type": "single",
    "question": "Your CI review prompt lists 40 specific anti-patterns to flag, one rule per line. The model reliably flags exact matches to the listed patterns but misses close variants, for example unvalidated input that reaches a SQL call through a helper function rather than directly. Adding more rules each week has not kept up.\n\nWhich change best helps the model catch new variants of the same underlying problems?",
    "options": [
      "Replace part of the list with 2-4 few-shot examples that show why code is flagged or accepted, so the model learns the reasoning behind each call.",
      "Keep extending the rule list, adding each newly observed variant as its own line as soon as a reviewer notices that it was missed.",
      "Add an instruction telling the model to be thorough and to use its judgment to flag anything similar to the patterns on the list.",
      "Have the model attach a self-reported confidence score to each finding, and lower the reporting threshold so that more variants surface."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Few-shot examples that show the reasoning behind each decision let the model generalize that judgment to variants no rule anticipated, whereas a rule list only matches the cases it names. Option {B} keeps chasing variants one at a time and will always lag behind new ones. Option {C} is a vague instruction that does not tell the model what makes two cases alike. Option {D} relies on self-reported confidence, which is poorly calibrated, and lowering the threshold adds false positives without teaching the model to recognize the problem."
  },
  {
    "id": 189,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "A structured data extraction system is extracting contract clauses from legal documents. The model handles standard clauses well but consistently misclassifies ambiguous clauses that could fit two or more categories, such as a clause that contains both termination conditions and force majeure language. What few-shot prompting approach is most effective for improving accuracy on these edge cases?",
    "options": [
      "Add more few-shot examples of standard, unambiguous clauses to reinforce the classification schema overall.",
      "Create targeted few-shot examples that specifically demonstrate ambiguous-case handling: showing the reasoning for why a clause with both termination and force majeure language belongs to one category and not the other.",
      "Switch from classification to extraction: ask Claude to extract the clause text without categorizing it, then apply a rule-based classifier.",
      "Add a confidence score field and route all low-confidence classifications to human review without attempting to improve the model's judgment."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Targeted few-shot examples for ambiguous scenarios that show the reasoning behind the classification decision are the most effective technique for improving handling of edge cases. Standard examples do not teach the model how to handle cases that span category boundaries. Option {A} reinforces behavior that already works rather than addressing the gap. Option {C} sidesteps the classification problem rather than solving it. Option {D} is a reasonable operational safeguard but does not improve model accuracy."
  },
  {
    "id": 190,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "A document extraction system uses Claude to pull financial figures from quarterly earnings reports. The reports have varied formats: some use tables, some use inline prose, some use both. Extraction accuracy for tabular data is high (94%) but prose-only documents show only 72% accuracy. What is the most targeted approach to improve prose extraction accuracy?",
    "options": [
      "Increase the system prompt's emphasis on accuracy with stronger language and more detailed instructions.",
      "Add few-shot examples specifically showing correct extraction from prose-formatted documents, including cases where numbers appear in sentence form rather than tables.",
      "Pre-process all documents to convert prose financial data into table format before sending to Claude.",
      "Use a separate prompt for prose documents that instructs Claude to first identify all sentences containing numbers, then extract figures from those sentences only."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples demonstrating correct extraction from documents with varied formats directly address the accuracy gap on prose documents. The model already generalizes well to tabular data; the gap is in prose, and targeted examples for that format close the gap most efficiently. Option {A} relies on emphasis, which does not resolve structural pattern differences. Option {C} requires reliable pre-processing of arbitrarily structured prose, which is non-trivial. Option {D} adds complexity and may miss numbers that are discussed without appearing in sentences Claude isolates."
  },
  {
    "id": 191,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline uses a prompt that requests JSON output with a code block. In production, approximately 3% of responses have JSON syntax errors: missing commas, unescaped characters, or truncated objects. These errors break your downstream parser and require manual reprocessing. What is the most reliable way to eliminate JSON syntax errors?",
    "options": [
      "Add a validation step that re-runs the prompt if the output fails JSON parsing, up to 3 retries.",
      "Switch to tool use with a defined JSON schema as the input parameter; extract structured data from the `tool_use` response block.",
      "Add an instruction to the prompt: \"Your response must be valid JSON. Double-check for syntax errors before responding.\"",
      "Use a regex post-processor to fix the most common syntax errors before passing output to the parser."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Tool use with a JSON schema guarantees schema-compliant structured output by construction, eliminating syntax errors entirely. The model populates the tool call's input parameters according to the schema rather than generating free-text JSON. Option {A} reduces the frequency of failures but does not eliminate syntax errors. Option {C} relies on model self-checking, which does not provide the deterministic guarantee that tool use provides. Option {D} is a fragile workaround that cannot handle all syntax error patterns."
  },
  {
    "id": 192,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your structured data extraction pipeline processes invoices. You have two extraction tools: `extract_invoice_schema` and `extract_receipt_schema`. For each document, you do not know in advance which type it is. After switching to `tool_choice: \"auto\"`, you observe that 30% of the time the model returns a text description of what it found rather than calling either tool. What is the correct fix?",
    "options": [
      "Set `tool_choice: \"any\"` so the model must call one of the extraction tools, without naming which one.",
      "Set `tool_choice: {\"type\": \"tool\", \"name\": \"extract_invoice_schema\"}` to always call a specific tool.",
      "Add a system prompt instruction: \"Always call one of the extraction tools and never return text.\"",
      "Merge both schemas into a single `extract_document_schema` tool with an optional `document_type` field."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "`tool_choice: \"any\"` forces the model to call one of the available tools instead of returning text, while still letting it choose the right extraction schema when the document type is unknown. Option {B} forces the invoice tool even for receipts, producing wrong extractions. Option {C} is a prompt instruction, which gives only probabilistic compliance and cannot guarantee a tool call. Option {D} changes the tool design, but with `tool_choice` still at `\"auto\"` the model could keep replying in text."
  },
  {
    "id": 193,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "An invoice extraction pipeline uses tool use with a strict JSON schema. After validation, 8% of extracted invoices fail a business rule check: the sum of line item amounts does not equal the `total_amount` field. These are semantic errors, not schema syntax errors. The invoices are well-formed documents with no missing data. How should you implement the retry loop?",
    "options": [
      "Retry up to 3 times with the same prompt; schema-compliant extraction will converge on a valid answer with additional attempts.",
      "On failure, append the original document, the failed extraction, and the specific validation error (\"line items sum to X but total_amount is Y\") to the follow-up prompt for model self-correction.",
      "Flag all invoices with this error as missing data and route them directly to human review without retry.",
      "Add a `calculated_total` field to the schema and populate it with the sum of line items in post-processing, then use the calculated total as the canonical value."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Retry-with-error-feedback works by giving the model the specific discrepancy it needs to self-correct. Since the invoices are well-formed and the data is present, the model has the information it needs to fix the arithmetic alignment on retry. Option {A} retries without feedback and is unlikely to improve results since the model will reproduce the same error. Option {C} routes to human review prematurely when a retry with feedback could resolve the issue. Option {D} silently replaces the model's extracted total with a calculated value, which could propagate errors if the line items themselves were extracted incorrectly."
  },
  {
    "id": 194,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 5,
    "type": "single",
    "question": "A CI code review pipeline is generating false positive findings at a high rate. The team wants to understand which specific code constructs are being flagged incorrectly so they can refine the prompt. The current findings output only includes `file`, `line`, and `description`. What schema change would best enable systematic false positive analysis?",
    "options": [
      "Add a `confidence` field (0-100) to each finding so the team can filter by confidence threshold.",
      "Add a `detected_pattern` field to each finding that records the specific code construct or pattern that triggered the finding.",
      "Add a `category` field so findings can be grouped by issue type for aggregate analysis.",
      "Add an `is_false_positive` boolean field and instruct Claude to self-label its own false positives."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The `detected_pattern` field directly captures what code construct triggered each finding, enabling the team to identify which patterns produce the most false positives and update prompt criteria accordingly. Option {A} provides confidence scores but does not identify what prompted the finding. Option {C} allows grouping but not pattern-level debugging. Option {D} asks Claude to self-identify its own false positives, which is unreliable since the model cannot accurately distinguish true from false positives without ground truth."
  },
  {
    "id": 195,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "A financial document extraction pipeline is failing on the \"guarantor address\" field for a set of loan summaries. After 3 retry attempts with error feedback, the field still extracts as null. Each retry prompt includes the original document and the validation error. What should you investigate before scheduling further retries?",
    "options": [
      "Increase the retry limit from 3 to 5, since complex field extraction may require more attempts to converge.",
      "Check whether the guarantor address is actually present in the loan summary document, or whether the document only references it by directing the reader to an external exhibit.",
      "Switch to a larger model tier for the retry attempts, since the current model may lack the reasoning capacity for this field.",
      "Restructure the schema to make the guarantor address field optional, allowing the pipeline to proceed when the field cannot be extracted."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Retries are only effective when the information needed to satisfy the validation is present in the document. A loan summary that references guarantor details in an external exhibit does not contain the address. No number of retries will extract information that is not in the input. Before adding retry cycles, validate that the target field is actually present in the source document. Option {A} adds more retries without diagnosing why the existing retries are failing. Option {C} may improve performance on difficult extractions but does not address absence of data. Option {D} removes the validation rather than diagnosing the root cause."
  },
  {
    "id": 196,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "A compliance team runs a weekly audit that analyzes 50,000 contract documents for regulatory clauses. The audit results are reviewed by a compliance analyst every Monday morning. The team is considering the Message Batches API. A colleague raises a concern: \"What if a batch fails partway through the 50,000 documents?\" How should partial batch failures be handled?",
    "options": [
      "Always resubmit the entire batch; tracking partial failures adds implementation complexity.",
      "Use the `custom_id` field to correlate each request with its response, identify which documents returned error responses, and resubmit only those documents in a new batch.",
      "Set a shorter processing window timeout to force faster completion and reduce the risk of partial failures.",
      "Switch to real-time API calls with retry logic; the batch API is not suitable for mission-critical compliance workloads."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The `custom_id` field is specifically designed for correlating batch request and response pairs, enabling teams to identify which documents failed and resubmit only those, avoiding the cost of reprocessing the entire batch. Option {A} wastes 50% cost savings by reprocessing successful documents. Option {C} misunderstands the batch API; processing windows are managed by Anthropic and cannot be shortened on demand. Option {D} is overly conservative: the batch API is appropriate for non-blocking, latency-tolerant compliance audits, which this workflow is."
  },
  {
    "id": 207,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "In your multi-agent research system, the document analysis subagent answers the coordinator's questions about specific papers. Spot checks show it sometimes reports figures and conclusions that appear nowhere in the paper it was given, apparently filling gaps from general knowledge. The synthesis agent cannot tell these claims apart from grounded ones. What change most effectively addresses this?",
    "options": [
      "Require each returned claim to include its supporting verbatim passage and page, plus an explicit note when the paper is silent on a question.",
      "Instruct the subagent to be conservative and to report only the findings it is highly confident are actually stated in the paper.",
      "Have the subagent attach a self-reported confidence score to each claim, and drop claims scored below 0.7 before they reach synthesis.",
      "Give the subagent a web search tool so it can confirm each reported figure against other published sources before returning it."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} ties every claim to an excerpt from the provided paper, so unsupported claims become visible, attribution survives into synthesis, and the subagent has an explicit way to say a question is not addressed instead of filling the gap. Option {B} is a vague instruction of the 'be conservative' kind, which does not reliably improve precision. Option {C} relies on self-reported confidence, which is poorly calibrated; the subagent is already confident in the figures it invents. Option {D} gives the analysis agent a tool outside its role and checks claims against other sources rather than against the paper it is supposed to be analyzing."
  },
  {
    "id": 208,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "An engineer used your agent yesterday in a named session to map a legacy billing service, reading about 30 files. Overnight a teammate merged a large refactor that rewrote most of those files and moved several modules. The engineer now wants to continue the investigation. What is the most reliable way to proceed?",
    "options": [
      "Resume the named session with --resume and keep asking questions; the agent will pick up the changes the next time it reads a file.",
      "Start a new session, inject a structured summary of yesterday's conclusions that still hold, and have the agent re-read the refactored modules.",
      "Resume the named session and run /compact first, so the outdated tool results are condensed before the investigation continues.",
      "Use fork_session on yesterday's session so the old analysis stays in the original branch while the new work happens in the fork."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When most prior tool results are stale, starting fresh with an injected structured summary is more reliable than resuming, because a resumed session still holds outdated file contents that the agent will reason from. Option {A} leaves those stale results in context, and the agent may answer from them without re-reading anything. Option {C} condenses the stale results but does not make them accurate. Option {D} creates a branch that inherits the same stale context; forking is for exploring divergent approaches from a baseline that is still valid. Resuming and naming the changed files fits only when most of the prior context remains valid."
  },
  {
    "id": 209,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "What does the max_tokens parameter control in the Claude API?",
    "options": [
      "The maximum size of the input prompt",
      "The maximum number of tokens Claude will generate in its response",
      "The total context window size",
      "The number of tool calls allowed"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "max_tokens caps the OUTPUT length (completion tokens). It does not affect input size or context window. Setting it too low truncates responses; too high wastes money on over-provisioning."
  },
  {
    "id": 213,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show that for simple requests like “refund for order #1234,” your agent resolves the issue in 3–4 tool calls with 91% success. But for complex requests like “I was billed twice, my discount didn’t apply, and I want to cancel,” the agent averages 12+ tool calls with only 54% success—often investigating issues sequentially and fetching redundant customer data for each. What change most effectively improves handling of complex requests?",
    "options": [
      "Add explicit verification checkpoints between stages, requiring the agent to record progress after resolving each issue before moving to the next.",
      "Reduce the number of tools by combining `get_customer`, `lookup_order`, and billing-related tools into a single `investigate_issue` tool.",
      "Decompose the request into separate issues, then investigate each in parallel using shared customer context before synthesizing a final resolution.",
      "Add few-shot examples to the system prompt demonstrating ideal tool-call sequences for various multi-faceted billing scenarios."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Decomposing into separate issues and investigating in parallel with shared customer context fixes both key problems: it eliminates redundant data retrieval by reusing shared context across issues and reduces total tool-call loops by parallelizing investigation before synthesizing a single resolution."
  },
  {
    "id": 214,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show that in 12% of cases your agent skips `get_customer` and calls `lookup_order` directly using only the customer-provided name, sometimes leading to misidentified accounts and incorrect refunds. What change most effectively fixes this reliability problem?",
    "options": [
      "Add few-shot examples showing that the agent always calls `get_customer` first, even when customers voluntarily provide order details.",
      "Implement a routing classifier that analyzes each request and enables only a subset of tools appropriate for that request type.",
      "Add a programmatic precondition that blocks `lookup_order` and `process_refund` until `get_customer` returns a verified customer identifier.",
      "Strengthen the system prompt stating that customer verification via `get_customer` is mandatory before any order operations."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "A programmatic precondition provides a deterministic guarantee that required sequencing is followed. It’s the most effective approach because it eliminates the possibility of skipping verification, regardless of LLM behavior."
  },
  {
    "id": 215,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 1,
    "type": "single",
    "question": "Customer satisfaction on complex billing disputes and multi-order returns is 15% lower than on simple cases, even when the resolution is correct. Replies sometimes omit the policy basis, the timeline or the next steps, and the missing element varies case by case. You have already added few-shot examples of complete explanations; omissions fell but persist on unusual case combinations. You want to catch the remaining gaps without adding human oversight. What is most effective?",
    "options": [
      "Have a separate Claude instance, without the agent's reasoning context, check each draft against a checklist of policy basis, timeline and next steps.",
      "Have the agent re-read its own draft in the same conversation and confirm it covers the policy basis, timeline and next steps before sending.",
      "Ask the customer 'Does this fully resolve your issue?' before closing, so they can request any missing details themselves.",
      "Route complex cases to a larger model, selected by a complexity score based on the number of orders and issues involved."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "An independent review instance does not carry the generator's reasoning context, so it is more likely to notice what a draft leaves out, and an explicit checklist makes that check concrete for every case. Option {B} is self-review in the same session: the agent retains its own reasoning and tends to confirm its earlier decisions rather than question them. Option {C} pushes gap detection onto the customer after an incomplete reply has already been sent. Option {D} changes the model without addressing the cause; the resolutions are already correct and the problem is inconsistent completeness."
  },
  {
    "id": 216,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "single",
    "question": "Production metrics show your agent averages 4+ API loops per resolution. Analysis reveals Claude often requests `get_customer` and `lookup_order` in separate sequential turns even when both are needed initially. What is the most effective way to reduce the number of loops?",
    "options": [
      "Implement speculative execution that automatically calls likely-needed tools in parallel with any requested tool and returns all results regardless of what was requested.",
      "Increase `max_tokens` to give Claude more room to plan and naturally combine tool requests.",
      "Create composite tools like `get_customer_with_orders` that bundle common lookup combinations into single calls.",
      "Instruct Claude in the prompt to bundle tool requests into one turn and return all results together before the next API call."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Prompting Claude to bundle related tool requests into a single turn leverages its native ability to request multiple tools at once. It directly fixes the sequential-call pattern with minimal architectural change."
  },
  {
    "id": 217,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show the agent often calls `get_customer` when users ask about orders (e.g., “check my order #12345”) instead of calling `lookup_order`. Both tools have minimal descriptions (“Gets customer information” / “Gets order details”) and accept similar-looking identifier formats. What is the most effective first step to improve tool selection reliability?",
    "options": [
      "Implement a routing layer that analyzes user input before each turn and preselects the correct tool based on detected keywords and ID patterns.",
      "Combine both tools into a single `lookup_entity` that accepts any identifier and internally decides which backend to query.",
      "Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5–8 examples routing order-related queries to `lookup_order`.",
      "Expand each tool’s description to include input formats, example queries, edge cases, and boundaries explaining when to use it versus similar tools."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Expanding tool descriptions with input formats, example queries, edge cases, and clear boundaries directly fixes the root cause—minimal descriptions that don’t give the LLM enough information to distinguish similar tools. It’s a low-effort, high-impact first step that improves the primary mechanism the LLM uses for tool selection."
  },
  {
    "id": 218,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "After a 40-minute cooking session, the conversation reaches 78,000 tokens. History includes allergies, recipe scaling, clarified cooking terms, and general discussion. You must reduce tokens while preserving important information.\n\nWhat approach best balances preservation with token reduction?",
    "options": [
      "Summarize the entire conversation history.",
      "Keep only the most recent 20,000 tokens.",
      "Extract critical structured data (allergies, quantities, preferences), summarize general discussion, and keep recent exchanges verbatim.",
      "Store the full conversation externally and retrieve relevant parts via semantic search."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The hybrid approach preserves the highest-value information at the lowest cost. Critical facts like allergies and recipe quantities are extracted into a compact structured block (preventing the precision loss that occurs during summarization), general discussion is summarized, and recent exchanges are kept verbatim for conversational coherence. Options {A} and {B} risk losing critical dietary information; {D} is architectural overkill for a single cooking session."
  },
  {
    "id": 220,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "A customer support agent is handling a complex billing dispute that spans 20+ turns. A customer mentioned early in the conversation that they were charged $847.50 on March 3rd for a service they cancelled on February 28th. Midway through the conversation, the agent references the charge as \"the overcharge from last month\" without the specific amount. The customer disputes the agent's understanding of the case. What context management technique would prevent this?",
    "options": [
      "Use `/compact` at the start of each conversation to summarize prior turns into a shorter representation.",
      "Extract transactional facts (amounts, dates, order numbers, statuses) into a persistent \"case facts\" block that is included at the beginning of every subsequent prompt in the conversation.",
      "Increase the model's context window by switching to a larger tier to retain the full conversation without summarization.",
      "Instruct the agent to re-read the full conversation history before each response."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Extracting precise transactional facts into a persistent \"case facts\" block ensures that specific numerical values, dates, and customer-stated details are explicitly available in every prompt turn rather than buried in growing conversation history. Progressive summarization risks condensing these details into vague references like \"overcharge from last month.\" Option {A}'s compaction is useful for context length management but can lose precision on transactional facts. Option {C} does not prevent progressive summarization and is not a reliable solution. Option {D} is not practical for long conversations and still does not prevent facts from being lost as context grows."
  },
  {
    "id": 222,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer opens a support chat saying \"I'd like to speak to a human please. I've been dealing with this billing issue for three weeks and I'm frustrated.\" The agent has already identified this as a standard billing adjustment that it can resolve in 2 steps using its available tools. Your agent responds by saying \"I can help with that right away, let me pull up your account.\" and proceeds to investigate. The customer repeats their request for a human. What is wrong with this behavior and what should be corrected?",
    "options": [
      "The agent should honor an explicit customer request for a human agent immediately on first request, without attempting investigation first.",
      "The agent should detect negative sentiment and escalate once the frustration score exceeds a defined threshold.",
      "The agent should complete its investigation, present the proposed solution, and escalate only if the customer still insists afterward.",
      "The agent should apologize for the wait, then proceed with automated resolution since the case is within its capability."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a customer explicitly requests a human agent, that request must be honored immediately regardless of whether the agent believes it can resolve the issue. Proceeding with investigation after a clear escalation request violates the design principle documented in Task 5.2. Option {B} introduces sentiment scoring as a proxy, but the customer has already expressed an explicit preference. Sentiment analysis is irrelevant here. Option {C} delays honoring the request while investigation proceeds, which further frustrates the customer. Option {D} is the agent's current incorrect behavior: capability is not the deciding factor when a customer has made an explicit request."
  },
  {
    "id": 223,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "Your web search subagent encounters a timeout while fetching results for a competitor analysis. The engineering team implements a change so the subagent catches the timeout internally and returns an empty result set with `status: \"success\"` and `results: []`. The coordinator receives this and the synthesis agent produces a report that is missing the competitive section entirely, with no indication anything went wrong. What is the problem with this approach?",
    "options": [
      "Silently returning an empty success result prevents the coordinator from making any recovery decision and allows incomplete work to pass as complete output.",
      "The synthesis agent should be responsible for detecting empty sections and re-triggering the search subagent directly.",
      "The coordinator should always validate that each subagent returned non-empty results before proceeding to synthesis.",
      "The timeout threshold should be increased so that the subagent does not time out before returning real results."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Silently suppressing errors by returning empty results as success is an explicitly documented anti-pattern. It removes the coordinator's ability to recover, retry, or annotate output with coverage gaps. Option {B} incorrectly shifts the recovery responsibility to the synthesis agent, which lacks the tools and context to re-run searches. Option {C} adds coordinator-level validation as a safeguard, but it does not address the root cause: the subagent is misrepresenting failure as success. Option {D} addresses the symptom (timeout threshold) rather than the error propagation design flaw."
  },
  {
    "id": 225,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 4,
    "type": "single",
    "question": "Your agent is running a two-phase investigation of a large codebase. In phase one (about 45 minutes) it traced call chains and found that the authentication module uses a custom token-signing implementation. In phase two you spawn subagents to look for vulnerabilities, and their analysis describes authentication as 'standard JWT handling'. What change most effectively carries the phase-one findings into phase two?",
    "options": [
      "At the end of phase one, have the agent write a structured summary of key findings and inject it into each phase-two subagent's initial prompt.",
      "Increase max_tokens for the phase-two subagents so they can hold more of the phase-one conversation while they analyze the code.",
      "Add a line to the phase-two prompts telling the subagents to rely on earlier findings rather than general knowledge of common patterns.",
      "Have each phase-two subagent re-explore the whole codebase from scratch so its conclusions do not depend on any phase-one context."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Subagents do not inherit the parent's conversation, so phase-one discoveries reach them only if they are passed explicitly; summarizing key findings at the phase boundary and injecting the summary into each subagent's initial context preserves specifics such as the custom token signing. Option {B} misunderstands max_tokens, which limits output length and passes no context. Option {C} tells the subagents to rely on findings they were never given. Option {D} throws away the phase-one work, repeats a long exploration and risks the same context degradation."
  },
  {
    "id": 227,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline will send high-confidence extractions straight through and route low-confidence ones to human review. A developer proposes using the field-level confidence scores the model outputs, with a fixed threshold of 0.8, as the routing rule. What is the critical flaw in this proposal?",
    "options": [
      "Confidence fields cannot be part of a tool_use extraction schema, so the structured output would have to be dropped to get them.",
      "The raw scores are uncalibrated; the threshold must be set by comparing scores with actual correctness on a labeled validation set.",
      "Confidence should be scored once per document rather than per field, because field-level scores are too noisy to route on.",
      "Threshold routing is unnecessary; stratified random sampling of all extractions should replace confidence-based routing entirely."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Model-stated confidence has no known relationship to accuracy until it is calibrated, and only a labeled validation set shows which score corresponds to acceptable accuracy, so a fixed 0.8 is arbitrary. Option {A} is false: a confidence field can be added to an extraction schema like any other field. Option {C} inverts good practice; field-level scores let reviewers focus on the specific uncertain fields. Option {D} confuses roles: stratified sampling measures error rates among high-confidence extractions and surfaces novel error patterns, complementing calibrated routing rather than replacing it."
  },
  {
    "id": 235,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "How should a well-designed agentic system handle a tool that returns an error?",
    "options": [
      "Log the error externally, replace the failed tool_result with a neutral placeholder value, and let the agentic loop continue without surfacing the failure to Claude",
      "Include the error in the tool_result (with isError: true), allow Claude to reason about the failure, and decide whether to retry, try an alternative approach, or escalate to the user",
      "Raise a fatal exception that terminates the current agentic pipeline, record the full tool call trace to your observability platform, and restart from scratch",
      "Return a successful tool_result with the error details encoded inside the content field, preventing Claude from detecting the failure and altering its intended plan"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Tool errors should be returned to Claude as tool_result blocks with isError: true and an error description. Claude can then reason about the failure — retrying if transient, trying an alternative approach, or asking the user for guidance. Silently hiding errors leads to compounding mistakes."
  },
  {
    "id": 236,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": null,
    "type": "single",
    "question": "Before starting a long agentic task, what is the recommended approach to handling potential ambiguities?",
    "options": [
      "Proceed with reasonable assumptions and document them for the user to review after the task has fully completed",
      "Use a short parallel test run to surface likely ambiguities before committing resources to the full task execution",
      "Break the task into incremental checkpoints and resolve any ambiguities encountered at the start of each new phase",
      "Identify and clarify ambiguities upfront before beginning, rather than interrupting mid-task or having to restart"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "If given the opportunity to interact with a person before undertaking a long agentic task, Claude should identify and clarify any ambiguities upfront. Interruptions mid-task can be more disruptive than a brief clarification at the start, and restarting a partially completed task wastes effort."
  },
  {
    "id": 242,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "What is 'tool call chaining' in an agentic loop?",
    "options": [
      "Claude invoking multiple tools simultaneously and merging their combined outputs into a single aggregated result at the end of the agentic loop",
      "A predefined sequence of tools configured in the system prompt that Claude executes in fixed order regardless of each step's intermediate output",
      "Claude using the output of one tool call as the input to a subsequent tool call, building up complex results through a series of tool invocations",
      "Repeating the same tool call with incrementally modified parameters across iterations until a desired stopping condition or result threshold is reached"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Tool call chaining is when Claude uses the result from one tool to inform the next tool call. For example: search for a file → read its contents → analyze and extract a value → use that value in a database query. This enables complex multi-step workflows."
  },
  {
    "id": 244,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "Which API response field indicates what caused Claude to stop generating?",
    "options": [
      "finish_reason",
      "stop_reason",
      "halt_reason",
      "completion_cause"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The stop_reason field in the Anthropic API response indicates why Claude stopped: 'end_turn' (natural completion), 'tool_use' (waiting for tool result), 'max_tokens' (hit token limit), or 'stop_sequence' (hit a stop sequence)."
  },
  {
    "id": 246,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "Which of these best describes the difference between 'tool_use' and 'end_turn' stop reasons in the Anthropic API?",
    "options": [
      "tool_use indicates the function was already invoked and results are ready for the model; end_turn signals the model is now awaiting the next user message",
      "tool_use means the model reached the max_tokens limit while generating a tool call; end_turn means the response completed within the configured token budget",
      "tool_use is returned when streaming mode yields a partial response chunk; end_turn is set only after the complete non-streamed response has been fully delivered",
      "tool_use means Claude wants to call a tool and is waiting for a result; end_turn means Claude has finished its response"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "When stop_reason is 'tool_use', Claude has generated a tool_use content block and is pausing, waiting for the tool result to be fed back. When stop_reason is 'end_turn', Claude has completed its response naturally with no pending tool calls."
  },
  {
    "id": 247,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "In an agentic pipeline, how should tool results be returned to Claude after a tool call?",
    "options": [
      "As a user message with a tool_result content block whose tool_use_id matches the request",
      "As a follow-up assistant message containing a tool_response block that references the original tool_use_id",
      "Appended to the existing system prompt as a structured JSON object keyed by the tool's unique call identifier",
      "Via a dedicated POST request to the tool results endpoint, supplying the session token and the matching tool_use_id"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "After Claude emits a tool_use block (with an id), you run the tool and return a user message containing a content block of type 'tool_result' with the matching tool_use_id and the result. Claude then continues generating with this result in context."
  },
  {
    "id": 248,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "What happens if Claude calls two tools in parallel in a single response turn?",
    "options": [
      "Claude emits multiple tool_use blocks; you should execute them sequentially, returning each result in its own separate user message turn",
      "Claude emits a single tool_use block containing multiple encoded tool invocations, which you execute in one combined API call and return as a unified result",
      "Claude emits multiple tool_use blocks; you should execute the first, return its result, then wait for Claude's next response before executing the remaining calls",
      "Claude emits multiple tool_use blocks; you should execute them in parallel and return all results in the next user message"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Claude can emit multiple tool_use content blocks in one turn (parallel tool calling). You should execute them concurrently for efficiency and return all tool_result blocks in a single user message, each with the matching tool_use_id."
  },
  {
    "id": 249,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": null,
    "type": "single",
    "question": "Which API parameter allows you to force Claude to use a specific tool rather than letting it decide?",
    "options": [
      "tool_choice: { type: 'function', name: '<tool_name>' }",
      "tool_choice: { type: 'forced', tool: '<tool_name>' }",
      "required_tool: { name: '<tool_name>', enforce: true }",
      "tool_choice: { type: 'tool', name: '<tool_name>' }"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Setting tool_choice to { type: 'tool', name: 'tool_name' } forces Claude to call that specific tool. Setting it to { type: 'any' } forces Claude to use at least one tool. The default { type: 'auto' } lets Claude decide whether and which tool to use."
  },
  {
    "id": 250,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": null,
    "type": "single",
    "question": "When multiple Claude agents communicate in a pipeline, what format is recommended for passing structured data between them?",
    "options": [
      "JSON or XML in tool results and tool inputs, since these provide unambiguous structure that agents can reliably parse",
      "Markdown tables with consistent headers, since this format is natively understood by language models and straightforward for agents to generate and parse reliably",
      "Plain natural language with explicit field labeling, since agents can parse flexible prose descriptions more robustly than rigid, schema-constrained structured data formats",
      "YAML front-matter blocks prepended to each message, since this format is human-readable, well-supported by parsing libraries, and familiar to most developers"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Structured formats like JSON or XML are recommended for agent-to-agent data transfer. They provide unambiguous, parseable structure, match Claude's training on tool use schemas, and are less susceptible to misinterpretation than natural language descriptions of structured data."
  },
  {
    "id": 253,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": null,
    "type": "single",
    "question": "What are the three primitive types that MCP servers can expose?",
    "options": [
      "Tools, Resources, Prompts",
      "Actions, Memory, Context",
      "Functions, Endpoints, Templates",
      "Handlers, Schemas, Metadata"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "MCP servers expose three primitives: Tools (callable functions like execute_query, search_web), Resources (data sources like files, database records, API responses — URI-addressable), and Prompts (reusable, parameterized prompt templates). Clients may support some or all primitives."
  },
  {
    "id": 254,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "You are defining a custom tool in the `tools` array of a Messages API request. Which statement about the tool definition is accurate?",
    "options": [
      "`name` and `input_schema` are required; `description` is optional but is the main information Claude uses to decide when to call the tool.",
      "`name`, `description` and `input_schema` are all required; a request that includes a tool without a description is rejected.",
      "`name` and `description` are required; `input_schema` is optional because Claude infers the parameters from the description text.",
      "Only `name` is required; Claude selects tools by name alone, so the description and schema serve only as developer documentation."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Every tool definition needs a name and an input_schema (the JSON Schema for its parameters); description is optional in the API but strongly recommended, because the description is the primary signal Claude uses to choose between tools. Option {B} overstates the requirement: the API accepts a tool without a description, although selection then becomes unreliable. Option {C} is wrong because input_schema is required and defines the arguments Claude must supply. Option {D} ignores that descriptions, not names alone, drive reliable tool selection."
  },
  {
    "id": 255,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "What is the most important field to optimize in a tool definition to help Claude use the tool correctly?",
    "options": [
      "The description (tells Claude what the tool does, when to use it, and what it returns)",
      "The name field (provides Claude with a unique identifier, directly determining which tool gets selected for a task)",
      "The required array (explicitly marks mandatory inputs, preventing Claude from calling the tool without essential parameter values)",
      "The input_schema (defines parameter structure and validation rules, giving Claude precise expectations about what each argument should contain)"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The description is the most important field. Claude uses it to understand what the tool does, when to invoke it vs. other tools, what format inputs should take, and what to expect in return. A poor description leads to incorrect tool selection or misuse. The description should be specific, accurate, and cover edge cases."
  },
  {
    "id": 260,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "What happens when Claude decides to use a tool — what does it include in its response?",
    "options": [
      "A tool_call content block containing the function name, parameter schema, and argument values serialized as a structured object",
      "A tool_use content block containing the tool name, a unique id, and the input (arguments) as a JSON object",
      "A structured API message with the tool endpoint URL, authorization token, and encoded request parameters as a JSON body",
      "A use_tool content block containing the tool name, a session token, and the expected return type as metadata"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When Claude decides to call a tool, it emits a content block of type 'tool_use' containing: id (unique identifier for this call), name (tool name), and input (a JSON object matching the tool's input_schema). The stop_reason is 'tool_use', signaling you should execute the tool and return results."
  },
  {
    "id": 262,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": null,
    "type": "single",
    "question": "What is the difference between an MCP 'tool' and an MCP 'resource'?",
    "options": [
      "Tools are client-side functions that run in the application process; resources are server-side handlers that execute within the MCP host runtime environment",
      "Tools are defined per-request in the API body; resources are registered once in the MCP server manifest and cached across all subsequent client connections",
      "Tools operate on structured JSON inputs and return typed output objects; resources accept URL query parameters and always return raw unformatted text content",
      "Tools are actions/functions that Claude invokes (with potential side effects); resources are data sources that provide read-only content addressable by URI"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Tools are model-controlled functions that perform actions (search, execute queries, send messages) — they can have side effects. Resources are application-controlled data sources (files, documents, API responses) identified by URI that provide content for reading. Claude can request resources; the client/host controls when to expose them."
  },
  {
    "id": 265,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": null,
    "type": "single",
    "question": "What tool_choice value forces Claude to respond in natural language without using any tools, even if tools are available?",
    "options": [
      "Set tool_choice: { type: 'auto' } and pass an empty tools array — Claude automatically falls back to natural language output when the available tools list is empty",
      "Remove the tools array entirely — or use tool_choice: { type: 'none' }",
      "Use tool_choice: { type: 'text' } — this value explicitly instructs Claude to produce a natural language response without attempting any tool invocations during the turn",
      "Pass tool_choice: { type: 'disabled' } — this flag globally suppresses all tool-calling behavior for the request and forces Claude to respond with plain text only"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "To prevent tool use entirely, either remove the tools array from the request or set tool_choice: { type: 'none' }. This is useful when you want Claude to synthesize an answer from prior tool results without making additional tool calls."
  },
  {
    "id": 267,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "When multiple tools have overlapping capabilities, what should tool descriptions include to help Claude choose correctly?",
    "options": [
      "Explicit capability flags listing supported data types, input formats, and output schemas so Claude can filter overlapping tools using structured metadata rather than comparing prose descriptions",
      "Clear differentiation of use cases — when to use THIS tool vs. alternatives, what makes it unique, specific scenarios it's designed for",
      "Numeric priority scores that resolve conflicts when multiple tools match an incoming request — Claude applies these weights to select the highest-ranked tool from a set of overlapping candidates",
      "Shared namespace prefixes that group related tools into named categories — Claude narrows the candidate set by matching category prefixes before reading individual tool descriptions for disambiguation"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When tools overlap, descriptions must clearly differentiate: 'Use this tool for X scenario, not for Y (use tool_B instead).' Claude relies entirely on descriptions to choose between tools. Vague or similar descriptions lead to incorrect tool selection."
  },
  {
    "id": 274,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": null,
    "type": "single",
    "question": "When building an MCP server, what is the recommended way to handle authentication credentials needed by your tools (e.g., API keys)?",
    "options": [
      "Store them as environment variables that the MCP server reads at startup, never exposing them in tool definitions or results",
      "Inject them at runtime as part of the MCP server's configuration object passed during the initialize handshake, keeping them separate from individual tool schema definitions",
      "Store them in the MCP server's tool description fields using a structured secrets format that Claude recognizes and automatically redacts from logs and API responses",
      "Declare them in the MCP server manifest file under a dedicated credentials block, which the host application reads and securely forwards to the server at connection time"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Credentials should be environment variables or config files read by the MCP server at startup — never passed as tool parameters (Claude would see them) or returned in tool results. MCP servers run with the user's permissions, so the server can access credentials in the environment without exposing them to the LLM."
  },
  {
    "id": 277,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "What hook type runs before Claude executes a tool call, and what can it do?",
    "options": [
      "PostToolUse — it can block the tool call entirely (by exiting with code 2), modify behavior, or allow it to proceed, but only fires after the tool has already executed",
      "Stop — it runs synchronously before each tool call, can inspect the pending operation, and prevents execution by exiting with code 2",
      "PreToolUse — it can block the tool call entirely (by exiting with code 2), modify behavior, or allow it to proceed",
      "Notification — it fires synchronously before each tool call, sends alerts about the pending operation, and halts execution by returning a non-zero exit code"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "PreToolUse hooks run before each tool execution. If the hook exits with code 2, the tool call is blocked and Claude sees a rejection message. Exit code 0 allows the tool to proceed. This enables custom permission checks, audit logging, confirmation prompts, or input validation before tools run."
  },
  {
    "id": 278,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 2,
    "type": "single",
    "question": "Your team wants Claude Code to read and update Jira tickets during development, and a well-maintained community MCP server for Jira already exists. Separately, your team has an internal release-approval workflow that no public server supports. What is the best approach?",
    "options": [
      "Configure the community Jira server in the project's .mcp.json, and build a custom MCP server only for the internal release-approval workflow.",
      "Build one custom MCP server that wraps both the Jira REST API and the release workflow, so all team tooling is maintained in one place.",
      "Skip MCP for Jira and add CLAUDE.md instructions telling Claude to call the Jira REST API with curl through the Bash tool when needed.",
      "Configure the community Jira server in each developer's ~/.claude.json, and describe the release workflow in CLAUDE.md for Claude to follow."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Existing community MCP servers are the better choice for standard integrations such as Jira, with custom servers reserved for team-specific workflows, and putting shared servers in the project-scoped .mcp.json gives every developer the same tooling through version control. Option {B} rebuilds and maintains an integration that already exists. Option {C} replaces a structured tool interface with ad hoc shell calls driven by instructions. Option {D} puts shared team tooling at user scope, where it is not shared through the repository, and leaves the internal workflow without a proper tool."
  },
  {
    "id": 279,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "A developer's ~/.claude/settings.json sets a preferred `model`, but your repository's committed .claude/settings.json sets a different `model` for the team. When the developer runs Claude Code in this repository, which value applies, and how can they override it for this repository without affecting teammates?",
    "options": [
      "The project value applies, since project settings outrank user settings; a personal override goes in the uncommitted .claude/settings.local.json.",
      "The user value applies, because personal settings always take precedence over shared team defaults, so the developer needs no further change.",
      "The project value applies; to override it, the developer adds their preferred model to ~/.claude/CLAUDE.md as a personal instruction for Claude.",
      "Whichever settings file was modified most recently applies, so the developer can re-save ~/.claude/settings.json to make their value win."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Claude Code applies settings by scope, and shared project settings override user settings; the project-local file .claude/settings.local.json, which is kept out of version control, overrides the shared project file for that one developer. Option {B} reverses the precedence. Option {C} confuses CLAUDE.md, which supplies instructions as context, with settings that configure Claude Code itself. Option {D} invents a timestamp rule; precedence comes from scope, not from edit time."
  },
  {
    "id": 281,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "What is the PostToolUse hook's primary use case vs. the PreToolUse hook?",
    "options": [
      "PreToolUse fires once at session start before any tools are initialized; PostToolUse fires at session end after all tool calls complete — both are session-lifecycle hooks, not per-invocation hooks",
      "PostToolUse fires synchronously before Claude receives the tool result and can transform what Claude sees; PreToolUse fires after Claude selects a tool but cannot influence which tool runs",
      "PreToolUse handles only write operations like Edit, Write, and Bash; PostToolUse handles only read operations like Read and Glob — each hook type is scoped to its operation category",
      "PreToolUse validates/blocks tool calls before execution; PostToolUse processes results after execution — e.g., auto-formatting files after edits, logging results, triggering downstream actions based on what the tool returned"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "PreToolUse: runs before the tool, can block or allow the call. PostToolUse: runs after the tool completes, receives the result, useful for: auto-formatting files after Write/Edit tool calls, running tests after code changes, logging all tool outputs, or triggering downstream actions based on what happened."
  },
  {
    "id": 282,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": null,
    "type": "single",
    "question": "What does the /init command do in Claude Code?",
    "options": [
      "Initialize a new git repository for the project — Claude creates a .gitignore, README.md, and sets up the default branch with an initial commit",
      "Configure the default MCP servers for the project — Claude scans available servers and registers them in .claude/settings.json with recommended permission patterns",
      "Generate an initial CLAUDE.md file for the current project — Claude analyzes the codebase and creates a starter memory file with architecture notes, conventions, and commands",
      "Set up Claude Code IDE extensions and keybindings — Claude installs recommended plugins and creates a starter settings file with default editor preferences"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "/init analyzes your project (reading key files, understanding the structure) and generates a CLAUDE.md file with: project overview, key files/directories, build/test commands, coding conventions, and other useful context. It's a quick way to create a baseline CLAUDE.md for new projects."
  },
  {
    "id": 283,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent has the built-in Read, Grep and Glob tools plus an MCP server exposing `search_code_index`, which queries a semantic index of symbol definitions, cross-repository references and call graphs. Logs show the agent almost always uses Grep instead, even for questions like 'which services call this API', which Grep cannot answer across repositories. The MCP tool's description reads 'Searches code.' What is the most effective first fix?",
    "options": [
      "Expand the MCP tool's description to explain what it indexes, what it returns, and which questions it answers that text search cannot.",
      "Remove Grep from the agent's tool set so the MCP search tool is the only search option left whenever the agent needs to find code.",
      "Rename the MCP tool to `grep_plus` so the agent associates it with the familiar search behavior it already prefers to use.",
      "Move the MCP server from the project's .mcp.json to ~/.claude.json so its tools are loaded ahead of the built-in tools."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Agents choose tools mainly from their descriptions, and a one-line description gives the agent no reason to prefer the more capable MCP tool, so describing its capabilities and outputs in detail is the direct fix. Option {B} removes a tool that is still the right choice for plain content search within a repository. Option {C} changes the name but still tells the agent nothing about what the tool can do. Option {D} misunderstands MCP integration: tools from all configured servers are discovered at connection time and are available together, and the configuration scope controls who shares a server, not tool priority."
  },
  {
    "id": 287,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "When building a multi-turn conversation with tool use, how should tool results be included in the conversation history for subsequent turns?",
    "options": [
      "Tool results are submitted as a separate tool_results parameter in the next API request — they are not embedded inside the messages array but processed as a first-class input alongside the conversation history",
      "Tool results must be formatted as assistant-role messages in the messages array — placing them in user messages causes a validation error since tool_result blocks are only valid in the assistant turn",
      "Each tool result must be included in the messages array as a user message containing tool_result content blocks — when you continue the conversation, the full history including all tool calls and results must be resent since the API is stateless",
      "The API automatically retrieves tool results from your registered tool endpoints between turns — you only need to resend the original tool_use block identifier and the platform handles result injection before generation"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "With the stateless API, you must maintain the full message history including all tool call/result pairs. Pattern: send messages → receive tool_use → execute tool → append [assistant message with tool_use] + [user message with tool_result] to history → send full history → receive next response. All state lives in the messages array you maintain."
  },
  {
    "id": 290,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": null,
    "type": "single",
    "question": "What is the primary purpose of a CLAUDE.md file?",
    "options": [
      "Define the available tools and functions that Claude Code can invoke, including their schemas, descriptions, and permission levels configured for the current project workspace",
      "Store encrypted conversation history and session data for Claude Code, enabling resumption of prior work contexts and maintaining audit trails across development sessions",
      "Provide persistent context and instructions to Claude Code — project conventions, architecture notes, important commands, and team guidelines that persist across sessions",
      "Configure Claude's runtime API parameters — model selection, temperature, token limits, and output format — applied globally to all interactions in the current project"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "CLAUDE.md files give Claude Code persistent, project-specific context that would otherwise need to be repeated in every session. They're automatically loaded on startup and can contain: architecture overviews, coding conventions, build commands, testing workflows, and any other guidance relevant to the project."
  },
  {
    "id": 291,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": null,
    "type": "single",
    "question": "Which locations does Claude Code automatically load CLAUDE.md files from?",
    "options": [
      "~/.claude/CLAUDE.md (global) and the project root CLAUDE.md only — parent directory files and subdirectory CLAUDE.md files are not automatically loaded unless explicitly referenced in project settings",
      "~/.claude/CLAUDE.md (global), the project root CLAUDE.md, and CLAUDE.md files in any parent directories up to the filesystem root, plus subdirectory CLAUDE.md files when working in that directory",
      "The current working directory's CLAUDE.md, plus any additional file paths listed in the imports section of the settings.json configuration file for that Claude Code project",
      "Only the project root CLAUDE.md and ~/.claude/CLAUDE.md (global) are loaded automatically; subdirectory CLAUDE.md files are only read when Claude is explicitly directed to that directory"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Claude Code loads CLAUDE.md from multiple locations: ~/.claude/CLAUDE.md (global user instructions), the current project root, parent directories, and subdirectory CLAUDE.md files when Claude accesses files in that subdirectory. This creates a layered context system for global → project → module-level instructions."
  },
  {
    "id": 292,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your team wants every developer to get the same Claude Code permission rules (for example, allowing `npm test` to run without a prompt) automatically when they clone the repository. Where should these rules be defined?",
    "options": [
      "In ~/.claude/settings.json on each developer's machine",
      "In .claude/settings.json in the repository, committed to version control",
      "In .claude/settings.local.json in the repository",
      "In the root CLAUDE.md as an instruction that tests may run freely"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The shared project settings file .claude/settings.json is checked into the repository, so its permission rules reach every developer on clone. Option {A} is user-level configuration that each person would have to set up and is not shared through version control. Option {C} is the personal project-local file, which is not committed. Option {D} puts the rule in CLAUDE.md, which provides instructions as context but does not configure the permission system."
  },
  {
    "id": 293,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "What are Claude Code hooks and when do they execute?",
    "options": [
      "JavaScript callback functions that extend Claude Code by intercepting API requests and responses, configured in settings.json with optional filtering by tool name or output type",
      "Webhook endpoints that Claude Code calls at defined points to sync project state, receive external notifications, and trigger automated actions in CI/CD pipelines or build systems",
      "Scheduled background tasks that execute periodically while Claude Code is active, running shell commands on a cron-like timer to keep the project environment current and consistent",
      "Shell commands that run at specific lifecycle events: PreToolUse (before a tool runs), PostToolUse (after a tool runs), Stop (when Claude finishes), and Notification (on alerts)"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Hooks are user-defined shell commands that Claude Code executes at lifecycle events. PreToolUse runs before a tool call (can block/modify it), PostToolUse runs after (can process results), Stop runs when Claude's turn ends, and Notification runs on alert conditions. They enable custom automation like linting after file edits or logging all tool calls."
  },
  {
    "id": 294,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "In Claude Code, how does a hook script receive data about the tool being invoked?",
    "options": [
      "Via environment variables — Claude Code sets CLAUDE_TOOL_NAME, CLAUDE_TOOL_INPUT, and CLAUDE_TOOL_RESULT before executing the hook script",
      "Via stdin as a JSON object — Claude Code pipes a payload containing tool_name, tool_input, hook_event_name, and session metadata to the hook's stdin",
      "Via command-line arguments — the tool name is passed as $1 and the JSON-encoded input as $2 when Claude Code executes the hook script",
      "Via a temporary JSON file — Claude Code writes the event payload to a known temp path and sets CLAUDE_HOOK_FILE to the file path for the hook to read"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Claude Code delivers hook data via stdin as JSON — not environment variables. The payload includes hook_event_name, tool_name, tool_input (the tool's arguments), session_id, cwd, and transcript_path. A typical hook reads it with: INPUT=$(cat); TOOL=$(echo \"$INPUT\" | jq -r '.tool_name'). There are no CLAUDE_TOOL_NAME or CLAUDE_TOOL_INPUT environment variables."
  },
  {
    "id": 295,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": null,
    "type": "single",
    "question": "What is the /memory command in Claude Code used for?",
    "options": [
      "Display Claude's in-session working memory — recent tool calls, file reads, and context accumulated since the current conversation started",
      "Clear the conversation history and reset Claude's context window, freeing token space for new tasks without ending the current session",
      "Show token usage statistics for the current session — including context window utilization, cache hit rates, and estimated API cost",
      "View and edit Claude's persistent memory files (CLAUDE.md files) — adding, modifying, or removing persistent instructions and facts"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "/memory opens an interface for managing Claude Code's memory — the CLAUDE.md files that persist across sessions. You can view, add, edit, or remove persistent facts, preferences, and instructions. Changes take effect in subsequent turns or sessions."
  },
  {
    "id": 296,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": null,
    "type": "single",
    "question": "What does the Claude Code permission system's 'allow' rule control?",
    "options": [
      "Which file paths Claude Code can read and write without asking for confirmation — specified as glob patterns in settings.json under 'permissions.allow'",
      "Which shell commands Claude Code can execute with elevated privileges — specified as command patterns in settings.json under 'permissions.allow'",
      "Which tool invocations Claude Code is permitted to execute without prompting the user — specified as tool patterns in settings.json under 'permissions.allow'",
      "Which network endpoints Claude Code tools are permitted to contact — specified as URL patterns in settings.json under 'permissions.allow'"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The permissions.allow array in settings.json lists tool patterns that Claude Code can execute without asking for user confirmation. Patterns can be exact tool names ('Bash') or glob patterns ('Bash(git *)' to allow all git commands). This reduces permission prompts for trusted operations."
  },
  {
    "id": 297,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": null,
    "type": "single",
    "question": "What is the purpose of the /compact command in Claude Code?",
    "options": [
      "Clear the conversation history entirely — removing all prior turns to reset context to zero, useful when switching tasks or starting a completely fresh problem",
      "Archive large tool outputs from the current session — compressing verbose command results to reduce context size while keeping the full conversation turns visible",
      "Summarize and cache the current CLAUDE.md and open files — reducing their token footprint so more context space is available for ongoing conversation and tool results",
      "Compact the conversation history — summarizing earlier turns to reduce context size while preserving important information, allowing longer sessions without hitting context limits"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "/compact summarizes the conversation history to reduce token usage, enabling longer working sessions. Claude generates a summary of earlier turns, which replaces those turns in the context. Important decisions, code changes, and facts are preserved in the summary."
  },
  {
    "id": 298,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your CI job runs `claude -p \"Run the test suite and summarize failures\"`. The output repeatedly says Claude could not run the tests because permission to use Bash was not granted, and nobody is present to approve a prompt. What is the most appropriate fix?",
    "options": [
      "Pass `--allowedTools \"Bash(npm test)\"` so that specific command is pre-approved and runs without a permission prompt.",
      "Add a line to the project CLAUDE.md stating that Claude has permission to run the test suite whenever it runs in CI.",
      "Pass `--disallowedTools` listing every tool except Bash, so Bash is the only tool left and is used automatically.",
      "Add `--output-format json` so the permission request is returned as structured output that the pipeline can approve."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "--allowedTools lists tools or specific command patterns that execute without asking for permission, which is what an unattended -p run needs, and scoping it to the test command keeps other Bash use gated. Option {B} is an instruction in context and does not change the permission system. Option {C} removes other tools but does not pre-approve Bash, so the permission check still cannot be satisfied. Option {D} only changes how the final result is formatted."
  },
  {
    "id": 299,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": null,
    "type": "single",
    "question": "How do you resume a previous Claude Code conversation using the CLI?",
    "options": [
      "claude -c or --continue (resumes the most recent session in the current directory); claude -r or --resume [session-id] (opens a picker or resumes a specific session by ID)",
      "claude session list to find available session IDs, then claude session resume <session-id> to reload the desired previous conversation",
      "claude --restart (most recent session) or claude --replay <session-id> (specific session by ID, with full message replay from the conversation log)",
      "Set resume: true in settings.json to automatically reload the last session, or pass the session ID via the CLAUDE_SESSION_ID environment variable"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "--continue / -c continues the most recent conversation in the current directory. --resume / -r opens an interactive picker to select a session by name/ID, or accepts an optional session ID or search term directly. These are distinct flags: --continue always picks the most recent; --resume lets you choose any prior session."
  },
  {
    "id": 301,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "What is the purpose of a Stop hook in Claude Code?",
    "options": [
      "Run when the user manually stops Claude with Ctrl+C — useful for cleanup after interruptions or aborted tasks",
      "Run before each tool call — useful for validating commands, blocking dangerous operations, or logging tool usage",
      "Run after Claude's turn ends — useful for triggering notifications, running formatters, updating logs, or performing cleanup after Claude finishes responding",
      "Run when Claude exceeds the context window — useful for compacting history, archiving sessions, or warning the user"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Stop hooks execute when Claude's turn completes (stop_reason: end_turn). Common uses: sending a desktop notification that Claude finished, running a linter/formatter on changed files, logging session statistics, or triggering a CI build after Claude makes code changes."
  },
  {
    "id": 303,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "In a CI pipeline you run Claude Code non-interactively with `-p`. What does the `--output-format` flag control, and which value should you use when a later pipeline step must parse the result?",
    "options": [
      "Terminal rendering style ('plain', 'ansi' or 'markdown'); use 'plain' so color codes do not break the downstream parser.",
      "Response verbosity ('short', 'normal' or 'verbose'); use 'short' so the next step parses only the essential findings.",
      "How tool output is displayed ('inline', 'collapsed' or 'raw'); use 'raw' so the next step receives unformatted tool data.",
      "The print-mode output format ('text', 'json' or 'stream-json'); use 'json' to get a result object with response and session metadata."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "In print mode --output-format accepts text (the default), json and stream-json; json returns a single result object containing the response plus metadata such as the session ID and usage, which scripts can parse, and it can be combined with --json-schema to enforce the structure of the findings. Option {A}, Option {B} and Option {C} each describe behavior this flag does not control."
  },
  {
    "id": 304,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "How can you give Claude Code instructions that apply globally across all projects on your machine?",
    "options": [
      "Add a 'globalInstructions' field to ~/.claude/settings.json — Claude Code merges its contents into every project's system prompt at startup",
      "Place them in /etc/claude/CLAUDE.md — the machine-wide memory file that overrides any project-level CLAUDE.md files on the system",
      "Add them to ~/.claude/CLAUDE.md — the global user-level memory file that Claude Code loads for every session regardless of project",
      "Use the --global flag with the /memory command — this writes the instructions to a shared memory store loaded for every project session"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "~/.claude/CLAUDE.md is the global user-level context file loaded in every Claude Code session. Use it for personal preferences that apply everywhere: preferred code style, common workflow patterns, personal tools, or reminders about your development environment."
  },
  {
    "id": 305,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "In Claude Code, when does a `Notification` hook fire?",
    "options": [
      "When Claude finishes responding to a prompt, so you can be alerted that a long-running task has completed",
      "When a file in the project changes on disk, so external editors and file watchers can resynchronize",
      "When Claude Code sends a notification, such as needing permission to use a tool or waiting idle for input",
      "Before each tool call executes, so a script can inspect the tool input and block disallowed actions"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Notification hooks run when Claude Code emits a notification, for example when it needs the user's permission to use a tool or the prompt has been idle waiting for input, which makes them useful for desktop alerts. Option {A} describes the Stop hook, which fires when Claude finishes responding. Option {B} is not a Claude Code hook event. Option {D} describes PreToolUse, which can inspect and block tool calls before they run."
  },
  {
    "id": 307,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "In a Claude Code PreToolUse hook, what does the tool_input field in the stdin JSON payload contain?",
    "options": [
      "A JSON object of the tool's input parameters — e.g., for a Bash call it contains {\"command\": \"git push\"}, letting the hook inspect what Claude is about to execute",
      "A JSON string of the previous tool call's output — e.g., for a Bash call it contains the stdout from the last completed command in the conversation",
      "A JSON object of session metadata — e.g., conversation ID, permission mode, and the full list of tools available to the current Claude Code session",
      "A JSON object of the tool's schema definition — e.g., for a Bash call it describes the accepted input parameters, their types, and any validation constraints"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "In the stdin JSON payload, tool_input is an object containing the tool's arguments. For Bash: {\"command\": \"git push\"}. For Write: {\"file_path\": \"/etc/hosts\", \"content\": \"...\"}. The hook reads this via: INPUT=$(cat); TOOL_INPUT=$(echo \"$INPUT\" | jq '.tool_input'). This lets hooks inspect — and optionally block — exactly what Claude is about to do."
  },
  {
    "id": 309,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "What is the purpose of including 'build commands', 'test commands', and 'lint commands' in CLAUDE.md?",
    "options": [
      "They serve as startup scripts that Claude Code executes at session launch to verify the environment is properly configured before making any changes to the project's source files",
      "They inform Claude how to build, test, and validate the project — so Claude knows to run the correct commands rather than guessing, and can verify its changes work correctly",
      "They define the specific shell commands that Claude Code's permission system will whitelist — allowing Claude to invoke those commands automatically during a session without prompting the user",
      "They configure integration points with CI/CD pipelines, enabling Claude Code to trigger remote build and test workflows and receive live status feedback directly within the session"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Including build/test/lint commands in CLAUDE.md tells Claude how to work with your specific project toolchain. Without this, Claude might guess incorrectly (e.g., running 'npm test' when you use 'pytest'). With it, Claude can reliably build, run tests, and validate changes as part of its workflow."
  },
  {
    "id": 310,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": null,
    "type": "single",
    "question": "What format does a Claude Code hook definition use in settings.json?",
    "options": [
      "A JSON object with a 'handlers' key pointing to named functions exported from a Node.js script — each function receives the event payload and can return a modified result",
      "A flat array under the 'hooks' key where each entry has 'type' (PreToolUse/PostToolUse/Stop), an optional 'tools' filter array, and a 'command' string to execute",
      "A nested object under 'hooks' keyed by event type (e.g. PreToolUse), where each value is an array of {matcher, hooks:[{type,command}]} entries — event types are top-level keys, not values",
      "A flat array of shell command strings placed directly under each hook event key — hooks run in sequence and apply globally to all tool invocations without filtering"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The correct settings.json hooks structure is: {\"hooks\": {\"PreToolUse\": [{\"matcher\": \"Bash\", \"hooks\": [{\"type\": \"command\", \"command\": \"./audit.sh\"}]}]}}. Event types (PreToolUse, PostToolUse, Stop, Notification) are top-level keys under 'hooks'. Each entry has a 'matcher' regex to filter tools and a nested 'hooks' array with {type, command} objects. There is no flat array with a 'type' field."
  },
  {
    "id": 317,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": null,
    "type": "single",
    "question": "What is the correct way to structure nested/complex parameters in a tool's input_schema?",
    "options": [
      "Use JSON Schema 'definitions' with '$ref' references for reusable nested types, and 'tuple' validation for fixed-length lists — Claude's tool parser resolves all schema references before invoking the tool",
      "Define nested data using dot-notation parameter names such as 'address.city' in a flat schema — Claude automatically reconstructs the nested JSON structure from dotted key paths at invocation time",
      "Use JSON Schema object type with 'properties' for nested structures, and array type with 'items' for lists — standard JSON Schema nesting is fully supported",
      "Wrap nested parameters inside a JSON Schema 'allOf' combiner, and use 'prefixItems' for typed array elements — Claude requires schema composition keywords to correctly parse multi-level parameter inputs"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "JSON Schema's full nesting capability is supported: use type: 'object' with 'properties' for nested objects, type: 'array' with 'items' for lists, and required arrays to mark mandatory fields. This allows rich, structured tool parameters like { address: { street, city, zip } }."
  },
  {
    "id": 328,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": null,
    "type": "single",
    "question": "What is the recommended approach for formatting few-shot examples in prompts?",
    "options": [
      "Use plain prose descriptions of each example inline with your instructions, avoiding special formatting that might cause the model to treat the examples as directives rather than demonstrations to follow",
      "Use consistent, clear structure — wrap examples in XML tags like <example><input>...</input><output>...</output></example> to clearly separate them from instructions and from each other",
      "Place all examples inside triple-backtick code blocks with a custom language identifier, since Claude parses structured code fences more reliably than XML tags in most prompt contexts",
      "Put all examples in the system prompt using numbered markdown headers, and keep the human turn exclusively for the live task input so the model maintains clean separation between context and request"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples should be clearly delimited from instructions and from each other. XML tags provide unambiguous structure: <examples><example><input>...</input><output>...</output></example></examples>. This prevents Claude from treating example content as instructions and helps it understand the input-output pattern clearly."
  },
  {
    "id": 335,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": null,
    "type": "single",
    "question": "How should you handle the case where you want Claude to cite specific sources in its answer?",
    "options": [
      "Provide the source documents in the prompt, instruct Claude to quote or reference them specifically (e.g., 'cite the passage you're drawing from using [Document N] notation'), and verify citations since Claude can hallucinate sources it wasn't given",
      "Enable the citations parameter when making API requests, which activates Claude's built-in document parsing engine to automatically extract and attribute source passages — verify documents are submitted through the Files API rather than inline text, since the citation feature requires that specific upload method to function correctly",
      "Use structured <bibliography> XML tags to define a reference block in your prompt — Claude will automatically match its claims to the listed sources and insert inline citation markers, since structured markup activates more reliable cross-referencing behavior than plain-text source formatting in the prompt",
      "Request citations in your system prompt using a standard academic style guide format — Claude's training corpus includes extensive scholarly literature, enabling it to accurately reconstruct full bibliographic entries and locate precise page references for most academic and professional publications without needing source documents provided"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "For accurate citation: provide the actual source documents, instruct Claude to quote from them explicitly, and specify the citation format. Claude can hallucinate plausible-sounding but non-existent sources without grounding. The Anthropic API has a citations feature (for document-grounded responses) that helps structure this — but providing actual sources is the foundation."
  },
  {
    "id": 341,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "What is 'context stuffing' and why should you avoid it?",
    "options": [
      "Including excessive irrelevant context in prompts, believing more context always helps — this can dilute the key instructions, increase cost/latency, and actually reduce quality by burying important information in noise",
      "Repeating the same key instruction multiple times throughout a prompt to reinforce its priority — this causes Claude to over-index on repeated phrases and can produce redundant outputs that mirror the prompt's own structure",
      "Compressing large external documents into base64 or similar encodings to maximize what fits in the context window — this obscures content structure and prevents Claude from parsing or reasoning accurately over the encoded material",
      "Filling the context window entirely with few-shot examples before the actual task — while examples improve performance, using the full context budget for examples prevents Claude from processing the real user request effectively"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Context stuffing is adding irrelevant or marginally relevant content hoping more is always better. In reality: relevant, focused context improves quality; irrelevant context dilutes attention, increases cost, and can actually reduce performance. Be selective — include what Claude needs to complete the task, not everything potentially related."
  },
  {
    "id": 346,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": null,
    "type": "single",
    "question": "In what scenario is a sequential (pipeline) multi-agent pattern preferred over parallel execution?",
    "options": [
      "When multiple subtasks are fully independent and can be distributed simultaneously — e.g., three separate research queries assigned to different specialist agents at once",
      "When each step depends on the output of the previous step — e.g., research → draft → review → publish",
      "When maximum throughput is the priority and all agent steps can execute concurrently, trading off strict result coherence for a significant reduction in total latency",
      "When agents must each annotate a shared context window and append their outputs to a growing prompt consumed by all downstream agents in the system"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Sequential pipelines are appropriate when tasks have dependencies — each stage needs the previous stage's output. Parallel patterns work when subtasks are independent. Choosing the right pattern depends on the data flow and dependencies in your specific task."
  },
  {
    "id": 349,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": null,
    "type": "single",
    "question": "In an agentic system, what is the purpose of a 'memory' tool vs. relying solely on the context window?",
    "options": [
      "Memory tools provide faster lookup of recent conversation turns within the current session, reducing repeated scanning of large context windows during execution",
      "Memory tools allow storing and retrieving information that persists across sessions or exceeds the context window size, enabling long-running agents to maintain state",
      "Memory tools replace the context window entirely by storing all conversation history externally, allowing Claude to operate with zero in-context information",
      "Memory tools offer a structured relational database interface for agents, while the context window handles only unstructured text inputs during a session"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The context window is temporary and limited in size. Memory tools (databases, vector stores, file systems) enable persistence across sessions and storage of information too large for context. This is essential for long-running agents that need to track state across many interactions or days."
  },
  {
    "id": 355,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "What is the 'lost in the middle' phenomenon in long context prompts?",
    "options": [
      "The empirically observed tendency for models to pay less attention to content in the middle of a very long context window — content at the beginning and end is better utilized. Mitigation: put critical instructions at the start and/or end, not only in the middle",
      "The documented pattern where model attention quality degrades uniformly as context length approaches the maximum window size, reducing reliable recall across all token positions — neither beginning nor end retains full fidelity in extremely long contexts. Mitigation: use retrieval-augmented generation to keep active context within optimal length ranges",
      "The observed behavior where models strongly prefer their parametric training knowledge over in-context information when processing very long documents — facts provided in lengthy contexts are discounted in favor of memorized training data when conflicts arise. Mitigation: explicitly instruct the model to treat in-context documents as authoritative sources",
      "The measured tendency for models to repeat or paraphrase earlier output rather than progressing logically in very long generated responses — structural coherence breaks down mid-generation as the model loses its argumentative thread. Mitigation: break complex generation tasks into shorter sequential prompts with explicit continuation instructions between each step"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Studies show LLMs (including Claude) attend less to content in the middle of very long contexts compared to content at the start and end. For critical instructions or key facts in long prompts: place them at the beginning of the prompt (in system prompt or early in context) and/or repeat key points at the end just before the task."
  },
  {
    "id": 363,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "When managing long conversations that approach the context window limit, what are the two main strategies?",
    "options": [
      "Prompt caching (marking repeated context with cache_control) and model switching (upgrading to a larger-context model when limits are reached) — the choice depends on cost tolerance and whether the context is static or dynamic",
      "Token compression (encoding messages into shorter dense representations) and conversation pagination (splitting into linked API sessions) — the choice depends on whether full conversation continuity must be preserved or can be approximated",
      "Sliding window truncation (remove oldest messages to maintain recency) and summarization (compress older context into a summary). The choice depends on whether exact earlier content matters or just the gist",
      "Sliding window truncation (remove oldest messages) and increasing the max_tokens limit — the choice depends on budget, since expanding the context window raises per-request costs proportionally to the additional tokens included"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Two main strategies: (1) Sliding window: delete oldest messages when approaching the limit — simple but loses early context entirely. (2) Summarization: compress older messages into a summary, preserve the summary, then continue — more complex but retains semantic content. The right choice depends on how much early detail matters for the ongoing task."
  },
  {
    "id": 364,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "Why should long documents be placed before questions/instructions in a prompt, rather than after?",
    "options": [
      "Claude's attention mechanism assigns higher weights to earlier tokens — placing documents before instructions ensures document content receives maximum attention during processing, making key passages more likely to be accurately referenced in the final response",
      "API context limits truncate content from the end of prompts when limits are exceeded — since documents are far longer than instructions, placing them first prevents partial truncation that would render the source material unusable for answering",
      "Documents processed before instructions allow Claude to form an internal semantic summary before receiving the task — this front-loading approach improves comprehension compared to presenting instructions before the model has read the supporting material",
      "For large documents, instructions after the document are more reliably followed — Claude processes the document first and then applies the instruction to it while it's fresh"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "For long document analysis tasks, placing instructions after the document tends to work better. Claude reads the document, and the instruction at the end tells it what to do with what it just processed — the instruction is 'fresh' at generation time. Contrast with very long contexts where the 'lost in the middle' effect applies to content, not instructions."
  },
  {
    "id": 368,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "When including conversation history in API calls (stateless API), what is the correct format?",
    "options": [
      "Include the full messages array with all previous turns in order — alternating user/assistant roles. The API is stateless; you're responsible for maintaining and resending the conversation history each request",
      "Pass a conversation_id parameter referencing the prior session — the API uses this identifier to fetch stored conversation history server-side, so only the new user message needs to be included in each subsequent request",
      "Include only the most recent three to five turns rather than the full history — sending all prior turns increases token usage without improving coherence, as Claude applies diminishing weight to earlier conversation turns automatically",
      "Summarize prior turns into the system prompt as a conversation digest — the messages array accepts only the current exchange, while historical context should be condensed and passed as system-level instructions to reduce token costs"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The Anthropic Messages API is stateless — each request is independent. To maintain conversation context, include the full conversation history in the messages array: [{role:'user',content:'...'},{role:'assistant',content:'...'},{role:'user',content:'...'},...]. You manage storage and transmission of history; the API doesn't maintain state between calls."
  },
  {
    "id": 369,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "What is 'context window vs. effective context' and why does the distinction matter?",
    "options": [
      "The context window is the maximum tokens accepted; effective context is how well the model actually uses all that context — very long contexts may have reduced quality due to attention limitations. Practical performance on content deep in the middle of a 200K context may differ from a 10K context",
      "The context window is the hard token limit enforced at the API level; effective context is the subset of tokens within the model's original training distribution — tokens beyond the trained maximum are processed but produce statistically less reliable outputs that warrant additional verification",
      "Context window measures total input capacity while effective context measures coherent output length — models with very large context windows accept more input but generate shorter reliable outputs, constrained by a separate output context that degrades beyond a few thousand tokens",
      "Context window is a billing boundary representing the maximum tokens charged per request; effective context is the latency-relevant span of actively processed tokens — inputs beyond the effective context threshold are stored in compressed form and retrieved only when directly referenced"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "While Claude supports 200K tokens, empirical performance on content buried in the middle of very long contexts may be lower than on shorter contexts. The 'lost in the middle' research shows this attention limitation. For production use, test performance with your actual context lengths and consider whether all 200K tokens are being effectively utilized."
  },
  {
    "id": 371,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "What should you do when conversation history grows very long and approaches context limits in a long-running agent task?",
    "options": [
      "Implement a summarization step: periodically summarize older turns into a concise summary, then replace those turns with the summary in the messages array — preserving semantics while reducing token count",
      "Truncate the oldest messages directly from the messages array — removing early turns keeps total token count within limits while retaining the most recent and contextually relevant conversation exchanges",
      "Store the full conversation in a database and pass a session ID parameter to the API — the model retrieves prior context server-side without those earlier turns counting against the active context window",
      "Enable streaming mode with chunked responses — this partitions the token budget across multiple response segments, allowing the conversation to continue beyond the model's nominal single-request context limit"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "For long-running agents, implement periodic summarization: every N turns (or when approaching N% of the context limit), have Claude summarize the most important facts, decisions, and state from the oldest turns. Replace those turns with the summary. This preserves semantic content while dramatically reducing token count."
  },
  {
    "id": 372,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "What happens when the input in a Messages API request exceeds the model's context window?",
    "options": [
      "The API processes only the tokens that fit, silently truncating the remainder of the input, and returns a normal response",
      "The API compresses repeated content and whitespace in the prompt, and proceeds if the reduction is enough to fit",
      "The API splits the request into sequential sub-calls internally and merges their outputs into a single response",
      "The API rejects the request with a 400 invalid_request_error; you must trim, summarize or split the input yourself"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The API does not truncate, compress or split oversized input; it rejects the request with a 400 invalid request error saying the prompt is too long, so managing context size is the application's job, for example by trimming verbose tool outputs or summarizing older history. Option {A}, Option {B} and Option {C} all describe automatic handling the API does not perform, and assuming silent truncation is especially risky because missing input would go unnoticed."
  },
  {
    "id": 377,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "During a customer support interaction, the agent needs to escalate a case to a human. What information should be included in the handoff to ensure continuity?",
    "options": [
      "Persist the full conversation and provide a reference ID",
      "Call the escalate tool with only the original customer message",
      "Attempt the refund first, then escalate if the tool rejects it",
      "Compile a structured handoff including customer details, issue summary, steps taken, and resolution attempted"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "A structured handoff with complete context (customer identity, issue description, actions taken, and outcome) ensures the human agent can continue without requiring the customer to repeat information. Just a reference ID ({A}) requires lookup. Original message only ({B}) loses diagnostic context. Attempting resolution first ({C}) may violate the escalation policy."
  },
  {
    "id": 378,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 1,
    "type": "single",
    "question": "A returning customer initiates a new support session. The agent has access to their previous interaction history. What is the best approach for handling potentially stale context from prior sessions?",
    "options": [
      "Resume with full history and filter tool results for relevance",
      "Resume with history and add preference instructions to the prompt",
      "Start a new session with a structured summary of relevant prior interactions",
      "Re-call all previously-used tools to refresh the context"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Starting fresh with a structured summary preserves relevant context without carrying forward stale or potentially contradictory data. Full history ({A}, {B}) may contain outdated information that confuses the model. Re-calling tools ({D}) is wasteful and may return different results that create inconsistencies."
  },
  {
    "id": 379,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "A tool in your customer support system can fail in various ways — some retriable (network timeout) and some not (invalid account). How should errors be communicated back to the agent?",
    "options": [
      "Automatic retry logic built into the tool level",
      "Structured errors with a retriable flag so the agent can decide whether to retry",
      "Add a preflight eligibility check tool",
      "Parse error messages via few-shot examples in the prompt"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Structured errors with explicit retry metadata (e.g., `isRetryable: true/false`) allow the orchestrating agent to make informed decisions about whether to retry, escalate, or inform the customer. Built-in retries ({A}) hide the error from the agent. Preflight checks ({C}) add latency. Parsing error strings ({D}) is fragile."
  },
  {
    "id": 380,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer explicitly demands to speak with a human agent. What should the AI support agent do?",
    "options": [
      "Immediately call the escalate_to_human tool",
      "Ask a clarifying question about what they need help with first",
      "Offer a quick resolution attempt before escalating",
      "Gather account context first to prepare the handoff"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a customer explicitly requests a human, the agent should immediately honor that request. Asking clarifying questions ({B}) or offering alternatives ({C}) when the customer has clearly expressed their preference creates frustration. While gathering context ({D}) could help the handoff, the explicit demand should be respected first."
  },
  {
    "id": 381,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "Your customer support agent calls tools that return verbose JSON responses (full order history, detailed product catalogs). The growing context is causing degraded performance. What is the best approach?",
    "options": [
      "Extract only the fields relevant to the current customer query",
      "Move all responses to a vector database for retrieval",
      "Proceed without modifying the context",
      "Generate natural language summaries of each tool response"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Extracting only relevant fields from verbose tool responses keeps the context focused and prevents token bloat. Vector databases ({B}) add unnecessary complexity for structured data. Unmodified context ({C}) causes degradation. Natural language summaries ({D}) can lose precision and still consume significant tokens."
  },
  {
    "id": 384,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": null,
    "type": "single",
    "question": "What fundamentally distinguishes an agentic loop from a pre-programmed automation sequence?",
    "options": [
      "An orchestration layer routes requests based on status codes",
      "The system executes a pre-planned tool sequence without deviation",
      "It follows a pre-configured decision tree with conditional branches",
      "The model reasons about the current state to decide its next action dynamically"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The defining characteristic of an agentic loop is that the model uses reasoning at each step to decide what to do next, rather than following a predetermined sequence. Orchestration routing ({A}) and decision trees ({C}) are deterministic. Pre-planned sequences ({B}) have no adaptive decision-making."
  },
  {
    "id": 385,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "A customer support session involves multiple issues (billing dispute, delivery problem, account update). How should the agent manage context across these distinct issues within one session?",
    "options": [
      "Sliding window of the last 30 turns",
      "Re-fetch all data via MCP tools on demand",
      "Narrative summaries of earlier turns",
      "Extract and store structured issue data separately for each problem"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Separating each issue into its own structured data block (issue type, status, relevant details) prevents cross-contamination and allows the agent to focus on one issue at a time while maintaining awareness of others. Sliding windows ({A}) may cut relevant context. Re-fetching ({B}) is wasteful. Narratives ({C}) lose precision."
  },
  {
    "id": 386,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "An MCP tool encounters an error during execution. How should the error be communicated back to Claude via the MCP protocol?",
    "options": [
      "Set the isError flag to true and include the error message in content",
      "Log server-side and return an empty result",
      "Return a success response with a status field indicating failure",
      "Throw an exception from the handler"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The MCP specification uses the isError flag in tool results to signal errors to Claude. This allows Claude to see and reason about the error. Silent logging ({B}) leaves Claude uninformed. False success ({C}) misleads the model. Exceptions ({D}) may crash the connection rather than communicating the error gracefully."
  },
  {
    "id": 387,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "Your support agent's verification step (confirming customer identity) works on the first turn but fails on subsequent turns — the agent doesn't remember the customer was already verified. What is the most likely cause?",
    "options": [
      "The prompt lacks memory instructions",
      "Default memory limit of two turns",
      "The verification tool is clearing internal state",
      "Conversation history is not being passed in subsequent API requests"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "If the agent loses context between turns, the most likely cause is that prior conversation messages (including the verification exchange) are not being included in the messages array of subsequent API calls. Claude is stateless — each request must contain the full relevant history. Memory instructions ({A}) and memory limits ({B}) don't apply. Tool state ({C}) is a less common issue."
  },
  {
    "id": 388,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer is frustrated about a service issue but the problem is actually within the agent's authority to resolve. What is the appropriate response strategy?",
    "options": [
      "Ask clarifying questions to understand the full issue first",
      "Escalate to a human agent immediately due to customer frustration",
      "Acknowledge the frustration, explain the issue is resolvable now, and offer a choice between resolution and escalation",
      "Process the resolution automatically without asking"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Acknowledging emotion, confirming capability, and offering choice respects both the customer's feelings and their autonomy. Asking more questions ({A}) may increase frustration. Escalating ({B}) is unnecessary when the issue is resolvable. Auto-processing ({D}) doesn't give the customer agency."
  },
  {
    "id": 389,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Your agent calls process_refund and the call times out. The payment provider may or may not have issued the refund before the timeout, and the customer is waiting in the chat. What should the agent do?",
    "options": [
      "Retry process_refund automatically with exponential backoff until a success response is returned.",
      "Check the order's refund status first, retry only if no refund was recorded, and keep the customer informed.",
      "Tell the customer the refund failed and ask them to contact support again once the system has recovered.",
      "Escalate to a human agent immediately, since any timeout on a payment operation requires human handling."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Timeouts are transient failures the agent can usually recover from itself, but because the refund's outcome is unknown, a blind retry risks paying the customer twice; checking the status first makes the retry safe while the customer stays informed. Option {A} ignores that the first call may already have succeeded. Option {C} reports a failure that may not have happened and abandons a recoverable case. Option {D} escalates prematurely when the agent can still make meaningful progress on its own."
  },
  {
    "id": 391,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "What is the most effective way to help Claude correctly select the right parameters for an MCP tool?",
    "options": [
      "Detailed error responses that explain what went wrong",
      "Clear natural language descriptions in the tool schema",
      "Verbose parameter names with format hints embedded in the name",
      "Relying solely on JSON Schema constraints"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Claude uses natural language descriptions in tool schemas to understand parameter purpose and expected values. Clear descriptions are the primary mechanism for guiding correct tool use. Error responses ({A}) are reactive. Verbose names ({C}) are limited. JSON Schema alone ({D}) provides structure but not semantic understanding."
  },
  {
    "id": 392,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your system needs to track shipments across multiple carriers, each with different response formats. What is the best MCP tool design approach?",
    "options": [
      "A normalized schema that converts all carrier formats internally before returning to Claude",
      "Raw carrier responses with source metadata so Claude can interpret them",
      "Both normalized and raw responses in the same result",
      "Separate tools per carrier"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "A single normalized schema abstracts away carrier differences, giving Claude consistent data to reason about regardless of the underlying carrier. Raw responses ({B}) force Claude to handle format variations. Dual responses ({C}) waste tokens. Separate tools ({D}) require Claude to know which carrier to query."
  },
  {
    "id": 393,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "A social media agent calls a `confirm_post` tool before publishing; the tool's result is what the user sees when approving. A mistaken approval would publish unintended content. What should the tool's result contain?",
    "options": [
      "Only a confirmation ID, so the agent can reference the pending post without repeating its content",
      "The exact post text, target account, platform and scheduled time exactly as they will be published",
      "A success flag plus the post's character count, so the agent can confirm the post fits platform limits",
      "The agent's own short summary of the post's intent, so the user approves the goal rather than the wording"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Confirmation only prevents mistakes if the user sees the concrete action that will execute, so the result should echo the exact content, destination and timing. Option {A} gives the user nothing to verify. Option {C} checks a format constraint but not what will be published or where. Option {D} substitutes a paraphrase, which can hide the very wording or targeting errors the confirmation exists to catch."
  },
  {
    "id": 394,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent uses an MCP tool `find_usages` that returns every call site of a symbol, then calls `get_snippet` once per call site to classify how each one is used. For widely used symbols this means 100+ sequential tool calls. What tool design change best improves efficiency?",
    "options": [
      "Keep both tools and add a system prompt instruction telling the agent to call get_snippet only on the first 10 call sites.",
      "Replace both with a generic `code_tool` whose `mode` parameter selects find, snippet, classify, rename or delete.",
      "Add a purpose-specific tool that finds the call sites and returns them grouped by usage pattern with file and line references.",
      "Make find_usages return the full contents of every file containing a call site, so that no further tool calls are needed."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Purpose-specific tools with a defined output contract do the repetitive work on the server side and return a compact, structured result, removing the long chain of round-trips. Option {A} reduces calls by sampling, so usages beyond the first ten are never examined. Option {B} creates a generic multi-purpose tool, which makes selection and parameter use less reliable; generic tools should be split into clear contracts, not merged. Option {D} floods the context with whole files when only the call sites are relevant."
  },
  {
    "id": 396,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "When designing tool outputs for a multi-step workflow, what format best enables Claude to chain subsequent tool calls effectively?",
    "options": [
      "Detailed human-readable descriptions",
      "URLs for browser access to results",
      "JSON array of result titles only",
      "Structured data with IDs and metadata that can be passed to subsequent tools"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Structured data with IDs and metadata gives Claude the specific identifiers needed to reference results in subsequent tool calls. Human-readable text ({A}) requires parsing. URLs ({B}) are not directly usable by Claude. Title-only arrays ({C}) lack the identifiers needed for follow-up operations."
  },
  {
    "id": 398,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "A tool performs different operations depending on a mode parameter (search, create, update, delete). Each mode has distinct required parameters. What is the better design?",
    "options": [
      "Split into separate tools for each operation",
      "Use if-then-else JSON Schema conditionals",
      "Nest parameters under an operation_details object",
      "Make parameters optional with few-shot examples showing each mode"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Splitting into separate tools gives Claude clear, focused schemas for each operation. Conditional schemas ({B}) are complex for Claude to interpret. Nested objects ({C}) obscure the relationship between mode and parameters. Optional parameters ({D}) lead to confusion about which are required for which mode."
  },
  {
    "id": 399,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "A search tool returns no results for a valid query. What is the most appropriate tool result format?",
    "options": [
      "Natural language string: \"No results found for your query\"",
      "Return isError: true with a \"not found\" message",
      "A success response with an empty results array and success: true",
      "Include a suggestions field with alternative search terms"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "An empty result set from a valid search is a successful operation — the tool worked correctly, there simply wasn't matching data. Using isError ({B}) is incorrect because no error occurred. Natural language ({A}) isn't structured. Suggestions ({D}) add complexity beyond the tool's responsibility."
  },
  {
    "id": 400,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "When a tool call fails, what information in the error response best helps Claude recover?",
    "options": [
      "A generic \"operation failed\" error message",
      "Structured error with error type, human-readable message, and whether the error is recoverable",
      "Built-in retry logic inside the tool so Claude never sees errors",
      "Dedicated error-recovery tools that Claude should call after failures"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Structured errors with type classification and recoverability information let Claude make informed decisions about next steps — retry, try alternatives, or inform the user. Generic messages ({A}) provide no guidance. Hidden retries ({C}) add latency and hide problems. Recovery tools ({D}) add unnecessary complexity."
  },
  {
    "id": 401,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "A tool accepts a database parameter that can be one of three known databases (customers, orders, inventory). What is the best parameter type?",
    "options": [
      "An enum with the three fixed values",
      "A freeform string with runtime validation",
      "A freeform string with semantic matching to find the closest database",
      "Search all databases by default if no parameter is specified"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "An enum with fixed values gives Claude explicit knowledge of valid options and prevents invalid inputs. Freeform strings ({B}, {C}) require Claude to guess or infer valid values. Searching all ({D}) is wasteful and may return irrelevant results."
  },
  {
    "id": 402,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "A sports tool accepts a \"team\" parameter as freeform text. Users report that score updates sometimes show the wrong team due to ambiguous team names. How do you fix this?",
    "options": [
      "Replace the team parameter with a game_id parameter that uniquely identifies the matchup",
      "Add a season parameter and require user confirmation before returning results",
      "Add format examples to the parameter description",
      "Add enums and regex patterns to validate team name format"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Replacing an ambiguous freeform parameter with a unique identifier eliminates the ambiguity entirely. Game IDs are unambiguous references. Additional parameters ({B}) add friction. Examples ({C}) don't prevent ambiguous input. Validation ({D}) can verify format but not intent."
  },
  {
    "id": 403,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "An invoice extraction tool returns confidence scores for each extracted field. How should this information be structured in the output?",
    "options": [
      "Separate verified/needs_verification objects",
      "Per-field confidence scores plus a requires_review boolean with reasons for flagged items",
      "A single aggregate extraction_quality score",
      "Raw confidence scores with few-shot examples showing thresholds"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Per-field confidence scores with an overall requires_review flag and specific reasons give both granular and summary information. The reasons explain why review is needed, enabling informed human decisions. Separate objects ({A}) lose the relationship between fields. Aggregate scores ({C}) lose field-level detail. Raw scores ({D}) require interpretation."
  },
  {
    "id": 404,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "A multi-agent research system has parallel workers querying different sources. One worker is much slower than others. What is the best timeout strategy?",
    "options": [
      "Always wait for all workers to complete regardless of time",
      "Set per-worker timeouts, mark timed-out sources as unavailable, and proceed with available results",
      "Cancel and restart all workers if any one exceeds the timeout",
      "Promote the slowest worker to a blocking dependency for all others"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Per-worker timeouts with graceful degradation allow the system to deliver results from available sources without being held hostage by a single slow worker. The \"unavailable\" marker lets downstream processing know which sources weren't included. Waiting indefinitely ({A}) blocks everything. Restarting all ({C}) is wasteful. Blocking dependency ({D}) is counterproductive."
  },
  {
    "id": 410,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "A research assistant helps users analyze academic papers over multiple sessions. Users report that precise numerical details (p-values, sample sizes, specific measurements) from earlier sessions are lost or generalized. What approach preserves precision?",
    "options": [
      "A structured database of key facts extracted from each paper",
      "Re-inject relevant paper sections when precision loss is detected",
      "Keep methodology and results sections permanently in context",
      "Use higher-fidelity summaries with more detail"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "A structured database of key facts (paper ID, finding, exact value, page reference) provides persistent, precise storage that doesn't degrade through summarization. Re-injection ({B}) is reactive and may be too late. Permanent sections ({C}) don't scale across papers. Higher-fidelity summaries ({D}) still lose precision over time as they're recursively summarized."
  },
  {
    "id": 411,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "A customer support session has grown to 50+ turns. What is the most effective context management strategy to maintain quality while controlling costs?",
    "options": [
      "Increase the context window to 50 message pairs",
      "Use separate summarization API calls between turns",
      "Hybrid approach: summarize older messages while keeping the most recent 5-10 turns verbatim",
      "Vector similarity search over the full conversation"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The hybrid approach preserves recent context verbatim (maintaining conversational flow and precise details) while summarizing older content (controlling token growth). Fixed large windows ({A}) still hit limits. Separate summarization calls ({B}) add latency and cost. Vector search ({D}) adds infrastructure complexity for a single-session problem."
  },
  {
    "id": 414,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "A session has reached 78K tokens. The application needs to maintain factual accuracy while managing context length. What is the optimal strategy?",
    "options": [
      "Summarize the entire history into one condensed block",
      "Move everything to external semantic search storage",
      "Maintain structured key facts separately, plus a summary of older context, plus the most recent turns verbatim",
      "Apply sliding window to only keep the last N messages"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "A three-tier approach (structured facts for precision, summaries for older context, verbatim recent turns for conversational flow) balances accuracy, context size, and natural interaction. Full summarization ({A}) loses precision. External storage ({B}) adds latency. Sliding windows ({D}) lose older context entirely."
  },
  {
    "id": 417,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "Your document processing system receives a mix of urgent (SLA < 1 hour) and standard (SLA < 24 hours) documents. How do you optimize cost while meeting both SLAs?",
    "options": [
      "Queue everything in hourly batches",
      "Submit all to the Batch API with custom_ids for tracking",
      "Route standard documents to the Batch API and urgent documents to the Messages API",
      "Process everything through the real-time Messages API"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Routing by urgency lets you capture the Batch API's 50% cost savings on standard documents while ensuring urgent documents meet their tight SLA via the real-time API. Hourly batches ({A}) violate the 1-hour SLA. All-batch ({B}) risks SLA violations for urgent items. All-realtime ({D}) sacrifices cost savings unnecessarily."
  },
  {
    "id": 418,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "A batch processing job for document extraction partially fails — 20 of 200 documents fail. What is the most efficient recovery strategy?",
    "options": [
      "Increase max_tokens and resubmit the entire batch",
      "Resubmit the entire batch with a larger model",
      "Resubmit only the 20 failures, chunked into smaller pieces if needed",
      "Reprocess the full set with prompt caching enabled"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Resubmitting only failures is the most efficient approach — it minimizes redundant processing. Chunking large documents that failed due to size addresses the likely cause. Resubmitting everything ({A}, {B}, {D}) wastes resources on the 180 that already succeeded."
  },
  {
    "id": 420,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "A contract extraction system must handle amendments that supersede original terms. The same field might have different values in the base contract and an amendment. How should the schema handle this?",
    "options": [
      "A schema that captures multiple values with metadata indicating source and effective date",
      "Post-extraction pattern matching to detect conflicts",
      "Preprocess to remove superseded sections before extraction",
      "Prompt instructions to always prioritize the amendment"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Capturing multiple values with source metadata (document section, date, amendment number) preserves the full picture and lets downstream systems resolve conflicts with business logic. Preprocessing ({C}) may incorrectly remove relevant context. Simple prioritization ({D}) may not handle partial amendments. Pattern matching ({B}) is reactive and error-prone."
  },
  {
    "id": 421,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your real estate extraction schema has a property_type enum (house, apartment, condo, townhouse). Users submit listings for \"tiny home\", \"houseboat\", and \"converted church\". How do you handle this?",
    "options": [
      "Change property_type to a freeform string field",
      "Add \"other\" to the enum with a companion property_type_detail field",
      "Continuously expand the enum as new types appear",
      "Use few-shot examples to map unusual types to existing enum values"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "An \"other\" enum value with a detail field handles unexpected types gracefully while maintaining schema structure. Freeform strings ({A}) lose the benefits of enumeration. Continuous expansion ({C}) requires constant schema updates. Force-mapping ({D}) loses information about the actual property type."
  },
  {
    "id": 427,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "An extraction system for product reviews needs to handle ambiguous text where sentiment or specific pros/cons are unclear. How should the schema accommodate this?",
    "options": [
      "Allow null for pros/cons arrays, and add \"unclear\" as a valid sentiment option",
      "Make all fields optional with a \"neutral\" sentiment default",
      "Add extraction_confidence scores per field",
      "Use empty arrays for missing pros/cons with unclear as a sentiment option"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Allowing null explicitly signals \"couldn't determine\" (different from empty array meaning \"none found\"), and \"unclear\" as a sentiment value acknowledges genuine ambiguity rather than forcing a classification. Optional fields ({B}) lose the distinction. Confidence scores ({C}) add complexity. Empty arrays ({D}) conflate \"none\" with \"unknown\"."
  },
  {
    "id": 428,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Which documents should be routed to human review in an extraction pipeline?",
    "options": [
      "Documents where extraction confidence is low or source material is ambiguous",
      "A random 5% sample of all documents",
      "Documents that caused downstream processing failures",
      "Documents routed based on entity type (e.g., all contracts go to legal review)"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Routing based on confidence and ambiguity targets human attention where it's most needed — on documents the system is uncertain about. Random sampling ({B}) catches systematic issues but misses targeted failures. Downstream failures ({C}) are reactive. Entity-type routing ({D}) doesn't account for extraction difficulty."
  },
  {
    "id": 429,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "Documents arrive between 8 a.m. and noon, and the SLA requires extraction results by 6 p.m. the same day. To cut costs, your manager proposes moving extraction to the Message Batches API and submitting a batch every 4 hours. How should you evaluate this proposal?",
    "options": [
      "Keep the synchronous API for these documents, because batch processing can take up to 24 hours with no latency guarantee.",
      "Adopt it, because submitting every 4 hours means no document waits more than 4 hours before its batch is processed.",
      "Adopt it but submit every hour instead, since a shorter interval keeps total turnaround well inside the 6 p.m. deadline.",
      "Adopt it with a unique custom_id on each request so that late results can be matched to their documents and prioritized."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The Message Batches API saves 50% but can take up to 24 hours with no latency SLA, so it only fits deadlines longer than the processing window plus the submission interval; a same-day deadline of a few hours cannot be guaranteed by any batch cadence. Options {B} and {C} assume batches finish soon after submission, but submission frequency only controls how long a document waits before submission, not how long processing takes. Option {D} describes how custom_id correlates requests and responses, which does nothing to speed processing."
  },
  {
    "id": 431,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "Your schema includes a skills: string[] field. Production monitoring reveals three consistency issues: (1) compound phrases like “Python and SQL” are sometimes kept as one entry, sometimes split; (2) implied but unstated skills occasionally appear in extractions; (3) similar documents produce wildly different array lengths (5-10 vs 40+ entries). Your prompt currently says “Extract all skills mentioned.” What’s the most effective improvement?",
    "options": [
      "Add few-shot examples demonstrating compound phrase handling, explicit mention criteria, and appropriate entry granularity.",
      "Enrich the schema to {skill: string, confidence: float, source_quote: string}[] to capture extraction metadata.",
      "Add constraints: “Extract 10-20 skills maximum, one skill per entry, only explicitly named skills.”",
      "Add post-extraction normalization that maps skills to a canonical taxonomy and deduplicates similar entries."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Few-shot examples demonstrating compound phrase handling, explicit mention criteria, and appropriate granularity directly address all three consistency issues by showing the model the expected behavior for each edge case. Option {B} enriches the schema with metadata but does not resolve the underlying extraction inconsistencies around splitting, hallucination, or length variation. Option {C} adds numeric constraints that may be too rigid for diverse documents and does not demonstrate how to handle compound phrases. Option {D} applies post-processing normalization, which is brittle and does not teach the model the expected format directly."
  },
  {
    "id": 432,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline processes restaurant menus and must output structured JSON with fields for item names, descriptions, prices, and dietary tags. Some menus use inconsistent formatting — prices as “$12” vs “$12.00”, dietary info as icons vs text. What’s the most reliable approach?",
    "options": [
      "Request multiple extraction attempts per document and select the most common format.",
      "Define a strict output schema and include format normalization rules in your prompt.",
      "Extract data as-is and normalize formats in post-processing code after Claude returns.",
      "Use separate extraction calls for each field to ensure consistent handling of each type."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Defining a strict output schema combined with format normalization rules in the prompt teaches the model to produce consistent formats (e.g., always \"$12.00\", always text-based dietary tags) at extraction time, which is more reliable than fixing inconsistencies afterward. Option {A} wastes tokens on multiple extraction attempts without guaranteeing convergence on the correct format. Option {C} relies on post-processing normalization layers, which are brittle and must anticipate every possible format variation. Option {D} increases cost and latency by splitting into separate calls without improving consistency within each field's extraction."
  },
  {
    "id": 433,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "The system needs to extract candidate information (name, contact details, skills, work experience, education) from uploaded resumes. The extracted data must strictly conform to a predefined JSON schema, as missing required fields or incorrect data types will cause downstream validation failures. What is the most reliable approach to ensure Claude’s output consistently matches the schema?",
    "options": [
      "Define a tool with an input schema matching your required JSON structure and extract the data from Claude’s tool_use response.",
      "Make two separate API calls — first extracting information as text, then asking Claude to format that text as JSON.",
      "Include detailed JSON formatting instructions and a template example in the system prompt, asking Claude to output only valid JSON.",
      "Parse Claude’s text response with regex patterns to extract JSON objects, using retry logic for malformed responses."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Tool use with a JSON schema as input parameters provides the most reliable schema compliance because Claude's tool_use response is guaranteed to produce valid JSON matching the defined structure. Option {B} adds unnecessary latency and cost with two API calls while still not guaranteeing schema conformance in the formatting step. Option {C} relies on prompt instructions for JSON formatting, which can produce parsing failures or schema mismatches despite clear instructions. Option {D} uses regex parsing and retry logic, which is fragile and addresses failures reactively rather than preventing them structurally."
  },
  {
    "id": 434,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "Your team is extracting structured data from 50,000 legacy legal contracts under a two-week deadline. Initial testing with 500 sample documents shows 82% pass JSON schema validation on the first attempt, while the remaining 18% fail due to diverse issues — missing required fields, malformed dates, and incorrectly identified parties. Documents that fail typically need 2-3 prompt refinements targeting their specific failure modes before extraction succeeds. Which batch processing strategy is the most cost-efficient while still meeting the deadline?",
    "options": [
      "Use the real-time API for all 50,000 documents since the batch API’s 24-hour processing window creates unacceptable deadline risk.",
      "Split documents into 10 sequential batches of 5,000 each, analyzing results and refining prompts between batches to improve extraction quality progressively.",
      "Submit all 50,000 documents via batch API, then submit failed extractions in successive batches — refining prompts between each batch — until all documents pass validation.",
      "Process 2,000 sample documents via real-time API to identify failure patterns and refine prompts, then batch process all 50,000 with the optimized prompts."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Processing 2,000 samples via real-time API first identifies failure patterns and refines prompts before committing to the full batch, combining the 50% cost discount of batch processing for the bulk run with targeted prompt optimization. Option {A} forgoes the batch API's 50% discount on all 50,000 documents, doubling costs unnecessarily. Option {B} processes sequentially in batches of 5,000, which is slower and still processes the first batches with unrefined prompts. Option {C} submits all 50,000 before understanding failure modes, wasting batch processing on documents that will predictably fail with the unrefined prompt."
  },
  {
    "id": 435,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "The system routes documents with extraction confidence below 85% to human review. A quarterly audit reveals that 12% of high-confidence extractions (>85%) also contain errors — cases where the model finds plausible-but-incorrect values. Error sources vary: comparison tables showing competitor specs, appendices referencing different product variants, and ambiguous phrasing the model misinterprets. You need a sustainable strategy to catch these high-confidence errors and measure whether improvements reduce the error rate over time. What approach is most effective?",
    "options": [
      "Implement stratified random sampling reviewing a fixed percentage of high-confidence extractions weekly, enabling error rate measurement and novel pattern detection.",
      "Add a verification pass that re-extracts from each high-confidence document, flagging cases where the two extraction attempts produce different results.",
      "Lower the confidence threshold from 85% to 70%, routing a larger volume of extractions to human review.",
      "Implement heuristic rules that flag documents containing comparison tables or appendices for review regardless of confidence score."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Stratified random sampling of high-confidence extractions catches systematic errors that threshold-based routing misses, while providing a measurable error rate over time to track whether improvements are working. Option {B} re-extracts every document, which is expensive and only catches non-deterministic errors rather than systematic misinterpretations the model will repeat consistently. Option {C} increases human review volume dramatically without targeting the specific failure modes, creating unsustainable reviewer workload. Option {D} uses heuristic rules that address only known patterns and cannot detect novel error sources like ambiguous phrasing."
  },
  {
    "id": 436,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "Specifications sometimes appear inconsistently within source documents. For example, a summary section might state \"Battery: 4000mAh\" while the detailed specs table shows \"Battery: 4200mAh\". Your schema uses a single battery_capacity_mah field. This happens in about 15% of documents, historical analysis shows the specs table is correct 90% of the time, and human reviewer capacity is limited. What is the most effective approach?",
    "options": [
      "Instruct the model to prefer the specs-table value, and add a conflict_detected flag that records both values when they differ.",
      "Implement schema validation that rejects results containing conflicting values, requiring source document correction before processing.",
      "Add a conflict_detected boolean that flags inconsistencies and route every flagged document to human review before it is accepted.",
      "Change to an array field that captures all values found with their source locations, letting each downstream system apply precedence rules."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Because the specs table is right 90% of the time, a precedence rule resolves most conflicts automatically, and recording the conflict keeps the remaining errors visible for sampling or audit instead of silently picking a value. Option {B} blocks 15% of documents on source fixes that are outside your control. Option {C} sends every conflicting document to limited human reviewers even though a reliable precedence rule exists. Option {D} pushes reconciliation logic onto every downstream consumer without using the evidence you already have."
  },
  {
    "id": 437,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "Your system has been running for 3 weeks and human reviewers have corrected 847 extractions. Analysis reveals a recurring pattern: when recipes use informal measurements like “a handful” or “a splash,” the model either invents specific amounts or leaves fields empty — accounting for 23% of all corrections. How should you use this feedback to improve extraction accuracy?",
    "options": [
      "Update your JSON schema to add a “measurement_type” enum field (precise/informal).",
      "Add few-shot examples to your prompt demonstrating correct handling of informal measurements — extracting them verbatim rather than converting or omitting them.",
      "Implement a post-processing layer that uses pattern matching to detect informal measurement phrases in source text and automatically populate values when the extraction is empty.",
      "Fine-tune the model on the 847 corrected extractions."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples demonstrating correct handling of informal measurements teach the model the expected behavior directly, showing it to extract phrases like \"a handful\" verbatim rather than converting or omitting them. Option {A} adds schema complexity but does not show the model how to handle the specific edge cases causing 23% of corrections. Option {C} implements a post-processing layer for normalization, which is brittle and cannot anticipate all informal measurement variations. Option {D} is disproportionate to the problem; fine-tuning requires significant resources and the issue can be resolved with prompt-level examples."
  },
  {
    "id": 438,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Testing reveals that when source documents are missing certain specifications, the model fabricates plausible-sounding values to satisfy your schema’s required fields. For example, a document mentioning only dimensions receives a fabricated “weight: 2.3 kg” in the extraction output. What schema design change most effectively addresses this hallucination behavior?",
    "options": [
      "Implement semantic validation that verifies each extracted value appears in or can be inferred from the source document text.",
      "Change fields that may not exist in source documents from required to optional, allowing the model to omit them.",
      "Add explicit instructions to the prompt stating “only extract information explicitly stated in the document; use placeholder text for missing values”",
      "Add a “confidence” field alongside each specification where the model self-reports its certainty, then filter out low-confidence extractions."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Making fields optional (not required) in the schema combined with instructions to only extract what is present prevents hallucination by removing the pressure on the model to fill every field, allowing it to legitimately omit information that does not exist in the source document. Option {A} adds a costly verification pass but does not address the root cause of why the model fabricates values. Option {C} uses placeholder text which still produces non-empty values that downstream systems must handle specially, and does not solve the structural incentive to fabricate. Option {D} relies on the model's self-reported confidence, which is unreliable precisely in cases where hallucinations appear plausible to the model itself."
  },
  {
    "id": 439,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction system parses e-commerce product descriptions to extract specifications like dimensions, weight, and materials into JSON. Despite having a well-defined schema, the model inconsistently extracts the “materials” field — sometimes returning “cotton blend”, other times “Cotton/Polyester mix”, and occasionally omitting the field when material information is clearly present in the source. What’s the most effective way to improve extraction consistency?",
    "options": [
      "Switch to a more capable model tier since inconsistent extraction indicates insufficient model capability.",
      "Make the “materials” field required instead of optional in the schema to force the model to always extract a value.",
      "Add few-shot examples showing 2-3 complete input-output pairs with standardized material description formats.",
      "Set temperature to 0 to eliminate randomness and ensure deterministic outputs."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Few-shot examples showing 2-3 complete input-output pairs with standardized material formats directly demonstrate the expected extraction behavior, addressing inconsistency at its source by teaching the model the desired format. Option {A} is unnecessary since the issue is prompt guidance, not model capability. Option {B} forces extraction but does not address format inconsistency and may increase hallucination when material info is ambiguous. Option {D} reduces randomness but does not guarantee deterministic output or fix structural extraction issues like inconsistent formatting."
  },
  {
    "id": 440,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your pipeline uses a tool called extract_metadata with a JSON schema for paper details. You’ve also defined lookup_citations and verify_doi tools for enrichment. During testing, you notice that when users include requests like “extract the metadata and tell me how cited it is,” Claude sometimes calls lookup_citations first, which fails because it needs the DOI that extract_metadata would provide. What’s the most effective way to ensure structured metadata extraction happens first?",
    "options": [
      "Set tool_choice to {\"type\": \"tool\", \"name\": \"extract_metadata\"} and process the enrichment requests in subsequent turns after receiving the extracted metadata.",
      "Set tool_choice to “any” so Claude must use a tool, combined with system prompt instructions prioritizing extract_metadata.",
      "Set tool_choice to “auto” and reorder the tool definitions so extract_metadata appears first in the tools array, since Claude prioritizes earlier-listed tools.",
      "Set tool_choice to {\"type\": \"tool\", \"name\": \"extract_metadata\"} for every API call in the pipeline, ensuring Claude always extracts metadata before any enrichment can occur."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Setting tool_choice to {\"type\": \"tool\", \"name\": \"extract_metadata\"} forces Claude to call extract_metadata first, and processing enrichment requests in subsequent turns ensures the DOI is available before lookup_citations is invoked. Option {B} uses \"any\" which does not guarantee extract_metadata is chosen first, only that some tool is used. Option {C} relies on tool array ordering, which is not a documented mechanism for controlling tool selection priority. Option {D} forces extract_metadata on every call in the pipeline, which prevents enrichment tools from ever being called and breaks the multi-tool workflow."
  },
  {
    "id": 441,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "Your invoice extraction uses tool use with strict JSON schemas. JSON syntax errors never occur, but 12% of extractions fail semantic validation — for example, line item amounts don’t sum to the extracted total, or vendor IDs don’t match valid formats. These failures currently route to manual review. What’s the most effective approach to reduce manual review volume while maintaining accuracy?",
    "options": [
      "Retry the extraction up to 3 times when validation fails, accepting the first result that passes validation.",
      "When validation fails, make a follow-up request with the document, extraction, and validation errors for model correction.",
      "Implement post-processing logic that automatically corrects common errors, such as recalculating totals from line items when sums don’t match.",
      "Add stricter schema constraints with detailed field descriptions to prevent the model from generating invalid values initially."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A follow-up request showing the original document, the extracted result, and specific validation failures lets Claude correct semantic errors with full context about what went wrong, which is more effective than blind retries. Option {A} retries without providing context about the specific validation failures, making correction less likely since the model does not know what to fix. Option {C} implements automated corrections that may introduce new errors and cannot handle all semantic validation categories like vendor ID format mismatches. Option {D} adds stricter schema constraints, but the issue is semantic correctness (wrong values that are syntactically valid), not schema conformance."
  },
  {
    "id": 442,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 4,
    "type": "single",
    "question": "Your agent has spent 25 minutes exploring a game engine’s rendering subsystem — reading shader code, buffer management, and frame synchronization logic. An engineer now asks it to understand how the physics engine integrates with rendering for collision debug overlays. You notice recent responses reference “typical rendering patterns” rather than the specific VulkanPipeline and FrameGraph classes it discovered earlier. What’s the most effective approach?",
    "options": [
      "Continue in the current context with more targeted prompts referencing the specific classes by name.",
      "Summarize key rendering findings, then spawn a sub-agent for physics exploration with that summary in its initial context.",
      "Spawn a sub-agent to explore physics independently, then manually synthesize its findings with the rendering knowledge accumulated in the main conversation.",
      "Use /clear to reset context completely, then start fresh with physics exploration using file paths from the project’s CLAUDE.md."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When context degrades and the agent references generic patterns instead of specific classes it previously discovered, the recommended approach is to summarize key findings and spawn a sub-agent with that summary in its initial context. This preserves the rendering knowledge while giving the physics exploration fresh context space. Option {A} fails because the degradation signals the context is already too saturated for targeted prompts to reliably recover specificity. Option {C} loses the rendering context entirely in the sub-agent, requiring error-prone manual synthesis. Option {D} destroys all accumulated understanding unnecessarily."
  },
  {
    "id": 443,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer sees an unfamiliar error message “SYNC_CONFLICT: entity version mismatch detected” in production logs but doesn’t know which of the 12 services in the codebase generates it. They ask the agent to help locate the source code. What exploration approach will most efficiently find the responsible code?",
    "options": [
      "Read the project’s README and service configuration files to understand the architecture, then systematically Read source files in each service directory.",
      "Use Grep to find all files that import the project’s error handling module, then Read those files to locate custom error definitions.",
      "Use Glob to find files in directories commonly associated with error handling (such as errors/, exceptions/, or handlers/) across all services, then Read each matching file.",
      "Use Grep to search for distinctive text from the error message (like “SYNC_CONFLICT” or “entity version mismatch”), then Read the matching files to understand context."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Grep is the most effective tool for finding error sources in codebases when you have distinctive text from the error message to search for directly. Searching for \"SYNC_CONFLICT\" or \"entity version mismatch\" will immediately locate the source file among all 12 services. Option {A} is extremely slow, requiring reading architecture docs and then systematically exploring each service. Option {B} searches indirectly through error module imports rather than the error text itself. Option {C} relies on directory naming conventions that may not exist or may miss inline error definitions."
  },
  {
    "id": 444,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "Yesterday an engineer used the agent to analyze a legacy authentication module spanning about 30 files and identified two candidate refactoring approaches. Overnight, a teammate merged a large refactor that renamed and restructured most of those files. Today the engineer wants to continue evaluating the two approaches. What is the most reliable way to continue?",
    "options": [
      "Resume yesterday's session and tell the agent that the code has changed, so it can update its understanding as needed.",
      "Resume yesterday's session with fork_session to create one branch per approach, each exploring from the shared analysis.",
      "Start a new session seeded with a structured summary of yesterday's conclusions, and have the agent re-read the restructured files.",
      "Resume yesterday's session unchanged, since the refactor was not meant to change behavior and the earlier tool results stay valid."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "When most prior tool results are stale, starting fresh with an injected summary is more reliable than resuming, because a resumed agent keeps reasoning from file contents that no longer exist. Option {A} is appropriate when a few known files changed, but here nearly everything changed and a vague notice does not tell the agent which results to distrust. Option {B} forks from the same stale baseline, so both branches inherit outdated analysis. Option {D} ignores that renamed and restructured files invalidate the earlier reads regardless of intended behavior."
  },
  {
    "id": 445,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "Your agent has analyzed a complex service module, reading 23 source files, tracing request flows, and identifying error-handling patterns. A developer wants to compare two testing strategies before committing to one: end-to-end tests with mocked external services vs. snapshot tests capturing expected outputs. They need to develop both approaches independently to evaluate trade-offs. How should you manage the sessions?",
    "options": [
      "Resume the analysis session with fork_session enabled, creating a separate branch for each testing strategy.",
      "Continue in the original session, developing end-to-end tests first and then snapshot tests sequentially.",
      "Export the analysis session's key findings to a file, then create two new sessions that reference this file.",
      "Start two fresh sessions, having each re-read the relevant source files before beginning its strategy."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "fork_session creates independent branches from a shared analysis baseline, so each testing strategy starts with the full context of the 23 files, request flows, and error-handling patterns without the two explorations contaminating each other. Option {B} develops the strategies in one thread, so the second is influenced by decisions made for the first and context fills up. Option {C} keeps only what was written down and loses much of the analysis context. Option {D} repeats the full exploration twice, wasting work the existing analysis already did."
  },
  {
    "id": 446,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "You’re building a security scanning workflow. When engineers need to locate all occurrences of a dangerous function like eval() across a large codebase, which tool should your agent use for content search?",
    "options": [
      "Use Grep to search for the pattern “eval(” across all files in the codebase.",
      "Use Bash to run ls -R | grep eval to recursively list files containing eval.",
      "Use Glob with a pattern like **/eval* to find files, then Read each matching file.",
      "Read the project’s main entry file and follow import statements to trace where eval might be used."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Grep is designed for content search across files, making it the right tool to find all occurrences of a specific pattern like \"eval(\" throughout a codebase. It directly searches file contents for the target string. Option {B} uses ls and filename grep which only matches filenames, not file contents, so it would miss eval() calls entirely. Option {C} uses Glob which matches file paths by pattern, not file contents, so \"**/eval*\" only finds files with \"eval\" in their name. Option {D} is impractical for a large codebase and would miss any eval usage not reachable through import chains from the entry file."
  },
  {
    "id": 447,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "An engineer used Claude Code yesterday to investigate authentication flows in a legacy monolith, building up significant context over a 2-hour session. Today she wants to continue that specific investigation. She’s worked on three other codebases since then and knows the session was named “auth-deep-dive”. How should she resume?",
    "options": [
      "Use --session-id with the UUID from yesterday’s session transcript file.",
      "Use --continue to pick up where the most recent conversation left off.",
      "Start fresh and re-read the same files.",
      "Use --resume auth-deep-dive to load that specific session by name."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The --resume flag with a session name loads that specific named session, which is exactly what is needed when you know the session name and want to continue a particular investigation. This restores the full context from the \"auth-deep-dive\" session. Option {A} requires knowing the raw UUID, which is less ergonomic than a human-readable name. Option {B} resumes the most recent conversation, which would be wrong since she has worked on three other codebases since then. Option {C} discards all the context built over the 2-hour investigation."
  },
  {
    "id": 448,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks your agent to add comprehensive tests to a legacy codebase with 200 files and minimal existing test coverage. The engineer hasn’t specified which modules to prioritize. How should the agent decompose this open-ended task?",
    "options": [
      "Systematically read all 200 files to create a complete function inventory before writing any tests, ensuring the testing plan accounts for every function before beginning.",
      "Use Glob and Grep to map codebase structure, identify heavily-coupled modules, create a prioritized plan for high-impact areas, and revise as dependencies are discovered.",
      "Start writing tests for the first module alphabetically, using test failures and imports to discover related files organically.",
      "Create a fixed testing schedule upfront based on directory structure, allocating equal effort to each top-level directory regardless of code complexity or business importance."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Using Glob and Grep to map codebase structure allows the agent to efficiently identify high-impact areas like heavily-coupled modules without reading all 200 files, then create a prioritized plan that adapts as dependencies are discovered. This balances thoroughness with practical context constraints. Option {A} attempts to read all 200 files before writing anything, which will exhaust context and delay useful output. Option {C} uses an arbitrary ordering that ignores business importance and code complexity. Option {D} allocates equal effort regardless of risk or complexity, which is wasteful for low-importance directories."
  },
  {
    "id": 449,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 4,
    "type": "single",
    "question": "An engineer submits two requests: - Request A: “Rename the getUserData function to fetchUserProfile everywhere it’s used.” - Request B: “Improve error handling throughout the data processing module — add try/catch blocks, meaningful error messages, and ensure failures don’t silently corrupt data.” For which request does specifying an explicit multi-phase workflow (such as analyze → propose → implement with review) most improve outcome quality?",
    "options": [
      "Request A, the function rename task",
      "Request B, the error handling task",
      "Neither request benefits significantly",
      "Both requests benefit equally"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The error handling task (Request B) involves judgment calls about what constitutes meaningful error messages, which failures could corrupt data, and where try/catch blocks are appropriate across an entire module. A multi-phase workflow (analyze, propose, implement with review) prevents the agent from making irreversible changes based on incomplete understanding. Option {A} is a mechanical find-and-replace operation where the correct action is unambiguous at every step, so phased review adds overhead without improving quality. Options {C} and {D} incorrectly assess the relative complexity of these tasks."
  },
  {
    "id": 450,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "After adding an MCP server with specialized code refactoring tools (extract_function, rename_variable, inline_function), you notice the agent still uses basic text manipulation via Write and Bash sed commands for refactoring tasks. The MCP server is connected and healthy. Examining the configuration, you find each MCP tool has a minimal description like “extract_function: Extracts a function from code.” What’s the most effective way to improve adoption of the MCP refactoring tools?",
    "options": [
      "Enhance the MCP tool descriptions to explain when each tool is preferable to text manipulation and clarify expected inputs and outputs.",
      "Implement a request classifier that detects refactoring intent and automatically routes those requests to the MCP server before the agent processes them.",
      "Accept this as expected behavior since simpler tools like sed are more predictable than specialized refactoring tools.",
      "Remove the Write tool from the agent’s configuration for refactoring sessions so it must use the MCP tools for code modifications."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Tool descriptions are how the model decides which tool to invoke. When descriptions are minimal and don't explain when to prefer specialized tools over general-purpose alternatives, the model defaults to familiar tools like Write and sed. Enhancing descriptions to clarify when each MCP tool is preferable and what inputs/outputs to expect directly improves tool selection. Option {B} adds unnecessary architectural complexity outside the agent's natural tool selection mechanism. Option {C} accepts a suboptimal outcome when a simple fix exists. Option {D} removes legitimate tools, creating brittleness when the MCP tools cannot handle all modification scenarios."
  },
  {
    "id": 451,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "Your code exploration tool stores session IDs to allow engineers to continue investigations across work sessions. An engineer spent an hour yesterday analyzing a legacy authentication module, building context about its architecture and dependencies. They want to continue today. The session ID is valid, but version control shows 3 of the 12 files the agent previously read were modified overnight by a teammate’s merge. What approach best balances efficiency and accuracy?",
    "options": [
      "Resume the session without informing the agent about the changed files.",
      "Start a fresh session to ensure the agent works with current codebase state without stale assumptions.",
      "Resume the session and inform the agent which specific files changed for targeted re-analysis.",
      "Resume the session and immediately have the agent re-read all 12 previously analyzed files."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Resuming the session preserves the hour of accumulated architectural understanding while informing the agent about specific changed files enables targeted re-analysis of only what is stale. This balances efficiency (keeping valid context) with accuracy (updating outdated assumptions). Option {A} risks the agent making recommendations based on stale file contents without realizing they changed. Option {B} discards an hour of valuable context analysis unnecessarily when only 3 of 12 files changed. Option {D} wastes effort re-reading 9 unchanged files when only 3 need updating."
  },
  {
    "id": 452,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 4,
    "type": "single",
    "question": "During testing, you observe that in extended exploration sessions (30+ minutes), the agent starts giving inconsistent answers about code structure it discussed earlier. Engineers report having to repeat context about modules they’ve already explored. What’s the most effective approach to address this?",
    "options": [
      "Switch to a higher-capacity model tier to provide more context window space for accumulated exploration data.",
      "Have the agent maintain a scratchpad file that records key findings, referencing it for subsequent questions.",
      "Implement automatic context clearing every 15 minutes to ensure the agent starts with fresh, uncontaminated context.",
      "Create summaries of all source files before exploration begins, loading only these compressed representations into context."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A scratchpad file that records key findings persists across the conversation and can be referenced when the agent's in-context memory degrades, providing a durable external store for important discoveries. This directly addresses the symptom of forgetting earlier findings in long sessions. Option {A} does not solve the fundamental problem of context degradation within any finite window. Option {C} destroys accumulated context every 15 minutes, forcing constant rebuilding and losing continuity. Option {D} front-loads compression before exploration begins, which cannot capture findings made during the investigation itself."
  },
  {
    "id": 453,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "You’ve configured your Claude agent with three MCP servers: one for git operations, one for Jira ticket management, and one for documentation search. When a user asks the agent to “create a branch for JIRA-123 and add documentation links to the ticket,” how does the agent access tools across these servers?",
    "options": [
      "The agent automatically selects the most relevant server based on the request and loads only that server’s tools.",
      "Tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent.",
      "You must specify which MCP server to use for each turn, and the agent can only access one server’s tools at a time.",
      "The agent queries each server sequentially to determine which handles each tool, routing calls based on tool name prefixes."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Tools from all configured MCP servers are discovered at connection time and made available simultaneously to the agent, allowing it to freely combine git operations and Jira management within a single response. This is how MCP server tool discovery works in Claude Code. Option {A} incorrectly suggests only one server's tools load at a time based on request content. Option {C} incorrectly states that server selection must be manual and per-turn. Option {D} describes a sequential routing mechanism that does not reflect how MCP tool discovery actually works."
  },
  {
    "id": 454,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks your agent to identify untested code paths in a legacy payment processing module spanning 45 files. After reading the first 8 source files, the agent’s responses are becoming noticeably less accurate — it’s forgetting previously discussed code patterns and hasn’t yet located all test files or traced critical payment flows. What’s the most effective approach to complete this investigation?",
    "options": [
      "Switch to using Grep to search for specific function names instead of reading full files, reducing the content loaded into context for remaining exploration.",
      "Document all current findings in a summary report, clear context completely, then use that report as the sole reference for continuing the investigation.",
      "Clear context with /clear, then selectively re-read only the most critical files discovered so far, writing key findings to a scratchpad file that persists between context resets.",
      "Spawn subagents to investigate specific questions (e.g., “find all test files for payment processing,” “trace refund flow dependencies”) while the main agent coordinates findings and preserves high-level understanding."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Sub-agents run in their own context window with custom system prompts and specific tool access, making them ideal for targeted investigations that would otherwise overwhelm the main agent's context. Spawning sub-agents for specific questions like finding test files or tracing refund flows preserves the main agent's high-level coordination ability. Option {A} reduces information per file but still accumulates context pressure as exploration continues. Option {B} loses all nuanced understanding by clearing context completely. Option {C} is better than B but still requires context clearing and manual reconstruction rather than leveraging independent context windows."
  },
  {
    "id": 455,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 4,
    "type": "single",
    "question": "A developer asks the agent to investigate why a specific API endpoint intermittently returns 500 errors. The codebase has 200+ files and the developer doesn’t know which components are involved. The agent must trace the error through routing, middleware, business logic, and database layers. What task decomposition approach would be most effective?",
    "options": [
      "Run parallel worker agents that simultaneously investigate all four layers, then synthesize their findings to identify where the error originates.",
      "Have the agent dynamically generate investigation subtasks based on what it discovers at each step, adapting its exploration plan as new information about the error path emerges.",
      "Define a fixed sequence of investigation steps upfront — grep for error patterns, then read error handlers, then check database queries, then examine middleware — executing each step regardless of intermediate findings.",
      "Have the agent first create a comprehensive plan mapping all code paths through the endpoint before beginning any file exploration or code reading."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Dynamically generating investigation subtasks based on discoveries at each step allows the agent to adapt its exploration plan as new information emerges about the error path, which is critical for tracing intermittent errors through unknown code paths. Each finding narrows the search space for the next step. Option {A} wastes effort investigating layers that may be uninvolved and cannot coordinate findings effectively without knowing the actual request flow. Option {C} executes every step regardless of intermediate findings, potentially missing the actual cause while wasting effort on irrelevant layers. Option {D} delays actual investigation to create a comprehensive plan that cannot be accurate without first reading code."
  },
  {
    "id": 456,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks the agent to understand how the caching layer works before adding a new cache invalidation trigger. After initial Grep searches, the agent has identified that caching logic spans 15 files including decorators, middleware, and service classes (~8,000 lines total). What’s the most effective next step for building understanding while managing context constraints?",
    "options": [
      "Use the Read tool to sequentially load all 15 files, building complete understanding across the full caching implementation.",
      "Use Glob to find files matching common caching patterns (cache.py, caching/), prioritize the largest files by reading them first, then check smaller files for gaps.",
      "Analyze imports and class hierarchies to identify the base cache class, Read that file to understand the interface, then trace specific invalidation implementations.",
      "Use Grep to search for “invalidate” and “expire” patterns across all files, then Read only those specific line ranges with minimal surrounding context."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Analyzing imports and class hierarchies to identify the base cache class, then reading that file to understand the interface before tracing specific invalidation implementations, builds understanding architecturally from the foundation outward. This approach manages context constraints by reading strategically rather than exhaustively. Option {A} loads all 8,000 lines into context, which will cause degradation and is wasteful when many lines are irrelevant to invalidation. Option {B} prioritizes by file size rather than architectural significance, which is not meaningful for understanding. Option {D} finds relevant lines but without the surrounding architectural context needed to understand how invalidation fits into the overall caching design."
  },
  {
    "id": 457,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Citation Attribution In production, final reports frequently contain claims without proper source attribution. Investigation shows that while the web search and document analysis agents correctly attach citations to their outputs, the synthesis agent loses track of which sources support which conclusions when combining findings. What’s the most effective architectural change?",
    "options": [
      "Require all subagents to output structured claim-source mappings that the synthesis agent must preserve and merge when combining findings from multiple sources.",
      "Have the coordinator inject source identifier prefixes into text before each handoff, then parse these prefixes at report generation to reconstruct citations.",
      "Add a verification step where the report generator uses semantic similarity matching against original sources to reconstruct which claims came from which documents.",
      "Maintain complete transcripts of all subagent interactions and add a citation-resolution agent to analyze logs and determine attributions before report generation."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Requiring structured claim-source mappings from subagents gives the synthesis agent explicit, machine-readable attribution data that survives the combination process. This approach ensures citations are preserved as first-class data rather than embedded in prose where they can be lost during summarization. Option {B} relies on fragile text-level parsing of prefixes that can break during paraphrasing or restructuring. Option {C} attempts to reconstruct attributions after they are lost, introducing inaccuracy through semantic matching heuristics. Option {D} adds unnecessary complexity and latency by maintaining full transcripts and adding another agent rather than solving the problem at the source."
  },
  {
    "id": 458,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Slow Summarization Requests Production monitoring shows that follow-up queries like “summarize what we learned about market trends” consistently take 40+ seconds. Investigation reveals the coordinator spawns the synthesis subagent for each summarization request, passing 80K+ tokens of accumulated findings. The coordinator already has these findings in its context from orchestrating the research. What’s the most effective way to improve response time for these follow-up summaries?",
    "options": [
      "Pre-generate and cache summaries at multiple granularities whenever new findings accumulate.",
      "Spawn the synthesis subagent with reduced context and have it request specific findings from the coordinator on-demand.",
      "Have the coordinator handle straightforward summarization requests directly using its existing context, reserving subagent spawning for complex analysis.",
      "Enable prompt caching on the synthesis subagent to reduce the overhead of repeatedly transferring the same research findings."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The coordinator already holds the accumulated findings in its context from orchestrating the research, so it can directly synthesize straightforward summaries without the overhead of spawning a subagent and transferring 80K+ tokens. Reserving subagent spawning for complex multi-source analysis eliminates unnecessary latency for simple requests. Option {A} adds speculative precomputation that wastes resources and may not match actual user queries. Option {B} still requires spawning a subagent and adds round-trip communication overhead. Option {D} reduces repeated transfer cost but still incurs the latency of spawning and running a separate agent for every summarization request."
  },
  {
    "id": 459,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Incomplete Coverage The synthesis agent completes its initial pass but flags that three key research questions remain unanswered because the web search and document analysis agents didn’t find relevant information on those specific subtopics. The coordinator currently proceeds directly to report generation, producing reports with incomplete coverage. What change would most effectively improve research completeness?",
    "options": [
      "Have the coordinator evaluate synthesis output for gaps, then re-delegate to web search and document analysis agents with targeted queries before invoking synthesis again.",
      "Increase the initial breadth of queries sent to web search and document analysis to reduce the probability of missing relevant information.",
      "Give the synthesis agent direct access to web search tools so it can autonomously fill knowledge gaps without returning control to the coordinator.",
      "Have the report generation agent note which research questions couldn’t be answered, so users understand the limitations of the final output."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Having the coordinator evaluate synthesis output for gaps and re-delegate targeted queries to the appropriate subagents implements the orchestrator pattern correctly: the coordinator detects incomplete results, formulates more specific searches, and iterates until coverage is sufficient. This is the core responsibility of the orchestrator layer. Option {B} wastes tokens on broad initial queries without knowing which subtopics will have gaps. Option {C} violates the principle of restricting tool access per subagent role, giving the synthesis agent tools outside its specialization. Option {D} merely documents the problem rather than solving it."
  },
  {
    "id": 460,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Synthesis Format Handling A user is expanding the research system beyond its single web search agent by adding specialized data sources. They add a financial API agent that returns structured JSON with revenue, margins, and growth rates; a news monitoring agent that returns prose summaries of recent developments; and a patent analysis agent that returns structured lists of technology areas. The synthesis agent combines these into executive briefings. Currently, it converts everything to bullet points, causing financial comparisons to lose tabular clarity and news summaries to lose narrative flow. What change would most improve briefing quality?",
    "options": [
      "Add a format conversion layer between subagents and synthesis that transforms all outputs to a common intermediate representation",
      "Update the synthesis agent to render each content type appropriately—financial data as tables, news as prose",
      "Standardize all subagent outputs to prose summaries with inline citations",
      "Standardize all subagent outputs to JSON with fields for claim, evidence, source, and confidence"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Updating the synthesis agent to render each content type in its natural format preserves the clarity inherent in each data source: financial data retains tabular structure for comparison, news maintains narrative flow, and patent data keeps its structured categorization. The synthesis agent is the right place to handle format decisions because it understands the final briefing context. Option {A} adds an unnecessary layer that may lose format-specific nuance in translation to a common representation. Option {C} forces all outputs into prose, which sacrifices the tabular clarity of financial data. Option {D} forces all outputs into JSON, which destroys the narrative flow of news summaries."
  },
  {
    "id": 461,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "Users report that final reports sometimes lack depth on specific subtopics. Investigation shows the document analysis agent often identifies gaps (for example, \"the retrieved sources discuss API authentication but lack details on token refresh patterns\"), but in the current strict pipeline this insight is not actionable because search has already completed. What is the most effective architectural change?",
    "options": [
      "Give the document analysis agent the web search tools so it can run its own targeted follow-up searches whenever it notices a gap.",
      "Have the analysis agent report gaps to the coordinator, which re-delegates targeted searches and re-runs analysis until coverage suffices.",
      "Add a research planning agent before the search phase that decomposes each topic into specific sub-questions before searching starts.",
      "Have the synthesis agent attach confidence scores to each section and flag areas with insufficient coverage for manual review."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "An iterative refinement loop run by the coordinator turns gap findings into action: it receives the reported gaps, re-delegates targeted queries to the search agent, and re-invokes analysis until coverage is sufficient, keeping all communication routed through the coordinator. Option {A} gives the analysis agent tools outside its specialization and bypasses the coordinator's control of the workflow. Option {C} improves upfront planning but cannot address gaps that only become visible during analysis. Option {D} only flags gaps for humans instead of resolving them, and relies on self-reported confidence."
  },
  {
    "id": 462,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "After the web search agent and document analysis agent complete their tasks, the coordinator invokes the synthesis agent. However, the synthesis agent responds that it cannot complete the task because no research findings were provided. What is the most likely cause?",
    "options": [
      "The synthesis agent's AgentDefinition does not list the other subagents, so it cannot see the outputs they produced.",
      "The synthesis agent's context window is not large enough to hold the combined outputs from both previous agents.",
      "The synthesis agent needs tools that can fetch results directly from the other agents' conversation histories.",
      "The coordinator did not include the outputs from the previous agents in the synthesis agent's prompt."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Subagents do not inherit context from the coordinator or from other subagents, so the coordinator must explicitly include prior agents' findings in the synthesis agent's prompt. Option {A} assumes visibility between subagents can be configured, but each subagent sees only what is passed in its prompt. Option {B} is unlikely because the agent reports that no findings were provided at all, which points to missing input rather than overflow. Option {C} adds unnecessary machinery when the coordinator can simply pass the findings directly."
  },
  {
    "id": 464,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - State Management After Pipeline Crash Your multi-agent research pipeline crashed after processing 12 of 28 documents. The web search agent had identified relevant sources, the document analyzer had partially completed extraction, and the synthesizer had begun pattern identification. You need to resume processing without repeating work or losing fidelity of prior findings. What state management approach best balances information fidelity with context efficiency when restoring agent state?",
    "options": [
      "Have each agent maintain its own persistent state file and reload it independently at the start of each session.",
      "Persist the coordinator’s conversation log containing all task delegations and responses, providing this to agents when resuming.",
      "Index all agent outputs in a shared vector store. When resuming, each agent queries the store using semantic search to retrieve relevant prior findings.",
      "Have each agent persist a structured export to a known location. On resume, the coordinator loads the manifest and injects relevant state into agent prompts."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Having each agent persist a structured export and having the coordinator load a manifest on resume provides both information fidelity (each agent's full structured output is preserved) and context efficiency (the coordinator can selectively inject only relevant state into each agent's prompt). This approach gives the coordinator control over what context each agent needs. Option {A} lacks coordination since agents cannot determine in isolation what state is relevant to the resumed pipeline. Option {B} passes the full conversation log which is token-inefficient and may exceed context limits for complex pipelines. Option {C} introduces imprecision through semantic search and adds infrastructure complexity without guaranteeing all relevant prior state is recovered."
  },
  {
    "id": 465,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Inconsistent Uncertainty Handling Production reviews reveal inconsistent handling of uncertainty in final reports. Sometimes conflicting subagent findings are synthesized into a single confident statement (losing nuance), while other times reports over-hedge with excessive qualifications (becoming unhelpful). When the web search agent returns “industry analysts estimate $50B market size (methodology varies)” and the document analysis agent returns “peer-reviewed study estimates $35B (±$7B, 95% CI),” the coordinator either picks one arbitrarily or produces vague statements like “the market may be $35B-$50B depending on factors.” What systematic approach best addresses this?",
    "options": [
      "Configure subagents to only report findings meeting a high-confidence threshold, filtering uncertain information before it reaches the coordinator.",
      "Instruct the synthesis agent to structure reports with explicit sections distinguishing well-established findings from contested ones, preserving original source characterizations and methodological context.",
      "Add a verification subagent that cross-references findings across sources, only passing claims to synthesis that are corroborated by at least two independent sources.",
      "Implement a confidence calibration layer that normalizes subagent uncertainty expressions to standardized probability scores (0.0-1.0), then weight-average findings by their calibrated confidence."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Structuring reports with explicit sections that distinguish well-established findings from contested ones preserves the nuance inherent in different source qualities without either over-hedging or false confidence. Preserving original source characterizations and methodological context (like the peer-reviewed study's confidence interval vs. the analyst estimate's acknowledged methodology variance) gives readers the information they need. Option {A} suppresses potentially valuable information by filtering before synthesis. Option {C} loses single-source insights that may still be valuable, and corroboration alone does not resolve conflicting numbers. Option {D} imposes false precision by converting qualitative uncertainty into numerical scores without a valid calibration basis."
  },
  {
    "id": 466,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "You are configuring the synthesis subagent with the Agent SDK. In testing, the coordinator sometimes delegates synthesis work to the web search subagent instead, and when the synthesis subagent does run, it occasionally starts its own web searches. Which configuration change addresses both problems?",
    "options": [
      "Add \"never search the web\" to the synthesis subagent's system prompt and leave its AgentDefinition description and tools unchanged.",
      "Give the synthesis AgentDefinition a description of when to use it, and limit its tools to what synthesis needs, with no web search.",
      "Set tool_choice to \"any\" on the coordinator so that it must delegate to a subagent on every turn instead of answering directly.",
      "Merge the web search and synthesis subagents into a single AgentDefinition so the coordinator no longer has to choose between them."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The coordinator chooses which subagent to invoke from each AgentDefinition's description, and the definition's tool restrictions determine what the subagent can call, so a clear description plus a scoped tool list fixes both the misrouting and the cross-specialization misuse. Option {A} is a probabilistic prompt rule for one problem and does nothing about the coordinator's routing. Option {C} forces a tool call but does not tell the coordinator which subagent fits the task. Option {D} removes the specialization that keeps each agent's tool set small and its selection reliable."
  },
  {
    "id": 467,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Optimizing for Query Complexity In production, you observe that simple fact-checking queries (e.g., “What year was the Paris Climate Agreement signed?”) traverse all four subagents sequentially, consuming 40+ seconds and significant tokens per query. Complex comparative research benefits from the full pipeline. Your query distribution is diverse and evolving as users discover new applications. What’s the most effective approach to optimize for varying query complexity?",
    "options": [
      "Have the coordinator analyze each query and dynamically decide which subagents to invoke based on its assessment of query requirements.",
      "Implement pattern-based routing that categorizes queries by structure (single-fact vs. comparative vs. analytical) and maps each category to a predefined subagent combination.",
      "Create a fast-path for factual questions that bypasses subagents entirely, routing all other queries through the complete pipeline to ensure research thoroughness.",
      "Train a query complexity classifier on labeled historical data to predict optimal subagent combinations, retraining periodically as query patterns evolve."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Having the coordinator dynamically assess query complexity and decide which subagents to invoke leverages the orchestrator pattern's core strength: intelligent routing based on the specific needs of each request. Simple factual queries may need only the web search agent, while complex comparative research invokes the full pipeline. Option {B} requires predefined categories that cannot adapt to the diverse and evolving query distribution described in the scenario. Option {C} creates a rigid binary split that cannot handle intermediate complexity levels or novel query types. Option {D} adds training infrastructure overhead and cannot adapt in real-time to new query patterns between retraining cycles."
  },
  {
    "id": 468,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Context Passing Strategy After the web search agent finds 25 sources (120K tokens of raw content), the document analysis agent extracts key insights (15K tokens), and the synthesis agent produces a coherent narrative draft (3K tokens), the coordinator must pass context to the report generation agent for the final output with proper source citations. What context-passing strategy provides the best balance of completeness and efficiency?",
    "options": [
      "Pass a condensed summary of all prior stages that preserves the main findings and attributes them to sources by name only.",
      "Pass only the synthesis draft and have a separate post-processing pipeline match claims to sources and insert citations after the report is generated.",
      "Pass the full accumulated context from all prior agents.",
      "Pass the synthesis draft along with a structured source index that maps key claims to their source URLs and relevant excerpts."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Passing the synthesis draft along with a structured source index that maps claims to URLs and relevant excerpts gives the report generator both the narrative structure it needs and the citation data required for proper attribution, without overwhelming it with 120K+ tokens of raw content. This balances completeness with efficiency. Option {A} loses the detail needed for proper citations by reducing sources to names only. Option {B} separates citation from generation, risking misattribution when claims are matched to sources after the fact. Option {C} passes all accumulated context (potentially 135K+ tokens) which is wasteful and may exceed context limits."
  },
  {
    "id": 469,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent Research - Temporal Data Interpretation When researching “renewable energy adoption,” the web search agent returns recent statistics (2024: 35% adoption) while the document analysis agent extracts data from internal reports (2021: 18% adoption). The synthesis agent incorrectly flags these as contradictory sources rather than recognizing the data shows growth over time. What change would best enable the synthesis agent to correctly interpret such temporal differences?",
    "options": [
      "Configure the web search agent to only return results from the past 6 months.",
      "Instruct the synthesis agent to always treat the most recent data as authoritative and place older findings in a separate historical appendix.",
      "Require subagents to include publication or data collection dates in their structured outputs.",
      "Add a conflict resolution agent that automatically discards older data when newer data exists for the same metric."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Requiring subagents to include publication or data collection dates in their structured outputs gives the synthesis agent the temporal metadata needed to correctly interpret findings as a time series rather than conflicting claims. With explicit dates attached to data points, the synthesis agent can identify growth trends and temporal relationships. Option {A} artificially restricts the search agent and discards valuable historical context. Option {B} imposes a rigid recency bias that misses the analytical value of temporal comparisons. Option {D} destroys historical data rather than enabling proper temporal interpretation."
  },
  {
    "id": 470,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent - Coordinator Delegation Not Executing The coordinator agent has AgentDefinitions configured for all four specialized subagents, each with appropriate descriptions, prompts, and tool restrictions. During testing, you notice the coordinator correctly reasons about when to delegate—it generates messages like “I’ll ask the web search agent to find sources on this topic”—but no subagent execution ever occurs. The coordinator then proceeds as if the delegation happened and continues with incomplete information. Logs show no errors. What is the most likely cause?",
    "options": [
      "The coordinator’s allowedTools configuration doesn’t include “Task”, so while it can reason about delegation, it cannot invoke the tool required to spawn subagents.",
      "The AgentDefinitions are configured correctly, but the coordinator’s system prompt doesn’t explicitly list the available subagent types, preventing the model from knowing they can be invoked.",
      "Subagent context isolation means task descriptions from the coordinator don’t automatically reach subagents; you need to configure explicit context forwarding in ClaudeAgentOptions.",
      "The coordinator’s max_tokens setting is too low, causing the Task tool invocation to be truncated before the subagent type parameter can be specified."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The Agent SDK's allowedTools configuration controls which tools an agent can actually invoke. If the \"Task\" tool is not included in the coordinator's allowedTools, the model can reason about delegation in its text output but cannot execute the tool call to spawn subagents. This explains the symptom of correct reasoning without execution and no error logs. Option {B} is unlikely because the model can see tool definitions regardless of system prompt content. Option {C} conflates context isolation (which is about what subagents receive) with the coordinator's ability to invoke tools. Option {D} would produce visible truncation errors in logs rather than silent non-execution."
  },
  {
    "id": 471,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "Multi-Agent - Running Subagents Concurrently Production monitoring shows the research phase takes longer than expected. Analysis reveals the coordinator invokes the web search subagent, waits for its response, then invokes the document analysis subagent and waits again. These tasks are independent—neither requires the other’s output. How should you modify the system to run these subagents concurrently?",
    "options": [
      "Create an async orchestration layer outside the agent that spawns parallel threads, each running a separate coordinator-subagent pair, then aggregates results.",
      "Structure the coordinator to emit both Task tool calls (for web search and document analysis) in a single response message rather than across separate conversation turns.",
      "Add detailed instructions to the coordinator’s system prompt explaining the performance benefits of parallel execution and requesting it invoke both subagents at the same time.",
      "Switch both subagents to use a Haiku-tier model instead of Sonnet to reduce their individual execution time."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When a model emits multiple tool calls in a single response message, the runtime can execute them in parallel since they appear in the same turn. Structuring the coordinator to emit both Task tool calls together enables concurrent subagent execution without requiring external infrastructure changes. Option {A} adds unnecessary architectural complexity outside the agent framework when the built-in parallel tool-call mechanism suffices. Option {C} relies on prompt instructions which do not provide deterministic guarantees about model behavior. Option {D} reduces individual execution time but does not address the sequential execution pattern, and the tasks would still run one after another."
  },
  {
    "id": 472,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your automated code review is missing genuine bugs in pull requests. Investigation reveals that your review prompt includes the instruction: \"Only flag critical issues that would definitely cause production failures. Ignore minor concerns and anything you're uncertain about.\" Developers confirm that some missed bugs are real logic errors the model investigated but chose not to report. They also do not want style nitpicks to return. Which prompt change best addresses the problem?",
    "options": [
      "Replace the instruction with explicit criteria: report logic errors, security issues and data-loss risks even when impact is not certain, and skip style, naming and formatting comments.",
      "Remove all severity-related instructions from the prompt and let the model use its default judgment about which issues are worth reporting.",
      "Instruct the model to report every finding with a self-assessed confidence score, then filter out low-confidence findings in a downstream step.",
      "Add a second review pass that re-reads the diff using the same prompt, looking for anything the first pass may have missed."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The vague, confidence-based instruction (\"definitely\", \"anything you're uncertain about\") is what suppresses real bugs. Option {A} replaces it with specific categorical criteria defining what to report and what to skip, which improves recall on real defects while keeping style noise out. Option {C} still relies on confidence-based filtering, which is a poor proxy for whether a finding matters and does not define which categories are worth reporting. Option {B} removes the suppression but gives no criteria, so style nitpicks and inconsistent reporting return. Option {D} reruns the same suppressive prompt, so the second pass suppresses the same findings."
  },
  {
    "id": 473,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 5,
    "type": "single",
    "question": "After deploying automated code review, developers report that approximately 35% of flagged findings are false positives falling into consistent patterns: style suggestions contradicting team conventions, security warnings for patterns safe in your deployment context, and performance suggestions that would degrade your specific use case. You want to reduce false positives while maintaining the ability to catch genuine issues. Which approach best enables the model to generalize its judgment to novel code patterns it hasn’t seen before?",
    "options": [
      "Add instructions to your system prompt to “be conservative,” “only flag definite issues,” and “consider that some patterns may be intentional.”",
      "Include few-shot examples in your prompt showing annotated code snippets that distinguish acceptable patterns from genuine issues in each category.",
      "Implement post-processing that uses keyword matching to filter out findings containing terms like “convention,” “context-dependent,” or “trade-off.”",
      "Create a comprehensive written specification of all patterns that should not be flagged, then include this full documentation in the system prompt."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples showing annotated code snippets teach the model to distinguish acceptable patterns from genuine issues by demonstrating the reasoning boundary, enabling it to generalize that reasoning to novel code it has not seen before. Option {A} uses vague qualitative language that does not give the model concrete criteria for distinguishing safe patterns from real bugs. Option {C} is brittle keyword matching that cannot adapt to novel phrasing or new categories of false positives. Option {D} attempts exhaustive enumeration which cannot cover every future pattern and consumes excessive context window space."
  },
  {
    "id": 474,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your automated review generates many findings per PR, but developer feedback shows roughly half are dismissed as “not worth addressing.” Analysis reveals dismissed findings are often technically accurate but involve minor style preferences or patterns acceptable in your codebase. Before adding infrastructure complexity, what prompt design change would most effectively reduce dismissals while maintaining detection of genuine issues?",
    "options": [
      "Implement a secondary classification model that filters Claude’s findings based on predicted developer acceptance",
      "Add instructions asking Claude to rate each finding’s confidence (1-10) and only include findings rated 8 or higher",
      "Append instructions to “only report findings you are highly confident are genuine problems”",
      "Add explicit criteria defining which issues to report (bugs, security) versus skip (minor style, local patterns)"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Adding explicit criteria that define which issue categories to report (bugs, security vulnerabilities) versus which to skip (minor style, local conventions) gives the model clear decision boundaries without requiring additional infrastructure. This directly addresses the root cause: technically accurate but low-value findings are reported because the model lacks guidance on what the team considers worth addressing. Option {A} adds infrastructure complexity, which the question explicitly asks to avoid. Option {B} introduces self-rating which is unreliable and still lacks clear criteria for what constitutes a genuine problem. Option {C} uses vague confidence language without defining what counts as a genuine problem in this codebase."
  },
  {
    "id": 475,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your CI review step runs `claude -p --system-prompt \"$PROMPT\" < diff.txt`. Reviews complete, but Claude only comments on the piped diff and never reads surrounding files in the checked-out repository, even when the diff changes a function called by many other modules. The review instructions must stay specific to this CI job. Which change will make Claude explore related files while still applying your review instructions?",
    "options": [
      "Stop piping the diff via stdin and embed its contents in the prompt string, so Claude Code treats the run as an agentic session rather than stream processing.",
      "Keep --system-prompt and add --allowedTools \"Read,Glob,Grep\" so that the non-interactive -p mode permits file system tools it otherwise disables.",
      "Replace --system-prompt with --append-system-prompt so your instructions are added to Claude Code's default prompt rather than replacing its tool-use guidance.",
      "Remove --system-prompt and move the review instructions into the repository's CLAUDE.md, since --system-prompt is incompatible with tool use under -p."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "--system-prompt replaces Claude Code's entire default system prompt, including its guidance on using tools such as Read, Grep, and Glob to explore the codebase, whereas --append-system-prompt adds your instructions on top of that default behavior. Option {A} changes how the diff is delivered but leaves the default guidance overwritten. Option {B} misdiagnoses the cause: read-only file tools are already available in -p mode, and permissions are not what stops Claude from exploring. Option {D} rests on a false premise, and moving the instructions into CLAUDE.md would apply them to every session rather than keeping them specific to this CI job."
  },
  {
    "id": 476,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "single",
    "question": "Your pipeline includes a release notes generation step that classifies and summarizes approximately 200 commits at the end of each weekly release cycle. Each commit is currently sent as a separate Messages API call using a Sonnet-tier Claude model. The release notes aren’t needed until the following morning (results have ~12 hours of acceptable latency). Your team needs to reduce per-token API cost for this step while keeping the same model and prompts (no change to model tier or output quality). Which approach satisfies all of these constraints?",
    "options": [
      "Concatenate all 200 commit messages into a single Messages API request and have the model return all summaries in one response, since fewer requests always reduces total token cost.",
      "Submit the 200 requests to the Message Batches API with unique custom_ids and retrieve results once the batch ends, which applies a 50% discount to all input and output tokens.",
      "Switch the summarization calls from the Sonnet-tier model to a Haiku-tier model to take advantage of Haiku’s lower per-token rates.",
      "Issue the 200 Messages API requests in parallel using concurrent connections, since concurrency lowers the per-token price charged by the API."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The Message Batches API provides a 50% discount on all input and output tokens with async processing, and results are typically available in under one hour—well within the 12-hour acceptable latency window. Option {A} concatenates all commits into one request, which does not reduce per-token cost and risks hitting context limits or degrading output quality. Option {C} switches to a Haiku-tier model, which violates the constraint of keeping the same model tier. Option {D} incorrectly assumes that concurrency reduces per-token pricing; parallel requests have no effect on the rate charged per token."
  },
  {
    "id": 477,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 5,
    "type": "single",
    "question": "You built an LLM-powered code review tool that analyzes pull requests and outputs structured findings. Each finding is a JSON object with file_path, line_number, issue_category (e.g., “security”, “style”), and description. Developers can click “dismiss” on any finding they consider unhelpful—currently 35% of findings get dismissed. You want to analyze these dismissals to understand what your system is getting wrong and improve your prompts accordingly. What change to your output structure would best support this analysis?",
    "options": [
      "Expand the description field to include more detailed explanations of why each issue matters and how to fix it.",
      "Add a detected_pattern field recording the code construct (e.g., “single-letter loop variable”) that triggered each finding.",
      "Remove the issue_category field and track dismiss rates at the individual finding level only.",
      "Add a model_confidence field (0.0-1.0) and filter out findings below a threshold calibrated against historical dismiss rates."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Adding a detected_pattern field that records the specific code construct triggering each finding enables systematic analysis of dismissals by revealing which patterns consistently get dismissed, directly informing prompt improvements. Without this field, you can only analyze dismissals by category (too coarse) or by reading individual descriptions (too manual). Option {A} makes findings more verbose but does not help you identify systematic patterns in what gets dismissed. Option {C} removes useful categorical information and leaves you with less structured data to analyze. Option {D} filters findings before developers see them, which avoids the analysis step entirely and may hide genuine issues that happen to have low confidence."
  },
  {
    "id": 478,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "The automated review pipeline generates about 16 findings per PR, but only about 4 are genuine logic bugs. The noise falls into three categories: (1) style issues already enforced by your CI linter, (2) findings on auto-generated template code under src/gen/, and (3) rendering helper patterns that are intentional project conventions but resemble common anti-patterns. These same facts also matter to the pipeline's test-generation job and to developers' local Claude Code sessions. What is the most effective way to reduce the noise while preserving detection of real issues?",
    "options": [
      "Change the review prompt to say \"be conservative and only report findings you are highly confident about\" so borderline style and pattern findings drop out.",
      "Configure separate GitHub Action workflow files for each code area: one for generated code with findings suppressed, one for rendering code, and a general one.",
      "Add these suppression rules (skip lint duplicates, ignore src/gen/, require evidence for rendering findings) to the review job's prompt parameter in the workflow file.",
      "Document in the project's CLAUDE.md which patterns are intentional, that linting is handled separately by CI, and that src/gen/ contains generated template code."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "CLAUDE.md is the mechanism for giving CI-invoked Claude Code persistent project context, and because every Claude Code session in the repository loads it, documenting the CI-enforced linting, the generated src/gen/ code, and the intentional rendering patterns there serves the review job, the test-generation job, and local sessions at once. Option {A} is a vague confidence instruction that does not say which categories to skip and tends to suppress real bugs as well. Option {B} adds workflow complexity to what is an information problem. Option {C} would help only the review job, leaving test generation and local sessions without the same context."
  },
  {
    "id": 479,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 5,
    "type": "single",
    "question": "Your code review prompts include both implementation changes and the corresponding test file. The model correctly flags functions that have no tests at all, but misses conditional branches and error-handling paths within tested functions that lack coverage. The prompt already contains a detailed instruction to check that every branch and error path has a test, yet results remain inconsistent. What is the most effective way to improve detection of branch-level coverage gaps without overcomplicating the pipeline?",
    "options": [
      "Add 2-3 few-shot examples showing code with an uncovered branch paired with a review comment that names the specific missing test case.",
      "Restructure the prompt to interleave implementation and tests, presenting each function followed immediately by its test cases.",
      "Build a multi-pass pipeline where separate LLM calls first extract all conditional branches, then cross-reference each against test assertions.",
      "Rewrite the instruction as a longer step-by-step checklist that requires enumerating every branch and exception path before reviewing."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When detailed instructions alone produce inconsistent results, few-shot examples are the most effective lever, and branch-level coverage gaps are exactly the kind of ambiguous case where a worked example shows the model what to look for and lets it generalize to new code. Option {D} adds more of the same kind of instruction that is already failing. Option {B} changes how the input is presented but not what the model looks for. Option {C} adds pipeline complexity that the stem asks you to avoid before trying a prompt-level fix."
  },
  {
    "id": 480,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "During initial testing of the automated review pipeline, you notice that reviews on large PRs (50+ changed files) sometimes take over 20 minutes and cost $8-12 per run due to extensive agentic loops—Claude reads files, runs analysis tools, and iterates many times. Your team needs each invocation to abort once it reaches a fixed iteration count and a fixed dollar amount, enforced by Claude Code itself rather than the surrounding job runner. Which configuration change directly enforces both of those per-invocation caps?",
    "options": [
      "Set --permission-mode compact to auto-deny any tool permission requests not in the explicitly allowed set.",
      "Set timeout-minutes: 5 on the GitHub Actions job step and monitor per-run costs via the Anthropic Console usage dashboard.",
      "Add --max-turns 18 --max-budget-usd 2.00 to the claude -p invocation to cap iterations and spend.",
      "Switch the --model flag to a smaller, cheaper model so each iteration uses fewer tokens and lower per-call cost."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The --max-turns and --max-budget-usd flags are Claude Code CLI parameters that directly cap agentic iterations and dollar spend per invocation, enforced by Claude Code itself as the question requires. Option {A} controls permission behavior, not iteration or cost limits. Option {B} relies on external CI job timeout and a dashboard, not Claude Code's own enforcement. Option {D} may reduce per-call cost but provides no hard cap on iterations or total spend, and large PRs could still loop expensively with a smaller model."
  },
  {
    "id": 481,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 5,
    "type": "single",
    "question": "Your pipeline reviews every PR using a single API call with a static prompt containing the diff and full text of each changed file—unchanged files are not included. Reviews are posted asynchronously and don’t block PR creation. Developers report that reviews consistently miss bugs involving cross-file interactions—for example, a PR renames a function’s parameters but the review doesn’t flag callers in unchanged files that still use the old argument order. Evaluation shows cross-file bugs account for 35% of production incidents from reviewed PRs. What is the most effective change to your review design?",
    "options": [
      "Use static analysis to build a dependency graph of changed code, then expand the prompt to include all files within two dependency hops of any changed file.",
      "Run parallel review passes per changed file with direct dependents included in each pass, then aggregate and deduplicate findings using a final summarization call.",
      "Redesign the review as a turn-limited agentic task where the model can read files and search the codebase via tools, following references to verify cross-file findings.",
      "Add chain-of-thought instructions asking the model to list all external references in the diff, then reason step-by-step about how each change might affect callers in other files."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "An agentic review design where the model can read files and search the codebase via tools allows it to follow references from changed code to their callers in unchanged files, directly addressing the root cause of missed cross-file bugs. This approach scales naturally because the model explores only the relevant dependency paths rather than requiring pre-computed context. Option {A} uses static heuristics that may include irrelevant files while missing indirect dependencies beyond two hops. Option {B} reviews files in isolation even with direct dependents, potentially missing transitive interaction bugs. Option {D} asks the model to reason about callers it cannot see, which is fundamentally limited since the unchanged files are not in the context."
  },
  {
    "id": 482,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "Your automated review calls the Claude API for each PR, using tool_use with a report_findings tool that returns a JSON array of finding objects (each with file_path, line_number, severity, category, and description). During testing on a large PR touching 30+ files, the response hits the max_tokens limit and the output is truncated mid-JSON, causing your pipeline’s parser to fail. What is the most effective way to handle this?",
    "options": [
      "Add retry logic that detects truncated JSON and re-sends the request with instructions to report only critical and high severity findings.",
      "Switch from tool_use to prompting Claude to return findings as a markdown list.",
      "Split the review into multiple API calls that each analyze a subset of the changed files, then merge the resulting findings arrays.",
      "Increase max_tokens to the model’s maximum and instruct Claude to keep finding descriptions under 50 words each."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Splitting the review into multiple API calls that each analyze a subset of changed files ensures each call produces output well within the max_tokens limit, and merging the resulting arrays produces complete coverage without truncation. This is a robust architectural solution that scales with PR size. Option {A} sacrifices recall by filtering to only critical findings, potentially missing important bugs. Option {B} abandons structured tool_use output, losing the reliable JSON schema enforcement that tool_use provides. Option {D} is fragile because even with maximum tokens and shorter descriptions, sufficiently large PRs can still exceed the limit."
  },
  {
    "id": 483,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "Your test generation produces unit tests for new code, but reviews show 55% are low-value: trivial assertions that only verify functions don’t throw exceptions, tests duplicating existing coverage, or tests ignoring your team’s fixture conventions. How do you reduce the rate of low-value tests being generated in the first place?",
    "options": [
      "Implement a two-phase generation where a second Claude call scores each test against quality criteria, filtering out low-scoring tests before presenting results to developers.",
      "Document testing standards in CLAUDE.md including valuable test criteria, available fixtures with intended use cases, and examples distinguishing meaningful behavioral tests from trivial assertions.",
      "Add post-generation coverage analysis that automatically filters out any generated test that doesn’t increase line coverage beyond what existing tests provide.",
      "Restrict test generation to directories where historical quality metrics show higher acceptance rates, disabling it for areas where generated tests consistently require heavy editing."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Documenting testing standards in CLAUDE.md including valuable test criteria, available fixtures, and examples distinguishing meaningful tests from trivial assertions addresses the generation problem at its source by giving the model the context it needs to produce high-quality tests from the first generation. CLAUDE.md is loaded at the start of every session, making these standards consistently available. Option {A} adds a filtering step after generation but does not prevent the model from producing low-value tests in the first place, wasting API calls. Option {C} filters by coverage metrics which cannot distinguish a meaningful behavioral test from a trivial assertion that happens to hit uncovered lines. Option {D} avoids the problem rather than solving it, reducing the tool's usefulness."
  },
  {
    "id": 484,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "After deploying the automated review, real bugs are slipping through. Your review prompt tells Claude to \"only report high-confidence issues you are certain about\" and to \"err on the side of not commenting.\" Developers like the low noise, but a race condition that caused a production outage was visible in a reviewed PR and went unreported. You need to substantially improve bug detection while keeping false positives manageable. What is the most effective approach?",
    "options": [
      "Add few-shot examples of race conditions, null dereferences, and error-handling gaps while keeping the high-confidence instruction to protect precision.",
      "Replace the confidence instructions with explicit criteria: report concurrency, null-handling, and error-handling bugs; skip style and local conventions.",
      "Include related test files, recent git history, and the module's dependency graph alongside the diff to give Claude richer signals about severity.",
      "Remove the conservative instructions, ask Claude to report every potential issue it notices, and let developers dismiss the findings they do not need."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Instructions like \"only report high-confidence issues\" do not reliably control precision and here they suppress real bugs; specific categorical criteria that say which issue types to report and which to skip restore recall for the bug classes that matter while keeping style noise out. Option {A} leaves the confidence filter in place, so the examples are still overridden by the instruction to stay silent when unsure. Option {C} adds context but does not change the instruction that kept the race condition unreported. Option {D} floods developers with low-value findings, and high false-positive rates erode trust in the accurate ones."
  },
  {
    "id": 485,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "Your automated reviewer uses a single prompt covering security issues, API design, and business logic correctness. Your evaluation suite shows strong recall for API design findings (82%) but poor recall for business logic edge cases in quiz scoring (34%). When you add few-shot examples of logic bugs to the prompt, logic recall improves to 41% but API design recall drops to 68%. How should you address this trade-off to improve detection across both categories?",
    "options": [
      "Replace the few-shot examples with a detailed checklist of specific logic edge cases to verify, such as division-by-zero in score calculations and boundary conditions in grading thresholds.",
      "Provide the full repository as context instead of just the changed files and surrounding code, giving the model deeper visibility into business logic patterns.",
      "Upgrade to a more capable model tier, since its stronger reasoning will handle both concern types in a single prompt and eliminate the recall trade-off.",
      "Split the review into separate focused prompts—one for security and API design, another for business logic—each with dedicated examples, then consolidate findings before posting."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Splitting the review into separate focused prompts for each concern category eliminates the attention competition that causes recall trade-offs when a single prompt must cover multiple domains. Each prompt gets dedicated examples and instructions optimized for its category, then findings are consolidated before posting. Option {A} replaces examples with a checklist which may improve logic recall but still competes for attention with the API design instructions in the same prompt. Option {B} provides excessive context that does not address the fundamental attention trade-off within a single prompt. Option {C} assumes the trade-off is a capability limitation rather than a prompt design issue, when the evidence shows it is caused by example competition within a shared prompt."
  },
  {
    "id": 487,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 6,
    "type": "single",
    "question": "Evaluation shows 94% extraction accuracy on short meeting transcripts (under 30 minutes) but only 68% on long ones (over 60 minutes), where discussions meander and decisions, owners, and dates are scattered throughout. Both lengths fit within the context window. Which change most effectively improves accuracy on the long transcripts?",
    "options": [
      "Extract from each section of the transcript in a focused pass, then run an integration pass that merges, deduplicates, and reconciles results.",
      "Have the model first summarize the key discussions and conclusions, then run structured extraction on that summary instead of the transcript.",
      "Ask the model to review its own extraction against the transcript in the same request and correct anything it missed before returning.",
      "Upgrade to a more capable model tier, since the long transcripts already fit in context and the failures reflect limited reasoning ability."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Accuracy falls because attention is diluted across a long, meandering input, so focused per-section passes followed by an integration pass (the same pattern as per-file plus cross-file code review) give each part consistent attention while still catching items that span sections. Option {B} extracts from a summary, and summarization tends to drop exactly the specific dates, owners, and figures the schema needs. Option {C} asks the same instance to check work it already believes is complete, which is a weak check. Option {D} does not address the structural cause, since fitting in context is not the same as giving every part equal attention."
  },
  {
    "id": 488,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your system extracts event metadata (date, location, organizer, attendee_count) from news articles using a JSON schema with all nullable fields. During evaluation, you observe the model frequently generates plausible but incorrect values for fields not mentioned in the article—for example, outputting “500” for attendee_count when the source contains no attendance information. What’s the most effective way to reduce these false extractions?",
    "options": [
      "Upgrade to a more capable model tier with improved instruction-following to reduce hallucination tendencies.",
      "Add prompt instructions to return null for any field where information is not directly stated in the source.",
      "Make all schema fields required (non-nullable) with strict validation rules to ensure the model only outputs verifiable data.",
      "Add a post-processing step using a second LLM call to verify each extracted value exists in the source document."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Explicit prompt instructions to return null for fields not directly stated in the source document prevent the model from fabricating plausible values, directly addressing the hallucination pattern with nullable fields. Option {A} does not address the root issue since even capable models will fill nullable fields with plausible values unless explicitly instructed not to. Option {C} makes fields required and non-nullable, which is the opposite of what is needed and would force the model to always provide values even when information is absent. Option {D} adds cost and latency with a second LLM call for verification when the problem can be solved with clear extraction instructions."
  },
  {
    "id": 489,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Your system has been operating with 100% human review for 3 months. Analysis shows that extractions with model confidence ≥90% have 97% accuracy overall. To reduce reviewer workload, you plan to automate high-confidence extractions. Before deploying, what validation step is most critical?",
    "options": [
      "Run a two-week pilot routing 25% of high-confidence extractions directly to downstream systems and monitor error reports.",
      "Compare accuracy at different confidence thresholds (85%, 90%, 95%) to find the optimal cutoff that maximizes automation while minimizing errors.",
      "Analyze accuracy by document type and field to verify high-confidence extractions perform consistently across all segments, not just in aggregate.",
      "Verify that 97% accuracy meets requirements for all downstream systems that consume the extracted data."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Analyzing accuracy by document type and field reveals whether the 97% aggregate accuracy masks poor performance on specific segments, since high-confidence extractions may perform well on common document types but fail on rarer categories. Option {A} risks exposing downstream systems to errors without understanding where failures concentrate. Option {B} optimizes the threshold numerically but does not reveal whether certain document types or fields are systematically unreliable at any threshold. Option {D} verifies downstream tolerance for the error rate but does not identify hidden failure modes that could cause concentrated errors in specific contexts."
  },
  {
    "id": 490,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline processes invoices and extracts line items, subtotals, tax amounts, and grand totals. During evaluation, you discover that in 16% of extractions, the sum of extracted line item amounts doesn’t match the extracted grand total—sometimes due to OCR errors in the source document, sometimes due to extraction mistakes by the model. Downstream accounting systems reject records with mismatched totals. What’s the most effective approach to improve extraction reliability?",
    "options": [
      "Implement post-processing that automatically adjusts line item amounts proportionally when their sum doesn’t match the stated total.",
      "Add few-shot examples demonstrating invoices where extracted line items sum correctly to the stated total, encouraging the model to produce mathematically consistent extractions.",
      "Extract line items and totals independently, then use a separate validation model to reconcile discrepancies by determining which extracted values are most likely correct.",
      "Add a “calculated_total” field where the model sums extracted line items alongside a “stated_total” field. Flag records for human review when values differ."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Adding a calculated_total field alongside a stated_total makes discrepancies explicit and auditable rather than silently correcting them. When OCR errors in source documents cause genuine mismatches, no automated system can reliably determine which value is correct, so flagging for human review is the safest path for accounting accuracy. Option {A} silently alters financial data, which is unacceptable for accounting systems. Option {B} helps the model produce consistent extractions but cannot fix cases where the source document itself contains OCR errors. Option {C} adds complexity with a second model that still cannot determine ground truth from a corrupted source."
  },
  {
    "id": 491,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 6,
    "type": "single",
    "question": "After implementing tool use with strict schema definitions, JSON syntax errors are eliminated, but 5% of extractions still have valid JSON with empty arrays or null values for required fields like citations and methodology. Spot-checking reveals that source documents contain this information, but in varied formats—inline citations vs. bibliographies, methodology sections vs. details embedded in introductions. What’s the most effective way to address these failures?",
    "options": [
      "Build a regex-based post-processing layer that scans source documents for citation patterns and methodology keywords, populating empty fields when the model fails to extract.",
      "Add few-shot examples demonstrating extractions from documents with varied structures—showing how to identify citations in different formats and locate methodology details across section types.",
      "Implement retry logic that re-sends requests when validation detects empty required fields.",
      "Modify your schema to make citations and methodology optional, and flag incomplete records for manual review rather than failing validation."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Few-shot examples demonstrating extraction from documents with varied structures directly teach the model where to find citations and methodology details regardless of formatting conventions. Showing 2-3 complete input-output pairs with inline citations, bibliographies, embedded methodology, and dedicated sections addresses the root cause: the model fails to recognize information presented in unfamiliar layouts. Option {A} uses brittle regex patterns that cannot handle the full variety of document formats. Option {C} retries without modification and produces identical failures since the model lacks guidance on where to look. Option {D} avoids the problem rather than solving it, reducing extraction completeness."
  },
  {
    "id": 492,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "After deployment, you find that 12% of extractions contain semantic errors that pass JSON schema validation (e.g., a duration like “30 minutes” incorrectly placed in an ingredient quantity field). Human reviewers have capacity to check only 20% of extractions. Which approach most effectively allocates reviewer attention?",
    "options": [
      "Prioritize review of all extractions where required fields are empty or explicitly marked as not found.",
      "Randomly sample 20% of extractions for review, using corrections to track accuracy and identify error patterns.",
      "Have the model output field-level confidence scores, then calibrate review thresholds using a labeled validation set.",
      "Review all extractions from documents with formatting anomalies such as unusual layouts or mixed content types."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Field-level confidence scores calibrated against a labeled validation set let you route the most uncertain extractions to reviewers, maximizing the error-detection rate within your 20% review capacity. Calibration ensures the thresholds reflect actual error likelihood rather than uncalibrated model self-assessment. Option {A} only catches missing data, not semantic errors where fields are populated with wrong values. Option {B} uses random sampling which is less efficient at catching errors than targeted confidence-based routing. Option {D} assumes formatting anomalies correlate with semantic errors, which may miss errors in well-formatted documents."
  },
  {
    "id": 493,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "Monitoring shows 12% of extractions fail Pydantic validation with specific errors like “expected float for quantity, got ‘2 to 3’”. Retrying these requests without modification produces identical failures. What’s the most effective approach to recover from these validation failures?",
    "options": [
      "Implement a secondary pipeline using a larger model tier to reprocess documents that fail validation.",
      "Set temperature to 0 to eliminate output variability and ensure consistent formatting.",
      "Pre-process source documents to standardize problematic formats before sending them for extraction.",
      "Send a follow-up request including the validation error, asking the model to correct its output."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Sending a follow-up request that includes the original document, the extracted result, and the specific validation error gives the model full context to correct its mistakes, which is more effective than blind retries. The documentation confirms that retry logic without context about what went wrong is less effective than showing the model its specific errors. Option {A} wastes resources on a larger model when the issue is ambiguous source formatting, not model capability. Option {B} sets temperature to 0 which reduces randomness but does not fix structural extraction issues like range values. Option {C} adds preprocessing complexity and may lose information from the source documents."
  },
  {
    "id": 494,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You’ve asked Claude to write a data migration script, but the initial output doesn’t correctly handle records with null values in required fields. What’s the most effective way to iterate toward a working solution?",
    "options": [
      "Provide a test case with example input containing null values and the expected output, then ask Claude to fix it.",
      "Describe the null value problem in detail and ask Claude to regenerate the entire script with improved edge case handling.",
      "Add “think harder about edge cases” to your prompt and request a complete rewrite of the migration logic.",
      "Manually edit the generated code to fix the null handling, then continue working with Claude on other parts."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Providing a concrete test case with example input containing null values and expected output gives Claude a verifiable target to fix against, enabling goal-driven iteration where success is objectively measurable. Option {B} describes the problem abstractly without a concrete verification criterion, making it harder for Claude to confirm the fix works. Option {C} uses vague instruction language that does not specify what correct behavior looks like. Option {D} bypasses Claude's ability to learn from the issue and iterate on the broader solution."
  },
  {
    "id": 495,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "A critical bug is affecting production users. Error logs show exceptions in the OrderProcessing module with a clear stack trace pointing to a specific function. You haven’t worked with this module before. What’s the most effective approach?",
    "options": [
      "Use direct execution to examine the stack trace, read the relevant code, and implement a fix once you identify the root cause.",
      "Start with direct execution to gather initial information, then switch to plan mode to design a comprehensive solution before implementing any changes.",
      "Use plan mode to analyze the error in context of the module’s design, enumerate potential root causes, and prioritize fixes systematically.",
      "Enter plan mode to explore the module’s architecture and dependencies before attempting any fixes."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a clear stack trace points to a specific function and the bug is affecting production users, direct execution is the most effective approach—examine the stack trace, read the relevant code, identify the root cause, and implement a fix with minimal delay. Plan mode adds unnecessary overhead when the error location is already well-defined by the stack trace. Options {B}, {C}, and {D} all involve plan mode for upfront exploration and analysis, which is more appropriate for ambiguous problems or architectural decisions, not a targeted bug with a clear stack trace in a time-critical production scenario."
  },
  {
    "id": 496,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "You've documented API error handling conventions in the CLAUDE.md at your project root, specifying that endpoint handlers should use a custom ApiError class. Over several sessions, Claude Code sometimes follows these conventions and sometimes falls back to generic try/catch blocks with string messages. The inconsistency varies from session to session rather than by file. What is the most efficient first diagnostic step?",
    "options": [
      "Add more detailed code examples to the project CLAUDE.md showing the exact ApiError usage pattern for each endpoint type.",
      "Run /memory in an affected session to see which memory files are loaded and confirm the project CLAUDE.md is one of them.",
      "Review ~/.claude/CLAUDE.md for conflicting error-handling guidance that could be overriding the project conventions in some sessions.",
      "Move the error handling instructions into .claude/rules/api-handlers.md with paths frontmatter scoped to the API handler files."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Behavior that varies from session to session points first to differences in which memory files are loaded, and /memory shows exactly that, so Option {B} confirms or rules out a loading problem immediately. Option {C} assumes a conflict, but a user-level file loads in every session and would cause consistent rather than intermittent deviation, so it is a later step if the files prove to be loaded. Options {A} and {D} change the configuration before anything has been diagnosed, and neither helps if the project CLAUDE.md is not being loaded in the affected sessions."
  },
  {
    "id": 497,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 2,
    "type": "single",
    "question": "Your team has connected a custom MCP server named devops to Claude Code. Besides tools, the server exposes MCP prompts such as deploy_checklist and incident_response. How do these MCP prompts become available to developers in Claude Code?",
    "options": [
      "They appear as slash commands such as /mcp__devops__deploy_checklist that a developer invokes explicitly, passing arguments after the command name.",
      "They are listed as @-mentionable resources alongside files, and their content is fetched and attached to the message when a developer references them.",
      "They are registered alongside the server's tools, and the model calls them automatically whenever it judges a prompt relevant to the current task.",
      "They are prepended to every conversation as additional system-level context, shaping Claude's behavior throughout the session without being invoked."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Claude Code surfaces MCP prompts as slash commands named /mcp__<server>__<prompt>, so the developer triggers them explicitly and can pass arguments, as in Option {A}. Option {B} describes MCP resources, which are referenced with @ mentions rather than invoked as commands. Option {C} confuses prompts with tools: tools are invoked by the model, while prompts are templates the user invokes. Option {D} is wrong because prompts are loaded on demand when invoked, not injected into every session."
  },
  {
    "id": 498,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 2,
    "type": "single",
    "question": "Your team has three requirements for Claude Code in your project: (1) Claude must never modify files in db/migrations/; (2) Claude should prefer your custom logging module over console.log; (3) every TypeScript file must be formatted with Prettier after each edit. All three are currently written as instructions in the project CLAUDE.md. During a complex refactoring session, a developer discovers that Claude edited a migration file. How should you restructure these requirements across Claude Code's configuration mechanisms?",
    "options": [
      "Rewrite all three requirements in CLAUDE.md with stronger directive language, adding examples of Claude refusing to edit migrations and running Prettier after edits.",
      "Configure hooks for all three: a PreToolUse hook blocking edits to db/migrations/, a PreToolUse hook injecting the logging convention before every edit, and a PostToolUse Prettier hook.",
      "Add an Edit deny rule for db/migrations/** in the project settings, keep the logging preference in CLAUDE.md, and add a PostToolUse hook that runs Prettier on edited TypeScript files.",
      "Move all three into .claude/rules/ files with paths frontmatter: one scoped to db/migrations/** forbidding edits, and others scoped to **/*.ts for logging and formatting."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Each requirement needs a mechanism matched to how strictly it must hold: the migration ban needs deterministic enforcement, which a permission deny rule provides; the logging preference is soft guidance that belongs in CLAUDE.md; and automatic formatting is an action only a PostToolUse hook can trigger, so Option {C} is correct. Option {A} keeps everything as instructions, which have a non-zero failure rate, as the migration edit already showed. Option {B} enforces the hard rules correctly but over-engineers a style preference into an edit-time hook when always-loaded CLAUDE.md guidance is the appropriate place for it. Option {D} moves everything into path-scoped rules, which are still instructions the model reads, so they can neither guarantee the migration block nor run Prettier."
  },
  {
    "id": 499,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "single",
    "question": "Your team frequently migrates React components to Vue. You’ve written a step-by-step workflow for Claude Code to follow during each migration, and you want every developer on the team to invoke it by typing /migrate-component. The workflow should stay in sync as the team iterates on it. Where should you place the skill file?",
    "options": [
      "In .claude/skills/migrate-component/SKILL.md at the project root, committed to version control.",
      "In the project’s .claude/settings.json using a skillOverrides entry to register and define the workflow.",
      "As a detailed instruction block in the project’s root CLAUDE.md file.",
      "In ~/.claude/skills/migrate-component/SKILL.md on each developer’s machine."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Placing the skill file in .claude/skills/migrate-component/SKILL.md at the project root and committing it to version control makes it available to every developer who clones the repository and keeps it in sync as the team iterates on the workflow. Option {B} incorrectly uses settings.json which is for configuration, not skill definitions. Option {C} puts the workflow in CLAUDE.md which loads every session regardless of relevance and is not invocable as a slash command. Option {D} requires each developer to manually maintain the file on their machine, preventing team-wide synchronization through version control."
  },
  {
    "id": 500,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You’re implementing a new payment processing module that must follow your project’s established patterns for database transactions, error handling, and audit logging. You’ve identified three existing modules that exemplify these patterns: db_utils.py, error_handlers.py, and audit_logger.py. This is a one-off integration task—these patterns are well-documented in your team wiki and don’t need additional project-level documentation. What’s the most effective approach?",
    "options": [
      "Add documentation of each pattern to your CLAUDE.md file, establishing them as project conventions that Claude will apply automatically.",
      "Ask Claude to explore your codebase to find and understand the transaction, error handling, and logging patterns before generating the new module.",
      "Describe the patterns from the three modules in natural language in your prompt, explaining the transaction handling approach, error format, and logging conventions Claude should follow.",
      "Use @ references to include the three modules directly in your prompt, giving Claude concrete code examples of the patterns to follow."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Using @ references to include the three pattern files directly in the prompt gives Claude concrete, complete code examples to follow, which is the most reliable way to ensure pattern adherence for a one-off task. Option {A} adds permanent project documentation for a one-off task, violating the stated constraint that additional project-level documentation is unnecessary. Option {B} relies on Claude's exploration which may miss relevant details or find inconsistent examples. Option {C} describes patterns in natural language which is less precise than showing the actual implementation code and risks misinterpretation of the exact conventions."
  },
  {
    "id": 501,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You’re implementing a caching layer for API responses to speed up the /products endpoint. You have a rough idea—Redis with a 5-minute TTL—but you’re new to production caching and aren’t sure what other considerations a robust implementation requires. What’s the most effective way to start your iterative workflow?",
    "options": [
      "Write a specification with your known requirements and “TBD” markers for uncertain areas, having Claude propose solutions for each TBD as it implements.",
      "Use plan mode to analyze the current /products endpoint implementation, then provide your caching requirements once Claude explains how the existing code is structured.",
      "Ask Claude to interview you about the caching requirements before implementing, surfacing considerations like invalidation strategies, cache layers, consistency guarantees, and failure modes.",
      "Start with a minimal request: “Add Redis caching to /products with 5-minute TTL.” Add features and fix issues through follow-up prompts as problems surface during testing."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Asking Claude to interview you about caching requirements surfaces considerations you may not have thought of—invalidation strategies, cache layers, consistency guarantees, failure modes—before any code is written, filling knowledge gaps systematically. Option {A} leaves TBD markers which means Claude must guess at solutions without understanding your constraints. Option {B} focuses on exploring existing code rather than helping you identify what you don't know about caching. Option {D} starts implementation immediately without exploring the unknowns, leading to potentially costly rework when unforeseen issues like cache invalidation or thundering herds arise."
  },
  {
    "id": 502,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You've asked Claude Code to build a PDF report generation feature. The implementation queries the database correctly, but the output has formatting issues: table columns are too narrow and truncate content, dates display without proper formatting, and page breaks fall in the wrong places. These issues interact: changing column widths affects how dates wrap, and page breaks depend on content height. What is the most effective approach for iterating toward a working solution?",
    "options": [
      "Start a fresh session with a detailed prompt that specifies all of the formatting requirements upfront.",
      "Describe all three issues in one detailed message with exact specifications for each, so Claude can resolve them together in a single update.",
      "Show Claude an example of a correctly formatted report and ask it to match that output instead of listing the specific technical issues.",
      "Fix column widths first with specific measurements and verify, then fix date formatting, then page breaks, testing after each change."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "When fixes interact, putting them in a single detailed message lets Claude balance the constraints together (column widths, date wrapping, and the content height that drives page breaks), so Option {B} is the most effective. The one-at-a-time iteration in Option {D} suits independent issues; here each later fix can undo an earlier one, causing repeated rework. Option {A} throws away the working database logic and gains nothing over precise feedback on the current implementation. Option {C} swaps precise, already-identified specifications for an example Claude must reverse-engineer, which helps when prose is interpreted inconsistently but not when the exact problems are known."
  },
  {
    "id": 503,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "A security audit requires updating your authentication library from v2 to v3. The migration guide documents breaking changes: authenticate() now returns a Promise instead of accepting a callback, the user type has restructured fields, and three deprecated methods were removed. Grep shows the library is imported in 45 files across several modules. What’s the most effective approach?",
    "options": [
      "Update the dependency version, run the test suite, and use Claude Code to fix each failure as it appears.",
      "Create a custom slash command encapsulating the migration transformations, then execute it against each file without prior codebase exploration.",
      "Enter plan mode to explore library usage across modules, map affected code paths, then create a migration strategy before implementing.",
      "Paste the migration guide’s breaking changes into your prompt and use direct execution to update all usages across the 45 files."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Plan mode is ideal for large-scale migrations affecting 45 files across multiple modules because it allows Claude to explore usage patterns, map dependencies, and create a coherent migration strategy before making changes that could introduce inconsistencies. Option {A} is reactive and may miss systemic patterns—fixing failures one at a time across 45 files risks inconsistent migration approaches. Option {B} skips understanding the codebase's specific usage patterns which may differ from generic migration transformations. Option {D} jumps into direct execution across 45 files without understanding how the library is used in different contexts, risking incomplete or inconsistent updates."
  },
  {
    "id": 504,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 2,
    "type": "single",
    "question": "Your team’s CLAUDE.md includes a rule: “Use 4-space indentation and always run Prettier formatting.” Despite this, code reviews reveal that roughly 30% of files Claude Code generates use inconsistent formatting—sometimes 2-space indentation, sometimes missing trailing commas. Adding emphasis (“IMPORTANT: You MUST use Prettier formatting”) reduces violations to about 15%, but doesn’t eliminate them. What is the most effective way to ensure all generated code is consistently formatted?",
    "options": [
      "Extract the formatting rules into a dedicated skill that Claude loads automatically when generating code, with more detailed examples of correct formatting.",
      "Add a Stop hook with a prompt-based check that evaluates whether generated code follows formatting standards and prompts Claude to fix violations.",
      "Configure a PostToolUse hook with an Edit/Write matcher that automatically runs Prettier on each file Claude modifies.",
      "Split the formatting rules into path-scoped .claude/rules/ files that load when Claude works on matching file types."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "A PostToolUse hook with an Edit/Write matcher deterministically runs Prettier on every file Claude modifies, guaranteeing consistent formatting regardless of what the model generates—this is a mechanical enforcement that cannot be violated. Option {A} still relies on the model following instructions, which has already been shown to fail 15% of the time even with emphasis. Option {B} uses a prompt-based check which itself is probabilistic and adds latency without deterministic guarantees. Option {D} provides more targeted instructions but remains advisory guidance that the model can inconsistently follow, just as the original CLAUDE.md rule was."
  },
  {
    "id": 505,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "single",
    "question": "You’re implementing a complex graph traversal algorithm with specific performance requirements and edge cases to handle (disconnected nodes, cycles, weighted edges). You want to structure your workflow for efficient iterative refinement with Claude. What approach will most effectively enable progressive improvement across multiple iterations?",
    "options": [
      "Write a test suite covering expected behavior, edge cases, and performance requirements before implementation. Ask Claude to write code that passes the tests, then iterate by sharing test failures with each refinement request.",
      "Provide Claude with a detailed natural language specification of the algorithm, including all requirements and edge cases. Review each output manually and provide descriptive feedback on what behavior needs to change.",
      "Have Claude extensively research the algorithm and create a detailed implementation plan using extended thinking, then implement the complete solution based on that plan.",
      "Provide Claude with a reference implementation from documentation, then ask it to rewrite the code to match your codebase style and add the required edge case handling, comparing outputs against the reference."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Writing a test suite first establishes objective, verifiable success criteria for the algorithm's behavior, edge cases, and performance requirements, enabling efficient iteration by sharing concrete test failures rather than subjective feedback with each refinement cycle. Option {B} relies on manual review and descriptive feedback which is slower and less precise than automated test results. Option {C} front-loads planning without establishing verification criteria, making it difficult to confirm correctness during iteration. Option {D} depends on having a reference implementation available and focuses on style adaptation rather than progressive refinement through testing."
  },
  {
    "id": 506,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You’re tasked with adding real-time updates to the application. This could be implemented using WebSockets, Server-Sent Events, or polling, each with different complexity, browser support, and infrastructure requirements. What’s the most effective way to begin this task?",
    "options": [
      "Use direct execution to implement polling first, then evaluate whether to upgrade to WebSockets later.",
      "Enter plan mode to explore the architecture, evaluate trade-offs, and present options for team approval before implementing.",
      "Start direct execution with WebSockets, then refactor if infrastructure issues arise.",
      "Use direct execution with a prompt asking Claude to analyze all approaches and implement the one it determines is best."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Architectural decisions with significant trade-offs in complexity, browser support, and infrastructure requirements are ideal for plan mode, which allows Claude to explore options, present analysis, and get team approval before committing to an implementation path. Option {A} prematurely commits to polling without evaluating whether it meets the requirements. Option {C} prematurely commits to WebSockets which may have infrastructure constraints that make it infeasible. Option {D} delegates an architectural decision entirely to Claude without team input, which is inappropriate for choices that affect infrastructure and long-term maintenance."
  },
  {
    "id": 507,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "Production logs show that when the agent handles complex billing disputes requiring 6+ tool calls, it sometimes exhausts its max_turns limit after gathering data but before completing resolution or escalating. The team’s goal is to guarantee that every customer interaction ends with either a completed resolution or a human handoff, regardless of how the agent loop terminates. Which approach achieves this guarantee?",
    "options": [
      "Implement a pre-tool-use hook that counts tool invocations and terminates the loop with an automatic escalation once the agent reaches 80% of its max_turns limit.",
      "Add system prompt instructions telling the agent to call escalate_to_human with a summary of its findings whenever it determines it cannot complete resolution within its remaining actions.",
      "Split the workflow into two sequential agent invocations—a first agent gathers information via get_customer and lookup_order, then a second agent receives that data and handles process_refund or escalate_to_human, each with separate turn budgets.",
      "Add orchestration-layer code that checks the agent’s outcome after each loop termination—if the loop ended without a completed resolution or escalation, programmatically call escalate_to_human with the accumulated conversation context and tool results."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Orchestration-layer code that checks outcomes after each loop termination provides a deterministic guarantee regardless of how the agent loop ends, whether by max_turns exhaustion, an unexpected error, or normal completion. This programmatic check ensures every interaction concludes with either a resolution or escalation. Option {A} (pre-tool-use hook at 80% capacity) adds complexity and may prematurely terminate productive work without covering all termination paths. Option {B} relies on system prompt instructions which cannot guarantee behavior since the agent may exhaust turns before acting on them. Option {C} splits the workflow but does not guarantee completion if the second agent also exhausts its turn budget."
  },
  {
    "id": 508,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Anthropic’s tool use documentation states: “Write instructive error messages. Instead of generic errors like ‘failed’, include what went wrong and what Claude should try next.” A billing dispute agent uses lookup_order, which catches all exceptions and returns a tool_result with is_error: true and the message “Tool execution failed”. Monitoring shows two failure modes: the agent retries the identical call until hitting the turn limit, or it immediately calls escalate_to_human without trying alternative tools. Which change follows the documented recommendation and gives Claude the information it needs to select the correct recovery action for each error type?",
    "options": [
      "Implement retry logic with exponential backoff inside each tool implementation so transient errors are resolved transparently within the tool before any failure result is surfaced to Claude in the agent loop.",
      "Remove is_error: true and return the error details as normal tool content, so Claude reasons about the response as data rather than treating it as a flagged failure condition that biases retry behavior.",
      "Return error-type-specific messages with is_error: true, e.g., “Order not found—try get_customer to search by phone” for data errors and “Database timeout (transient)—retry should succeed” for infrastructure errors.",
      "Add an error classification step in the agentic loop that intercepts tool errors before Claude sees them, tags each as “retry,” “try_alternative,” or “escalate,” and appends that recommendation to the tool result."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Returning error-type-specific messages with is_error: true directly follows the documented recommendation to write instructive error messages that tell Claude what went wrong and what to try next. Messages like \"Order not found—try get_customer to search by phone\" give Claude the exact information needed to select the correct recovery action for each failure mode. Option {A} hides errors from Claude entirely, preventing it from informing the customer or choosing alternative approaches when retries alone cannot help. Option {B} removes the is_error flag, which loses the semantic signal that a failure occurred and may cause Claude to treat error details as normal data. Option {D} adds an interception layer that duplicates what well-crafted error messages already accomplish."
  },
  {
    "id": 509,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "When implementing your lookup_order MCP tool, the backend sometimes returns errors (e.g., a malformed order number or a temporary database failure). What is the correct pattern for communicating these errors back to the agent?",
    "options": [
      "Return a success response with a “status” field indicating the error type.",
      "Throw an exception from the tool handler so the agent framework can catch and log it.",
      "Return the error message in the tool result content with the isError flag set to true.",
      "Log the error server-side and return an empty result to avoid confusing the model."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The correct MCP pattern for communicating tool errors is to return the error message in the tool result content with the isError flag set to true, giving the model clear signal that the call failed along with actionable information about what went wrong. Option {A} disguises errors as successful responses, making it harder for the model to distinguish genuine results from failure states. Option {B} (throwing exceptions) crashes the tool handler rather than communicating structured information back to the agent. Option {D} hides the error entirely, preventing the model from informing the user or attempting recovery."
  },
  {
    "id": 510,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "Your agent has called lookup_order multiple times while investigating a customer’s return requests. Each response includes 40+ fields (items, shipping details, payment info, status history). Tool outputs now represent the majority of the conversation’s context. The customer mentions two more orders they want to discuss. What’s the most effective approach before making additional lookups?",
    "options": [
      "Have the model generate a natural language summary of each order’s key details, replacing structured responses with prose descriptions.",
      "Move all tool responses to a vector database with semantic indexing, retrieving relevant portions as the conversation continues.",
      "Proceed with additional lookups without modifying the existing tool output context.",
      "Extract only return-relevant fields (items, purchase date, return window, status) from each existing order response, removing verbose details."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Extracting only the return-relevant fields from existing order responses directly reduces context consumption while preserving the structured data the agent needs to continue the conversation. This targeted filtering removes verbose details (full shipping manifests, payment processing logs, complete status histories) that are irrelevant to the return discussion. Option {A} loses structured data by converting to prose, making subsequent reasoning less precise. Option {B} introduces unnecessary architectural complexity for what is a context management problem. Option {C} ignores the problem entirely and risks exhausting the context window with two more large responses."
  },
  {
    "id": 511,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "single",
    "question": "A customer raises three separate issues during one session: a refund inquiry (turns 1-15), a subscription question (turns 16-30), and a payment method update (turns 31-45). At turn 48, the customer asks “What happened with my refund?” The conversation is approaching context limits. What strategy best maintains the agent’s ability to address all issues throughout the session?",
    "options": [
      "Rely on MCP tools to re-fetch relevant information on demand when the customer references earlier issues.",
      "Extract and persist structured issue data (order IDs, amounts, statuses) into a separate context layer.",
      "Summarize earlier turns into a narrative description, preserving full message history only for the active issue.",
      "Implement sliding window context that retains the most recent 30 turns."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Extracting and persisting structured issue data (order IDs, amounts, statuses) into a separate context layer ensures all three issues remain accessible even as the conversation approaches context limits, without relying on expensive re-fetches or lossy summarization. This structured approach preserves the precise details needed to address callbacks like \"What happened with my refund?\" Option {A} wastes tool calls and turns re-fetching information already gathered, and may fail if external systems have changed. Option {C} loses precision through narrative summarization and still consumes significant context. Option {D} with a sliding window would drop the refund discussion entirely after 30 turns."
  },
  {
    "id": 513,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "single",
    "question": "A customer contacts the agent about a warranty claim on a power drill. Resolving this requires multiple sequential tool calls: get_customer to look up their account, lookup_order to find the purchase details, and then either process_refund or escalate_to_human depending on warranty eligibility. You’re implementing the agentic loop that orchestrates these steps using the Claude API. What is the primary mechanism your application uses to determine whether to continue the loop or stop?",
    "options": [
      "You manually set the tool_choice parameter to “none” after the final expected tool call to force Claude to stop requesting tools.",
      "You check whether Claude’s response contains a text content block—if text is present, the agent has produced its final answer and the loop should exit.",
      "You track the number of tool calls made and exit the loop once a preconfigured maximum is reached.",
      "You check the stop_reason field in each API response—the loop continues while it equals “tool_use” and exits when it changes to “end_turn” or another terminal value."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The primary mechanism for controlling an agentic loop is checking the stop_reason field in each API response—the loop continues making requests while stop_reason equals \"tool_use\" (indicating Claude wants to call another tool) and exits when it changes to \"end_turn\" or another terminal value. This is the fundamental signal the API provides for loop control. Option {A} (manually setting tool_choice to none) requires predicting when the agent is done, which defeats the purpose of an autonomous loop. Option {B} is unreliable because Claude may include text alongside tool_use blocks. Option {C} (counting tool calls) imposes an arbitrary limit rather than letting Claude signal natural completion."
  },
  {
    "id": 514,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "Your process_refund tool returns two types of errors: technical errors (“503 Service Unavailable”, “Connection timeout”) that are transient (~5% of calls), and business errors (“Order exceeds 30-day return window”, “Item already refunded”) that are permanent (~12% of calls). Monitoring shows the agent wastes 3-4 turns retrying business errors that can never succeed. Currently, both error types return only a plain text message to Claude. What’s the most effective way to reduce wasted retries while improving customer-facing response quality?",
    "options": [
      "Return structured error responses with retriable: false for business errors and a customer-friendly explanation for Claude to use.",
      "Add a check_refund_eligibility tool that must be called before process_refund to prevent business rule violations.",
      "Implement automatic retry logic at the tool level for technical errors only, passing business errors to Claude without retries.",
      "Add few-shot examples showing how to distinguish retriable from non-retriable errors by parsing error message text."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Returning structured error responses with a retriable field and customer-friendly explanation gives Claude the explicit metadata it needs to immediately distinguish transient failures (worth retrying) from permanent business rule violations (requiring a different response path). This eliminates wasted retries on business errors while providing ready-to-use customer messaging. Option {B} adds a prerequisite tool call that increases latency for every refund, not just the 12% that fail on business rules. Option {C} handles retries transparently but does not help Claude craft appropriate customer-facing responses for business errors. Option {D} requires Claude to parse unstructured text, which is fragile and does not scale as new error types are added."
  },
  {
    "id": 515,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 1,
    "type": "single",
    "question": "After expanding the agent’s MCP tools with delivery-specific capabilities (check_delivery_status, contact_driver, issue_credit, apply_promo_code, update_delivery_address, reschedule_delivery), the total tool count has grown from 4 to 10. Your evaluation suite shows tool selection accuracy has dropped from 88% to 71%. Log analysis reveals the majority of errors involve the agent selecting between semantically overlapping tools—calling issue_credit when process_refund was correct, and calling check_delivery_status when lookup_order already returns the needed data. Which approach structurally eliminates the semantic overlap identified in the logs as the error source?",
    "options": [
      "Split the tools across two sub-agents—a “financial resolution” agent with process_refund, issue_credit, and apply_promo_code, and a “delivery operations” agent with the remaining delivery tools—with a coordinator routing between them.",
      "Enable the tool search tool with defer_loading on the six new tools, keeping the original four always loaded, so the agent dynamically discovers specialized tools only when needed.",
      "Consolidate semantically overlapping tools—merge issue_credit and process_refund into a single resolve_compensation tool with an action parameter, and fold check_delivery_status into lookup_order with an optional include_tracking flag.",
      "Add few-shot examples to the system prompt demonstrating correct selection for each ambiguous tool pair, such as showing when issue_credit applies versus when process_refund is appropriate."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Consolidating semantically overlapping tools—merging issue_credit and process_refund into a single resolve_compensation tool with an action parameter, and folding check_delivery_status into lookup_order—directly eliminates the source of selection confusion identified in the logs. Fewer tools with clear, non-overlapping boundaries reduce ambiguity in tool selection. Option {A} (sub-agents) adds architectural complexity and still requires the coordinator to correctly route between agents, shifting the selection problem rather than eliminating it. Option {B} (deferred loading) reduces the visible tool count but does not fix the fundamental semantic overlap between tools. Option {D} (few-shot examples) treats the symptom rather than the structural cause and becomes brittle as tools evolve."
  },
  {
    "id": 516,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer sends: “This is frustrating. I’ve explained my issue twice and nothing is being resolved. I want to talk to a real person NOW.” The agent has not yet called any tools to investigate their account. What should the agent do?",
    "options": [
      "Immediately call escalate_to_human with the conversation history.",
      "Briefly explain what the agent can help with and offer to resolve the issue quickly, escalating only if the customer repeats their request.",
      "First call get_customer and lookup_order to gather account context, then escalate to a human agent.",
      "Acknowledge the frustration and ask one targeted question to understand the specific issue before escalating."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When a customer explicitly and emphatically requests to speak with a human, the agent should immediately honor that request by calling escalate_to_human with the conversation history. Attempting to investigate or redirect contradicts the customer's clearly stated preference and escalates frustration. Option {B} delays escalation and risks further frustrating a customer who has already made an unambiguous demand. Option {C} wastes time on tool calls the customer did not ask for and ignores their explicit request. Option {D} asks another question instead of acting on the clear directive, which would feel dismissive to an already frustrated customer."
  },
  {
    "id": 517,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "You’re implementing the escalation logic for when the agent should call escalate_to_human. Your team proposes four different approaches for triggering escalation. Which approach will most reliably identify cases that genuinely require human intervention?",
    "options": [
      "Build a rules engine that maps specific issue types, customer segments, and product categories to escalation decisions, removing the need for model judgment calls.",
      "Configure the agent to escalate after three consecutive tool calls that fail to resolve the customer’s stated issue, ensuring a reasonable attempt before involving a human.",
      "Instruct the agent to escalate when the customer requests a human, when the issue requires policy exceptions, or when the agent cannot make meaningful progress.",
      "Implement sentiment analysis that monitors for frustration indicators (negative language, repeated questions, exclamation marks) and trigger escalation when the frustration score exceeds a configured threshold."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Instructing the agent to escalate when the customer requests a human, when the issue requires policy exceptions, or when the agent cannot make meaningful progress covers the genuine scenarios requiring human intervention with appropriate flexibility for edge cases. This approach balances determinism with the contextual judgment needed for varied situations. Option {A} (rules engine) is brittle and cannot anticipate every scenario requiring escalation, leading to both over-escalation and missed cases. Option {B} (three failed tool calls) uses an arbitrary numeric threshold that ignores context—some issues genuinely need many calls, while others should escalate immediately. Option {D} (sentiment analysis) triggers on emotional signals rather than actual need, causing false positives from expressive customers and missing calm customers with genuinely complex issues."
  },
  {
    "id": 518,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 1,
    "type": "single",
    "question": "A customer returns 4 hours after their initial session about the same billing dispute. The previous 32-turn session contains lookup_order results showing “Status: PENDING, Expected resolution: 24-48 hours.” In testing, you observe that when resuming sessions with stale tool results, the agent often references the outdated data in responses (e.g., “I see your refund is still being processed”) even after subsequent fresh tool calls return different information. What approach most reliably handles returning customers?",
    "options": [
      "Start a new session, inject a structured summary of the previous interaction (issue type, actions taken, resolution status), then make fresh tool calls before engaging.",
      "Resume with full history and configure the agent to automatically re-call all previously-used tools at session start to ensure data freshness.",
      "Resume with full history and add a system prompt instruction telling the agent to always prefer the most recent tool results when multiple calls to the same tool exist in context.",
      "Resume with full history but filter out previous tool_result messages before resuming, keeping only the human/assistant turns so the agent must re-fetch needed data."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Starting a new session with a structured summary of the previous interaction plus fresh tool calls eliminates the stale data problem entirely while preserving relevant context about what was already done. The structured summary gives the agent history without polluting context with outdated tool results. Option {B} (re-calling all tools automatically) wastes turns and may fetch unnecessary data, and still leaves stale results in context alongside fresh ones. Option {C} (system prompt instruction to prefer recent results) is unreliable because models may still reference older data when reasoning over long contexts. Option {D} (filtering tool_results) forces blind re-fetching without the agent knowing what was previously investigated, potentially causing redundant work or missed context."
  },
  {
    "id": 519,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "After investigating a billing dispute over 25+ turns, you’ve identified that duplicate charges occurred due to a payment gateway timeout triggering retry logic. The required refund ($847) exceeds your $500 authorization limit. You need to call escalate_to_human, and the human agent won’t have access to your conversation transcript. What context should you pass to enable effective resolution?",
    "options": [
      "A structured summary: customer ID, root cause, refund amount, and recommended action.",
      "Your diagnosis and the refund amount only.",
      "The customer’s original complaint verbatim plus the tool result excerpts showing duplicate transactions.",
      "The complete conversation transcript with all tool results."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "A structured summary containing customer ID, root cause, refund amount, and recommended action gives the human agent everything needed to act efficiently without wading through irrelevant content. This is the right level of information density for a handoff where the human has no access to the conversation transcript. Option {B} omits the customer identifier and root cause details that the human needs to verify the situation. Option {C} provides raw data that forces the human to re-diagnose the issue rather than act on a clear recommendation. Option {D} passes an overwhelming 25+ turn transcript that wastes the human agent's time and may not even be accessible to them."
  },
  {
    "id": 521,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "Your productivity agent connects to three MCP servers: an issue tracker (search_issues, get_issue, create_comment), a documentation wiki (search_docs, get_page, list_spaces), and a database explorer (run_query, get_schema, list_databases). When engineers ask cross-system questions like “What database tables are affected by the authentication refactor in PROJ-1234?”, monitoring shows the agent makes 8-10 sequential tool calls, frequently issues exploratory calls because it lacks visibility into what content each server contains, and exhausts context space before completing complex investigations. What architectural change best leverages MCP capabilities to address these issues?",
    "options": [
      "Add a prepare_investigation tool to each server that accepts a natural language question and returns relevant content summaries.",
      "Add an orchestrator that routes questions to a single server based on keywords.",
      "Expose each server’s content catalog as MCP resources—issue summaries, documentation hierarchy, database schemas.",
      "Consolidate all three servers into a unified MCP server with cross-referencing capabilities."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Exposing each server's content catalog as MCP resources—issue summaries, documentation hierarchy, database schemas—gives the agent upfront visibility into what each server contains, eliminating exploratory tool calls that waste turns and context. Resources provide passive context that helps the agent make informed tool selections without trial-and-error discovery. Option {A} (prepare_investigation tool) still requires a tool call per server and shifts complexity into each server's implementation. Option {B} (keyword-based routing) is too simplistic for cross-system questions and would miss the multi-server nature of the query. Option {D} (consolidation) eliminates the modularity benefits of separate MCP servers and creates a monolithic system that is harder to maintain."
  },
  {
    "id": 522,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 4,
    "type": "single",
    "question": "An engineer’s exploration subagent spent 30 minutes analyzing a legacy payment system, reading 47 files and documenting data flows. The session was interrupted when the engineer’s connection dropped. While away, a teammate merged a PR that renamed two utility functions. The engineer wants to continue the same exploration. What’s the most effective approach?",
    "options": [
      "Launch a fresh subagent and include the prior transcript in the initial prompt for context.",
      "Launch a fresh subagent with a summary of prior findings.",
      "Resume the subagent from its previous transcript and inform it about the renamed functions.",
      "Resume the subagent from its previous transcript without mentioning the changes—the architecture understanding remains valid."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Resuming from the previous transcript preserves the 30 minutes of exploration context—47 files read, data flows documented—while informing the subagent about the renamed functions ensures it does not reference stale identifiers in its continued analysis. Option {A} includes the full prior transcript which may exceed context limits and is less efficient than resuming directly. Option {B} discards the detailed file-level context that took 30 minutes to build, replacing it with a lossy summary. Option {D} resumes without mentioning the renames, which risks the subagent referencing functions by their old names and producing incorrect analysis."
  },
  {
    "id": 523,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks the agent to find all files in the monorepo that import the @company/auth package to understand how authentication is used across services. Which built-in tool is most appropriate for this task?",
    "options": [
      "Read, starting with package.json files to trace dependency declarations.",
      "Bash, to execute find --type d --name \"*auth*\" and explore matching directories.",
      "Grep, to search for the import statement pattern across file contents.",
      "Glob, to find files with “auth” in their filename or path."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Grep searches for distinctive text patterns across file contents, making it the ideal tool for finding all files that contain a specific import statement like `import ... from '@company/auth'` or `require('@company/auth')`. Option {A} only finds dependency declarations in package.json, not actual usage patterns across source files. Option {B} searches directory names, which does not reveal which files actually import the package. Option {D} finds files with 'auth' in their path but does not examine file contents for import statements."
  },
  {
    "id": 524,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "Your agent needs to insert a new helper function into the middle of a 150-line utility module, between two existing functions. The Edit tool fails because its old_string parameter cannot find unique text to match—the file has repetitive docstrings, variable names, and structural patterns. What’s the most reliable way to complete this insertion?",
    "options": [
      "Use Read to load the file, add the function at the appropriate location, then Write the updated file.",
      "Use Bash to append the function definition to the end of the file using heredoc syntax.",
      "Use Edit with an extremely long old_string capturing 30+ lines of context to guarantee uniqueness.",
      "Use Edit’s replace_all parameter to target a common pattern and embed the new function in the replacement text."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "When the Edit tool cannot find unique text to match due to repetitive patterns, using Read to load the full file and then Write to output the complete updated file is the most reliable fallback for inserting content at a precise location. Option {B} appends to the end of the file rather than inserting between two specific functions in the middle. Option {C} with 30+ lines of context is fragile and wasteful when a Read-then-Write approach guarantees correct placement. Option {D} abuses replace_all by targeting a common pattern, which would corrupt the file by replacing all occurrences rather than inserting at one specific location."
  },
  {
    "id": 526,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 5,
    "type": "single",
    "question": "Your code review assistant needs to analyze pull requests and provide feedback on three aspects: code style compliance, potential security issues, and documentation completeness. Each aspect requires reading files, running analysis tools, and generating a report section. The review process follows the same three-step workflow for every PR. Which task decomposition pattern is most appropriate for this workflow?",
    "options": [
      "Prompt chaining—break the review into sequential steps where each aspect (style, security, documentation) is analyzed separately, with outputs combined in a final synthesis step.",
      "Single comprehensive prompt—include all instructions in one prompt and let the model handle all three aspects simultaneously.",
      "Routing—classify each PR by type (feature, bugfix, refactor) first, then route to different review prompts optimized for that category.",
      "Orchestrator-workers—have a central LLM analyze each PR to dynamically determine which checks are needed, then delegate to specialized worker LLMs for each identified subtask."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Prompt chaining is the appropriate pattern for a fixed, predictable workflow where each aspect (style, security, documentation) can be analyzed sequentially with outputs combined in a final synthesis step. The three-step structure is known in advance and does not require dynamic task planning. Option {B} (single prompt) risks lower quality because the model must juggle three distinct analysis dimensions simultaneously, and failures in one area cannot be isolated or retried. Option {C} (routing by PR type) addresses a different problem—varying the review approach by category—rather than decomposing the three aspects that apply to every PR. Option {D} (orchestrator-workers) adds unnecessary complexity since the subtasks are fixed and do not require dynamic determination by a central LLM."
  },
  {
    "id": 527,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 4,
    "type": "single",
    "question": "Engineers frequently ask the agent to cross-reference code changes with Jira tickets during reviews—checking ticket descriptions, acceptance criteria, and recent comments. This currently requires manually copy-pasting content into conversations. The team wants the agent to access this standard Jira ticket data directly. What’s the most effective approach?",
    "options": [
      "Build a custom MCP server wrapping Jira’s API with tools designed specifically for this team’s code review workflow.",
      "Integrate an existing Jira MCP server that exposes tickets, comments, and metadata through discoverable tool interfaces.",
      "Use the Bash tool with curl to call Jira’s REST API, including authentication headers and parsing JSON responses inline.",
      "Export Jira tickets to markdown files in the repository that the agent accesses using the Read tool."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Integrating an existing Jira MCP server is the most effective approach for accessing standard Jira ticket data because MCP servers expose structured tool interfaces that the agent can discover and use directly, and the use case involves standard operations (reading tickets, comments, metadata) that existing servers already handle well. Option {A} involves building a custom server for standard functionality that already exists, adding unnecessary development and maintenance burden. Option {C} requires hardcoding authentication logic, JSON parsing, and API endpoint knowledge into prompts, making it fragile and harder to maintain. Option {D} creates stale snapshots that require manual export processes and cannot access recent comments or real-time ticket updates."
  },
  {
    "id": 528,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 6,
    "type": "single",
    "question": "Documents arrive continuously throughout business hours and need structured data extracted. To reduce costs, you want to use the Message Batches API (50% discount, up to 24-hour processing window). Your SLA requires extraction results to be available within 30 hours of document arrival with 99.9% reliability. Which batching strategy is most appropriate?",
    "options": [
      "Submit batches every 4 hours containing the documents from that window.",
      "Submit a single batch at the end of each day containing all of that day's documents.",
      "Use the real-time API for all documents instead of batch processing.",
      "Submit batches every 6 hours containing the documents from that window."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "With a 24-hour processing window, submitting every 4 hours means a document waits at most about 4 hours before submission, for a worst case of about 28 hours, which leaves margin inside the 30-hour SLA, so Option {A} is correct. The 6-hour windows in Option {D} add up to exactly 30 hours in the worst case, leaving no buffer and failing the 99.9% reliability requirement. Option {B} can leave early-morning documents waiting most of a day before the 24-hour window even starts, far exceeding 30 hours. Option {C} meets the SLA but gives up the 50% batch discount when batching can meet the deadline."
  },
  {
    "id": 529,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline validates outputs against JSON schemas, but you need to implement human review given limited reviewer capacity (they can handle approximately 5% of total extraction volume). What’s the most effective basis for selecting which extractions to route for human review?",
    "options": [
      "Route extractions where the model indicates low confidence or where source documents contain ambiguous or contradictory information.",
      "Route extractions for review only when downstream systems report data quality issues or processing failures.",
      "Randomly sample 5% of extractions for review.",
      "Route extractions containing specific high-priority entity types (e.g., financial figures, dates) for human review, regardless of extraction confidence."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Routing extractions where the model indicates low confidence or where source documents contain ambiguous information targets reviewer attention at the cases most likely to contain errors, maximizing the value of limited review capacity. This approach catches both model uncertainty and genuinely difficult source material that may produce unreliable extractions. Option {B} is purely reactive, catching errors only after they cause downstream damage rather than preventing them. Option {C} uses random sampling which is far less efficient at finding errors than confidence-based routing. Option {D} routes based on content type regardless of extraction quality, wasting reviewer capacity on high-confidence extractions of financial data."
  },
  {
    "id": 530,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction pipeline occasionally receives responses that don’t parse as valid JSON, causing downstream processing failures. The current implementation prompts Claude to return JSON in the response text and then parses it. What is the most reliable approach to ensure Claude returns valid, schema-compliant structured data?",
    "options": [
      "Implement a retry loop that catches JSON parse errors and re-prompts Claude with the error details, asking it to correct the malformed output.",
      "Add explicit formatting instructions to the prompt with JSON examples, emphasizing that Claude must return only valid JSON with no surrounding text.",
      "Use regular expressions to locate and extract JSON from the response text, handling cases where Claude includes explanatory text around the JSON block.",
      "Define a tool with a JSON schema specifying the expected structure, using tool use to constrain Claude’s output to schema-compliant JSON."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Tool use with a JSON schema as the input_schema provides the most reliable schema compliance, guaranteeing valid JSON that matches the defined structure without requiring parsing from free-form text. With strict mode enabled, Claude's tool calls always conform to the schema exactly, eliminating both syntax and structural errors. Option {A} adds latency and cost through retry loops for a problem that tool use eliminates entirely. Option {B} relies on prompt instructions which cannot guarantee compliance and still requires parsing JSON from response text. Option {C} is a fragile workaround that handles malformed output rather than preventing it."
  },
  {
    "id": 531,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "You need to add a date validation check ensuring event dates are in the future. This requires adding a conditional statement to one existing function in a single file. What is the most appropriate approach?",
    "options": [
      "Enter plan mode to analyze how the validation might impact other parts of the reservation flow.",
      "Enter plan mode first to create a detailed implementation strategy before making the change.",
      "Use direct execution to make the change.",
      "Start with extended thinking mode enabled to ensure thorough reasoning about the validation logic."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Adding a single conditional statement to one function in one file is a trivial, well-scoped change that should be executed directly without planning overhead. Option {A} unnecessarily enters plan mode for a change whose scope is already clear and minimal. Option {B} adds ceremony to a straightforward insertion that requires no implementation strategy. Option {D} enables extended thinking for a task that does not require complex reasoning—a simple date comparison conditional is well within normal execution capability."
  },
  {
    "id": 532,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 2,
    "type": "single",
    "question": "Your team is configuring MCP servers in Claude Code. You want to add a shared venue lookup server that all team members should have access to, and you personally want to add an experimental music playlist server that only you are testing. Which configuration approach correctly applies MCP server scopes?",
    "options": [
      "Add both servers to your local ~/.claude.json",
      "Add venue server to ~/.claude.json and playlist server to .mcp.json",
      "Add both servers to the project-level .mcp.json file",
      "Add venue server to .mcp.json and playlist server to ~/.claude.json"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "MCP servers configured at project scope (`.mcp.json`) are shared via version control so all team members have access, while servers configured at user scope (`~/.claude.json`) remain personal to that individual. Placing the venue lookup server in `.mcp.json` makes it available to the whole team, and placing the experimental playlist server in `~/.claude.json` keeps it private to your own environment. Option {A} puts both at user scope, so teammates would not have the shared venue server. Option {B} reverses the correct scoping, sharing the personal server and hiding the team one. Option {C} puts the experimental personal server in version control where all team members would receive it."
  },
  {
    "id": 533,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your monorepo contains shared coding standards in /docs/standards/: security-rules.md (for services handling user data), testing-patterns.md (for all packages), and api-conventions.md (for API-facing services). Your 15 packages are organized by feature domain (/packages/auth/, /packages/billing/, /packages/notifications/, etc.) without naming conventions indicating which handle user data or expose APIs. Package maintainers are expected to configure their own local development settings, as they understand their package’s domain requirements. Currently, all package CLAUDE.md files duplicate all three standards, applying irrelevant guidance. What’s the most effective approach?",
    "options": [
      "Use @imports in each package’s CLAUDE.md to reference only the specific standard files relevant to that package, based on the maintainer’s domain knowledge.",
      "Create a shared-standards.md that uses @imports to combine all three standards, then have each package’s CLAUDE.md import that combined file.",
      "Put all standards in the root CLAUDE.md with override instructions like “ignore security-rules.md when working in packages that don’t handle user data.”",
      "Create .claude/rules/ files for each standard with YAML frontmatter paths listing every package directory where that standard should apply."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Using @imports in each package's CLAUDE.md to reference only the relevant standard files leverages the maintainer's domain knowledge about which standards apply to their package, eliminating irrelevant guidance without requiring naming conventions or centralized configuration. Option {B} combines all three standards into one file, reproducing the original problem of applying all guidance regardless of relevance. Option {C} relies on override instructions in the root CLAUDE.md, which is fragile and still loads all standards into context before asking the model to selectively ignore them. Option {D} requires centrally enumerating which packages each standard applies to, but the problem states there are no naming conventions indicating domain requirements—only package maintainers have that knowledge."
  },
  {
    "id": 534,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "The coordinator provides detailed step-by-step instructions to the web search subagent, specifying exact search queries, source priorities, and date filters. Production monitoring reveals three issues: (1) the subagent reports “insufficient results” rather than trying alternative approaches when pre-specified searches fail, (2) research quality drops for emerging topics that don’t match expected patterns, and (3) the subagent rarely surfaces valuable tangential sources. What’s the most effective way to improve subagent adaptability?",
    "options": [
      "Specify research goals and quality criteria (coverage breadth, source diversity, recency) rather than procedural steps, letting the subagent determine its search strategy.",
      "Implement a topic classification step where the coordinator categorizes requests as “well-defined” or “exploratory” and uses different instruction styles for each category.",
      "Remove procedural details entirely, delegating with simple goals like “research X thoroughly” and relying on the subagent’s general capabilities.",
      "Add explicit fallback directives to the detailed instructions: “If specified searches yield fewer than N results, attempt alternative query formulations before reporting failure.”"
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Sub-agents should receive focused, goal-oriented prompts that specify what to achieve and quality criteria rather than detailed procedural steps, because goal-oriented prompts let subagents adapt to unexpected situations such as failed searches or emerging topics. Specifying research goals (coverage breadth, source diversity, recency) gives the subagent freedom to try alternative approaches and surface tangential sources. Option {B} adds unnecessary classification complexity at the coordinator level without fundamentally fixing the rigidity of procedural instructions. Option {C} goes too far by removing all quality criteria, providing insufficient guidance for consistent results. Option {D} patches symptoms by adding fallback rules to the procedural approach rather than addressing the root cause of over-specification."
  },
  {
    "id": 535,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 3,
    "type": "single",
    "question": "The document analysis agent has a single analyze_document tool that takes a document and a free-text instruction parameter. During evaluation, requests like “extract the key financial metrics” often return narrative summaries, while “summarize the methodology” sometimes returns raw data tables. The synthesis agent reports that 35% of analysis results require re-requests with clarified instructions. What’s the most effective way to improve reliability?",
    "options": [
      "Enhance the tool description with detailed examples showing how different instruction phrasings should map to different output formats.",
      "Have the coordinator pre-classify each analysis request before passing instructions to the document analysis agent.",
      "Keep the single tool but add an analysis_type enum parameter requiring explicit selection between extraction, summarization, and verification modes.",
      "Split the generic tool into purpose-specific tools—extract_data_points, summarize_content, verify_claim_against_source—each with defined input/output contracts."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Splitting the generic tool into purpose-specific tools with defined input/output contracts eliminates ambiguity by giving each tool a clear, non-overlapping description and a specific parameter schema that constrains the output format. This follows the principle of splitting ambiguous tools into multiple focused tools rather than relying on free-text instructions. Option {A} improves documentation but cannot enforce output format compliance when the instruction parameter remains unconstrained. Option {B} shifts complexity to the coordinator without fixing the tool's fundamental inability to distinguish output modes. Option {C} is better than the status quo but still relies on a single tool handling multiple responsibilities, whereas separate tools with distinct contracts provide stronger reliability guarantees."
  },
  {
    "id": 536,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "The web search agent has gathered several relevant sources for a research topic. The document analysis agent now needs to examine these sources. How does information typically flow between these two specialized subagents?",
    "options": [
      "The coordinator receives the web search agent’s output and includes relevant findings in the prompt when invoking the document analysis agent.",
      "Both agents access a shared memory store where the web search agent writes findings and the document analysis agent reads them.",
      "The agents communicate through an event-driven message queue, with the document analysis agent subscribing to web search completion events.",
      "The web search agent directly invokes the document analysis agent, passing the discovered sources as parameters."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "In the orchestrator pattern, structured output from one subagent becomes input context for the next, with the coordinator passing relevant findings forward in the prompt when invoking the next agent. This is the standard information flow mechanism: the coordinator receives results, selects what is relevant, and includes it as context for the downstream agent. Option {B} describes a shared memory architecture not part of the standard orchestrator pattern. Option {C} introduces event-driven messaging that adds infrastructure complexity beyond what the pattern requires. Option {D} has subagents invoking each other directly, which bypasses the coordinator and breaks the orchestration model."
  },
  {
    "id": 537,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 3,
    "type": "single",
    "question": "You’ve configured the system so that all four subagents have access to the complete set of 18 tools. During testing, agents frequently call tools outside their specialization—the synthesis agent attempts web searches, and the report generator tries to analyze documents. What is the primary cause of this poor tool selection behavior?",
    "options": [
      "The tool definitions consume too much context window space, leaving insufficient room for task content.",
      "Choosing from 18 tools instead of 4-5 relevant ones increases decision complexity beyond reliable selection thresholds.",
      "The agents’ role descriptions in their system prompts conflict with having access to tools outside that role.",
      "The coordinator cannot track which capabilities each subagent has, leading to misrouted tasks."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Shared access to all tools causes selection confusion because choosing from 18 tools instead of the 4-5 relevant to a specific role increases decision complexity beyond reliable selection thresholds. Tool access should be restricted per subagent, giving each agent only the tools it needs for its specific role. Option {A} is incorrect because 18 tool definitions, while consuming some context, do not typically exhaust the context window. Option {C} misidentifies the cause: role descriptions and tool access do not inherently conflict, but the breadth of available tools makes correct selection unreliable. Option {D} describes a coordinator-level issue that does not explain why individual agents select wrong tools from their own available set."
  },
  {
    "id": 539,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "A developer uses Claude Code to refactor a function during their development session. Before committing, they ask the same Claude session to review the code for issues. Later, a separate automated CI review catches several bugs that the same-session review missed. What best explains this discrepancy?",
    "options": [
      "The CI environment has access to the full codebase context while the local session only sees the current file.",
      "The CI review uses a more specific prompt tailored for catching bugs, while the developer’s request was too general.",
      "Claude retains context about its prior reasoning in the session, making it less likely to question its own decisions.",
      "The extended session length caused the context window to fill with conversation history, leaving less room for thorough analysis."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "When Claude Code reviews code it wrote in the same session, it retains context about its prior reasoning, creating an anchoring bias that makes it less likely to question its own decisions or notice flaws in logic it recently produced. Option {A} is incorrect because Claude Code's local session has access to the full codebase through its file reading tools. Option {B} does not explain the systematic discrepancy since both sessions analyze the same code. Option {D} is plausible for very long sessions but does not explain why a fresh session specifically catches bugs the original missed—the anchoring bias from same-session authorship is the documented explanation."
  },
  {
    "id": 540,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "single",
    "question": "The automated review consistently flags patterns your team uses intentionally—force-unwrapping optionals in test files, using large coordinator classes that follow your established architecture, and importing internally-maintained modules marked as deprecated in the public SDK. Developers are dismissing roughly 30% of all findings as project-specific false positives. Which approach prevents the model from generating these findings in the first place by supplying the project’s conventions as persistent context on every review?",
    "options": [
      "Configure the review to analyze only the changed lines in the diff without surrounding file context, reducing the amount of code the model evaluates per review.",
      "Document the team’s accepted patterns and intentional conventions in the project’s CLAUDE.md file so the model receives this context during every review.",
      "Have developers add inline suppress-comments at flagged lines and preprocess diffs to exclude suppressed lines before sending code to the model.",
      "Build post-processing keyword filters that suppress findings containing terms like “force unwrap,” “large class,” or “deprecated import” before results reach developers."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Documenting accepted patterns and intentional conventions in the project's CLAUDE.md file provides persistent context that is loaded into every review session, enabling the model to recognize these patterns as deliberate rather than flagging them as violations. This directly addresses the root cause by supplying convention awareness as the highest-priority instruction context. Option {A} reduces review thoroughness by removing surrounding context, potentially missing real bugs. Option {C} requires per-line developer effort and preprocessing infrastructure rather than teaching the model the conventions. Option {D} suppresses findings by keyword after they are generated, which risks hiding legitimate issues that happen to contain those terms."
  },
  {
    "id": 545,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "single",
    "question": "An engineer asks the agent to find all callers of a function before removing it. The function is defined in a core library but is also exposed through wrapper modules that rename the function for domain-specific use (e.g., calculateTax in the library becomes computeOrderTax in the orders module). What exploration strategy will most reliably identify all callers?",
    "options": [
      "Use Grep to search for the function’s original name across the codebase.",
      "Use Grep to find all files that import from the library or wrapper modules, then read each file to check whether it uses the function.",
      "Read the library and wrapper modules to identify all exposed names for the function, then Grep for each name across the codebase.",
      "Search for the function name in project documentation to understand intended usage patterns and navigate to documented integration points."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Read the library and wrapper modules to identify all exposed names for the function, then Grep for each name across the codebase. Since the function is re-exported under different names through wrapper modules, you must first discover all aliases by reading the library and wrappers, then search for each name. Searching only the original name ({A}) would miss renamed usages, and searching imports ({B}) doesn’t account for the renamed exports."
  },
  {
    "id": 546,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your agent includes an update_game_score tool that accepts game_date (string), home_team (string), and away_team (string) parameters. Production logs reveal recurring issues: the agent uses team nicknames instead of official names, applies inconsistent date formats, and selects the wrong game when teams have rematches in the same season. What tool interface change would most effectively prevent these errors?",
    "options": [
      "Add enum constraints listing valid team names for both team parameters, and add a regex pattern enforcing ISO 8601 format for the date parameter.",
      "Replace the three parameters with a single game_id parameter and a separate search_games lookup tool that returns matching game IDs.",
      "Add a season parameter to disambiguate rematches, and add a confirm_before_update flag that returns the resolved game details for the agent to verify before the score is committed.",
      "Add detailed examples to the tool description showing the required date format and complete list of official team names."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Replace the three parameters with a single game_id parameter and a separate search_games lookup tool that returns matching game IDs. This eliminates all three error categories at once: the search tool handles disambiguation (rematches), returns canonical game identifiers (no nickname issues), and removes the need for date formatting. Using a unique game_id makes it impossible to select the wrong game, while the search tool provides a structured way to find the correct ID."
  },
  {
    "id": 547,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your agent has a log_workout tool that accepts exercise_type (string), value (number), and measurement (string). Production monitoring shows the agent frequently passes mismatched combinations—using measurement: \"reps\" for cardio exercises like running, or measurement: \"miles\" for strength exercises like bench press. Your exercises naturally divide into two categories: cardio (measured in time or distance) and strength (measured in reps and sets). 23% of tool calls have invalid combinations. What approach would most effectively reduce these errors?",
    "options": [
      "Implement server-side validation returning descriptive errors for invalid combinations, allowing the agent to retry with corrections.",
      "Split into log_cardio_workout (with duration_minutes or distance_miles parameters) and log_strength_workout (with reps and sets parameters).",
      "Add enum constraints on measurement limiting values to “minutes”, “miles”, “reps”, or “sets” to prevent arbitrary measurement strings.",
      "Add explicit examples to the tool description showing valid combinations (e.g., “For running: use minutes or miles. For push-ups: use reps”) with constraints for each exercise category."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Split into log_cardio_workout (with duration_minutes or distance_miles parameters) and log_strength_workout (with reps and sets parameters). Splitting into two purpose-specific tools makes invalid combinations structurally impossible. The tool schema itself enforces correct parameter combinations — cardio tools only accept time/distance measurements, strength tools only accept reps/sets. This eliminates the mismatch problem at the design level rather than relying on the agent to remember valid combinations."
  },
  {
    "id": 548,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": null,
    "type": "single",
    "question": "Your agent has access to 50+ specialized API connectors for different external services. As the connector library grew, tool selection accuracy dropped to 58%. You design a search_connectors(description) tool that finds matching connectors, but in testing, agents frequently skip searching and call connectors directly (often incorrectly), or search correctly but still select wrong connectors from the filtered results. How should you design the tool composition pattern to address both issues?",
    "options": [
      "Design connectors with built-in compatibility validation that returns descriptive errors for mismatched requests.",
      "Design a find_and_execute(description, params) composite tool that searches and immediately executes the best-matching connector.",
      "Design search_connectors to dynamically add matched connectors to the agent’s available tools. Connectors start unavailable and persist once discovered.",
      "Enhance all connector descriptions with detailed usage examples, edge cases, and input requirements. Add few-shot examples showing the correct search-then-use workflow."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Design search_connectors to dynamically add matched connectors to the agent’s available tools. Connectors start unavailable and persist once discovered. This addresses both issues: agents can’t skip searching because connectors aren’t available until discovered, and once found through search, the correct connector is added to the tool set for direct use. This enforces the search-first pattern while still allowing efficient subsequent calls."
  },
  {
    "id": 550,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": null,
    "type": "single",
    "question": "Your team plans to build several different AI applications that all need weather data. You are deciding whether to expose your weather API integration as an MCP server or to implement it as a custom tool inside each agent application. What is the primary advantage of the MCP approach?",
    "options": [
      "Claude gives MCP tools priority over locally defined tools, so weather requests are routed reliably even without detailed tool descriptions.",
      "Each application connects to the same server over a standard protocol, so the integration is built once rather than re-implemented in every application.",
      "MCP tools are loaded only when the model first needs them, so the weather tools add nothing to each agent's tool count or selection complexity.",
      "The server shares results across connected applications, so weather data fetched by one application is automatically available in the others' context."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "MCP's core value is a standard interface: any MCP-compatible client can connect to the weather server without custom integration code, so Option {B} is correct. Option {A} is wrong because tool selection still depends on clear tool descriptions; MCP tools receive no automatic priority. Option {C} is wrong because tools from all configured MCP servers are discovered at connection time and are available simultaneously, so they do add to the agent's tool set. Option {D} is wrong because each client session keeps its own context; an MCP server does not share conversation context between applications."
  },
  {
    "id": 551,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "Your send_notification tool calls third-party messaging APIs. When these services time out during delivery, you cannot determine whether the message was actually sent. Currently, the tool returns is_error: true with a generic “Notification failed” message for all timeouts. Production monitoring reveals agents automatically retry these failures, frequently causing users to receive duplicate notifications. How should you modify the error response?",
    "options": [
      "Return is_error: true with a message communicating uncertainty: “Timeout—status unknown. Message may have been sent. Avoid retry.”",
      "Return is_error: false with the original message content echoed back.",
      "Return is_error: true with a message encouraging retry: “Delivery service temporarily unavailable. Please retry the notification.”",
      "Return is_error: true with a structured field retry_safe: true for timeouts, distinguishing them from permanent failures that should not be retried."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Return is_error: true with a message communicating uncertainty: “Timeout—status unknown. Message may have been sent. Avoid retry.” The key issue is that timeouts are ambiguous — the message may have been delivered. The error response must communicate this uncertainty to prevent the agent from retrying and causing duplicates. Explicitly stating “Avoid retry” in the message guides the agent’s behavior correctly."
  },
  {
    "id": 552,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": null,
    "type": "single",
    "question": "Your CRM agent’s delete_contact tool handles requests like “delete the duplicate entry for Acme Corp.” The database contains similarly named records (e.g., “Acme Corp,” “Acme Corporation,” “ACME Corp Inc.”), and analytics show 8% of deletions are reversed within 24 hours due to misidentified records. Users have also complained that the current multi-step confirmation flow adds too much friction to routine cleanup tasks. Which approach most effectively reduces the error rate while maintaining workflow efficiency?",
    "options": [
      "Implement soft-delete with a 30-day recovery window so users can undo mistakes without slowing down the deletion workflow.",
      "Require users to supply the exact record ID from the CRM interface rather than using natural language references to contact names.",
      "Present matched records with differentiating fields and require single-click confirmation of the intended target before executing deletion.",
      "Deploy automated duplicate detection that identifies and merges probable duplicates, removing the need for manual deletion requests."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Present matched records with differentiating fields and require single-click confirmation of the intended target before executing deletion. This balances both requirements: it reduces errors by showing the user disambiguating information (so they can verify the correct record), while maintaining efficiency with a single-click confirmation rather than a multi-step flow. It addresses the root cause (misidentification among similar names) without adding excessive friction."
  },
  {
    "id": 553,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your search_products tool queries an external catalog API that returns paginated results (50 items per request). Production logs show queries frequently match 200+ products, and the current design that auto-fetches all pages causes 15-20 second delays. How should you redesign the pagination handling?",
    "options": [
      "Add a max_pages parameter (default: 2) that controls how many pages are fetched internally.",
      "Implement server-side relevance ranking and return only the top 50 most relevant items.",
      "Create separate search_products and fetch_more_results tools for pagination.",
      "Return the first page with total match count and cursor for additional pages."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Return the first page with total match count and cursor for additional pages. This gives the agent immediate results (no delay), awareness of how many total results exist, and the ability to fetch more if needed via the cursor. It puts the agent in control of whether to paginate further based on whether the first page satisfies the user’s needs, avoiding unnecessary fetches while maintaining access to all results."
  },
  {
    "id": 554,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "Your MCP server implements a check_availability tool that queries an external calendar API. During testing you see three error conditions: (1) a client sends a tools/call request naming check_availabilty, a misspelled tool the server does not expose; (2) the calendar API returns 404 because the specified user does not exist in the calendar system; (3) the calendar API returns 503 because the service is temporarily unavailable. How should each error be reported under MCP's error handling design?",
    "options": [
      "Report errors 1 and 2 as JSON-RPC protocol errors; report error 3 as a tool result with isError: true.",
      "Report error 1 as a JSON-RPC protocol error; report errors 2 and 3 as tool results with isError: true.",
      "Report all three as JSON-RPC protocol errors.",
      "Report all three as tool results with isError: true."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "A request for a tool the server does not expose is a problem with the request itself and is returned as a JSON-RPC protocol error, while failures that occur while executing a valid tool call are returned as tool results with isError: true so the model can see them and decide how to recover, which is Option {B}. Error 2 is not a valid empty result: the call names a user the tool cannot act on, so it is a non-retryable validation error and should be marked as such so the agent asks for a corrected identifier, whereas error 3 is transient and retryable. A search that runs successfully and finds no matches would instead be returned as an ordinary empty result. Option {A} wrongly treats the missing user as a protocol error, hiding an execution outcome the agent should reason about, such as asking for a different identifier. Option {C} hides both execution failures from the model, preventing retry or clarification decisions. Option {D} treats a call to a non-existent tool as a tool execution result, but there is no tool to execute, so it is a protocol error."
  },
  {
    "id": 555,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": null,
    "type": "single",
    "question": "Your track_shipment(tracking_id) tool queries an external logistics API that sometimes fails: the API may be temporarily unavailable, the tracking ID may be malformed, or the shipment may not exist. Currently the tool raises an exception when errors occur. Users report the agent gives unhelpful responses like \"I'm having trouble with that request\" instead of suggesting alternatives such as verifying the tracking number format or checking by order number. How should the tool report these errors?",
    "options": [
      "Return a generic error response (e.g., {\"success\": false, \"error\": \"lookup_failed\"}) for all failure cases to keep a consistent schema and avoid exposing internal details.",
      "Implement retry logic with exponential backoff inside the tool so transient errors are handled automatically, returning a result only after all retry attempts are exhausted.",
      "Return a structured error result with isError: true, the error type, whether it is retryable, and actionable context such as checking the ID format or searching by order number.",
      "Create dedicated error-recovery tools (retry_tracking_lookup, search_by_order_number) that the model can invoke after the primary tool returns a failure indicator."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "A structured error with isError: true, an error category, retryability, and actionable context tells the agent what went wrong and what to try next, so Option {C} lets it suggest checking the tracking number format or searching by order number. The uniform 'lookup_failed' response in Option {A} is exactly what prevents the agent from choosing an appropriate recovery. Option {B} helps only with transient outages; a malformed ID or a non-existent shipment will never succeed on retry, and the agent still gets no explanation. Option {D} adds tools, but the agent still cannot tell which failure occurred, so it has no basis for choosing between them."
  },
  {
    "id": 556,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your content curation agent discovers articles, analyzes each for relevance, then adds selected articles to themed collections. With separate discover_articles(topic), analyze_article(id), and add_to_collection(article_id, collection_id) tools, you observe 18+ sequential tool calls per request, causing latency issues. The agent must make editorial judgments about which articles fit a collection’s theme—this requires seeing all candidates with their analysis scores simultaneously to select a cohesive set. What tool composition best addresses efficiency while preserving editorial judgment?",
    "options": [
      "Keep all tools separate but implement response caching for analyze_article calls.",
      "Add a preview_curation(topic, collection_id) tool that shows what would be added based on predefined rules, with an approve_curation() tool to confirm.",
      "Create a discover_and_analyze(topic) composite tool that returns all candidates with their analysis scores, keeping add_to_collection separate for selective calls.",
      "Create a curate_collection(topic, collection_id) tool that handles discovery, analysis, and selection internally using configurable quality thresholds."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Create a discover_and_analyze(topic) composite tool that returns all candidates with their analysis scores, keeping add_to_collection separate for selective calls. This combines the discovery and analysis steps (reducing many sequential calls to one) while preserving the agent’s editorial judgment by presenting all candidates with scores simultaneously. The agent can then make informed selection decisions and call add_to_collection only for chosen articles. Option {D} removes editorial judgment entirely; option {C} preserves it while solving the latency problem."
  },
  {
    "id": 557,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your agent uses three tools: get_property_details(property_id) returns data including street address, get_price_history(property_id) returns historical pricing, and get_neighborhood_info(address) returns area statistics. You observe that get_neighborhood_info always requires calling get_property_details first just to extract the address, even when users specify the property by ID. This creates unnecessary latency and failure coupling—if the first call fails, the neighborhood request also fails. What tool design change best addresses this?",
    "options": [
      "Consolidate into a single get_property_with_neighborhood(property_id) tool returning both datasets.",
      "Change get_neighborhood_info to accept property_id, resolving the address internally.",
      "Create a lookup_address(property_id) helper tool for retrieving addresses.",
      "Add retry logic and timeout handling to get_property_details."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Change get_neighborhood_info to accept property_id, resolving the address internally. This eliminates the coupling by allowing the agent to call get_neighborhood_info directly with the property ID, removing the need for a separate get_property_details call just to get the address. The address resolution happens server-side internally. Option {A} over-consolidates tools that serve different purposes; {C} adds another tool call rather than reducing them; D doesn’t address the fundamental coupling issue."
  },
  {
    "id": 558,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": null,
    "type": "single",
    "question": "Your resource allocation tool returns a simple acknowledgment message after provisioning is requested. Users frequently approve allocations and immediately ask “how much did that cost?” or “which project was that?” - indicating they confirmed without understanding the request. What tool design change would most effectively address this?",
    "options": [
      "Return structured data including cost estimate, target project, resource specifications, and impact summary in the tool response.",
      "Add a user_acknowledged boolean parameter that must be set true, with instructions for the agent to only set it after the user explicitly confirms they reviewed the details.",
      "Add a detail_level parameter with options “minimal” or “comprehensive” that controls how much context the agent presents in confirmations.",
      "Implement a 60-second hold before execution completes, allowing users time to review pending allocations and cancel if needed."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Return structured data including cost estimate, target project, resource specifications, and impact summary in the tool response. The problem is that users confirm without understanding what they’re approving. By returning structured data (cost, project, resources, impact) in the tool response, the agent can present this information to the user before or during confirmation, ensuring informed consent. Option {B} adds friction but doesn’t guarantee the user actually understands; C controls presentation but doesn’t ensure the data is available; {D} is a poor UX pattern that doesn’t solve the information gap."
  },
  {
    "id": 560,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 1,
    "type": "single",
    "question": "During a billing dispute resolution, your agent successfully retrieves customer info via get_customer and order details via lookup_order, but when attempting to call process_refund, the tool returns a timeout error. The agent has enough information to explain the charges and verify refund eligibility, but cannot actually process the refund due to the backend failure. What approach best balances first-contact resolution with appropriate error handling?",
    "options": [
      "Confirm the refund will be processed and close the conversation, since the system has all necessary information to complete it automatically",
      "Implement automatic retries with exponential backoff for process_refund, keeping the conversation open until the refund is successfully processed",
      "Explain the billing, confirm refund eligibility, acknowledge the system issue preventing immediate processing, and offer escalation or retry later",
      "Escalate immediately to a human agent since the refund action cannot be completed"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Explain the billing, confirm refund eligibility, acknowledge the system issue preventing immediate processing, and offer escalation or retry later. This maximizes first-contact value by providing all the information the agent can (billing explanation, eligibility confirmation), is transparent about the system limitation (timeout), and gives the customer options (escalation or retry). It doesn’t make false promises ({A}), doesn’t keep the customer waiting indefinitely ({B}), and doesn’t escalate prematurely when partial resolution is possible ({D})."
  },
  {
    "id": 561,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "single",
    "question": "A customer writes: “I’ve been going back and forth on this return for days. I just want to speak to someone who can actually help me.” The agent has confirmed via lookup_order that the return is straightforward—within policy and eligible for immediate processing. What should the agent do?",
    "options": [
      "Process the refund via process_refund to resolve the underlying issue, then inform them it’s complete",
      "Ask what specifically hasn’t worked in previous attempts before deciding whether to escalate or resolve automatically",
      "Acknowledge frustration, inform them this is resolvable now, and offer to complete it or escalate",
      "Call escalate_to_human immediately to honor the customer’s request"
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Acknowledge frustration, inform them this is resolvable now, and offer to complete it or escalate. The customer is frustrated and explicitly asked for a human. The best approach acknowledges their frustration (showing empathy), informs them the issue is actually simple and resolvable right now (providing useful context), and gives them the choice — complete it immediately or escalate as requested. This respects the customer’s autonomy while offering a faster resolution path."
  },
  {
    "id": 562,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "single",
    "question": "When the agent calls lookup_order and receives order details showing the item was purchased 45 days ago, how does the agentic loop determine whether to call process_refund or escalate_to_human next?",
    "options": [
      "The orchestration layer automatically routes to the next tool based on the order’s status field.",
      "The agent executes the remaining steps in a tool sequence planned at the start of the request.",
      "The order details are added to the conversation and the model reasons about which action to take.",
      "The agent follows a pre-configured decision tree mapping order attributes to specific tool calls."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The order details are added to the conversation and the model reasons about which action to take. In an agentic loop, tool results are appended to the conversation context, and the model uses reasoning to decide the next action based on all available information. The model considers the 45-day purchase age against return policies, customer context, and system prompt instructions to determine whether to process the refund or escalate. This is the fundamental nature of agentic systems — the model reasons dynamically rather than following pre-configured routes ({A}/{D}) or fixed sequences ({B})."
  },
  {
    "id": 564,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "What is the correct mechanism for the coordinator to spawn and communicate with the search subagent in the Claude Agent SDK?",
    "options": [
      "The coordinator sends a natural language message in the conversation saying \"Please search for X\" and waits for the subagent to respond.",
      "The coordinator directly calls the subagent's tools by name using the same tool-calling mechanism it uses for its own tools.",
      "The coordinator invokes the Task tool, passing the subagent's definition and a fully specified prompt containing all necessary context for the search task.",
      "The coordinator sends an HTTP request to the subagent's MCP endpoint with the task specification as the request body."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "The Task tool is the Claude Agent SDK's mechanism for spawning subagents. The coordinator calls Task with the subagent's `AgentDefinition` and a prompt that must include all context the subagent needs — because subagents do NOT automatically inherit the coordinator's conversation history. The coordinator then receives the subagent's complete output as a tool result and can use it in subsequent reasoning."
  },
  {
    "id": 565,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "single",
    "question": "A coordinator agent has conducted extensive research and built up a rich conversation history. It now needs to delegate a synthesis task to a subagent. Which statement about the subagent's access to that conversation history is correct?",
    "options": [
      "The subagent automatically inherits the coordinator's full conversation history, so no special context passing is required.",
      "The subagent receives a read-only snapshot of the coordinator's last 10 messages by default.",
      "Subagents do not inherit any conversation history from their parent; all necessary context must be explicitly included in the Task tool prompt.",
      "The coordinator must first summarize its conversation into a special \"context handoff\" format before the subagent can access any information."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Subagents are stateless and isolated — they start with only what is explicitly passed in their Task prompt. This is a critical architectural fact: if the coordinator has discovered key findings that the synthesis subagent needs, those findings must be explicitly serialized into the Task prompt. Assuming automatic context inheritance is a common and costly mistake that results in subagents operating with incomplete information, producing poor outputs."
  },
  {
    "id": 567,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": null,
    "type": "single",
    "question": "Claude model invocations are stateless — each API call is independent. In a multi-turn agentic workflow, how should persistent state (e.g., a running list of items found so far) be managed?",
    "options": [
      "State is automatically stored in Claude's server-side memory between API calls and retrieved using a session ID.",
      "State must be maintained by the orchestration layer (your application code) and explicitly included in every subsequent message to the model.",
      "State can be stored in the model's system prompt, which persists across all turns of a conversation automatically.",
      "The model maintains internal memory for the duration of a session using a special `session_state` parameter in the API request."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Claude has no server-side memory between API calls. Each call receives the full conversation history as input and produces a response — nothing is stored on Anthropic's servers between calls. Your application (the orchestration layer) is responsible for managing state: accumulating tool results, tracking progress, and including the relevant state in each API request. This is the fundamental statefulness responsibility in agentic systems."
  },
  {
    "id": 573,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 2,
    "type": "single",
    "question": "In a long Claude Code session with extensive conversation history, performance degrades and context limits approach. What is the recommended approach to manage this situation?",
    "options": [
      "Start a completely new Claude Code session from scratch and re-explain the entire project context.",
      "Use `/compact` to intelligently summarize the conversation history while preserving key context, reducing token usage without losing important information.",
      "Delete the CLAUDE.md file to free up context tokens, then recreate it after the session.",
      "Switch to a model with a larger context window, which will automatically resolve the token limit issue."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "`/compact` is Claude Code's built-in command for context management in long sessions. It summarizes the conversation history intelligently, retaining the key decisions, code changes, and context needed to continue productively while significantly reducing token count. This is preferable to starting over (which loses all session context) or simply clearing (which loses everything)."
  },
  {
    "id": 575,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "single",
    "question": "Your team is setting up the project-level CLAUDE.md that will be committed to the repository and loaded in every developer's sessions. Which content belongs in that file?",
    "options": [
      "Build and test commands, an architecture overview, and the team's coding conventions that every session should follow.",
      "Your personal preferences for response style and the shell aliases you use, so they follow you whenever you open the project.",
      "The full text of every package's coding standards pasted inline, so that a single file contains all of the guidance in one place.",
      "A detailed step-by-step procedure for the quarterly release, which developers run only a few times a year when cutting a release."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "A project-level CLAUDE.md is always loaded and shared through version control, so it should hold universal team context such as build and test commands, architecture, and coding conventions, which is Option {A}. Option {B} belongs in the user-level ~/.claude/CLAUDE.md, which applies only to you and is not shared with teammates. Option {C} creates a monolithic file; standards are better kept modular with @ imports (for example, @docs/testing.md) or topic files in .claude/rules/. Option {D} is an on-demand, task-specific workflow that fits a skill or slash command better than always-loaded memory."
  },
  {
    "id": 592,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "single",
    "question": "A multi-agent research system returns an incomplete report despite all subagents completing successfully. Which is the most likely root cause?",
    "options": [
      "One subagent timed out silently",
      "The coordinator's task decomposition was too narrow",
      "Subagents shared context incorrectly",
      "The synthesis model hit its context limit"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Subagents can only research topics they are explicitly assigned. If the coordinator's decomposition omits areas, no subagent covers them — resulting in gaps even when all subagents complete their assigned tasks successfully."
  },
  {
    "id": 594,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "single",
    "question": "Your manager proposes using the Message Batches API for both PR review automation (blocking merges) and a nightly codebase audit. Which use is appropriate?",
    "options": [
      "Both are appropriate for the Batches API",
      "Neither — always use the synchronous Messages API",
      "PR review only",
      "Nightly audit only"
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "The Message Batches API has up to a 24-hour processing window with no latency SLA. This is unacceptable for blocking PR workflows where developers wait for results. Use it only for non-time-sensitive batch jobs like nightly audits."
  },
  {
    "id": 595,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "single",
    "question": "After a refund went to the wrong account, your team added a gate: process_refund is rejected unless get_customer has been called earlier in the conversation. Two weeks later, logs show a new failure. The agent calls get_customer with the name the customer typed, receives a response listing two possible matches and no verified ID, and then calls process_refund, which the gate allows. What is the most effective fix?",
    "options": [
      "Add few-shot examples in which the agent asks for an additional identifier whenever get_customer returns multiple matches.",
      "Gate process_refund on get_customer having returned a single verified customer ID, and require the refund to use that same ID.",
      "Have process_refund return a warning when the customer ID was unverified, so the agent can reverse the refund on its next turn.",
      "Add a system prompt rule that the agent must never call process_refund when get_customer returned more than one possible match."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "The existing gate checks only that get_customer was called, not that it produced a verified identity, so Option {B} fixes the root cause by making the prerequisite the verified customer ID itself, which gives a deterministic guarantee for a financial operation. Options {D} and {A} describe good behaviour but rely on prompt compliance, which has a non-zero failure rate when money is at stake. Option {C} reacts after the refund has already been issued instead of blocking it."
  },
  {
    "id": 596,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent automates dependency upgrades: it edits manifest files, runs the test suite through Bash, and then opens a pull request with a create_pull_request tool from your Git hosting MCP server. The system prompt says tests must pass before a pull request is opened, yet about 6% of upgrade pull requests are opened without any test run, and reviewers have merged two that broke the build. What change most reliably prevents this?",
    "options": [
      "Move the testing rule to the top of the system prompt, restate it in capital letters, and explain the cost of broken builds.",
      "Add few-shot examples showing the agent running the test suite with Bash and confirming success before calling create_pull_request.",
      "Block create_pull_request programmatically until a test run recorded after the latest file edit has completed with a passing result.",
      "Require the agent to state in each pull request description whether tests ran, so reviewers can reject any that skipped them."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "When a step must always happen before another, a programmatic prerequisite that blocks the downstream tool call gives a deterministic guarantee, which is what Option {C} provides. Options {A} and {B} only strengthen prompt guidance, and the agent is already ignoring a clear prompt rule some of the time. Option {D} relies on the agent's self-report and on human reviewers catching it, which is how the broken builds were merged in the first place."
  },
  {
    "id": 597,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 3,
    "type": "single",
    "question": "Your research system also produces a weekly competitor briefing. The steps never change: pull pricing pages and release notes from the same six competitors, extract changes since last week, compare them against your product, and write the briefing in a fixed format. The coordinator currently plans this dynamically on each run, and the output varies: some weeks it skips the comparison step or covers only four competitors. Which decomposition approach fits this workflow best?",
    "options": [
      "Have the coordinator build an adaptive investigation plan each week, based on which competitor pages appear to have changed the most.",
      "Keep dynamic planning, but let the coordinator spawn more search subagents so missed competitors are picked up in later iterations.",
      "Give the coordinator one prompt containing all six competitors' pages and ask it to produce the complete briefing in a single response.",
      "Use a fixed sequential prompt chain: per-competitor extraction, then a comparison step, then a formatting step, each with its own prompt."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "This is a predictable, multi-aspect workflow whose steps are known in advance, which is where a fixed sequential prompt chain like Option {D} works best and guarantees that every competitor and every step is covered. Options {B} and {A} keep dynamic, adaptive decomposition, which suits open-ended investigation and is the source of the run-to-run variation here. Option {C} collapses everything into a single pass, which invites uneven attention across competitors and still does not enforce the comparison step."
  },
  {
    "id": 598,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent is adding two workflows. Workflow 1 generates the standard set of files for a new REST resource (model, repository, handler, route registration, and tests), following conventions already documented for the codebase. Workflow 2 finds out why a legacy nightly batch job produces different totals in staging and production, in a part of the codebase no current engineer has worked on. Which decomposition strategy should each workflow use?",
    "options": [
      "Dynamic decomposition for Workflow 1, and a fixed prompt chain for Workflow 2 that lists the files to inspect in a set order.",
      "A fixed prompt chain for Workflow 1, and dynamic decomposition that adds subtasks based on what is found for Workflow 2.",
      "A fixed prompt chain for both workflows, with the full sequence of steps for each defined before the agent starts work.",
      "Dynamic adaptive decomposition for both workflows, since in each one the agent can decide step by step which files to create or inspect."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} matches each pattern to its workflow: generating a known set of files to documented conventions is predictable and suits a fixed prompt chain, while diagnosing an unfamiliar legacy job is open-ended and needs an investigation plan that generates new subtasks as each step reveals something. Option {D} gives up the consistency a fixed chain provides for the repeatable generation task. Option {C} assumes the investigation path can be known in advance, and Option {A} reverses the two patterns."
  },
  {
    "id": 600,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 4,
    "type": "multi",
    "question": "You are reviewing the agentic loop in your developer productivity agent. Two bugs are reported: (1) the loop sometimes exits right after a response such as \"Let me search for where this config is loaded\", even though that same response also contains a Grep tool_use block; and (2) when the loop does continue, the agent often repeats the identical Grep call several times in a row. Which TWO changes fix these bugs? (Select TWO.)",
    "options": [
      "Make a maximum of 10 iterations the primary exit condition, so that repeated Grep calls cannot continue for very long.",
      "Continue the loop while stop_reason is \"tool_use\" and exit when it is \"end_turn\", instead of exiting whenever the response has a text block.",
      "Send only the latest tool result in each request and drop earlier turns, so that the model focuses on the newest information.",
      "After running each requested tool, append the assistant's tool_use message and the matching tool_result to the messages for the next request.",
      "Exit the loop only when the assistant's text contains a phrase such as \"investigation complete\", which the system prompt asks it to use."
    ],
    "correctAnswers": [
      "B",
      "D"
    ],
    "explanation": "Option {B} fixes the early exit, because the presence of assistant text is not a completion signal; stop_reason tells the loop whether Claude wants a tool run. Option {D} fixes the repetition, because the model can only build on a Grep result if that result is added to the conversation history before the next request. Option {A} makes an arbitrary iteration cap the main stopping mechanism, and Option {E} parses natural language to decide termination, both named anti-patterns. Option {C} discards the history the model needs to reason about what it has already tried."
  },
  {
    "id": 601,
    "domain": 1,
    "taskStatement": "1.1",
    "scenario": 1,
    "type": "multi",
    "question": "An architect proposes replacing your support agent's agentic loop with a fixed sequence: always call get_customer, then lookup_order, then process_refund if the order is under 30 days old, otherwise escalate_to_human. The agent handles high-ambiguity requests such as billing disputes and account issues. Which TWO statements are accurate in evaluating this proposal? (Select TWO.)",
    "options": [
      "Tool results are added to the conversation, so Claude can take a different path when lookup_order reveals something like a duplicate charge.",
      "The fixed sequence is preferable because Claude cannot use a tool result to choose its next tool unless the order of calls is defined in advance.",
      "The loop should be kept, but it should end when Claude's reply contains wording such as \"your issue is resolved\", since that signals completion.",
      "Critical ordering does not need a fixed sequence; a prerequisite gate can block process_refund until verification succeeds.",
      "The fixed sequence is preferable because a model-driven loop cannot tell when it has finished unless an iteration cap is its main stopping rule."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Option {A} describes the core benefit of a model-driven loop for ambiguous requests: tool results flow back into the conversation and Claude reasons about the next action rather than following a pre-configured decision tree. Option {D} is accurate because ordering rules that must always hold can be enforced programmatically without hard-coding the whole sequence. Option {B} misstates how the loop works, since appended tool results are exactly what let Claude choose the next tool. Option {C} relies on parsing natural language to end the loop, and Option {E} ignores that stop_reason (\"end_turn\") is the reliable completion signal."
  },
  {
    "id": 602,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 4,
    "type": "multi",
    "question": "Your developer productivity tool uses a coordinator agent with three subagents: a code-search subagent (Grep, Glob, Read), a dependency-tracing subagent, and a documentation-writing subagent. Engineers ask everything from \"Where is the retry limit configured?\" to \"Explain how orders flow from the API to the billing database.\" Today every question runs through all three subagents, and the subagents pass results directly to one another, so when the dependency tracer fails, the documentation writer silently produces a partial explanation. Which TWO changes are most appropriate? (Select TWO.)",
    "options": [
      "Have the documentation writer call the dependency tracer again directly when its input is missing, so failures recover without the coordinator.",
      "Route every subagent's results through the coordinator, which handles errors and decides what each subagent receives next.",
      "Keep the full three-stage pipeline for every question, so the output format stays identical for simple and complex questions alike.",
      "Let subagents share the coordinator's conversation history automatically, so they can coordinate without the coordinator relaying results.",
      "Have the coordinator assess each question and invoke only the subagents it needs, such as code search alone for a single config lookup."
    ],
    "correctAnswers": [
      "B",
      "E"
    ],
    "explanation": "Option {E} applies the coordinator's role of selecting subagents based on query complexity rather than always running the full pipeline. Option {B} restores hub-and-spoke routing, giving the coordinator observability and consistent error handling, so a failed dependency trace is caught instead of silently producing partial output. Option {D} is not how subagents work, since they run with isolated context and do not inherit the coordinator's history. Option {C} keeps the wasteful always-full pipeline, and Option {A} extends the direct peer-to-peer communication that caused the hidden failure."
  },
  {
    "id": 603,
    "domain": 1,
    "taskStatement": "1.2",
    "scenario": 3,
    "type": "multi",
    "question": "Researching \"resilience of semiconductor supply chains\", the coordinator sends the same broad prompt to two web search subagent instances. Both return largely the same top sources. The final report also says nothing about export-control policy, even though the synthesis agent flagged that subtopic as \"insufficient evidence\" in its output. Which TWO coordinator changes best address these problems? (Select TWO.)",
    "options": [
      "Evaluate the synthesis output for gaps, re-delegate targeted queries on those gaps to search and analysis, and then re-invoke synthesis.",
      "Give the synthesis agent the full web search toolset, so it can fill any gap it notices without involving the coordinator.",
      "Partition the scope before delegating, assigning each search instance distinct subtopics or source types.",
      "Instruct the report subagent to fill any section that synthesis marks as insufficient using its own general knowledge of the topic.",
      "Spawn additional search instances with the same broad prompt, so that the larger volume of results eventually covers every subtopic."
    ],
    "correctAnswers": [
      "A",
      "C"
    ],
    "explanation": "Option {C} removes the duplication by assigning each search instance a distinct slice of the scope. Option {A} is the iterative refinement loop: the coordinator acts on the gap synthesis reported, sends targeted follow-up work to search and analysis, and re-runs synthesis until coverage is sufficient. Option {E} multiplies the same duplication rather than partitioning the work. Option {B} over-provisions the synthesis agent with tools outside its specialization, and Option {D} fills gaps with unsourced content in a system meant to produce cited reports."
  },
  {
    "id": 604,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 3,
    "type": "multi",
    "question": "You are configuring the research system with the Claude Agent SDK. In testing, the coordinator describes the subagents it intends to use but never actually spawns any of them. Once spawning works, the synthesis subagent starts running its own web searches instead of synthesizing the findings it was given. Which TWO configuration changes address these problems? (Select TWO.)",
    "options": [
      "Give every subagent the same full tool set, so that any of them can finish work another one leaves incomplete.",
      "Remove the descriptions from the subagents' AgentDefinitions, so the coordinator spends less effort choosing among them.",
      "Configure the subagents to inherit the coordinator's conversation, so they no longer need tools to gather context.",
      "Add \"Task\" to the coordinator's allowedTools, so that it can spawn the subagents that have been defined for it.",
      "Restrict the synthesis subagent's AgentDefinition to the tools its role needs, leaving out the web search tools."
    ],
    "correctAnswers": [
      "D",
      "E"
    ],
    "explanation": "Subagents are spawned through the Task tool, so a coordinator whose allowedTools omits \"Task\" cannot invoke them, which Option {D} fixes. Option {E} uses the tool restrictions in the AgentDefinition to keep the synthesis subagent within its role. Option {A} invites exactly the cross-specialization misuse being observed. Option {B} removes the descriptions the coordinator relies on to choose subagents, and Option {C} describes behaviour subagents do not have, since their context must be passed explicitly in the prompt."
  },
  {
    "id": 605,
    "domain": 1,
    "taskStatement": "1.3",
    "scenario": 4,
    "type": "multi",
    "question": "In your developer productivity agent, the coordinator first spawns an exploration subagent that maps a legacy inventory module: its entry points, key function signatures, and existing test fixtures. The coordinator then spawns a test-writing subagent with the prompt \"Using the analysis above, write unit tests for the inventory module.\" The resulting tests ignore the existing fixtures and call functions that do not exist. Which TWO changes to how the test-writing subagent is spawned are most appropriate? (Select TWO.)",
    "options": [
      "State the goal and quality criteria, such as covering error paths and reusing existing fixtures, and let the subagent decide how to proceed.",
      "Keep the prompt unchanged, because subagents spawned by the same coordinator share memory across invocations within a session.",
      "Include the exploration subagent's complete findings, such as file paths, function signatures, and fixture names, in the test-writing prompt.",
      "Spawn the test-writing subagent in a separate, later turn, so it has time to load the exploration subagent's results first.",
      "Replace the prompt with a numbered list of exact steps that names each file to open and each test to write, in a fixed order."
    ],
    "correctAnswers": [
      "A",
      "C"
    ],
    "explanation": "Subagents do not inherit the parent's context, so \"the analysis above\" refers to nothing the test writer can see; Option {C} passes the prior findings directly in its prompt. Option {A} frames the task as goals and quality criteria, which lets the subagent adapt to what it finds. Option {B} rests on shared memory that subagents do not have, and Option {D} assumes a later turn would somehow give access to results that were never passed. Option {E} swaps context for rigid procedural instructions, which removes the subagent's ability to adapt."
  },
  {
    "id": 606,
    "domain": 1,
    "taskStatement": "1.4",
    "scenario": 1,
    "type": "multi",
    "question": "A customer writes: \"I was charged twice for order #4471, my loyalty points from last month never appeared, and I want my $900 annual plan refunded.\" Refunds above $500 must be handled by a human agent, and human agents work only from the escalation ticket; they cannot see the conversation transcript. Which TWO approaches should the agent follow? (Select TWO.)",
    "options": [
      "For the $900 refund, call escalate_to_human with a short note saying \"see conversation for details\" to avoid repeating information.",
      "Escalate the whole conversation to a human because one issue exceeds the limit, leaving the other two issues for the human as well.",
      "For the $900 refund, call escalate_to_human with a structured summary: customer ID, root cause, refund amount, and recommended action.",
      "Handle the issues one at a time and ask the customer to open a separate ticket for each remaining concern once the first is resolved.",
      "Split the message into three issues, investigate them in parallel with the shared customer context, then give one unified resolution."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Option {E} decomposes the multi-concern request into distinct items, investigates them in parallel with shared context, and synthesizes a single resolution. Option {C} compiles the structured handoff a human needs when they cannot see the transcript. Option {B} hands off two issues the agent could resolve itself, hurting first-contact resolution. Option {D} pushes the decomposition work onto the customer, and Option {A} points the human to a transcript they cannot access."
  },
  {
    "id": 607,
    "domain": 1,
    "taskStatement": "1.5",
    "scenario": 4,
    "type": "multi",
    "question": "Your developer productivity agent builds incident timelines from three MCP servers: an issue tracker that returns Unix timestamps, a Git server that returns ISO 8601 dates, and a CI server that returns numeric build status codes (0, 1, 2). The agent sometimes orders events incorrectly and misreads build results. Separately, policy says the agent must never run git push --force through Bash, and a system prompt rule saying so has been ignored twice. Which TWO hook implementations should you add? (Select TWO.)",
    "options": [
      "A hook that intercepts outgoing Bash calls, blocks any force-push command, and returns a message directing the agent to open a pull request.",
      "A hook that intercepts outgoing calls to the issue tracker and rewrites the timestamp parameters the agent sends into ISO 8601.",
      "A PostToolUse hook on Bash that detects a force push after it completes and tells the agent to warn the engineer in its next response.",
      "A PostToolUse hook that converts timestamps and status codes from all three servers into one consistent format before the agent processes them.",
      "A hook that adds the three timestamp formats to the system prompt and asks the agent to convert the values itself while reasoning."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Option {D} uses PostToolUse to normalize heterogeneous data before the model reasons over it, which removes the ordering and status-reading errors at the source. Option {A} intercepts the outgoing tool call to block the policy-violating action deterministically and redirect to an allowed workflow, which prompt rules cannot guarantee. Option {C} fires after the force push has already happened. Option {E} falls back on the model doing conversions probabilistically, and Option {B} changes the agent's outgoing parameters rather than the results it misreads."
  },
  {
    "id": 608,
    "domain": 1,
    "taskStatement": "1.6",
    "scenario": 4,
    "type": "multi",
    "question": "Before engineers open a pull request, your developer productivity agent reviews their local changes. For an 18-file refactor that threads a new config object through several services, the single-pass review gave detailed comments on the first few files and superficial ones on the rest. It also missed that one caller still passes the old parameter to a function whose signature changed in another file. Which TWO changes should you make to the review workflow? (Select TWO.)",
    "options": [
      "Run the same single-pass review three times and report only the issues that appear in at least two of the three runs.",
      "Switch to a model with a larger context window, so that all 18 files fit comfortably into one review pass together.",
      "Run a focused local analysis pass on each changed file individually, so that every file receives the same depth of attention.",
      "Ask the engineer to split the refactor into several smaller commits, and review only the most recent of those commits.",
      "Add a separate integration pass that examines cross-file data flow, such as functions whose signatures changed and their callers."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Splitting the review into per-file local passes, as in Option {C}, addresses the uneven depth caused by attention dilution across many files. Adding a cross-file integration pass, as in Option {E}, is what catches issues like a changed signature with a stale caller, which per-file passes alone can miss. Option {A} would suppress real issues that are only caught intermittently, and Option {B} confuses context capacity with attention quality. Option {D} shifts the burden onto engineers and leaves earlier commits unreviewed."
  },
  {
    "id": 609,
    "domain": 1,
    "taskStatement": "1.7",
    "scenario": 3,
    "type": "multi",
    "question": "Your research coordinator has spent a long session analyzing 40 sources on urban heat mitigation. Stakeholders now want two alternative report framings compared side by side, one policy-focused and one engineering-focused, each requiring further analysis. The team also wants to return to the original line of analysis next week, and the source set will not change. Which TWO approaches are most appropriate? (Select TWO.)",
    "options": [
      "Develop both framings one after the other in the same session, so the second framing can build on the first one's reasoning.",
      "Spawn two subagents for the framings and rely on them automatically inheriting the coordinator's analysis of the 40 sources.",
      "Use fork_session to create two independent branches from the shared analysis baseline, one for each report framing.",
      "Start two new sessions and re-run all 40 source analyses in each, so that both framings begin from a clean state.",
      "Give the baseline session a name, so the team can continue that specific session next week with --resume and the name."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Option {C} uses fork_session for its intended purpose: exploring divergent approaches independently from a shared analysis baseline. Option {E} uses named session resumption to continue that specific investigation later, which suits this case because the prior context will still be valid. Option {A} lets the first framing contaminate the second, so the comparison is not independent. Option {D} throws away valid work and repeats it twice, and Option {B} relies on context inheritance that subagents do not have."
  },
  {
    "id": 610,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 4,
    "type": "single",
    "question": "Your developer productivity agent uses a coordinator that delegates to a `codebase-explorer` subagent (maps unfamiliar legacy modules and reports findings) and a `scaffolder` subagent (generates boilerplate). To save setup time, both subagents were given the full tool set: Read, Write, Edit, Bash, Grep, Glob and two MCP servers. Logs show the explorer sometimes edits files to 'clean up' code it is reading, and occasionally runs database seed scripts via Bash while tracing data flow. What is the most effective fix?",
    "options": [
      "Add an explicit instruction to the explorer's system prompt stating that it must never modify files or execute scripts while it explores.",
      "Merge the explorer and scaffolder into one agent with the full tool set, so that every edit is made by a single coordinated agent.",
      "Restrict the explorer's tools in its agent definition to read-only discovery tools such as Read, Grep and Glob.",
      "Keep the full tool set, but have the coordinator diff the working tree after each exploration run and revert any changes the explorer made."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} applies scoped tool access: an agent holding tools outside its specialization tends to misuse them, and removing Write, Edit and Bash from a read-only role makes the misuse impossible rather than merely discouraged. Option {A} relies on probabilistic prompt compliance while the tools remain available. Option {B} widens the tool set and the decision complexity instead of narrowing them. Option {D} detects damage after the fact, when seed scripts may already have altered data, rather than preventing it."
  },
  {
    "id": 611,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 4,
    "type": "single",
    "question": "Before generating boilerplate for a new service, your agent must call the MCP tool `get_project_conventions`, which returns the repository's naming rules and folder layout; later steps then use Write, Edit and other tools freely. In about 15% of runs the agent skips the conventions call and scaffolds files in the wrong layout. You control the API requests that the agent loop sends. Which configuration most reliably fixes this?",
    "options": [
      "Set `tool_choice: \"any\"` on the first request, so that the model is required to begin with a tool call rather than with text.",
      "Set `tool_choice: {\"type\": \"tool\", \"name\": \"get_project_conventions\"}` on the first request, then use `\"auto\"` for follow-up turns.",
      "Set `tool_choice: {\"type\": \"tool\", \"name\": \"get_project_conventions\"}` on every request in the loop so it can never be skipped.",
      "Keep `tool_choice: \"auto\"` and move the conventions requirement to the top of the system prompt, written in capital letters."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} uses forced tool selection to guarantee that a specific tool runs first, then hands control back to the model for the remaining steps. Option {A} guarantees some tool call but lets the model choose which one, so it could still start with Write. Option {C} forces the same tool on every turn, preventing the agent from ever calling the tools it needs to scaffold the service. Option {D} still relies on probabilistic prompt compliance, which is what is already failing in 15% of runs."
  },
  {
    "id": 612,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 4,
    "type": "single",
    "question": "In your developer productivity system, the test-writing subagent was given Bash only so that it could run the test suite after writing new tests. Logs now show it using Bash to `npm install` packages it wants, `git checkout` other branches to compare code, and `curl` external documentation sites. The subagent still needs to run tests. What is the best change?",
    "options": [
      "Keep Bash, and add a list of forbidden commands (`npm install`, `git checkout`, `curl`) to the subagent's system prompt.",
      "Remove test execution from the subagent entirely, and have the coordinator run every test suite and pass back the results.",
      "Add dedicated package-management and git tools alongside Bash so the subagent no longer needs to improvise with shell commands.",
      "Replace Bash for this subagent with a constrained `run_tests` tool that only accepts a test file path to run."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} replaces a generic tool with a constrained alternative that covers exactly the subagent's legitimate need, so the off-role uses become impossible. Option {A} leaves the capability in place and depends on the model obeying a deny list. Option {B} strips a high-frequency need from the agent and adds a coordinator round trip for every test run. Option {C} expands the tool set beyond the agent's role, increasing both decision complexity and the scope for misuse."
  },
  {
    "id": 613,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your team wrote `.claude/rules/sql-migrations.md` with frontmatter `paths: [\"migrations/*.sql\"]` and conventions for writing reversible migrations. The team wants these conventions in context only when Claude works on migration files, but Claude never seems to apply them. The repository's migration files live at paths such as `db/migrations/0042_add_index.sql` and `services/billing/db/migrations/0007_split_invoices.sql`. What is the most appropriate fix?",
    "options": [
      "Change the frontmatter to `paths: [\"**/migrations/*.sql\"]` so that the pattern matches migration folders at any depth.",
      "Add a `CLAUDE.md` containing the conventions to each existing `migrations/` folder, and delete the rule file.",
      "Rename the rule file to `migrations.md` so that its name matches the folders that hold the migration files.",
      "Move the conventions into the root `CLAUDE.md` so they are loaded in every session regardless of the files edited."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "The pattern `migrations/*.sql` only matches a `migrations` folder at the repository root, so the rule never activates; Option {A}'s `**/` prefix matches migration folders wherever they sit while keeping the rule conditional. Option {B} duplicates the content across directory-bound files and misses the migrations folder of any service added later. Option {C} has no effect, because activation is driven by the `paths` globs, not by the file name. Option {D} works only by loading the conventions in every session, which contradicts the requirement to load them only for migration work."
  },
  {
    "id": 614,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your root `CLAUDE.md` contains 250 lines of GraphQL conventions that matter only for `.graphql` schema files and for resolver files in `resolvers/` folders across six services. Most sessions never touch GraphQL. A teammate proposes moving the text to `docs/graphql.md` and adding `@docs/graphql.md` to the root `CLAUDE.md` 'so it only loads when needed.' Which change actually keeps these conventions out of context in sessions that don't involve GraphQL files?",
    "options": [
      "Adopt the teammate's proposal, because content referenced with `@import` is loaded only when Claude opens a file the imported document mentions.",
      "Keep the text in the root `CLAUDE.md`, but put it under a heading stating that the section applies only when editing GraphQL files.",
      "Move the text to `.claude/rules/graphql.md` with `paths: [\"**/*.graphql\", \"**/resolvers/**/*\"]` in its YAML frontmatter.",
      "Move the text into a `CLAUDE.md` file at the root of each of the six services, so it sits next to the GraphQL code it governs."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} makes the conventions conditional: path-scoped rules load only when Claude works on files matching the globs, which removes irrelevant context and tokens from the many sessions that never touch GraphQL. Option {A} misreads `@import`, which keeps CLAUDE.md modular but pulls the imported file in whenever the importing CLAUDE.md loads, so nothing is saved. Option {B} leaves the text always loaded and relies on Claude inferring when it applies. Option {D} duplicates the text six times and still loads it for all non-GraphQL work inside those services."
  },
  {
    "id": 615,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 5,
    "type": "single",
    "question": "Your CI pipeline runs `claude -p` jobs for PR review and for test generation. Generated tests keep ignoring your conventions for `*.spec.ts` files (use the shared factories in `test/factories`, no snapshot tests). Spec files sit next to their source files across 40 packages. You want the conventions applied whenever Claude writes a spec file, without adding 200 lines of testing guidance to the context of jobs and sessions that never touch spec files. Where should the conventions go?",
    "options": [
      "In the root `CLAUDE.md` under a 'Testing' heading, so that every CI job and every developer session receives them.",
      "In `.claude/rules/testing.md` with YAML frontmatter `paths: [\"**/*.spec.ts\"]`, committed to the repository.",
      "In a `CLAUDE.md` file inside each of the 40 packages, so the conventions sit next to the spec files they govern.",
      "In `~/.claude/CLAUDE.md` on the CI runner image, so only automated jobs see them and developer sessions stay lean."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} uses a path-scoped rule whose glob matches spec files in any package, so the conventions load when spec files are being written and stay out of other work; because it lives in the repository it is version-controlled and shared. Option {A} loads the guidance into every job and session, which is exactly the overhead the team wants to avoid. Option {C} spreads 40 copies of the same text across directory-bound files that will drift apart. Option {D} sits outside version control and still loads for every CI job, including reviews that never write spec files."
  },
  {
    "id": 616,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your team is auditing where each of its Claude Code conventions should live. Which of these conventions benefits most from being a path-specific rule in `.claude/rules/` rather than living in a `CLAUDE.md` file?",
    "options": [
      "Conventions for the `legacy/billing/` module, whose files all live together in that single directory and nowhere else.",
      "The team-wide commit message format, which applies to every change regardless of which files are being touched.",
      "One developer's preference for brief explanations, which teammates have said they do not want to adopt themselves.",
      "Storybook conventions for `*.stories.tsx` files, which sit beside their components in about 30 feature folders."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} describes files identified by type and spread across many directories, which a single glob such as `**/*.stories.tsx` covers and which directory-bound CLAUDE.md files handle poorly. Option {A} is confined to one directory, so a subdirectory CLAUDE.md in `legacy/billing/` already scopes it well. Option {B} is a universal standard that belongs in the always-loaded project CLAUDE.md. Option {C} is a personal preference that belongs in the developer's user-level `~/.claude/CLAUDE.md`, not in shared project configuration."
  },
  {
    "id": 617,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Your Jest test files are named `*.test.ts` and `*.test.tsx` and are co-located with their source files at every depth under `apps/` and `packages/`. You are writing `.claude/rules/testing.md` so that the testing conventions load only when Claude works on test files. Which frontmatter is correct?",
    "options": [
      "`paths: [\"apps/*.test.*\", \"packages/*.test.*\"]`",
      "`paths: [\"**/*.test.ts\", \"**/*.test.tsx\"]`",
      "`paths: [\"__tests__/**/*\", \"test/**/*\"]`",
      "`paths: [\"**/*.ts\", \"**/*.tsx\"]`"
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} matches files by their test naming pattern at any depth, which is what co-located tests require. Option {A} only matches test files sitting directly inside `apps/` or `packages/`, missing every nested one. Option {C} targets dedicated test directories that this codebase does not use, since its tests sit beside the source files. Option {D} matches every TypeScript file, so the testing conventions would load while editing ordinary source code, defeating the purpose of conditional loading."
  },
  {
    "id": 618,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "`.claude/rules/terraform.md` has the frontmatter `paths: [\"infra/**/*.tf\"]`. A developer files a bug: while Claude worked on Python services for an hour, the Terraform conventions were not in context, but as soon as Claude edited `infra/modules/vpc/main.tf` it began following them. They call this 'inconsistent loading' and ask for a fix. What is the correct response?",
    "options": [
      "Remove the `paths` frontmatter so that the rule loads at the start of every session and behaves consistently.",
      "Copy the Terraform conventions into the root `CLAUDE.md` as a fallback in case the rule file fails to load.",
      "No fix is needed: path-scoped rules load only when matching files are worked on, keeping unrelated sessions lean.",
      "Add `@.claude/rules/terraform.md` to the root `CLAUDE.md` so that the rule file is imported at session start."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} is correct: conditional activation on matching file paths is the purpose of the `paths` field, and it keeps Terraform guidance out of the context and token budget of sessions that never touch infrastructure. Option {A}, Option {B} and Option {D} all force the conventions into every session, undoing the relevance and token benefit to 'fix' behavior that is working as designed. Option {B} also creates a duplicate copy that will drift from the rule file."
  },
  {
    "id": 619,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "single",
    "question": "Code generation writes protobuf and OpenAPI client code into `generated/` folders inside 14 services (for example `services/orders/generated/`), and the codegen step deletes and recreates these folders on every run. You want Claude to be told, whenever it works on one of these files and only then, that they must never be hand-edited and that changes belong in the `.proto` or OpenAPI source followed by `make codegen`. What is the most reliable configuration?",
    "options": [
      "A rule file `.claude/rules/generated-code.md` whose frontmatter is `paths: [\"**/generated/**\"]`, containing the instructions.",
      "A `CLAUDE.md` file placed inside each service's `generated/` folder that explains the regeneration workflow.",
      "A project skill `/codegen-rules` that developers invoke before asking Claude to change anything near generated code.",
      "A section in the root `CLAUDE.md`, so the instructions are loaded in every session whether or not generated files are involved."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} uses a glob that matches every `generated/` folder regardless of service, and the rule lives in `.claude/rules/`, outside the folders that codegen wipes. Option {B} is directory-bound, needs 14 copies, and those files would be deleted by the next codegen run. Option {C} depends on developers remembering to invoke a skill rather than activating automatically by file path. Option {D} loads the guidance into every session, contrary to the requirement that it appear only when generated files are involved."
  },
  {
    "id": 621,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "single",
    "question": "A ticket contains two items. (1) The `paginate()` helper in `utils/paginate.ts` repeats one record at page boundaries; a failing test and a stack trace point to an off-by-one error on a single line. (2) Product wants all 30 list endpoints moved from offset to cursor-based pagination, with open questions about cursor encoding and backward compatibility for older mobile clients. How should you use Claude Code?",
    "options": [
      "Fix item 1 with direct execution, and use plan mode for item 2 to explore and settle the design first.",
      "Use plan mode for both items, since they arrived on the same ticket and both involve the same pagination code path.",
      "Use direct execution for both, fixing item 1 first and then converting the endpoints one at a time as you go.",
      "Use plan mode for item 1 to understand the helper, then direct execution for item 2 with detailed upfront instructions."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} matches each item to its mode: item 1 is a well-scoped single-file fix with a clear failure, ideal for direct execution, while item 2 spans 30 endpoints with open design decisions, which is what plan mode is for. Option {B} adds planning overhead to a trivial fix. Option {C} starts a multi-file change with unresolved architectural questions, risking rework across many endpoints. Option {D} inverts the modes, planning the simple fix and executing the complex migration without exploring it first."
  },
  {
    "id": 622,
    "domain": 2,
    "taskStatement": "2.1",
    "scenario": 4,
    "type": "multi",
    "question": "Your developer productivity agent connects to an internal MCP server with two tools: `search_code` (description: 'Searches the code') and `find_symbol` (description: 'Finds code'). Engineers asking 'where is `RetryPolicy` defined?' often get a slow full-text search instead of a symbol lookup. The system prompt also says: 'When the user mentions any code, always search the code first.' Which TWO changes most directly address the misrouting? (Select TWO.)",
    "options": [
      "Implement a keyword-based routing layer that inspects each user message and pre-selects a tool before the model sees it.",
      "Rewrite both descriptions to state each tool's inputs, outputs, example queries and when to use it instead of the other.",
      "Reorder the tool definitions so `find_symbol` is listed first, since the model prefers tools that appear earlier.",
      "Shorten both descriptions to a few words so that the model relies on the tool names rather than on description text.",
      "Revise the system prompt instruction so the keyword 'code' no longer steers every code request toward `search_code`."
    ],
    "correctAnswers": [
      "B",
      "E"
    ],
    "explanation": "Option {B} fixes the root cause: tool descriptions are the main signal for tool selection, and the current one-line descriptions are nearly identical. Option {E} removes a keyword-sensitive system prompt instruction that can override even well-written descriptions by tying every mention of code to `search_code`. Option {A} is an over-engineered layer that bypasses the model's language understanding. Option {C} relies on list order, which is not a mechanism for steering selection between tools. Option {D} makes the descriptions even more minimal, worsening the ambiguity."
  },
  {
    "id": 623,
    "domain": 2,
    "taskStatement": "2.2",
    "scenario": 3,
    "type": "multi",
    "question": "In your multi-agent research system, the web search subagent calls a search MCP tool that sometimes times out and sometimes legitimately returns no matches for niche queries. Today both cases reach the coordinator as an empty list, so it cannot tell a genuine gap in the literature from a failed search. Which TWO changes should you make? (Select TWO.)",
    "options": [
      "Mark timeouts `isError: true` with `errorCategory: \"transient\"` and `isRetryable: true`, but return zero matches as success.",
      "Return every failure as a plain-text 'Search failed' message so that the coordinator only has one consistent error format to handle.",
      "Treat a query with zero matches as an error with `isRetryable: true`, so the subagent keeps retrying until some results appear.",
      "Have the subagent retry timeouts locally, escalating only unresolved failures with what was tried and any partial results.",
      "Propagate every timeout straight to the coordinator, so it makes each retry decision without the subagent attempting any recovery."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Option {A} uses the isError flag and structured metadata to separate an access failure from a valid empty result, so the coordinator can tell a real gap from a failed search. Option {D} applies local recovery for transient errors and propagates only what the subagent cannot resolve, along with the context the coordinator needs. Option {B}'s uniform generic message hides the information needed for recovery decisions. Option {C} mislabels a successful query as an error and wastes retries on results that will not appear. Option {E} pushes every routine retry up to the coordinator instead of handling transient failures where they occur."
  },
  {
    "id": 624,
    "domain": 2,
    "taskStatement": "2.3",
    "scenario": 4,
    "type": "multi",
    "question": "Your developer productivity agent ends each repository audit by calling one of two MCP reporting tools, `report_findings` or `report_no_issues`. Occasionally the model replies with a prose summary instead of calling either tool, which breaks the downstream parser. A teammate is reviewing `tool_choice` settings for that final request. Which TWO statements are accurate? (Select TWO.)",
    "options": [
      "`tool_choice: \"auto\"` guarantees a tool call whenever tools are defined, so the prose replies mean the tool schemas are invalid.",
      "`tool_choice: \"any\"` always calls the first tool in the list, so `report_findings` would be called even for clean audits.",
      "`tool_choice: \"any\"` requires a tool call but still lets the model choose between `report_findings` and `report_no_issues`.",
      "Forcing `{\"type\": \"tool\", \"name\": \"report_findings\"}` still lets the model switch to `report_no_issues` when nothing is found.",
      "Forcing `{\"type\": \"tool\", \"name\": \"report_findings\"}` guarantees that specific tool is called, even for audits with no issues."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Option {C} is accurate: \"any\" forces a tool call but leaves the choice of tool to the model, which fits this case where either report may apply. Option {E} is accurate: forced selection guarantees the named tool, which suits a required first step but would be wrong here for clean audits. Option {A} is false because \"auto\" allows the model to return text instead of calling a tool. Option {B} is false because \"any\" does not pick a tool by list position. Option {D} is false because forced selection removes the model's choice of tool."
  },
  {
    "id": 625,
    "domain": 2,
    "taskStatement": "2.4",
    "scenario": 5,
    "type": "multi",
    "question": "Your CI pipeline runs `claude -p` to review pull requests, and you want reviews to pull in related Sentry errors through MCP. CI runners are ephemeral containers built from a shared image, and the Sentry token is stored as a CI secret. Which TWO configuration choices are appropriate? (Select TWO.)",
    "options": [
      "Write a custom MCP server that wraps the Sentry API, so the team controls the tool interface instead of depending on an outside project.",
      "Use an existing community Sentry MCP server rather than building a custom one, reserving custom servers for team-specific workflows.",
      "Add the server to `~/.claude.json` in the runner image, so the pipeline can use it without any change to the repository.",
      "Declare the server in the repository's `.mcp.json` with `${SENTRY_TOKEN}` in its configuration, set from the CI secret at runtime.",
      "Defer connecting to the Sentry server until Claude first asks for Sentry data, since MCP tools are discovered lazily on first use."
    ],
    "correctAnswers": [
      "B",
      "D"
    ],
    "explanation": "Option {D} uses project-scoped, version-controlled configuration with environment variable expansion, so the token stays in the CI secret store and never enters the repository. Option {B} follows the practice of choosing an existing community server for a standard integration. Option {A} builds and maintains a custom server for an integration that is already standard. Option {C} puts shared team tooling in user-scoped configuration hidden in an image, outside version control and out of step with developers' setups. Option {E} is wrong because tools from all configured MCP servers are discovered at connection time, not on first use."
  },
  {
    "id": 626,
    "domain": 2,
    "taskStatement": "2.5",
    "scenario": 4,
    "type": "multi",
    "question": "An engineer asks your agent to rename the `variant` prop of `Button` to `tone` in every Storybook story. Story files are named `*.stories.tsx` and are spread across the repository. In one story, the Edit tool fails because the snippet `variant=\"primary\"` appears several times in the file. Which TWO tool choices are correct for this task? (Select TWO.)",
    "options": [
      "Use Glob with `**/*.stories.tsx` to list every story file regardless of where it sits in the repository.",
      "Use Grep with the pattern `stories.tsx` to find the story files, since Grep is the tool for locating files by name.",
      "Read every file in the repository first, so the agent has full context before deciding which stories to change.",
      "For the file where Edit fails, Read the whole file and then Write the complete updated contents back to it.",
      "For the file where Edit fails, repeat the same Edit call until it succeeds, since the match failure is transient."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Option {A} uses Glob for what it is designed for: finding files by name pattern at any depth. Option {D} is the reliable fallback when Edit cannot find a unique anchor: load the full file with Read, then write the modified contents with Write. Option {B} confuses the tools, since Grep searches file contents rather than matching file paths. Option {C} reads everything upfront instead of building understanding incrementally. Option {E} retries a deterministic failure, because the snippet will still be non-unique on every attempt."
  },
  {
    "id": 627,
    "domain": 3,
    "taskStatement": "3.1",
    "scenario": 2,
    "type": "multi",
    "question": "On a shared repository, one developer wants Claude to give short answers without summaries. Separately, the team wants special conventions for the `legacy/` directory, where all the old PHP code lives, to apply to everyone who works there. Which TWO placements are correct? (Select TWO.)",
    "options": [
      "Put the short-answer preference in the project's root `CLAUDE.md`, since that file is loaded for every session in the repo.",
      "Put the short-answer preference in that developer's `~/.claude/CLAUDE.md`, which applies only to them and is not shared.",
      "Put the `legacy/` conventions in the `~/.claude/CLAUDE.md` of each developer who currently maintains the legacy code.",
      "Put the `legacy/` conventions in a `legacy/CLAUDE.md` file committed to the repository as directory-level configuration.",
      "Put the `legacy/` conventions in `.claude/settings.json`, which is where Claude Code reads team coding conventions."
    ],
    "correctAnswers": [
      "B",
      "D"
    ],
    "explanation": "Option {B} places a personal preference at user level, where it affects only that developer and never reaches teammates through version control. Option {D} uses a directory-level CLAUDE.md committed with the repository, so everyone working in `legacy/` receives the conventions. Option {A} imposes one person's preference on the whole team. Option {C} hides team conventions in user-level files, so new team members would not receive them. Option {E} puts instructions in a settings file instead of the CLAUDE.md hierarchy that carries conventions."
  },
  {
    "id": 628,
    "domain": 3,
    "taskStatement": "3.2",
    "scenario": 2,
    "type": "multi",
    "question": "Your team wants two things from Claude Code: (1) every session should follow the rule 'use pnpm, never npm or yarn'; (2) a dependency-audit workflow that developers run occasionally, which reads hundreds of lockfile entries and produces long intermediate output. Which TWO choices are correct? (Select TWO.)",
    "options": [
      "Put the pnpm rule in the project `CLAUDE.md`, because it is a universal standard that should always be loaded.",
      "Put the pnpm rule in a skill in `.claude/skills/pnpm/`, so that it is loaded only when developers invoke it.",
      "Put the dependency-audit procedure in the project `CLAUDE.md`, so that it is available in every session.",
      "Put the dependency-audit skill in each developer's `~/.claude/skills/` so its verbose output stays out of the repo.",
      "Make the dependency audit a project skill in `.claude/skills/` with `context: fork` in its SKILL.md frontmatter."
    ],
    "correctAnswers": [
      "A",
      "E"
    ],
    "explanation": "Option {A} follows the split between always-loaded CLAUDE.md for universal standards and on-demand skills for task-specific workflows. Option {E} makes the audit an on-demand, version-controlled skill, and `context: fork` runs it in an isolated sub-agent context so its verbose output does not pollute the main conversation. Option {B} makes a universal rule depend on invocation, so sessions that never call the skill could still use npm. Option {C} loads a rarely used procedure into every session. Option {D} makes a team workflow personal and unshared, and user scope does nothing to keep verbose output out of the session context."
  },
  {
    "id": 629,
    "domain": 3,
    "taskStatement": "3.3",
    "scenario": 2,
    "type": "multi",
    "question": "Your team keeps its test conventions in nine subdirectory `CLAUDE.md` files, one per feature folder, because test files sit next to the code they test. A tech lead proposes replacing them with a single `.claude/rules/testing.md` file that has `paths` frontmatter. Which TWO statements correctly describe benefits of the proposal? (Select TWO.)",
    "options": [
      "Rules in `.claude/rules/` load at session start for every file, guaranteeing that test conventions are always in context.",
      "Rules in `.claude/rules/` are personal by default, so each developer can tune test conventions without affecting others.",
      "One glob such as `**/*.test.tsx` covers test files in any folder, including feature folders that are created later.",
      "The conventions load only when Claude works on files matching the glob, keeping them out of context for other work.",
      "Rules in `.claude/rules/` are invoked by name as slash commands, giving developers control over when they apply."
    ],
    "correctAnswers": [
      "C",
      "D"
    ],
    "explanation": "Option {C} reflects the main advantage of glob-based rules over directory-bound CLAUDE.md files: one pattern covers files by type wherever they live, with no copy per folder. Option {D} describes conditional loading, which reduces irrelevant context and token usage. Option {A} describes unconditional loading, the opposite of what `paths` frontmatter does. Option {B} is wrong because `.claude/rules/` lives in the repository and is shared through version control. Option {E} confuses rules with slash commands or skills; path-scoped rules activate automatically based on file paths."
  },
  {
    "id": 630,
    "domain": 3,
    "taskStatement": "3.4",
    "scenario": 2,
    "type": "multi",
    "question": "Your team is drafting guidance on when to enter plan mode in Claude Code. Which TWO of these tasks are the best candidates for plan mode? (Select TWO.)",
    "options": [
      "Correcting a misspelled word in one user-facing error message string inside `checkout.ts`.",
      "Migrating from one ORM library to another, with call sites in about 50 files across four services.",
      "Adding a conditional that rejects end dates earlier than start dates in one existing validation function.",
      "Deciding between event sourcing and a plain audit table, with different storage needs, for a new compliance module.",
      "Fixing a null dereference in one function, pinpointed by a stack trace and reproduced by a failing unit test."
    ],
    "correctAnswers": [
      "B",
      "D"
    ],
    "explanation": "Option {B} is a large multi-file migration where exploring usage before changing anything prevents costly rework. Option {D} involves multiple valid approaches with different infrastructure implications, the kind of architectural decision plan mode is designed for. Option {A}, Option {C} and Option {E} are simple, well-scoped single-file changes with clear fixes, where direct execution is appropriate and planning adds overhead without benefit."
  },
  {
    "id": 631,
    "domain": 3,
    "taskStatement": "3.5",
    "scenario": 2,
    "type": "multi",
    "question": "You asked Claude Code to write a function that converts free-form log lines into structured event records. After three rounds of prose feedback the output is still inconsistent: timestamps are sometimes left in local time, multi-line stack traces are split into separate events, and lines with missing fields crash the parser. Which TWO techniques are most likely to converge on correct behavior? (Select TWO.)",
    "options": [
      "Provide two or three concrete examples of raw log lines alongside the exact structured records they should produce.",
      "Restate the prose requirements again in more forceful language, marking each of the requirements as critical.",
      "Write a test suite covering the expected conversions and edge cases first, then iterate by sharing the test failures.",
      "Ask Claude to rate its confidence in each part of the function, and revise only the parts it rates the lowest.",
      "Start a new session after each failed attempt so that earlier mistakes do not influence the next attempt."
    ],
    "correctAnswers": [
      "A",
      "C"
    ],
    "explanation": "Option {A} uses concrete input/output examples, the most effective way to communicate a transformation when prose descriptions are interpreted inconsistently. Option {C} uses test-driven iteration, where edge cases such as multi-line traces and missing fields are pinned down by tests and the failures guide each revision. Option {B} repeats the approach that has already failed, only louder. Option {D} relies on self-assessed confidence, which does not identify which behavior is actually wrong. Option {E} discards the accumulated feedback without adding any clearer specification."
  },
  {
    "id": 632,
    "domain": 3,
    "taskStatement": "3.6",
    "scenario": 5,
    "type": "multi",
    "question": "Your pipeline has Claude Code generate a fix for a failing build in one `claude -p` session, then asks that same session to review its own change before a PR is opened. When developers push follow-up commits, the review is re-run and reposts comments on issues that have already been fixed. Which TWO changes would improve review quality? (Select TWO.)",
    "options": [
      "Use `--resume` to continue the generation session for each review, so the reviewer already knows why each change was made.",
      "Run the review in a separate, independent Claude Code instance rather than in the session that generated the fix.",
      "Remove CLAUDE.md from the CI checkout so the review is not biased by project conventions written for developers.",
      "Disable reruns after the first review and require developers to resolve the original comments manually before merging.",
      "On reruns, include the prior review findings in context and instruct Claude to report only new or still-unaddressed issues."
    ],
    "correctAnswers": [
      "B",
      "E"
    ],
    "explanation": "Option {B} applies session context isolation: the session that wrote the code is less effective at reviewing it than an independent instance that does not carry its reasoning. Option {E} gives the rerun the earlier findings so it reports only new or unresolved issues instead of duplicating comments. Option {A} deepens the self-review problem by carrying the generator's context into the review. Option {C} removes the mechanism that supplies review criteria and project context to CI-invoked Claude Code. Option {D} avoids duplicates only by giving up on reviewing new commits."
  },
  {
    "id": 633,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your CI review labels each finding blocker, major, or minor, and the pipeline fails the build on any blocker. Over two weeks, near-identical issues (for example, an unchecked null return from a repository call) were labeled blocker in some PRs and minor in others, so builds fail unpredictably. The prompt currently says: \"Use blocker for serious problems, major for moderate problems, minor for small issues.\" What change will most improve classification consistency?",
    "options": [
      "Have Claude attach a confidence score to each blocker and fail the build only when that score is above 0.9.",
      "Run the review three times per PR and fail the build only when most runs label the same finding a blocker.",
      "Define each severity level with explicit criteria and concrete code examples of findings that belong at that level.",
      "Add an instruction telling Claude to apply the severity levels consistently and conservatively across every pull request it reviews."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} is correct: vague level definitions like \"serious\" and \"small\" leave the boundary to the model's judgment, and explicit criteria with concrete code examples per level are what produce consistent classification. Option {A} relies on self-reported confidence, which does not fix the undefined boundary between levels. Option {B} adds cost and only votes among equally underspecified judgments. Option {D} is a general instruction of exactly the kind that fails to change behavior compared with specific criteria."
  },
  {
    "id": 634,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 6,
    "type": "single",
    "question": "Your invoice extraction pipeline also asks Claude to set `needs_attention: true` on \"anything that looks unusual\" so the accounts team can check it. The team reports that 40% of invoices are flagged, mostly for harmless things such as a missing optional PO reference or a one-cent rounding difference, and they have started bulk-clearing flags without reading them. What is the most effective change?",
    "options": [
      "Tell Claude to be conservative and set the flag only when it is highly confident the invoice has a real problem.",
      "List which conditions warrant a flag, such as a total that differs from the line-item sum, and which to ignore.",
      "Ask Claude for a 1-10 anomaly score on each invoice and set the flag only for invoices that score 8 or higher.",
      "Add a second Claude pass that re-reads each flagged invoice and clears the flag if it judges the issue to be minor."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} is correct because explicit categorical criteria defining what to report and what to skip are what improve precision, and they rebuild the team's trust in the flags. Option {A} is the kind of general \"be conservative\" instruction that fails to improve precision. Option {C} substitutes confidence-based filtering for criteria, so the model's notion of \"unusual\" is still undefined. Option {D} adds a pass but leaves \"minor\" just as undefined as \"unusual\", so the false positives persist."
  },
  {
    "id": 636,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "single",
    "question": "Your pipeline asks Claude to \"comment on test coverage\" for each pull request. Nearly every PR now receives a comment such as \"consider adding more tests,\" including PRs that only rename variables or touch simple getters, and developers ignore these comments. You want coverage comments only when they point to a real gap. How should you change the prompt?",
    "options": [
      "Comment only when a new or changed branch has no test exercising it, and skip renames and trivial accessors.",
      "Instruct Claude to comment on test coverage only when it is confident that the missing tests would matter to the team.",
      "Ask Claude to estimate a coverage percentage for each PR and to comment only when the estimate falls below 80 percent.",
      "Keep the instruction but move coverage comments into a collapsed section of the review so they are less distracting."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} is correct because it replaces a vague instruction with explicit criteria for what to report (untested new or changed branches) and what to skip, which is what improves precision. Option {B} relies on the model's confidence instead of defining the criterion, which does not improve precision. Option {C} asks the model for a guessed metric and still does not identify actual gaps. Option {D} hides the noise rather than fixing it, so developer trust does not recover."
  },
  {
    "id": 637,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "Your pipeline validates each contract extraction with Pydantic. Most of this week's failures are format problems, such as `effective_date` returned as \"March 3rd, 2025\" instead of ISO 8601, or a line item placed in the wrong array. The rest are a null `payment_terms` on contracts whose text says \"payment terms as set out in Schedule B,\" where Schedule B is not part of the submitted file. How should you configure the retry loop?",
    "options": [
      "Retry every failure up to three times with the same prompt, since validation failures are usually intermittent.",
      "Retry format and placement failures with the specific errors appended; route the Schedule B cases to review.",
      "Retry all failures with the validation errors appended, and tell Claude to infer a reasonable value whenever a field is missing.",
      "Skip retries entirely and send every failed extraction to human reviewers, since the model already gave its best answer."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} is correct: retry with specific error feedback works for format and structural errors, but retries are ineffective when the information exists only in an external document that was not provided. Option {A} resends the same prompt without error feedback, so nothing guides correction. Option {C} will push the model to fabricate payment terms that are not in the source. Option {D} wastes reviewer capacity on format errors that a feedback retry would usually fix."
  },
  {
    "id": 638,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "single",
    "question": "To save tokens, your validation-retry step sends Claude only the failed JSON and the validator message (for example, \"line_items sum 1,240.00 does not match stated_total 1,420.00\"), asking for a corrected extraction. Retried outputs now pass validation more often, but audits show many corrected values do not appear anywhere in the source invoice. What is the best fix?",
    "options": [
      "Remove the validator message from the retry so Claude re-extracts without being biased toward a particular total.",
      "Accept a retry only if it changes at most one field, and reject any correction that alters several values at once.",
      "Drop the retry step and have downstream code adjust the line items proportionally so they sum to the stated total.",
      "Include the original document along with the failed extraction and the specific validation errors on retry."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} is correct: an effective self-correction request includes the original document, the failed extraction, and the specific validation errors, so the model can re-read the source instead of inventing numbers that satisfy the validator. Option {A} removes the error feedback that guides correction and still omits the source. Option {B} is an arbitrary rule that neither gives the model the source nor prevents fabricated single-field changes. Option {C} manufactures values programmatically, hiding a real discrepancy instead of resolving it."
  },
  {
    "id": 639,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 6,
    "type": "single",
    "question": "After each extraction, your pipeline appends a follow-up turn in the same conversation: \"Review your extraction above against the document and correct any errors.\" This self-check rarely changes anything, yet human audits keep finding misread values such as a subtotal captured as the total. What change is most likely to catch more of these errors?",
    "options": [
      "Enable extended thinking for the self-check turn so the model reasons more carefully about each field it extracted.",
      "Have a separate Claude instance that has not seen the extraction verify the extracted JSON against the source.",
      "Repeat the self-check instruction a second time in the same conversation so the model gets another chance at each error.",
      "Strengthen the self-check prompt by telling Claude to be skeptical and assume at least one field contains an error."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} is correct: a model reviewing its own output in the same session retains its earlier reasoning and is less likely to question it, while an independent instance without that context catches subtle errors more effectively. Options {A} and {C} keep the review in the same session, and extended thinking or repetition does not remove the bias toward the earlier decisions. Option {D} only changes the wording of a self-review instruction, which is less effective than an independent reviewer."
  },
  {
    "id": 640,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 3,
    "type": "single",
    "question": "In your research system, the report subagent drafts each report and then, in the same session, is asked to critique the draft for claims not supported by the cited sources. The critique step almost never flags anything, but editors later find several statistics attributed to sources that do not contain them. Which change best addresses this?",
    "options": [
      "Have the report subagent run its critique step twice with extended thinking enabled before returning the report.",
      "Give a separate reviewer the report subagent's full drafting transcript so it understands why each claim was included.",
      "Have a separate instance, without the drafting context, check the draft against the claim-source mappings.",
      "Move the critique instruction to the start of the report subagent's system prompt so it applies while drafting."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} is correct because an independent instance without the generator's reasoning context is more effective at catching unsupported claims than self-review. Option {A} keeps the review inside the drafting session, and extended thinking does not overcome the model's tendency to accept its own earlier decisions. Option {B} uses a separate instance but hands it the drafting reasoning, reintroducing the same bias. Option {D} is still a self-review instruction and does not add an independent check."
  },
  {
    "id": 641,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "You are adding a second Claude instance to review code that a first instance generates in CI. An engineer proposes passing the reviewer the generator's complete session transcript, including its reasoning, \"so it understands the intent.\" What should the reviewer receive instead?",
    "options": [
      "The diff and the task requirements, but none of the generator's reasoning or its account of its intent.",
      "The complete transcript as proposed, since more context always improves a reviewer's ability to find subtle issues.",
      "A summary of the reasoning written by the generator, which is shorter than the transcript but keeps its design rationale.",
      "The full transcript plus an instruction telling the reviewer to disregard the reasoning contained in that transcript."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} is correct: the value of a second instance comes from reviewing the code without the generator's reasoning context, which is what makes it better at questioning decisions than self-review. Option {B} turns the independent review back into something close to self-review. Option {C} still transfers the generator's rationale, just in condensed form. Option {D} still places the reasoning in the reviewer's context, and an instruction to ignore it does not remove its influence."
  },
  {
    "id": 642,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "Your CI review now analyzes each changed file in its own focused pass, which fixed the shallow and contradictory feedback you saw with single-pass reviews. However, a PR that renamed a field in `order_model.py`, while `order_serializer.py` (also changed in the PR) still read the old field name, passed review with no findings. What should you add?",
    "options": [
      "An instruction in each per-file pass to also consider how other files in the repository might be affected.",
      "A return to one combined pass over all changed files whenever a PR touches more than one module of the codebase.",
      "A consensus rule that reports an issue only when two different per-file passes independently flag the same issue.",
      "A separate integration pass that examines interface changes and data flow across the files changed in the PR."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} is correct: the recommended structure is focused per-file passes for local issues plus a separate integration pass for cross-file data flow, and the integration pass is what catches mismatches between files. Option {A} asks each per-file pass to reason about files it cannot see. Option {B} reintroduces the attention dilution that per-file passes were adopted to fix. Option {C} would suppress real issues, since a cross-file bug may not be visible to any single per-file pass."
  },
  {
    "id": 643,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "single",
    "question": "Your CI reviewer posts every finding directly as a PR comment. The team wants findings the model is sure of posted automatically, while uncertain findings go to a tech lead for triage instead of being dropped. Which design supports this?",
    "options": [
      "Add \"only report findings you are confident about\" to the review prompt so that uncertain findings never appear in the output.",
      "Run the full review three times and auto-post only findings that appear in all three runs, discarding the rest entirely.",
      "Add a verification pass that reports confidence per finding, and route by thresholds tuned on labeled past findings.",
      "Have the model give a single confidence score for the whole PR and send the entire review to triage when that score is low."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} is correct: a verification pass in which the model reports confidence alongside each finding enables calibrated routing, especially when thresholds are checked against labeled outcomes. Option {A} silently drops uncertain findings, which the team explicitly does not want. Option {B} discards findings that are caught only intermittently, which suppresses real issues. Option {D} works at PR level, so a single uncertain finding sends every confident finding to triage too."
  },
  {
    "id": 644,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 3,
    "type": "single",
    "question": "Your coordinator sends all 28 source documents for a topic to the document analysis subagent in a single request. The returned analysis covers some documents in depth and others in one line, misses a key finding in a mid-batch document, and calls the same survey \"robust\" in one section and \"methodologically weak\" in another. How should you restructure this step?",
    "options": [
      "Analyze each document in a focused pass, then run a separate cross-document pass to reconcile the findings.",
      "Move the document analysis subagent to a model with a larger context window so all 28 documents get equal attention.",
      "Run the 28-document analysis three times and keep only the findings that appear in at least two of the three runs.",
      "Limit each research topic to ten source documents so the analysis subagent's input always stays a manageable size."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} is correct: uneven depth, missed findings, and contradictions are symptoms of attention dilution, which is addressed by focused per-item passes plus a separate integration pass across items. Option {B} confuses context capacity with attention quality. Option {C} requires consensus, which suppresses findings that are only caught intermittently. Option {D} narrows the research rather than fixing how the system processes it."
  },
  {
    "id": 645,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "The document analysis subagent was processing 12 regulatory filings when its parser crashed on the eighth. It returned only `{\"status\": \"error\", \"message\": \"analysis failed\"}`, so the coordinator re-dispatched all 12 filings, re-running seven completed analyses and hitting the same crash again. What change to the subagent's error response best fixes this?",
    "options": [
      "Return the seven completed analyses with a success status and omit the failed filing so the workflow continues smoothly.",
      "Return the seven completed analyses, the failed filing and failure type, and the filings not yet attempted.",
      "Retry the full set of 12 filings inside the subagent until all of them succeed before returning anything to the coordinator.",
      "Raise the exception to the top-level handler so the research run stops before any incomplete analysis reaches synthesis."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} is correct: structured error context with the failure type, what was attempted, and partial results lets the coordinator keep completed work and choose a targeted recovery for the failing filing. Option {A} silently suppresses the failure by reporting success, so nobody knows a filing is missing. Option {C} loops on a deterministic crash and discards the chance for the coordinator to choose another approach. Option {D} terminates the whole workflow on a single failure, which is an anti-pattern when recovery is possible."
  },
  {
    "id": 646,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "single",
    "question": "The web search subagent reports every failure to the coordinator as \"source unavailable.\" Logs show the underlying causes differ: some are timeouts that succeed on a later attempt, some are paywalled pages that will never load, and some are pages too large to fetch whole. The coordinator handles all three the same way. What change best enables appropriate recovery?",
    "options": [
      "Keep the single \"source unavailable\" status but have the subagent retry every failure three times before reporting it.",
      "Have the subagent drop failed sources silently and return the remaining results so the coordinator is not distracted.",
      "Append the raw exception text to the response as a free-text note, keeping \"source unavailable\" as the reported status.",
      "Report a structured error with the failure type, what was attempted, partial content, and possible alternatives."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} is correct: a generic status hides the context the coordinator needs, while a structured failure type plus what was attempted and possible alternatives lets it retry timeouts, look for another source for paywalls, and narrow oversized fetches. Option {A} wastes retries on permanent failures and still reports a generic status. Option {B} suppresses errors entirely, so gaps in coverage go unnoticed. Option {C} keeps the generic status and leaves the coordinator to parse unstructured exception text."
  },
  {
    "id": 647,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Your extraction system auto-approves extractions whose calibrated confidence exceeds 0.95 and sends the rest to reviewers. To monitor the auto-approved stream, you review a uniform random 1% of it each month. Purchase orders are 85% of volume and customs declarations are 3%, so each monthly sample contains only a handful of customs declarations. What should you change?",
    "options": [
      "Sample only auto-approved extractions whose confidence is just above 0.95, since that is where errors cluster most.",
      "Replace sampling with a monthly review of every auto-approved extraction that a downstream system later rejected.",
      "Stratify the random sample by document type so every segment gets enough reviewed items to measure its error rate.",
      "Lower the auto-approval threshold to 0.90 so that more customs declarations are routed to reviewers each month."
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Option {C} is correct: stratified random sampling of high-confidence extractions gives every segment enough coverage to measure its error rate and surface novel error patterns, which a uniform sample cannot do for a 3% document type. Option {A} only samples one confidence band and misses confident errors elsewhere. Option {B} sees only errors that happen to break downstream systems, so it cannot measure error rates. Option {D} changes routing rather than monitoring and still gives no measurement of the auto-approved stream."
  },
  {
    "id": 648,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "Your loan-application extraction produces 30 fields per document. A document goes to human review whenever its single document-level confidence score is below 0.9. About 40% of documents are routed, and in most of them only one or two fields are actually uncertain, yet reviewers re-check all 30. Reviewer capacity is the bottleneck. What is the best change?",
    "options": [
      "Output per-field confidence, calibrate thresholds on a labeled validation set, and route only low-confidence fields.",
      "Lower the document-level threshold from 0.9 to 0.8 so that fewer documents in total are routed to human review.",
      "Replace confidence routing with a uniform random 20% sample of documents that reviewers check across all 30 fields.",
      "Ask the model to add a free-text note to each routed document naming the fields it found difficult to extract."
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Option {A} is correct: field-level confidence scores calibrated against a labeled validation set focus limited reviewer attention on the specific uncertain fields. Option {B} reduces volume by lowering the bar without any evidence that the lower threshold is safe. Option {C} ignores confidence entirely and still has reviewers re-check every field. Option {D} relies on uncalibrated self-assessment in free text, which cannot be thresholded reliably."
  },
  {
    "id": 649,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "You compared model-reported field confidence with ground truth on 2,000 labeled invoices. At a reported confidence of 0.9, `vendor_name` is correct 99% of the time, but `payment_due_date` is correct only 78% of the time. The current design uses one 0.9 threshold for every field to decide what skips human review. What should you do?",
    "options": [
      "Keep the single 0.9 threshold, since a reported confidence of 0.9 means a 90% chance of being correct for any field.",
      "Instruct the model to report lower confidence on date fields so that they fall below the shared threshold more often.",
      "Drop field confidence and route a fixed share of all invoices to review, since the validation shows the scores are unreliable.",
      "Set the review threshold separately for each field, based on that field's observed accuracy in the labeled validation set."
    ],
    "correctAnswers": [
      "D"
    ],
    "explanation": "Option {D} is correct: confidence scores are useful for routing only after calibration against labeled data, and the data shows the same reported score means very different accuracy per field. Option {A} assumes raw scores are already calibrated, which the validation set disproves. Option {B} tries to fix calibration through prompting instead of measured thresholds. Option {C} discards a signal that becomes reliable once it is calibrated per field."
  },
  {
    "id": 650,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "single",
    "question": "After a supplier merger, your pipeline starts receiving a new document type, consolidated statements, which now make up 6% of volume. Overall accuracy on last month's human-reviewed sample held steady at 96%, and the team plans next week to cut human review to sampled spot checks for all document types. What should you do first?",
    "options": [
      "Proceed with the plan, since a steady 96% overall accuracy shows the new document type is already handled well.",
      "Measure accuracy for consolidated statements and per field, and reduce review only for segments that meet the bar.",
      "Add few-shot examples of consolidated statements to the prompt, then proceed with the plan without further measurement.",
      "Ask the model for its average confidence on consolidated statements and proceed with the plan if it is above 0.9."
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Option {B} is correct: aggregate accuracy can mask poor performance on a specific document type or field, especially a new 6% segment, so accuracy must be validated per segment before reducing review. Option {A} relies on exactly the aggregate metric that can hide the problem. Option {C} may help accuracy but skips the verification that should precede automation. Option {D} uses uncalibrated self-reported confidence as a stand-in for measured accuracy."
  },
  {
    "id": 651,
    "domain": 4,
    "taskStatement": "4.1",
    "scenario": 5,
    "type": "multi",
    "question": "Your CI review posts findings in five categories. Developers dismiss most findings in the \"maintainability\" category, and acceptance of the accurate \"security\" findings has started to fall as well. Which TWO actions should you take? (Select TWO.)",
    "options": [
      "Rewrite the maintainability criteria to name which issues to report and which local patterns and style choices to skip.",
      "Add \"be conservative and only report high-confidence findings\" to the prompt for every one of the five categories.",
      "Have Claude rate its confidence for each finding and post only the findings that it rates 8 out of 10 or higher.",
      "Temporarily stop posting maintainability findings while the new criteria for that category are written and tested.",
      "Post all findings as before but list maintainability findings last so developers see the security findings first."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Options {A} and {D} are correct: specific report-versus-skip criteria are what improve precision, and temporarily disabling a high false-positive category restores trust in the accurate categories while its prompt is improved. Options {B} and {C} rely on general caution or confidence-based filtering, which does not improve precision like categorical criteria do. Option {E} leaves the noisy findings in place, so they keep eroding trust in the rest."
  },
  {
    "id": 652,
    "domain": 4,
    "taskStatement": "4.2",
    "scenario": 5,
    "type": "multi",
    "question": "Detailed instructions alone have not made your CI reviewer's comments consistent: some lack line numbers or a suggested fix, and it keeps flagging an intentional retry-with-backoff pattern your team considers acceptable. You plan to add few-shot examples to the prompt. Which TWO approaches follow good practice? (Select TWO.)",
    "options": [
      "Include 20 or more examples covering every known bug so the model flags only code that exactly matches those cases.",
      "Include examples that show the exact output format for each finding: location, issue, severity, and suggested fix.",
      "Use the examples in place of a JSON schema, since examples alone guarantee that every comment is valid structured output.",
      "Show only final verdicts in the examples, without any reasoning, so the model's comments stay short and uniform.",
      "Include a few examples contrasting the acceptable retry pattern with a genuinely buggy variant, with reasoning."
    ],
    "correctAnswers": [
      "B",
      "E"
    ],
    "explanation": "Options {B} and {E} are correct: few-shot examples are the most effective way to get a consistent output format, and examples that distinguish acceptable patterns from genuine issues, with reasoning, reduce false positives while letting the model generalize. Option {A} misreads the purpose of examples, which is generalization from 2-4 targeted cases rather than exact matching. Option {C} confuses examples with tool use and JSON schemas, which are what guarantee schema-compliant output. Option {D} removes the reasoning that shows why one judgment was chosen over plausible alternatives."
  },
  {
    "id": 653,
    "domain": 4,
    "taskStatement": "4.3",
    "scenario": 6,
    "type": "multi",
    "question": "Your pipeline defines three extraction tools: `extract_invoice`, `extract_receipt`, and `extract_purchase_order`. Documents arrive from a shared inbox with no type label. Two problems appear: some responses are plain-text summaries with no tool call, and when a document has no PO number the model invents one because `po_number` is a required field. Which TWO changes address these problems? (Select TWO.)",
    "options": [
      "Set `tool_choice` to `\"any\"` so the model must call an extraction tool but still chooses which one fits.",
      "Force `extract_invoice` through `tool_choice` so that a structured result is always returned for every document.",
      "Make `po_number` optional and nullable so the model can return null when no PO number is present.",
      "Keep `tool_choice` at `\"auto\"` and add a system-prompt sentence asking the model to always call one of the tools.",
      "Keep `po_number` required and instruct the model to infer the most likely value from the surrounding context."
    ],
    "correctAnswers": [
      "A",
      "C"
    ],
    "explanation": "Options {A} and {C} are correct: `tool_choice: \"any\"` guarantees a tool call when multiple schemas exist and the document type is unknown, and nullable fields stop the model from fabricating values to satisfy a required field. Option {B} guarantees structure but forces the invoice schema onto receipts and purchase orders. Option {D} leaves `\"auto\"` in place, which still allows a text response. Option {E} explicitly asks for fabrication."
  },
  {
    "id": 654,
    "domain": 4,
    "taskStatement": "4.4",
    "scenario": 6,
    "type": "multi",
    "question": "You are designing the validation and retry loop for an invoice extraction pipeline that already uses tool use with a strict JSON schema. Which TWO design choices are correct? (Select TWO.)",
    "options": [
      "Keep retrying until the field is populated when its value appears only in an attachment that was not provided.",
      "On retry, resend the original prompt unchanged, since a fresh attempt usually resolves semantic errors by itself.",
      "On retry, send the original document, the failed extraction, and the specific validation errors together.",
      "Extract `calculated_total` alongside `stated_total` so that any mismatch between them gets flagged.",
      "Rely on the strict schema to reject line items that do not sum to the total, since tool use removes those errors."
    ],
    "correctAnswers": [
      "C",
      "D"
    ],
    "explanation": "Options {C} and {D} are correct: retry-with-error-feedback works best when the follow-up contains the source, the failed output, and the specific errors, and extracting a calculated total next to the stated total lets the pipeline detect discrepancies. Option {A} ignores that retries cannot recover information absent from the provided input. Option {B} gives the model no feedback to correct against. Option {E} confuses syntax with semantics: strict schemas eliminate syntax errors but not values that fail to sum."
  },
  {
    "id": 655,
    "domain": 4,
    "taskStatement": "4.5",
    "scenario": 5,
    "type": "multi",
    "question": "Your team wants to cut API costs on three CI workloads: a pre-merge check that blocks merging, a nightly job that generates tests for the code merged that day, and a weekly dependency audit. You are evaluating the Message Batches API. Which TWO decisions are correct? (Select TWO.)",
    "options": [
      "Move the pre-merge check to batches as well, since most batches finish well within the time developers wait.",
      "Move nightly test generation and the weekly audit to batches; keep the blocking pre-merge check synchronous.",
      "Let batched audit requests call a `read_file` tool mid-request to pull in imported modules as they are needed.",
      "Resubmit only the failed batch requests, by `custom_id`, chunking any that exceeded context limits.",
      "Match each batch result to its request by its position in the results file, since the original order is kept."
    ],
    "correctAnswers": [
      "B",
      "D"
    ],
    "explanation": "Options {B} and {D} are correct: batches suit latency-tolerant work like nightly and weekly jobs but not blocking checks, and failed requests are resubmitted individually by `custom_id` with fixes such as chunking. Option {A} ignores that batches have no latency SLA and can take up to 24 hours. Option {C} assumes multi-turn tool calling inside a batch request, which the batch API does not support. Option {E} relies on ordering instead of `custom_id`, which is the field meant for correlating requests and responses."
  },
  {
    "id": 656,
    "domain": 4,
    "taskStatement": "4.6",
    "scenario": 5,
    "type": "multi",
    "question": "In CI, a Claude instance generates a refactor touching 18 files and then reviews its own changes in the same session before opening a PR. Human reviewers keep finding subtle bugs the self-review missed, as well as breakages between files. Which TWO changes best address this? (Select TWO.)",
    "options": [
      "Have a separate Claude instance, without the generator's reasoning, perform the review.",
      "Keep the same-session review but enable extended thinking so the model questions its own decisions.",
      "Review all 18 files in one pass on a model with a larger context window so nothing is left out.",
      "Run the same-session review three times and report only issues found in at least two of the runs.",
      "Review each file in a focused pass, then run a separate cross-file integration pass."
    ],
    "correctAnswers": [
      "A",
      "E"
    ],
    "explanation": "Options {A} and {E} are correct: an independent instance without the generator's reasoning is better at catching subtle issues than self-review, and per-file passes plus an integration pass avoid attention dilution while catching cross-file problems. Option {B} keeps the self-review bias, which extended thinking does not remove. Option {C} mistakes a larger context window for better attention across many files. Option {D} stays in the biased session and suppresses issues that are caught only intermittently."
  },
  {
    "id": 657,
    "domain": 5,
    "taskStatement": "5.1",
    "scenario": 1,
    "type": "multi",
    "question": "Long support sessions are going wrong: after older history is summarized, the agent misquotes the refund amount and the date the customer was promised, and each `lookup_order` call adds 40+ fields to context, of which about 5 matter for returns. Which TWO changes best address this? (Select TWO.)",
    "options": [
      "Summarize more aggressively, including amounts and dates, so the history stays short enough to keep everything.",
      "Send only the last ten turns with each request, dropping older turns entirely instead of summarizing them.",
      "Keep amounts, dates, order numbers, and statuses in a case facts block sent with every prompt, outside the summary.",
      "Place the full order details in the middle of the prompt so they do not crowd out the customer's latest message.",
      "Trim `lookup_order` results to the return-relevant fields before they are added to the conversation."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Options {C} and {E} are correct: transactional facts should live in a persistent case facts block outside summarized history, and verbose tool output should be trimmed to the relevant fields before it accumulates. Option {A} makes the problem worse, because progressive summarization is what blurs numbers and dates. Option {B} discards the earlier facts outright. Option {D} puts information where the lost-in-the-middle effect makes it least likely to be used and does not reduce token use."
  },
  {
    "id": 658,
    "domain": 5,
    "taskStatement": "5.2",
    "scenario": 1,
    "type": "multi",
    "question": "In which TWO of the following situations should your support agent call `escalate_to_human`? (Select TWO.)",
    "options": [
      "The customer is angry about a damaged item, and a standard replacement with photo evidence is within the agent's authority.",
      "The customer's first message asks for a human about a billing error, before any investigation has started.",
      "The customer asks to match a competitor's lower price, and policy covers only price adjustments on your own site.",
      "`get_customer` returns two accounts with the same name, and the customer has not yet given an email or order number.",
      "The agent rates its own confidence at 5 out of 10 on a routine refund that meets every condition in the refund policy."
    ],
    "correctAnswers": [
      "B",
      "C"
    ],
    "explanation": "Options {B} and {C} are correct: an explicit request for a human should be honored immediately without first investigating, and escalation is appropriate when policy is silent on the customer's specific request. Option {A} calls for acknowledging the frustration and offering the resolution, escalating only if the customer then asks for a human. Option {D} calls for asking for additional identifiers, not escalation or guessing. Option {E} relies on self-reported confidence, which is an unreliable proxy for case complexity."
  },
  {
    "id": 659,
    "domain": 5,
    "taskStatement": "5.3",
    "scenario": 3,
    "type": "multi",
    "question": "Your web search subagent sometimes hits rate-limit timeouts that succeed on a second attempt, and sometimes loses access to a news archive for an entire run. Final reports currently give no hint when a section rests on thin evidence. Which TWO changes best fit good error-propagation practice? (Select TWO.)",
    "options": [
      "Retry transient timeouts locally and escalate only unresolved failures, with what was attempted and partial results.",
      "Have the subagent return an empty result marked as success when the archive is unreachable, so the run continues.",
      "Terminate the research run whenever any source is unreachable, so that no report is ever built from incomplete data.",
      "Have synthesis output annotate which findings are well supported and where gaps exist due to unavailable sources.",
      "Report every failure, including transient timeouts, to the coordinator at once with a generic \"search unavailable\" status."
    ],
    "correctAnswers": [
      "A",
      "D"
    ],
    "explanation": "Options {A} and {D} are correct: subagents should recover locally from transient failures and propagate only what they cannot resolve, with context, and synthesis output should carry coverage annotations so readers can see where sources were missing. Option {B} silently suppresses the error by passing a failure off as a valid empty result. Option {C} terminates the whole workflow on a single failure. Option {E} skips local recovery and uses a generic status that hides the context the coordinator needs."
  },
  {
    "id": 660,
    "domain": 5,
    "taskStatement": "5.4",
    "scenario": 3,
    "type": "multi",
    "question": "Your research system runs for hours on large topics in two phases: broad source discovery, then deep analysis by fresh subagents. A crash midway through phase two recently forced a full restart, and phase-two subagents often re-search ground that phase one already covered. Which TWO changes are most appropriate? (Select TWO.)",
    "options": [
      "Rely on the coordinator's conversation history to resume after a crash, since it already holds every subagent's output.",
      "Pass each phase-two subagent the complete raw transcripts of all phase-one subagents so that no detail is ever lost.",
      "Have each agent export state to a known location; on resume, the coordinator loads a manifest and injects it into prompts.",
      "Run both phases inside one long-lived agent session so that no context ever needs to be handed between phases.",
      "Summarize phase one's key findings and inject that summary into each phase-two subagent's initial context."
    ],
    "correctAnswers": [
      "C",
      "E"
    ],
    "explanation": "Options {C} and {E} are correct: structured state exports plus a manifest the coordinator loads on resume enable crash recovery, and summarizing one phase's key findings into the next phase's initial context prevents repeated work. Option {A} assumes in-memory conversation history survives a crash. Option {B} floods the new subagents with verbose output that subagent isolation is meant to contain. Option {D} invites the context degradation that extended sessions suffer."
  },
  {
    "id": 661,
    "domain": 5,
    "taskStatement": "5.5",
    "scenario": 6,
    "type": "multi",
    "question": "Your claims extraction pipeline reports 97% overall accuracy, and leadership wants to stop human review of high-confidence extractions. Which TWO steps should be in place before and after review is reduced? (Select TWO.)",
    "options": [
      "Use the model's raw self-reported confidence as the auto-approval threshold, since it already reflects accuracy.",
      "Analyze accuracy by document type and by field to confirm consistent performance in every segment, not just in aggregate.",
      "Treat the 97% aggregate as sufficient evidence, since segment-level differences average out across production volume.",
      "Rely on downstream systems reporting failures as the only signal of extraction errors once human review is reduced.",
      "Keep stratified random sampling of high-confidence extractions to measure error rates and spot new patterns."
    ],
    "correctAnswers": [
      "B",
      "E"
    ],
    "explanation": "Options {B} and {E} are correct: accuracy must be validated by document type and field before automating, and stratified sampling of high-confidence output provides ongoing error measurement and catches novel patterns afterward. Option {A} uses uncalibrated confidence, which must first be calibrated against a labeled validation set. Option {C} is exactly how aggregate metrics mask weak segments. Option {D} only sees errors that break downstream systems, not the silent ones."
  },
  {
    "id": 662,
    "domain": 5,
    "taskStatement": "5.6",
    "scenario": 3,
    "type": "multi",
    "question": "Final reports from your research system contain claims with no traceable source, and a 2019 statistic and a 2024 statistic for the same metric were presented as a contradiction between sources. Which TWO changes best address these problems? (Select TWO.)",
    "options": [
      "Require subagents to output claim-source mappings (URL or document, plus excerpt) that synthesis preserves.",
      "Have the synthesis agent keep only the most recent figure whenever two sources report different values for a metric.",
      "Require subagents to include each finding's publication or data collection date in their structured output.",
      "Have subagents compress findings into short bullet points without sources so the synthesis agent's context stays small.",
      "Render all findings, including financial figures, as uniform prose so that the final report reads consistently."
    ],
    "correctAnswers": [
      "A",
      "C"
    ],
    "explanation": "Options {A} and {C} are correct: structured claim-source mappings preserved through synthesis keep attribution intact, and publication or collection dates prevent temporal differences from being misread as contradictions. Option {B} arbitrarily picks one value instead of annotating real conflicts with their sources. Option {D} is the compression step that loses attribution in the first place. Option {E} ignores that different content types, such as financial data, are better rendered in different formats and addresses neither problem."
  }
];

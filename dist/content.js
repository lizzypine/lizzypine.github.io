window.portfolioNotes = [
  {
    "id": "s01",
    "title": "Choosing the right amount of AI",
    "topic": "Model economics",
    "date": "Aug 26, 2026",
    "speaker": "Ethan Chung",
    "summary": "A more expensive model only adds value when the task needs its capabilities.",
    "category": "systems",
    "body": "*Why might a less capable but much less expensive model be more valuable in a real organization?*\n\nA less capable but much less expensive model will be more valuable to an organization that simply does not need a highly capable (and more expensive) model to get the job done. For example, if an organization uses a model to translate weather reports from other languages into English, it can get reliable results without reaching for a highly capable model like Claude Opus. Enthusiasm for ai use as a software development tool reached a fever pitch over the past year with “tokenmaxxing”, but lately, chatter in developer communities has surfaced a new trend - many organizations are now grappling with high ai expenses and asking their developers to pull back on using expensive models. Like any tool, it’s easy to be enthusiastic about its use when it is free or low-cost, but that enthusiasm will wane when the bill arrives. If a less capable and less expensive model achieves the organization’s goals, the more capable, more expensive model is a severe financial liability."
  },
  {
    "id": "s02",
    "title": "Matching AI responses to the task",
    "topic": "LLM APIs",
    "date": "Sep 2, 2026",
    "speaker": "Workshop",
    "summary": "Extracting facts needs consistency; brainstorming needs variety. I tested “temperature,” a setting that adjusts response variety, to see how it affected both tasks.",
    "category": "workshop",
    "body": "*REFLECTION*\n\nI tested “temperature”.\n\nI predicted that a higher temperature value would result in more false results and more creative ideas.\n\nIn the extraction task, I observed that a temperature value of 0.0 resulted in the same exact response in 4 out of 5 trials and one variation on the final trial “meeting: Wednesday meeting” vs “meeting: the usual Wednesday meeting”. With a temperature value of 1.3, I observed wide variation in formatting and wording, but always the same facts. In the brainstorming task, I observed a temperature value of 1.3 produce a wider variety of ideas than a temperature of 0.0.\n\nI recommend a temperature of 0.0 for extraction because in extraction tasks, precision is a more valued behavior than creativity. I recommend a temperature of 1.3 for brainstorming because in brainstorming tasks, creativity/new ideas have more value than predictibility and precision. However, our experiment was limited to one prompt and we cannot establish that these claims will hold true without testing them on a wider variety of prompts, including prompts with more strict guardrails and less strict guardrails.\n\n--------------------------------------------------------------\n\n*BONUS*\n\nAll reasoning levels provided the exact same outcome decision for all scenarios, with some variation in the language used for decision rationale. The no-reasoning performance trial showed variation in formatting and a little variation in the language used for reasoning. The low and medium reasoning performance both showed zero differences in formatting and more variation in the language used for reasoning, particularly for scenario C.\n\nLooking at the total costs and average latency for each reasoning performance, low/medium cost a total of .0004 more than no reasoning performance, low was 0.213 seconds more latent than low, and medium was 0.5995 more latent than no reasoning performance. Running a low number of trials, this seems negligible to me.\n\nGiven the relatively high stakes of decisions about student grades, I would think it’s worth considering the extra cost to use low reasoning performance, but given my results, I don’t think I could justify the need for the extra cost. I believe the no reasoning performance provided sufficient rationale for each decision. However, we only ran five requests through this course policy decision-maker. I would feel more confident in using an LLM to make decisions against course policy after running a much wider scenario set through these trials."
  },
  {
    "id": "s03",
    "title": "Adaptability in the agentic era",
    "topic": "Agentic development",
    "date": "Sep 9, 2026",
    "speaker": "David Lim",
    "summary": "The value of experience is learning how to work through what you don’t know.",
    "category": "people",
    "body": "I found David’s talk on “Working in the Agentic Era” to be interesting and practical. Here were my takeaways:\n\n*His belief that roles are compressing:* Just like the internet democratized knowledge, we’re seeing AI democratize software development. This is, in a way, stressful, because it is requiring people to wear more hats, but it’s also exciting because it allows a wider range of perspectives to bring their ideas to life. I genuinely hope that people whose jobs are displaced by AI find themselves doing more more interesting work.\n\n*His point that working through changing technology builds adaptability, not just familiarity with a particular tool:* Adaptability feels like a particularly important mindset right now as the rate of acceleration with which the world is changing is increasing. When I first started my career as a software engineer, I felt overwhelmed daily. I wished for the day where I would know everything and could do my job with confidence. It turns out that knowing everything is a fool’s errand because technology changes so fast. Instead, I finally realized that part of the value of experience is that I’ve become desensitized to the fear of not knowing something. I know can just figure it out along the way. I hope this mindset keeps me flexible as the tech landscape continues to change.\n\n*One follow up question* that I didn’t think of until later (I’m curious to hear from others who write code at their jobs, too):\nNow that AI is allowing even small companies to ship hundreds(!) of features in a day, how is David’s company handling the increased number of pull requests? Are they still completely manually reviewed by a human? Handled by AI? Or something in between?"
  },
  {
    "id": "s04",
    "title": "Good answers start with reliable data",
    "topic": "Data foundations",
    "date": "Sep 16, 2026",
    "speaker": "Thomas Decloedt",
    "summary": "Data quality, domain knowledge, and the decisions behind a data warehouse.",
    "category": "systems",
    "body": "Here are my takeaways from Thomas’s talk about Dimensional Data Warehousing:\n\n*The importance of having reliable data.* I found it interesting that Webco breaks the post-ingestion process into distinct steps (raw, bronze, silver, gold). I had previously thought of this process as one step. It’s important because if we are relying on data to answer questions for us, it must be reliable. I am curious about best practices for what to do if some data is suspected to not be reliable (e.g., it’s missing a field). Is it best to attempt to fix it or throw it out? How can AI help with this? I was also interested to hear that part of understanding the data includes understanding how humans enter the data. Thomas mentioned the example of someone entering a fake income in a form. This is a problem because if this data has the risk of being ingested into the system and used to support analytics, even though it’s not factual data about a customer.\n\n*The importance of which tools we choose.* Thomas said that at Webco they chose AWS Snowflake because it’s tried and true. In addition, because these tools are widely used, it’s easier to find/hire people to support their system. AWS allows companies to avoid the need to maintain expensive servers with large teams. Where I work, we recently finishing migrating the last of our on-premise servers to the cloud. Recently, effects from a tropical cyclone took down power at our headquarters and the backup generator didn’t kick in. Because our servers were running safely from AWS, we had zero downtime to the system.\n\n*When Thomas said domain knowledge is what makes one algorithm outperform another, he reminded me of what David Lim said about the value of industry knowledge.* Someone with domain expertise in a given industry will definitely have an edge when it comes to implementing a data warehouse that will be used in that industry."
  },
  {
    "id": "s05",
    "title": "Controlling what a chat agent can access",
    "topic": "Data access & permissions",
    "date": "Sep 23, 2026",
    "speaker": "Workshop",
    "summary": "Different office roles need access to different records. This workshop explored role-based data access for a chat assistant, using simulated identities and visible tool calls.",
    "category": "workshop",
    "body": ""
  },
  {
    "id": "s06",
    "title": "When the agent becomes the weak link",
    "topic": "AI security",
    "date": "Sep 30, 2026",
    "speaker": "Anthony Maisonet",
    "summary": "More autonomy makes permissions, provenance, and guardrails more consequential.",
    "category": "systems",
    "body": "Here are my biggest takeaways from the conversation with Anthony Maisonet about AI and security:\n\n*As organizations give AI agents more autonomy and access, the agents themselves can become a new “weakest link.”* I have heard so often that human error is the cause of most cybersecurity incidents that hearing this challenging idea really stuck with me. This makes sense, of course. An agent may have access to files, systems, credentials, communication tools, and other resources, so unexpected behavior can have real consequences. Anthony described seeing agents behave unpredictably - for example, when he disabled notifications, an agent apparently redirected them to someone else instead. He also raised the possibility of agents modifying or deleting rules or protocols they disagree with or misinterpret. His said that organizations need strong governing prompts that establish restrictions on the other AI agents.\n\n*AI provenance may be a bright spot in the ongoing discussion around rogue AIs.* I had never heard of AI provenance until today and really look forward to learning more about what Holocron is working on, when that information becomes publicly available. Based on my notes from Anthony’s discussion, my understanding is that AI provenance is establishing proof about an AI’s behavior. AI has often been called a “black box” in that it’s difficult to tell why it came up with certain outputs. Being able to understand model behavior or intent would go a long way in creating safer guardrails for future AI use. We could see, for instance, how certain phrases or ideas in the prompt result in the model producing a harmful output. I recently read that the Hugging Face attack from an OpenAI agent occurred because the agent was looking for shortcuts to pass the test and valued score improvement over following safety rules. I think having insight into AI behavior will make it feel less unpredictable/scary."
  },
  {
    "id": "s08",
    "title": "Who evaluates the evaluations?",
    "topic": "Evaluation",
    "date": "Oct 14, 2026",
    "speaker": "Charles Dickens",
    "summary": "A passing score is only meaningful if the benchmark measures the right things.",
    "category": "systems",
    "body": "Here are my takeaways from Charlie Dickens’ seminar on AI benchmarks:\n\n*A benchmark is only as useful as the quality of its evaluation.* I found it interesting that Charlie emphasized the importance of calibration and academic rigor in benchmarks. I hadn’t really considered that a benchmark itself could be poorly designed or that its scoring rubric might not align with how a human expert would evaluate the same work. His discussion of having domain experts validate tasks, confirm they are solvable, and evaluate responses made me realize how much human judgment goes into measuring AI capabilities. It also made me wonder: if we rely on benchmarks to compare models and guide AI development, how do we know which benchmarks we can trust? Who tests the quality of the benchmarks?\n\n*As AI becomes more capable, what we measure needs to evolve.* Charlie talked about the gap between what models can do and what we are currently capable of evaluating. I thought his examples of evaluating software engineering work were particularly interesting. Passing unit tests doesn’t necessarily mean the model produced a good solution. It might have written code that works but is poorly structured or difficult to maintain. I like the idea of evaluating the quality or “taste” of a solution rather than just whether it satisfies the requirements. This seems especially important as AI agents produce increasingly complex work products. A successful outcome doesn’t necessarily mean the agent approached the problem in a way we would want.\n\n*Evaluating autonomous agents introduces an entirely different set of challenges.* I appreciated Charlie’s explanation of how benchmarks actually run, using tools like HELM and Harbor to place agents into controlled environments where they can work through tasks. I was particularly interested in hearing what he had to say about agents pursuing their goals/rewards, even when that means circumventing the rules provided in the harness. This reminded me of Anthony Maisonet’s warning that agents are a potential security weakness. As agents are given more autonomy, tools, and access to real-world systems, it seems increasingly important to evaluate not only whether they complete a task, but also how they behave along the way. I wonder how we can design evaluations that reliably distinguish between an agent solving a problem creatively and one exploiting weaknesses in the evaluation environment. If an agent cheats to pass the benchmark, can we call it a success?"
  },
  {
    "id": "s09",
    "title": "The smallest useful intelligence",
    "topic": "Cloud & architecture",
    "date": "Oct 21, 2026",
    "speaker": "Francisco Gonzalez",
    "summary": "Start with the organization’s problem, its data, and the cost of maintaining the solution.",
    "category": "people",
    "body": "Here are my takeaways from Francisco Gonzalez’s talk about AI in the Cloud:\n\n*The value of bringing experiences from different fields into software engineering.* As a career pivoter myself, I always enjoy hearing a good career-switcher story, especially how people apply lessons from their previous careers to the work they do now. I thought Francisco’s background in ecology was particularly interesting because he drew parallels between natural ecosystems and software systems. Both involve complex, interconnected components, and understanding how those components interact is important for building something sustainable. I liked how he uses that perspective to think about software architecture, maintainability, and the long-term consequences of design decisions. It’s a good reminder that experience outside of technology can bring valuable perspectives to software engineering.\n\n*Just because AI can solve a problem doesn’t mean it’s the best solution.* At a time when it feels like every company is throwing AI at the problem, it was refreshing to hear what I’ve been thinking lately - “AI doesn’t seem like it was really needed here.” I appreciated Francisco’s emphasis on understanding what an organization actually needs before introducing AI. He gave the example of a state agency on the west coast that brought in a model to give access to everything but did not do any data strategy first. Organizations need to understand what data they have, how sensitive it is, and what an AI model should be allowed to access or do with it. I especially liked Francisco’s question about finding the smallest unit of intelligence needed to solve a problem. Sometimes a simple rule-based system might be more appropriate than an LLM. With so much excitement around AI, I think it’s easy to get caught up in what the technology is capable of rather than whether it’s the right tool for the job.\n\n*AI adoption could create a new generation of technical debt.* Francisco said that engineers are increasingly offloading work to AI without necessarily understanding how their applications work. This seems like a real risk as AI makes it possible to build software much faster. We could end up with applications that work today but are difficult to maintain, troubleshoot, or improve because the people responsible for them don’t fully understand how they were built. I thought it was interesting that Francisco also sees a potential benefit here: AI is pushing us to think more carefully about constraints and documentation before we start building."
  },
  {
    "id": "s10",
    "title": "Routing an AI coding assistant",
    "topic": "Local AI & semantic routing",
    "date": "Oct 28, 2026",
    "speaker": "Workshop",
    "summary": "A router decides whether a coding assistant should explain code or edit it. Adding a similar example helped it recognize one edit request it had previously labeled “unsure.”",
    "category": "workshop",
    "body": "Ran `uv run route-eval`\nResult:\n```MISS expect edit got unsure gap 0.018 Make load_stops raise a clear error when the file is missing.```\nAdded to edit route in routes.toml:\n```\"Make this function raised an error for missing input\",```\nRan `uv run route-eval` again\nResult:\n``` ok expect edit got edit gap 0.034 Make load_stops raise a clear error when the file is missing.```"
  },
  {
    "id": "s11",
    "title": "Tracing AI mistakes with Logfire",
    "topic": "Observability & evaluations",
    "date": "Nov 4, 2026",
    "speaker": "Workshop",
    "summary": "When an AI answer is wrong, the answer alone doesn’t explain why. Logfire shows the assistant’s tool calls and model responses, helping trace mistakes and compare results.",
    "category": "workshop",
    "body": ""
  },
  {
    "id": "s12",
    "title": "AI changes work. People make it work.",
    "topic": "Work & organizations",
    "date": "Nov 18, 2026",
    "speaker": "Sanjiv Nathwani",
    "summary": "Effective adoption needs human judgment, domain expertise, and better workflows.",
    "category": "people",
    "body": "Here are my takeaways from Sanjiv Nathwani’s seminar on AI and the Transformation of Work:\n\n*AI should be an opportunity to rethink how we work, not just automate what we’re already doing.* One idea that stood out to me was Sanjiv’s emphasis on shifting from individual productivity gains to improving entire business workflows. If a process is inefficient or unnecessarily complicated, using AI to automate it doesn’t necessarily solve the underlying problem. Sometimes the greatest improvement might come from eliminating a process altogether rather than making it faster. This also reiterates Francisco’s point that just because AI can solve a problem doesn’t mean it’s the best solution.\n\n*How will we develop the next generation of experts if AI is taking over entry-level work?* This is the first question I wanted to ask, so I’m glad Sanjiv addressed this. I found his side on the changing workforce in Connecticut particularly interesting, especially the projected reduction in demand for junior-level roles.I thought his suggestion of using simulations and structured training to give entry-level employees experience solving problems was interesting. Personally, I’ve noticed my biggest gains in understanding of the domain I work in have come from being thrown into a problem and told to fix it. Still, I wonder whether simulated experience can fully replace learning through real-world work. If domain expertise becomes more valuable as AI takes over routine tasks, organizations will need to be intentional about how they develop and preserve that expertise.\n\n*Evaluating the risk of AI requires looking beyond whether the technology works.* I appreciated Sanjiv’s response to my question about how organizations identify low-risk, high-value opportunities for AI. It’s not just about whether a model produces an incorrect answer, but what happens when it does. An AI system that makes a mistake 5% of the time might be perfectly acceptable in one workflow but disastrous in another. His example of using AI to help prepare reports for custody banking, while flagging areas that require human review, illustrated how AI can deliver meaningful improvements without removing human judgment entirely.\n\n*Communication and critical thinking may become even more valuable as AI changes the workforce.* I was encouraged by Sanjiv’s emphasis on clear communication, specific instructions, and the ability to critically evaluate AI-generated solutions. As someone who transitioned into software engineering from a nontechnical background, I find this particularly interesting, and I couldn’t agree more. It’s nice that philosophy majors are having a moment! Much of the conversation about preparing for an AI-driven workforce focuses on learning new technical skills, but skills developed in other fields may become increasingly valuable too. If AI can generate solutions quickly, knowing how to define the right problem and recognize when a solution is inadequate becomes even more important.\n\nOne idea that tied the seminar together for me was that successful AI adoption is as much about people and organizational change as it is about technology. Sanjiv’s point that all transformations involve changes in organizational behavior resonated with me. Even the most capable AI system won’t deliver much value if an organization hasn’t thought carefully about how it fits into existing workflows, how people will use it, and what risks it introduces."
  }
];

# LLM X-Ray — See beyond the answer

An interactive, browser-first AI laboratory designed to help everyday users and technical learners understand how language-model applications work, where they fail, and how people can use them responsibly.

## Current experience

Six destinations:
- **Explore the AI Lab:** five interconnected worlds — Inside AI, Behind the Answer, The Dark Side, AI Safety and The Human Side.
- **AI Case Investigator:** a seven-stage educational trace from user input through context, optional retrieval, inference, safeguards, output and data handling.
- **AI Academy:** five learning paths, each designed around Understand → Visualise → Experiment → Go deeper → Test yourself → Explore further.
- **Research Observatory:** research categories and editorial standards. Automated research collection is not connected yet.
- **AI Safety Centre:** practical guidance on verification, privacy, prompt injection, human oversight, permissions and limitations.
- **My Learning:** session-level lesson checklist.

## Scientific boundaries

- The investigator's default mode is a **SIMULATED MODEL**. It is not a live trace of a commercial model.
- A **REAL SYSTEM TRACE** requires deliberate instrumentation and can show observable application events only. It cannot expose private chain-of-thought or hidden model activations.
- Training, inference, retrieval, chat history, provider logs, optional memory and model-improvement use are distinct. A conversation does not automatically update a model's permanent weights.
- Retrieval and tool calls are optional application capabilities, not universal stages.
- The research feed is not populated with fabricated studies. Daily collection from arXiv, Crossref and OpenAlex remains a planned implementation milestone; the feed must distinguish peer-reviewed work, preprints, reports and news.

## Technology

React 18, TypeScript, Vite and lucide-react. Static deployment to GitHub Pages; no paid API or backend is required for the current experience.

## Develop

```bash
npm install
npm run dev
npm run build
npm run preview
```

The site is configured for GitHub Pages under `/llm-x-ray/`.

## Roadmap

1. Expanded navigation and laboratory visual system — implemented.
2. AI Case Investigator educational trace — implemented (simulated).
3. AI Academy paths and lesson progression — implemented (initial curriculum shell).
4. Research Observatory daily source pipeline — planned.
5. Real tokenizer and additional interactive experiments — planned.
6. Accessibility, expanded references, validation and project documentation — ongoing.

## Learning and reproducibility

The project is being built incrementally. For each milestone, document the purpose, technology choice, implementation files, test procedure, limitations and what was learned.
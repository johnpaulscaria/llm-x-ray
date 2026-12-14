# LLM X-Ray — See beyond the answer

LLM X-Ray is an interactive AI investigation laboratory. Its purpose is not to provide another collection of AI lessons or a generic chatbot. It makes selected AI mechanisms observable through real computation, controlled experiments, reproducible comparisons and evidence.

## Product rule

If an experience can be reproduced simply by asking a chatbot a question, it is not a core product feature. The platform should let people inspect, manipulate, measure or reproduce something—not merely read an explanation.

## Current experience

The first workspace is a real tokenizer microscope:
- Text is tokenised in the browser using the gpt-tokenizer package and its cl100k_base encoding.
- Visitors can inspect token pieces, integer token IDs and positions.
- The text is not sent to an API or server by this experiment.
- The interface distinguishes actual tokenizer output from explanations and future experiments.

## Scientific boundaries

- Token IDs depend on the tokenizer and vocabulary. cl100k_base is not universal to every model.
- This experiment performs tokenisation only. It does not run a transformer or expose model activations.
- A visual explanation must never be presented as a live trace.
- OpenAI or other providers' private model internals and hidden chain-of-thought are not accessible through a normal prompt or public API.
- Real-system experiments may report observable inputs, outputs, tool events, timings and metadata only when deliberately instrumented.
- Every experiment must identify its model/tokenizer, version, inputs, method, output and limitations.

## Product capabilities (built as experiments, not tabs)

1. Computational microscope: tokenisation, embeddings, model layers and selected computations.
2. Experiment engine: controlled variable changes and repeatable runs.
3. Failure laboratory: reproduce and measure hallucination, prompt injection, bias and reliability failures safely.
4. Model comparison: compare models under identical inputs and evaluation criteria.
5. Research reproduction: turn published methods and findings into inspectable experiments.

## Architecture and constraints

- React 18 + TypeScript + Vite.
- Browser-first and static-hostable on GitHub Pages.
- No paid API, account, backend or secret key is required for the tokenizer experiment.
- gpt-tokenizer provides a real local encoding implementation. The first experiment uses cl100k_base.
- Later model experiments must disclose download size, browser memory requirements, hardware limitations and any external services.
- Never put a private API key in frontend code.

## Develop

    npm install
    npm run dev
    npm run build
    npm run preview

The site is configured for GitHub Pages under /llm-x-ray/.

## Roadmap

- [x] Product reset: one investigation workspace; remove separate academy, safety, research and progress destinations.
- [x] First real experiment: browser-side tokenisation and token ID inspection.
- [ ] Add tokenizer selection and comparative tokenisation across vocabularies.
- [ ] Inspect embeddings using a small, identified open model.
- [ ] Build controlled next-token probability experiments with a runnable model.
- [ ] Add instrumented, reproducible failure and safety experiments.
- [ ] Add model comparison with transparent evaluation datasets and metrics.
- [ ] Reproduce selected peer-reviewed and preprint research methods.
- [ ] Add accessibility, automated tests and full project documentation.

## Project learning log

For every milestone, record: question, scientific concept, architecture choice, files changed, implementation, test procedure, results, limitations, bugs and fixes. The final project document should make the work independently reproducible.
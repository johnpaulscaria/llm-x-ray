# LLM X-Ray — See beyond the answer

LLM X-Ray is an interactive AI investigation laboratory. It makes selected AI mechanisms observable through real computation, controlled experiments, reproducible comparisons and evidence—not generic chatbot explanations.

## Product rule
If an experience can be reproduced simply by asking a chatbot a question, it is not a core product feature. Visitors must be able to inspect, manipulate, measure or reproduce something.

## Implemented investigations

### 001 — Token microscope
- Browser-side text tokenisation with the gpt-tokenizer package.
- Inspect token pieces, integer IDs and positions.
- Uses cl100k_base. Text remains in the browser.

### 002 — Tokenizer comparison
- Runs the same input through cl100k_base, o200k_base and p50k_base.
- Displays token counts and allows inspection of each encoding's token IDs and decoded pieces.
- Demonstrates that tokenisation depends on vocabulary and encoding.
- Does not run the corresponding language models or compare their intelligence, accuracy or quality.

## Scientific boundaries
- Token IDs depend on tokenizer and vocabulary.
- Tokenisation does not run a transformer or expose model activations.
- A visual explanation must never be presented as a live trace.
- Provider private model internals and hidden chain-of-thought are not accessible through a normal prompt or public API.
- Every experiment must identify its model/tokenizer, version, inputs, method, output and limitations.

## Product capabilities (experiments, not tabs)
1. Computational microscope: tokenisation, embeddings, model layers and selected computations.
2. Experiment engine: controlled variable changes and repeatable runs.
3. Failure laboratory: reproduce and measure hallucination, prompt injection, bias and reliability failures safely.
4. Model comparison: compare models under identical inputs and evaluation criteria.
5. Research reproduction: turn published methods and findings into inspectable experiments.

## Architecture
- React 18 + TypeScript + Vite; static GitHub Pages hosting.
- Browser-first; no paid API, backend, account or secret key required for current experiments.
- gpt-tokenizer supplies local implementations for OpenAI tokenizer encodings.
- Future model experiments must disclose model identity, download size, browser memory requirements and external dependencies.
- Never put a private API key in frontend code.

## Develop
    npm install
    npm run dev
    npm run build
    npm run preview

## Roadmap
- [x] Product reset: one investigation workspace.
- [x] Real browser-side tokenisation and token ID inspection.
- [x] Compare three real tokenizer encodings on identical input.
- [ ] Inspect embeddings using a small, identified open model.
- [ ] Controlled next-token probability experiments with a runnable model.
- [ ] Reproducible failure and safety experiments.
- [ ] Model comparison with transparent evaluation datasets and metrics.
- [ ] Reproduce selected published research methods.
- [ ] Automated tests, accessibility review and detailed project documentation.

## Learning log
For each milestone, record the research question, scientific concept, architecture decision, files changed, implementation, test procedure, results, limitations, bugs and fixes.
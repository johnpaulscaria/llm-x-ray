# LLM X-Ray

**See beyond the answer.** An interactive AI laboratory for understanding how language models work, where they can fail, how safety is approached, and how people can use AI responsibly.

## Product direction

- Five interconnected exploration worlds: Inside AI, Behind the Answer, The Dark Side, AI Safety, and The Human Side.
- Progressive learning: Understand → Explore → Technical.
- Scientific transparency: distinguish real computations from conceptual simulations.
- Browser-first and designed to work without paid APIs.

## Development

This project uses React, TypeScript and Vite.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment

The Vite base path is configured for GitHub Pages at `/llm-x-ray/`. Enable GitHub Pages using GitHub Actions after adding a deployment workflow.

## Scientific accuracy

The initial prompt journey is a conceptual walkthrough, not a live trace of a model's hidden internal states. Retrieval, browsing and tool calls are application capabilities, not universal steps performed by every language model.

## Status

Milestone 1: initial laboratory shell. Interactive world navigation and a guided prompt-to-response simulation are implemented. More experiments and validated technical content will be added incrementally.

import { useState } from "react";
import {
  Activity, ArrowDown, ArrowRight, Atom, BrainCircuit, ChevronRight,
  CircleHelp, Compass, Eye, FlaskConical, GitBranch, Layers3, LockKeyhole,
  Menu, Microscope, Network, Radar, ShieldCheck, Sparkles, Terminal, X
} from "lucide-react";

type World = {
  id: string; number: string; name: string; subtitle: string;
  description: string; icon: typeof BrainCircuit; color: string;
  topics: string[]; question: string;
};

const worlds: World[] = [
  { id: "inside", number: "01", name: "Inside AI", subtitle: "The model itself",
    description: "Explore how language models learn patterns and generate language — from tokens and embeddings to transformers and next-token prediction.",
    icon: BrainCircuit, color: "cyan", topics: ["Training vs. inference", "Tokenization", "Embeddings", "Transformer architecture", "Attention", "Next-token prediction"],
    question: "How does a model produce language?" },
  { id: "behind", number: "02", name: "Behind the Answer", subtitle: "The journey of a prompt",
    description: "Trace what an AI application may do between receiving your prompt and returning a response: instructions, context, retrieval and tools.",
    icon: GitBranch, color: "violet", topics: ["Prompt processing", "System instructions", "Context windows", "Retrieval (RAG)", "Tool calling", "Output generation"],
    question: "What happens between asking and answering?" },
  { id: "dark", number: "03", name: "The Dark Side", subtitle: "Failure modes & misuse",
    description: "Investigate hallucinations, prompt injection, privacy exposure, bias and synthetic media through controlled, educational experiments.",
    icon: Eye, color: "rose", topics: ["Hallucinations", "Prompt injection", "Privacy risks", "Bias & fairness", "Deepfakes", "Manipulation"],
    question: "How can AI fail or be misused?" },
  { id: "safety", number: "04", name: "AI Safety", subtitle: "Reducing risk",
    description: "Understand the methods used to evaluate and constrain AI systems — and why no single safeguard can guarantee perfect safety.",
    icon: ShieldCheck, color: "amber", topics: ["Alignment", "Guardrails", "Evaluations", "Red teaming", "Human oversight", "Governance"],
    question: "How do we reduce risk?" },
  { id: "human", number: "05", name: "The Human Side", subtitle: "People in the loop",
    description: "Build practical habits for prompting, checking claims, protecting sensitive information and making thoughtful decisions with AI.",
    icon: Compass, color: "green", topics: ["Better prompts", "Verify information", "Privacy hygiene", "Critical thinking", "Responsible use", "AI dependency"],
    question: "How should people work with AI?" }
];

const stages = [
  { label: "Your prompt", detail: "You provide text and any available context.", icon: Terminal },
  { label: "Tokenization", detail: "A tokenizer converts text into token IDs.", icon: Layers3 },
  { label: "Model processing", detail: "The model processes representations using its learned parameters.", icon: Network },
  { label: "Token generation", detail: "The model produces output tokens step by step.", icon: Activity },
  { label: "Response", detail: "The application presents the generated output.", icon: Sparkles }
];

function App() {
  const [active, setActive] = useState("inside");
  const [stage, setStage] = useState(0);
  const [prompt, setPrompt] = useState("Explain how a language model answers a question.");
  const [showTechnical, setShowTechnical] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const selected = worlds.find(w => w.id === active) ?? worlds[0];

  const chooseWorld = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    setShowTechnical(false);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => chooseWorld("inside")} aria-label="LLM X-Ray home">
          <span className="brand-mark"><Microscope size={19} /></span>
          <span className="brand-name">LLM <b>X-RAY</b><small>INTERACTIVE AI LABORATORY</small></span>
        </a>
        <div className="topbar-center"><span className="live-dot" /> LAB ENVIRONMENT <span className="topbar-divider">/</span> EXPLORATION MODE</div>
        <div className="topbar-actions"><span className="version">PREVIEW 0.1</span><button className="icon-button" aria-label="Help"><CircleHelp size={18}/></button><button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button></div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
          <div className="side-label">EXPLORATION WORLDS <span>05</span></div>
          <nav className="world-nav" aria-label="Exploration worlds">
            {worlds.map(world => {
              const Icon = world.icon;
              return <button key={world.id} className={`world-link ${active === world.id ? "active" : ""}`} onClick={() => chooseWorld(world.id)}>
                <span className={`world-icon ${world.color}`}><Icon size={17}/></span>
                <span className="world-link-copy"><b>{world.name}</b><small>{world.subtitle}</small></span>
                <ChevronRight className="world-chevron" size={15}/>
              </button>;
            })}
          </nav>
          <div className="sidebar-bottom">
            <div className="side-label">YOUR EXPLORATION</div>
            <div className="progress-card"><div className="progress-top"><span>Laboratory progress</span><b>01 / 05</b></div><div className="progress-track"><span/></div><small>Start anywhere. Follow the connections.</small></div>
            <div className="sidebar-note"><LockKeyhole size={14}/> Runs in your browser. No account needed.</div>
          </div>
        </aside>

        <main className="main-content">
          <div className="breadcrumb"><span>LABORATORY</span><ChevronRight size={13}/><span>WORLDS</span><ChevronRight size={13}/><b>{selected.name.toUpperCase()}</b></div>
          <section className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className={`eyebrow-line ${selected.color}`}/>{selected.number} / FIVE EXPLORATION WORLDS</div>
              <h1>{selected.name === "Inside AI" ? <>See what happens<br/><em>inside the model.</em></> : <>{selected.name}<br/><em>{selected.subtitle.toLowerCase()}.</em></>}</h1>
              <p className="hero-description">{selected.description}</p>
              <div className="hero-meta"><span><FlaskConical size={15}/> INTERACTIVE EXPLORATION</span><span><Activity size={15}/> PROGRESSIVE DEPTH</span></div>
            </div>
            <div className="visual-panel">
              <div className="visual-top"><span><span className="live-dot"/> LIVE SYSTEM MAP</span><span>FIG. 01</span></div>
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
              <div className="network-core"><BrainCircuit size={47} strokeWidth={1.1}/><span>LLM</span></div>
              <div className="node node-a"><span/><b>INPUT</b></div><div className="node node-b"><span/><b>CONTEXT</b></div><div className="node node-c"><span/><b>MODEL</b></div><div className="node node-d"><span/><b>OUTPUT</b></div>
              <svg className="network-lines" viewBox="0 0 500 330" aria-hidden="true"><path d="M70 90 L190 160 L420 70 M70 90 L190 160 L420 255 M420 70 L190 160 L420 255" /><path d="M70 90 Q250 -10 420 70 M70 90 Q250 350 420 255"/></svg>
              <div className="visual-caption"><span>CONCEPTUAL SYSTEM MAP</span><span>NOT A LIVE MODEL TRACE</span></div>
            </div>
          </section>

          <section className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line cyan"/> BEGIN YOUR EXPLORATION</div><h2>{selected.question}</h2></div><span className="section-index">WORLD {selected.number}</span></section>

          <section className="workspace-grid">
            <div className="experiment-card">
              <div className="card-header"><div><span className="card-kicker">FEATURED EXPERIMENT</span><h3>From prompt to response</h3></div><span className="simulation-badge"><span/> GUIDED SIMULATION</span></div>
              <p className="card-intro">Follow a simplified view of the stages an AI application may use to answer a question. Select each stage to inspect what happens.</p>
              <label className="field-label" htmlFor="prompt">TEST PROMPT</label>
              <textarea id="prompt" value={prompt} onChange={e => setPrompt(e.target.value)} rows={2} maxLength={220}/>
              <div className="pipeline">
                {stages.map((item, index) => {
                  const Icon = item.icon;
                  return <button key={item.label} className={`pipeline-step ${stage === index ? "selected" : ""} ${stage > index ? "visited" : ""}`} onClick={() => setStage(index)}>
                    <span className="pipeline-icon"><Icon size={17}/></span><span className="pipeline-label">{item.label}</span>{index < stages.length - 1 && <ArrowRight className="pipeline-arrow" size={14}/>}
                  </button>;
                })}
              </div>
              <div className="stage-detail"><div className="stage-number">0{stage + 1}</div><div><b>{stages[stage].label}</b><p>{stages[stage].detail}</p></div><button className="next-stage" onClick={() => setStage((stage + 1) % stages.length)} aria-label="Next stage"><ArrowRight size={17}/></button></div>
              <div className="card-footnote"><span className="info-dot">i</span> This is a conceptual walkthrough, not a trace of a real model's hidden internal states. Not every AI application uses retrieval or external tools.</div>
            </div>

            <aside className="learning-card">
              <div className="card-kicker">LEARNING LENS</div><h3>Understand first.<br/><em>Go deeper when ready.</em></h3>
              <p>Every concept has three levels. You choose how far to explore.</p>
              <div className="depth-level"><span className="depth-number">01</span><div><b>Understand</b><small>Plain language and clear analogies</small></div><span className="depth-state active-state">START</span></div>
              <div className="depth-level"><span className="depth-number">02</span><div><b>Explore</b><small>Interactive experiments and observations</small></div><span className="depth-state">NEXT</span></div>
              <div className="depth-level"><span className="depth-number">03</span><div><b>Technical</b><small>Mechanics, equations and references</small></div><span className="depth-state">DEEP</span></div>
              <button className="technical-toggle" onClick={() => setShowTechnical(!showTechnical)}>{showTechnical ? "Hide" : "Reveal"} technical view <ArrowDown size={14}/></button>
              {showTechnical && <div className="technical-reveal"><code>text → token IDs → embeddings → model → logits → sampling</code><small>High-level autoregressive language-model path. Actual architectures and application pipelines vary.</small></div>}
            </aside>
          </section>

          <section className="topics-section"><div className="topics-heading"><div><div className="eyebrow"><span className="eyebrow-line violet"/> CONCEPT MAP</div><h2>What you'll investigate</h2></div><span>{selected.topics.length} TOPICS</span></div><div className="topic-grid">{selected.topics.map((topic, i) => <button className="topic-chip" key={topic} onClick={() => setShowTechnical(true)}><span>{String(i + 1).padStart(2, "0")}</span>{topic}<ArrowRight size={14}/></button>)}</div></section>

          <section className="connection-strip"><div className="connection-icon"><GitBranch size={19}/></div><div><b>Knowledge is interconnected</b><p>{selected.name} connects to other worlds. Follow a concept across the laboratory to see the bigger picture.</p></div><div className="connection-links">{worlds.filter(w => w.id !== active).slice(0, 2).map(w => <button key={w.id} onClick={() => chooseWorld(w.id)}>{w.name}<ArrowRight size={13}/></button>)}</div></section>

          <footer><span>LLM X-RAY <b> / </b> SEE BEYOND THE ANSWER</span><span>BUILT FOR THE CURIOUS · GROUNDED IN SCIENCE</span></footer>
        </main>
      </div>
    </div>
  );
}

export default App;
import { useMemo, useState } from "react";
import { Activity, ArrowRight, Atom, FlaskConical, Microscope, Network, RotateCcw, ShieldAlert, Waves, GitCompareArrows } from "lucide-react";
import { encode as encodeCl, decode as decodeCl } from "gpt-tokenizer/encoding/cl100k_base";
import { encode as encodeO, decode as decodeO } from "gpt-tokenizer/encoding/o200k_base";
import { encode as encodeP, decode as decodeP } from "gpt-tokenizer/encoding/p50k_base";

const examples = [
  "The cat sat on the mat.",
  "A language model predicts the next token from the context it has received.",
  "I love learning about artificial intelligence!",
  "Tokenisation can behave differently for multilingual text: नमस्ते दुनिया"
];
const encodings = [
  { id: "cl100k_base", label: "CL100K", detail: "GPT-4 legacy family · GPT-3.5", encode: encodeCl, decode: decodeCl },
  { id: "o200k_base", label: "O200K", detail: "GPT-4o · GPT-4.1 · GPT-5 families", encode: encodeO, decode: decodeO },
  { id: "p50k_base", label: "P50K", detail: "Legacy completion models", encode: encodeP, decode: decodeP }
];

function App() {
  const [input, setInput] = useState(examples[1]);
  const [encodingId, setEncodingId] = useState("cl100k_base");
  const [showIds, setShowIds] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [compare, setCompare] = useState(true);
  const active = encodings.find(item => item.id === encodingId) ?? encodings[0];
  const tokenIds = useMemo(() => active.encode(input), [active, input]);
  const tokens = useMemo(() => tokenIds.map((id, index) => ({ id, index, text: active.decode([id]) })), [active, tokenIds]);
  const comparisons = useMemo(() => encodings.map(item => ({ ...item, ids: item.encode(input) })), [input]);
  const reset = () => { setInput(examples[1]); setSelected(null); };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark"><Microscope size={19}/></span><span className="brand-copy">LLM <b>X-RAY</b><small>AN INTERACTIVE AI INVESTIGATION LAB</small></span></a>
      <div className="top-status"><span className="status-dot"/> EXPERIMENT ENVIRONMENT <span className="status-divider">/</span> SEE BEYOND THE ANSWER</div>
      <a className="repo-link" href="https://github.com/johnpaulscaria/llm-x-ray" target="_blank" rel="noreferrer">SOURCE <ArrowRight size={13}/></a>
    </header>
    <main id="top" className="workspace">
      <section className="intro">
        <div className="eyebrow"><span/> THE COMPUTATIONAL MICROSCOPE <i/></div>
        <h1>Don't just ask AI.<br/><em>Investigate it.</em></h1>
        <p className="intro-copy">Change the input. Inspect the computation. Compare the result. This laboratory makes selected language-model mechanisms observable through real, local experiments.</p>
        <div className="intro-tags"><span><FlaskConical size={14}/> REAL COMPUTATION</span><span><Activity size={14}/> CHANGE INPUT · OBSERVE OUTPUT</span><span><ShieldAlert size={14}/> EXPLICIT LIMITATIONS</span></div>
      </section>
      <section className="lab-shell">
        <div className="lab-heading"><div><div className="section-kicker">INVESTIGATION 002 <span>/</span> TOKENIZER COMPARISON</div><h2>Does every model read text the same way?</h2></div><span className="live-label"><i/> RUNNING LOCALLY IN YOUR BROWSER</span></div>
        <div className="input-area">
          <div className="input-label"><label htmlFor="prompt-input">SHARED TEXT INPUT</label><span>{input.length} characters · same input for every tokenizer</span></div>
          <textarea id="prompt-input" value={input} onChange={e => { setInput(e.target.value); setSelected(null); }} spellCheck={false} maxLength={1800} placeholder="Type or paste text to investigate..."/>
          <div className="input-actions"><div className="examples"><span>TRY:</span>{examples.map((example,i)=><button key={i} onClick={()=>{setInput(example);setSelected(null);}}>Example {i+1}</button>)}</div><button className="reset-button" onClick={reset}><RotateCcw size={13}/> RESET</button></div>
        </div>
        <section className="comparison-section">
          <div className="section-head"><div><div className="section-kicker">01 / CONTROLLED COMPARISON</div><h3>Same text. Different vocabularies.</h3><p>Each tokenizer receives identical characters. Compare the number of token IDs it produces.</p></div><button className={compare?"toggle active":"toggle"} onClick={()=>setCompare(!compare)}><GitCompareArrows size={13}/> {compare?"COMPARISON ON":"COMPARISON OFF"}</button></div>
          <div className="comparison-grid">{(compare?comparisons:comparisons.filter(item=>item.id===encodingId)).map(item=><button key={item.id} className={encodingId===item.id?"comparison-card chosen":"comparison-card"} onClick={()=>{setEncodingId(item.id);setSelected(null);}}><span className="comparison-label">{item.label}</span><strong>{item.ids.length}</strong><span className="comparison-detail">tokens · {item.ids.length===0?0:(input.length/item.ids.length).toFixed(2)} chars/token</span><span className="comparison-name">{item.id}</span><span className="comparison-select">{encodingId===item.id?"INSPECTING":"SELECT TO INSPECT"}</span></button>)}</div>
          <div className="comparison-note"><Atom size={16}/><span>These are encoding families, not a ranking of model intelligence. A lower token count does not mean a model is more accurate or capable.</span></div>
        </section>
        <div className="result-summary">
          <div><span className="metric-label">TOKEN COUNT</span><strong>{tokenIds.length}</strong><small>for selected encoding</small></div>
          <div><span className="metric-label">CHARACTERS</span><strong>{input.length}</strong><small>same input across tests</small></div>
          <div><span className="metric-label">ENCODING</span><strong>{active.id}</strong><small>{active.detail}</small></div>
          <div><span className="metric-label">UNIQUE IDS</span><strong>{new Set(tokenIds).size}</strong><small>distinct IDs in this input</small></div>
        </div>
        <section className="token-section">
          <div className="section-head"><div><div className="section-kicker">02 / TOKEN MICROSCOPE</div><h3>Inspect {active.label} token pieces</h3><p>Choose a token to inspect its integer ID, position and decoded text.</p></div><button className={showIds?"toggle active":"toggle"} onClick={()=>setShowIds(!showIds)}> {showIds?"HIDE TOKEN IDs":"SHOW TOKEN IDs"}</button></div>
          {tokens.length>0?<div className="token-grid">{tokens.map(token=><button key={token.index} className={selected===token.index?"token selected":"token"} onClick={()=>setSelected(selected===token.index?null:token.index)}><span className="token-index">{String(token.index+1).padStart(2,"0")}</span><strong>{JSON.stringify(token.text).slice(1,-1)||"∅"}</strong>{showIds&&<small>ID {token.id}</small>}</button>)}</div>:<div className="empty-state">Enter some text to create tokens.</div>}
          {selected!==null&&tokens[selected]&&<div className="token-inspector"><div><span className="section-kicker">SELECTED TOKEN · {selected+1}</span><h4>{JSON.stringify(tokens[selected].text)}</h4></div><div className="inspector-values"><span>Token ID <b>{tokens[selected].id}</b></span><span>Position <b>{selected}</b></span><span>Decoded text <b>{tokens[selected].text===" "?"space character":tokens[selected].text}</b></span></div></div>}
        </section>
        <section className="explain-grid">
          <article className="explain-card"><div className="explain-icon"><Atom size={18}/></div><span className="section-kicker">WHAT YOU ARE SEEING</span><h3>Tokenisation is vocabulary-dependent.</h3><p>Byte Pair Encoding merges byte sequences into vocabulary entries. Different vocabularies can split the same text differently, especially across languages, punctuation and uncommon strings.</p></article>
          <article className="explain-card"><div className="explain-icon"><Network size={18}/></div><span className="section-kicker">WHY IT MATTERS</span><h3>Tokens shape the model's input length.</h3><p>Token counts affect context-window usage and can influence processing cost and latency. The model receives token IDs, not the original sentence as an unbroken string.</p></article>
          <article className="explain-card caution-card"><div className="explain-icon"><ShieldAlert size={18}/></div><span className="section-kicker">SCIENTIFIC BOUNDARY</span><h3>Encoding is not model behaviour.</h3><p>This compares tokenizer algorithms and vocabularies. It does not run the associated language models, measure answer quality or reveal private model internals.</p></article>
        </section>
        <section className="next-investigation"><div className="next-icon"><Waves size={20}/></div><div><span className="section-kicker">NEXT EXPERIMENT IN THE SAME LAB</span><h3>From token IDs to embeddings</h3><p>Load a small, identified open model and inspect actual vector representations—not invented sample numbers.</p></div><span className="planned-pill">NEXT</span></section>
      </section>
      <footer><span><b>LLM X-RAY</b> · SEE BEYOND THE ANSWER</span><span>REAL TOKENISATION · NO API KEY · INPUT STAYS IN BROWSER</span><a href="https://github.com/johnpaulscaria/llm-x-ray" target="_blank" rel="noreferrer">VIEW PROJECT <ArrowRight size={12}/></a></footer>
    </main>
  </div>;
}
export default App;
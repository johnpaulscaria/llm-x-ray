import { useMemo, useState } from "react";
import { Activity, ArrowRight, Atom, FlaskConical, Microscope, Network, RotateCcw, ShieldAlert, Waves } from "lucide-react";
import { encode, decode } from "gpt-tokenizer";

const examples = [
  "The cat sat on the mat.",
  "A language model predicts the next token from the context it has received.",
  "I love learning about artificial intelligence!"
];

function App() {
  const [input, setInput] = useState(examples[1]);
  const [showIds, setShowIds] = useState(true);
  const [showDecoded, setShowDecoded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const tokenIds = useMemo(() => encode(input), [input]);
  const tokens = useMemo(() => tokenIds.map((id, index) => ({ id, index, text: decode([id]) })), [tokenIds]);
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
        <p className="intro-copy">A language model does not receive your sentence as a sentence. Start with the text you give it, then inspect the numerical pieces a tokenizer produces.</p>
        <div className="intro-tags"><span><FlaskConical size={14}/> REAL COMPUTATION</span><span><Activity size={14}/> CHANGE INPUT · OBSERVE OUTPUT</span><span><ShieldAlert size={14}/> NO HIDDEN-THOUGHT CLAIMS</span></div>
      </section>
      <section className="lab-shell">
        <div className="lab-heading"><div><div className="section-kicker">INVESTIGATION 001 <span>/</span> INPUT REPRESENTATION</div><h2>What does the model actually receive?</h2></div><span className="live-label"><i/> RUNNING LOCALLY IN YOUR BROWSER</span></div>
        <div className="input-area">
          <div className="input-label"><label htmlFor="prompt-input">YOUR TEXT INPUT</label><span>{input.length} characters</span></div>
          <textarea id="prompt-input" value={input} onChange={e => { setInput(e.target.value); setSelected(null); }} spellCheck={false} maxLength={1800} placeholder="Type or paste text to investigate..."/>
          <div className="input-actions"><div className="examples"><span>TRY:</span>{examples.map((example,i)=><button key={i} onClick={()=>{setInput(example);setSelected(null);}}>Example {i+1}</button>)}</div><button className="reset-button" onClick={reset}><RotateCcw size={13}/> RESET</button></div>
        </div>
        <div className="result-summary">
          <div><span className="metric-label">TOKEN COUNT</span><strong>{tokenIds.length}</strong><small>pieces produced by this tokenizer</small></div>
          <div><span className="metric-label">CHARACTERS</span><strong>{input.length}</strong><small>including spaces and punctuation</small></div>
          <div><span className="metric-label">ENCODING</span><strong>cl100k_base</strong><small>GPT-style tokenizer vocabulary</small></div>
          <div><span className="metric-label">UNIQUE IDS</span><strong>{new Set(tokenIds).size}</strong><small>distinct IDs in this input</small></div>
        </div>
        <section className="token-section">
          <div className="section-head"><div><div className="section-kicker">01 / TOKENISATION</div><h3>Text becomes token IDs</h3><p>The same sentence is split into vocabulary entries. A token can be a word, part of a word, punctuation or whitespace.</p></div><div className="view-controls"><button className={showIds?"toggle active":"toggle"} onClick={()=>setShowIds(!showIds)}>TOKEN IDs</button><button className={showDecoded?"toggle active":"toggle"} onClick={()=>setShowDecoded(!showDecoded)}>DECODED PIECES</button></div></div>
          {tokens.length>0?<div className="token-grid">{tokens.map(token=><button key={token.index} className={selected===token.index?"token selected":"token"} onClick={()=>setSelected(selected===token.index?null:token.index)}><span className="token-index">{String(token.index+1).padStart(2,"0")}</span><strong>{JSON.stringify(token.text).slice(1,-1)||"∅"}</strong>{showIds&&<small>ID {token.id}</small>}{showDecoded&&<small className="decoded">{token.text===" "?"SPACE":token.text==="\n"?"NEWLINE":"PIECE: "+token.text}</small>}</button>)}</div>:<div className="empty-state">Enter some text to create tokens.</div>}
          {selected!==null&&tokens[selected]&&<div className="token-inspector"><div><span className="section-kicker">SELECTED TOKEN · {selected+1}</span><h4>{JSON.stringify(tokens[selected].text)}</h4></div><div className="inspector-values"><span>Token ID <b>{tokens[selected].id}</b></span><span>Position <b>{selected}</b></span><span>Decoded text <b>{tokens[selected].text===" "?"space character":tokens[selected].text}</b></span></div></div>}
        </section>
        <section className="explain-grid">
          <article className="explain-card"><div className="explain-icon"><Atom size={18}/></div><span className="section-kicker">WHAT YOU ARE SEEING</span><h3>Tokens are not words.</h3><p>Tokenisation maps text to integer IDs from a fixed vocabulary. Common words may be one token; uncommon words can split into several. Spaces and punctuation can be part of token entries too.</p></article>
          <article className="explain-card"><div className="explain-icon"><Network size={18}/></div><span className="section-kicker">WHAT HAPPENS NEXT</span><h3>IDs are only the beginning.</h3><p>A model uses token IDs to look up learned vector representations called embeddings. Those vectors then enter the model's computation. This experiment has not run a neural network.</p></article>
          <article className="explain-card caution-card"><div className="explain-icon"><ShieldAlert size={18}/></div><span className="section-kicker">SCIENTIFIC BOUNDARY</span><h3>One tokenizer, not every model.</h3><p>This browser experiment uses cl100k_base. Different models may use different tokenizers and vocabularies. The output is real for this encoding, not a trace of a private OpenAI model request.</p></article>
        </section>
        <section className="next-investigation"><div className="next-icon"><Waves size={20}/></div><div><span className="section-kicker">NEXT EXPERIMENT IN THE SAME LAB</span><h3>From token IDs to embeddings</h3><p>Next, we will load a small open model or compatible embedding model and inspect actual vectors—with the model, dimensions and limitations identified.</p></div><span className="planned-pill">PLANNED</span></section>
      </section>
      <footer><span><b>LLM X-RAY</b> · SEE BEYOND THE ANSWER</span><span>REAL TOKENISATION · NO API KEY · NO PROMPT SENT TO A SERVER</span><a href="https://github.com/johnpaulscaria/llm-x-ray" target="_blank" rel="noreferrer">VIEW PROJECT <ArrowRight size={12}/></a></footer>
    </main>
  </div>;
}
export default App;
import { suggestedNext, Person } from './screening';

// R05 · Stage 3 in-depth research
type Props = {
  people: Person[];
  setTab: (v: string) => void;
  setSelected: (v: string) => void;
  setProfileView: (v: 'survey' | 'screening' | 'cases') => void;
};

export default function Stage3Page({ people, setTab, setSelected, setProfileView }: Props) {
  return (
    <section className="panel"><div className="eyebrow">RESEARCHER-LED · BY INVITATION</div><h2>Stage 3 — in-depth research and investigation</h2><p>Stage 3 begins only after the research team reviews Stage 1 and Stage 2 information, records a shortlist decision, and obtains appropriate follow-up consent. The automated classification is a suggestion, never an invitation.</p><div className="quote"><strong>Shortlist target:</strong> 8–10 participants, subject to researcher judgement, consent, geographic coverage and available evidence. The original 13 historical responses do not automatically have Stage 2 or Stage 3 consent.</div><h3>Researcher workflow</h3><div className="stage3-grid"><div className="quote"><strong>1. Review & decide</strong><p>Inspect screening flags and missing information; document the researcher's rationale.</p><button onClick={()=>{setTab('participants');setProfileView('screening')}}>Open screening</button></div><div className="quote"><strong>2. Contact & consent</strong><p>Invite shortlisted participants through a separately protected contact channel. Agree on interviews, analytics or evidence-sharing permissions.</p><small>Contact management is not connected; no real email is stored.</small></div><div className="quote"><strong>3. Investigate</strong><p>Create incident or provenance cases, plan interviews and record evidence requests. A participant can have several cases.</p><button onClick={()=>setTab('cases')}>Open investigation cases</button></div><div className="quote"><strong>4. Review & verify</strong><p>Compare reported experiences with independently reviewed evidence before making any findings.</p><button onClick={()=>setTab('tasks')}>Open evidence tracker</button></div></div><h3>Current researcher decisions</h3>{people.filter(p=>p.status==='Shortlisted'||p.status==='Follow-up').length===0?<p className="quote">No fictional profiles have been shortlisted or marked for follow-up yet. Start in Survey screening.</p>:people.filter(p=>p.status==='Shortlisted'||p.status==='Follow-up').map(p=><div className="quote" key={p.id}><strong>{p.id}</strong> · {p.status} · {suggestedNext(p)}<br/>{p.notes||'Researcher rationale not yet entered.'}<div className="actions"><button onClick={()=>{setSelected(p.id);setProfileView('screening');setTab('participants')}}>Review decision</button></div></div>)}</section>
  );
}

import { Search, ArrowRight, Plus } from 'lucide-react';
import { Person, Case, flagsFor, suggestedNext } from './screening';

// R03 · Survey screening queue and profile
type Props = {
  people: Person[];
  cases: Case[];
  query: string;
  setQuery: (v: string) => void;
  selected: string;
  setSelected: (v: string) => void;
  active: Person;
  profileView: 'survey' | 'screening' | 'cases';
  setProfileView: (v: 'survey' | 'screening' | 'cases') => void;
  newCase: boolean;
  setNewCase: (v: boolean) => void;
  caseTitle: string;
  setCaseTitle: (v: string) => void;
  caseEvidence: string;
  setCaseEvidence: (v: string) => void;
  changePerson: (patch: Partial<Person>) => void;
  makeCase: () => void;
  setTab: (v: string) => void;
};

export default function SurveyScreeningPage({ people, cases, query, setQuery, selected, setSelected, active, profileView, setProfileView, newCase, setNewCase, caseTitle, setCaseTitle, caseEvidence, setCaseEvidence, changePerson, makeCase, setTab }: Props) {
  return (
          <div className="two">
            <section className="panel">
              <div className="panelhead">
                <div>
                  <h2>Survey response queue</h2>
                  <p>
                    Survey-calibrated synthetic records modelled on the initial screening
                    workflow.
                  </p>
                </div>
              </div>
              <label className="search">
                <Search size={17} />
                <input
                  placeholder="Search by code or country"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                />
              </label>
              <div className="quote"><strong>How to read the queue:</strong> Suggested classifications are rules-based research leads, not eligibility decisions or findings. A human researcher reviews each profile and makes the final Stage 3 shortlist decision. Historical profiles have no new Stage 1 additions or Stage 2 answers.</div>
              <div className="records">
                {people
                  .filter(p =>
                    (p.id + ' ' + p.country + ' ' + p.artist)
                      .toLowerCase()
                      .includes(query.toLowerCase())
                  )
                  .map(p => (
                    <button
                      key={p.id}
                      className={
                        'record ' + (selected === p.id ? 'chosen' : '')
                      }
                      onClick={() => { setSelected(p.id); setProfileView('screening'); }}
                    >
                      <div>
                        <b>{p.artist}</b>
                        <small>{p.id} · {p.country} · {p.platform}</small>
                        <small className="suggestion-line">{suggestedNext(p)}</small>
                      </div>
                      <span className="tag">{p.status}</span>
                    </button>
                  ))}
              </div>
            </section>
            <section className="panel">
              <div className="eyebrow">PARTICIPANT WORKSPACE · {active.id}</div>
              <h2>{active.artist}</h2>
              <p>Source: {active.stage2?'New fictional Stage 1 + 2 walkthrough':'Historical-survey-inspired synthetic profile'} · Human decision: {active.status}</p>
              <div className="suggestion-card"><strong>Suggested classification</strong><p>{suggestedNext(active)}</p><small>{flagsFor(active).length?flagsFor(active).map(f=>f.label).join(' · '):'No rule matched available fields. This is not an exclusion.'}</small><p><strong>Human decision:</strong> {active.status} · Automated suggestions do not select or reject anyone.</p></div>
              <div className="quote"><strong>How to read this profile:</strong> Survey responses are participant-reported experiences. Screening is the team's decision about whether to investigate. Cases and evidence are recorded separately. This reshuffles survey-wide answers, so coded profiles do not correspond to real individuals.</div>
              <div className="profiletabs">
                <button className={profileView==='survey'?'selected':''} onClick={()=>setProfileView('survey')}>1. Survey answers</button>
                <button className={profileView==='screening'?'selected':''} onClick={()=>setProfileView('screening')}>2. Research screening</button>
                <button className={profileView==='cases'?'selected':''} onClick={()=>setProfileView('cases')}>3. Cases & next steps</button>
              </div>
              {profileView==='survey' && <div>
                <h3>Exploratory survey response</h3>
                <p>Read each response with its question. These are survey-calibrated values, not a verbatim record of any respondent.</p>
                <div className="field"><label>Participant and publishing context</label><div className="quote">Participant code: {active.id}<br/>Country and publishing platforms: withheld in this public view<br/>Original name, contact details, submission timestamp and free-text answers: not loaded</div></div>
                {[
                  ['Have you noticed your political cartoons receiving less reach or engagement than your other work?', 'Reported reach reduction'],
                  ['Have you experienced content removal, restriction, or other platform moderation?', 'Moderation experience'],
                  ['How often have you changed or avoided publishing content because of possible platform consequences?', 'Self-censorship'],
                  ['Would you consider contributing cartoons or related material for follow-up research?', 'Cartoon contribution']
                ].map(([question,field])=><div className="field" key={field}><label>{question}</label><div className="quote">{active.experience.split(' · ').find(x=>x.startsWith(field+':'))?.split(': ').slice(1).join(': ') || 'Not available'}</div></div>)}
                <p><strong>Not captured here:</strong> detailed incident descriptions, appeal narratives, permissions to quote, and other original question-level responses. A secure researcher-only version should display the exact original questions and verbatim responses, including blanks and conditional answers.</p>
                <button className="primary" onClick={()=>setProfileView('screening')}>Continue to research screening <ArrowRight size={16}/></button>
              </div>}
              {profileView==='screening' && <div>
                <h3>Research team's assessment · Suggested pathways</h3>
                <p>This is an internal decision, not part of the participant's original survey submission. Rules identify possible follow-up pathways, never verified censorship.</p>
                <div className='field'><label>Automated first-pass flags · transparent rules</label>{flagsFor(active).length ? flagsFor(active).map(flag => <div className='quote' key={flag.label}><strong>{flag.label}</strong><br/>{flag.reason}</div>) : <div className='quote'>No screening flags based on available fields. Human review may still identify a relevant case; missing data is not a rejection.</div>}</div>
                <div className='field'><label>Stage 2 adaptive follow-up</label><div className='quote'>{active.stage2||'Not collected. Historical profiles have not completed the new Stage 2 questions.'}</div></div>
              <div className='field'><label>Additional Stage 1 screening answers</label><div className='quote'>Same-account comparison: {active.screening?.comparable || 'Not asked in original survey'}<br/>2025 platform activity: {active.screening?.activity2025 || 'Not asked in original survey'}<br/>Potential evidence: {active.screening?.evidence?.join(', ') || 'Not asked in original survey'}<br/>AI training awareness: {active.screening?.aiTraining || 'Not asked in original survey'}</div></div>
                <div className='quote'><strong>Reviewer guidance:</strong> No analytics does not exclude incident or interview follow-up. Geographic context supports coverage review, not automatic rejection. Only the team decides Stage 3 invitations.</div>
                <div className="field"><label>Screening decision</label><select value={active.status} onChange={e=>changePerson({status:e.target.value})}>{['Unreviewed','Follow-up','Shortlisted','Not shortlisted'].map(x=><option key={x}>{x}</option>)}</select></div>
                <div className="field"><label>Selection rationale and proposed next step</label><textarea rows={5} value={active.notes} onChange={e=>changePerson({notes:e.target.value})} placeholder="Explain why to investigate or not; note outstanding questions. Use fictional information only."/></div>
                <div className="quote">Screening checklist: Is there a specific report to investigate? What platform and period are involved? What follow-up consent is needed? What evidence could corroborate the account?</div>
                <button className="primary" onClick={()=>setTab('stage3')}>Continue to Stage 3 planning <ArrowRight size={16}/></button>
              </div>}
              {profileView==='cases' && <div>
                <h3>Linked investigation cases</h3>
                <p>A participant may have no cases, one case or several. Creating a case does not verify a claim.</p>
                {cases.filter(c=>c.participant===active.id).length===0?<div className="quote">No investigation cases created for this coded profile yet.</div>:cases.filter(c=>c.participant===active.id).map(c=><div className="quote" key={c.id}><strong>{c.id} · {c.title}</strong><br/>Status: {c.status}<br/>Evidence requested: {c.evidence||'Not specified'}<br/>Owner: {c.owner}</div>)}
                <div className="field"><label>Next action</label><p>Use the button below to open a case, then manage evidence requests and review status in the case register.</p></div>
                <button className="primary" onClick={()=>{setNewCase(true);setCaseTitle('');setCaseEvidence('');}}>Create investigation case <Plus size={16}/></button>
              </div>}
              {newCase && (
                <div className="formbox">
                  <h3>New case for {active.id}</h3>
                  <label>Case title</label>
                  <input
                    value={caseTitle}
                    onChange={e => setCaseTitle(e.target.value)}
                    placeholder="e.g. Investigate reported moderation"
                  />
                  <label>Evidence to request</label>
                  <textarea
                    value={caseEvidence}
                    onChange={e => setCaseEvidence(e.target.value)}
                    placeholder="e.g. notice, post link, analytics export"
                  />
                  <div className="actions">
                    <button onClick={() => setNewCase(false)}>Cancel</button>
                    <button
                      className="primary"
                      onClick={makeCase}
                      disabled={!caseTitle.trim()}
                    >
                      Create case
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
  );
}

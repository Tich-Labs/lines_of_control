import { ArrowRight } from 'lucide-react';
// R02 · Overview
type Person = { id: string; status: string };
type Case = { id: string; evidence: string };

type Props = {
  people: Person[];
  cases: Case[];
  onStartScreening: () => void;
  onOpenQueue: () => void;
};

export default function OverviewPage({ people, cases, onStartScreening, onOpenQueue }: Props) {
  return (
    <>
      <div className="stats">
        <div className="stat">
          <span>Coded profiles</span>
          <b>{people.length}</b>
          <small>Survey-calibrated profiles</small>
        </div>
        <div className="stat">
          <span>Shortlisted</span>
          <b>{people.filter(p => p.status === 'Shortlisted').length}</b>
          <small>Selected for follow-up</small>
        </div>
        <div className="stat">
          <span>Investigation cases</span>
          <b>{cases.length}</b>
          <small>Unverified</small>
        </div>
        <div className="stat">
          <span>Evidence requests</span>
          <b>{cases.filter(c => c.evidence).length}</b>
          <small>Awaiting collection</small>
        </div>
      </div>
      <section className="panel">
        <h2>Research journey</h2>
        <p>
          This workspace supports the research team from first survey review through investigation. Start with an exploratory survey response, screen the
          participant, create a case, request evidence, and review its
          status. Self-reports are not verified findings.
        </p>
        <div className="journey">
          {[
            'Stage 1 · Initial survey',
            'Stage 2 · Adaptive follow-up',
            'Researcher screening',
            'Stage 3 · In-depth research',
            'Cases, evidence & verification',
          ].map((s, i) => (
            <div key={s} className="step">
              <span>{i + 1}</span>
              {s}
              {i < 4 && <ArrowRight size={16} />}
            </div>
          ))}
        </div>
        <button className="primary" onClick={onStartScreening}>
          Start screening <ArrowRight size={16} />
        </button>
      </section>
      <section className="panel">
        <h2>New to this workspace? Start here</h2>
        <p>Lines of Control studies political cartoonists' experiences with platform moderation and possible use of their work in AI training datasets. The initial survey identifies people and experiences worth investigating; it does not establish verified findings.</p>
        <div className="field"><label>1 · Stage 1 and Stage 2 participant responses</label><div className="quote">New participants proceed directly to tailored Stage 2. The historical 13 have not answered those new questions.</div></div>
        <div className="field"><label>2 · Survey screening: suggested classification and researcher decision</label><div className="quote">Read the participant's answers in the context of the original survey questions. Decide whether the experience merits a follow-up. Nothing here is automatically evidence of suppression.</div></div>
        <div className="field"><label>3 · Stage 3: interviews and investigations</label><div className="quote">The researcher invites selected participants, obtains separate consent, and plans in-depth interviews, analytics or evidence review. Cases document specific lines of investigation within Stage 3.</div></div>
        <div className="field"><label>4 · Investigation cases</label><div className="quote">A case is a specific reported experience selected for further investigation. One participant can have multiple cases. Record the research question and case status here.</div></div>
        <div className="field"><label>5 · Evidence & follow-ups</label><div className="quote">Record what supporting information is needed, such as platform notices, appeal records or analytics exports. Do not confuse an evidence request with evidence already verified.</div></div>
        <div className="field"><label>6 · Reports & exports</label><div className="quote">Generate sample coded outputs. Publication, participant identification and live-data sharing require separate review and approval.</div></div>
        <button className="primary" onClick={onOpenQueue}>Open the survey response queue <ArrowRight size={16} /></button>
      </section>
      <section className="panel">
        <h2>Research boundaries</h2>
        <p>
          Platform analytics, transparency reports, and AI training
          provenance remain future research layers. This
          validates the recruitment-to-investigation workflow first.
        </p>
      </section>
    </>
  );
}

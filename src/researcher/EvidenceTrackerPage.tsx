import { CheckCircle2 } from 'lucide-react';
import { Case } from './screening';

// R07 · Evidence & follow-up tracker
type Props = {
  cases: Case[];
  setCases: (fn: (prev: Case[]) => Case[]) => void;
};

export default function EvidenceTrackerPage({ cases, setCases }: Props) {
  return (
          <section className="panel">
            <h2>Stage 3 · Evidence & follow-up tracker</h2>
            <p>
              These are task descriptions only. Do not upload or paste actual
              sensitive evidence into this workspace.
            </p>
            {cases.map(c => (
              <div className="task" key={c.id}>
                <div>
                  <b>
                    {c.id} · {c.title}
                  </b>
                  <small>
                    {c.participant} · {c.status}
                  </small>
                  <label>Evidence / next request</label>
                  <textarea
                    value={c.evidence}
                    rows={2}
                    onChange={e =>
                      setCases(prev =>
                        prev.map(x =>
                          x.id === c.id ? { ...x, evidence: e.target.value } : x
                        )
                      )
                    }
                    placeholder="Describe the evidence needed (synthetic only)"
                  />
                </div>
                <CheckCircle2 size={20} />
              </div>
            ))}
          </section>
  );
}

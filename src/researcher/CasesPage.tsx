import { Plus } from 'lucide-react';
import { Case } from './screening';

// R06 · Investigation case register
type Props = {
  cases: Case[];
  setCases: (fn: (prev: Case[]) => Case[]) => void;
  setTab: (v: string) => void;
};

export default function CasesPage({ cases, setCases, setTab }: Props) {
  return (
          <section className="panel">
            <div className="panelhead">
              <div>
                <h2>Stage 3 · Investigation case register</h2>
                <p>
                  Survey claims remain unverified until supported by
                  independently reviewed evidence.
                </p>
              </div>
              <button onClick={() => setTab('participants')}>
                New case from screening <Plus size={16} />
              </button>
            </div>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Case</th>
                    <th>Participant</th>
                    <th>Investigation</th>
                    <th>Status</th>
                    <th>Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map(c => (
                    <tr key={c.id}>
                      <td>
                        <b>{c.id}</b>
                      </td>
                      <td>{c.participant}</td>
                      <td>{c.title}</td>
                      <td>
                        <select
                          value={c.status}
                          onChange={e =>
                            setCases(prev =>
                              prev.map(x =>
                                x.id === c.id
                                  ? { ...x, status: e.target.value }
                                  : x                              )
                            )
                          }
                        >
                          {[
                            'New',
                            'Evidence requested',
                            'Evidence received',
                            'Under review',
                            'Verified',
                            'Closed — insufficient evidence',
                          ].map(s => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          aria-label={'Owner ' + c.id}
                          value={c.owner}
                          onChange={e =>
                            setCases(prev =>
                              prev.map(x =>
                                x.id === c.id
                                  ? { ...x, owner: e.target.value }
                                  : x
                              )
                            )
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
  );
}

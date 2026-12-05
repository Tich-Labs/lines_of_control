import { FileDown } from 'lucide-react';

// R08 · Reports & exports
type Props = {
  onExport: () => void;
};

export default function ExportsPage({ onExport }: Props) {
  return (
          <section className="panel">
            <h2>Safe sample exports</h2>
            <p>
              Export only fictional case records and coded participant IDs. This
              tool does not import the actual survey workbook or
              produce publishable research findings.
            </p>
            <button className="primary" onClick={onExport}>
              <FileDown size={18} /> Download synthetic case CSV
            </button>
            <div className="field">
              <label>Research output readiness</label>
              <div className="quote">
                Suppression incident dataset — future pilot
                <br />
                Platform analytics summary — future pilot
                <br />
                AI provenance findings — future pilot
              </div>
            </div>
          </section>
  );
}

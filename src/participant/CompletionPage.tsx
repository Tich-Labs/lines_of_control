import { useState } from 'react';
import ContactPanel from './ContactPanel';

// P04 · Completion page with reference code
type Props = { code: string; onResearcher: () => void };

export default function CompletionPage({ code, onResearcher }: Props) {
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <section className="panel stage-one-survey">
      <div className="eyebrow">PARTICIPANT · COMPLETION</div>
      <h2>Thank you for taking part</h2>
      <div className="quote"><strong>Fictional data:</strong> Your reference and survey answers are not sent to the research team. Do not enter actual contact details.</div>
      <p>In the secure live system, you can keep this code to refer to your survey without putting contact details into the research responses.</p>
      <div className="reference-code">{code}</div>
      <div className="actions">
        <button onClick={() => navigator.clipboard?.writeText(code)}>Copy code</button>
        <button className="primary" onClick={() => setOpen(v => !v)}>Contact research team</button>
      </div>
      {open && (
        <ContactPanel
          code={code}
          consent={consent}
          sent={sent}
          onConsentChange={setConsent}
          onSend={() => setSent(true)}
        />
      )}
      <div className="actions"><button onClick={onResearcher}>View researcher workspace</button></div>
    </section>
  );
}

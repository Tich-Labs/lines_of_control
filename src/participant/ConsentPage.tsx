import { useState } from 'react';

// P01 · Study information and consent
type Props = { onContinue: () => void };

export default function ConsentPage({ onContinue }: Props) {
  const [consent, setConsent] = useState(false);
  return (
    <>
      <p>Lines of Control studies how platform moderation affects political cartooning in Africa and explores possible use of artists' work in AI training datasets. Taking part is voluntary. The research concerns potentially sensitive political expression. A future live survey will require approved information about data use, withdrawal, retention and privacy risks.</p>
      <p>This design does not ask for a name, email, account handle, artwork or evidence. Not collecting those details alone does not guarantee anonymity; a live system requires security and governance review.</p>
      <label className="choice-option">
        <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} />
        I understand this is a fictional walkthrough and agree to view the survey.
      </label>
      <button className="primary" disabled={!consent} onClick={onContinue}>View Stage 1 questions</button>
    </>
  );
}

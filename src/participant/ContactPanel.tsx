// P05 · Optional in-platform contact request
// Consent and sent state are owned by the parent so they survive close/reopen.
type Props = {
  code: string;
  consent: boolean;
  sent: boolean;
  onConsentChange: (value: boolean) => void;
  onSend: () => void;
};

export default function ContactPanel({ code, consent, sent, onConsentChange, onSend }: Props) {
  return (
    <div className="formbox">
      <h3>Optional in-platform contact request</h3>
      <p>Live contact requests will be stored separately from survey answers. Only authorised researchers can view contact information. Sharing contact details will be voluntary and will not guarantee Stage 3 selection.</p>
      <div className="field"><label>Participant reference</label><input disabled value={code} /></div>
      <div className="field"><label>Email address</label><input disabled placeholder="Disabled" /></div>
      <div className="field"><label>Reason for contacting the team</label><select disabled><option>I'm open to a follow-up interview</option><option>I have a question</option></select></div>
      <div className="field"><label>Message</label><textarea disabled placeholder="Disabled until secure intake is ready" /></div>
      <label className="choice-option">
        <input type="checkbox" checked={consent} onChange={e => onConsentChange(e.target.checked)} />
        I understand that in the live system my optional contact details would be stored separately and visible to authorised researchers.
      </label>
      <button className="primary" disabled={!consent || sent} onClick={onSend}>{sent ? 'Request recorded' : 'Send contact request'}</button>
      {sent && <div className="quote">No email was sent, and no personal information was collected.</div>}
    </div>
  );
}

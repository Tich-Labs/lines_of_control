import { useState } from 'react';

// P02 · Stage 1 questions
type Props = {
  onBack: () => void;
  onNext: (answers: Record<string, string[]>) => void;
};

const platforms = ['X / Twitter', 'Facebook', 'Instagram', 'WhatsApp / Telegram', 'Personal website or blog', 'Print publication only', 'Other'];
const options = ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'];

function Choice({ title, options: values, multiple = false, onAnswer }: { title: string; options: string[]; multiple?: boolean; onAnswer?: (v: string[]) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className='field'>
      <label>{title}</label>
      <div className='choice-options'>
        {values.map(value => (
          <label key={value} className='choice-option'>
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={title}
              checked={selected.includes(value)}
              onChange={() =>
                setSelected(old => {
                  const next = multiple ? (old.includes(value) ? old.filter(x => x !== value) : [...old, value]) : [value];
                  onAnswer?.(next);
                  return next;
                })
              }
            />
            {value}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function StageOneQuestions({ onBack, onNext }: Props) {
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const record = (key: string) => (value: string[]) => setAnswers(p => ({ ...p, [key]: value }));
  const [moderation, setModeration] = useState('No');
  const [narrative, setNarrative] = useState('');
  return (
    <>
      <Choice title='Where are you currently based? (Country/region in the live survey)' options={['Kenya','Tanzania','Uganda','Rwanda','South Africa','Elsewhere / diaspora','Prefer not to say']}/>
      <Choice title='Which platforms do you use to publish or share your political cartoons? (Select all that apply)' options={platforms} multiple/>
      <Choice title='How often have you noticed political cartoons reach significantly fewer people than your non-political content on the same platform?' options={['Never','Rarely','Sometimes','Often','Always or almost always','I have not compared / I don’t know']} onAnswer={record('reach')}/>
      <div className='field'><label>Have any of your cartoons ever been removed, restricted, or your account warned or suspended by a platform?</label><select value={moderation} onChange={e => {setModeration(e.target.value);record('moderation')([e.target.value]);}}><option>Yes</option><option>No</option><option>Not sure</option></select></div>
      {moderation === 'Yes' && <>
        <Choice title='Which platform(s) were involved?' options={platforms} multiple/>
        <Choice title='Was the content that was removed or restricted political in nature?' options={['Yes','No','Not sure']}/>
        <Choice title='Did you appeal the platform decision?' options={['Yes — restored','Yes — upheld','Yes — no response','No — did not know I could appeal','No — chose not to appeal','There was no appeal option']}/>
        <Choice title='How many times has your work been restricted or removed?' options={['1 to 5 times','More than 5 times','Never']}/>
      </>}
      {moderation === 'Not sure' && <div className='field'><label>What made you suspect your work may have been affected?</label><textarea value={narrative} onChange={e => setNarrative(e.target.value)} placeholder='Do not enter a real experience here' rows={2}/></div>}
      <Choice title='Do you ever avoid publishing a cartoon or change it because of how you expect a platform algorithm to treat it?' options={options} onAnswer={record('self')}/>
      <Choice title='Does working from abroad change how platforms treat your political cartoons from Africa?' options={['More suppression from abroad','Less suppression from abroad','No noticeable difference','I have not compared / Not applicable']}/>
      <div className='field'><label>In your own words, what should people understand about platforms and political cartooning in Africa?</label><div className='quote'>Narrative response field omitted from this public version to discourage sharing real experiences before secure intake is approved.</div></div>
      <Choice title='Would you like to contribute a cartoon to this research? (Expression of interest only; not publication consent)' options={['Yes — would like information','Maybe — need more information','No — not at this time']} onAnswer={record('contribution')}/>
      <Choice title='May researchers quote your response? (A separate consent decision would be required for identifiable publication)' options={['Yes, subject to review','No','I would like more information']}/>
      <h3>Four agreed additional questions</h3>
      <Choice title='Do you publish both political and non-political cartoons or illustrations on the same social media account?' options={['Yes','No','Not sure']} onAnswer={record('comparable')}/>
      <Choice title='Did you publish political cartoons on X, Facebook or Instagram during January–December 2025?' options={['Yes','No','Not sure']} onAnswer={record('activity')}/>
      <Choice title='If invited to further research, what information might you be able to provide? (Select all that apply)' options={['Platform analytics or performance data','Examples of political and non-political posts','Moderation notifications or appeal records','Examples of affected cartoons','An interview about my experiences','Not sure / would like more information']} multiple onAnswer={record('evidence')}/>
      <Choice title='Have you discovered or suspected your artwork was used to train an AI system without your knowledge or permission?' options={['Yes','No','Not sure','I am unfamiliar with AI training datasets']} onAnswer={record('ai')}/>
      <div className='actions'>
        <button onClick={onBack}>Back</button>
        <button className='primary' onClick={() => onNext({ ...answers, moderation: answers.moderation || [moderation] })}>Continue to Stage 2</button>
      </div>
    </>
  );
}

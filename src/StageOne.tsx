import { useState } from 'react';
import ConsentPage from './participant/ConsentPage';
import StageOneQuestions from './participant/StageOneQuestions';

type Props = { onNext: (answers: Record<string,string[]>) => void };

export default function StageOne({ onNext }: Props) {
  const [page, setPage] = useState<'information' | 'questions'>('information');
  return <section className='panel stage-one-survey'>
    <div className='eyebrow'>PUBLIC PARTICIPANT JOURNEY · FICTIONAL WALKTHROUGH</div>
    <h2>Stage 1 — anonymous-first survey design</h2>
    <div className='quote'><strong>Do not enter personal or real research information.</strong> This is a local walkthrough of question wording and branching. Nothing entered here is submitted to the research team or used in screening. The example screening record is entirely fictional.</div>
    {page === 'information' && <ConsentPage onContinue={() => setPage('questions')} />}
    {page === 'questions' && <StageOneQuestions onBack={() => setPage('information')} onNext={onNext} />}
  </section>;
}

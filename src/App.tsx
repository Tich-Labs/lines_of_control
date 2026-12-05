import { useEffect, useState } from 'react';
import StageOne from './StageOne';
import StageTwo from './participant/StageTwo';
import CompletionPage from './participant/CompletionPage';
import OverviewPage from './researcher/OverviewPage';
import SurveyScreeningPage from './researcher/SurveyScreeningPage';
import Stage3Page from './researcher/Stage3Page';
import CasesPage from './researcher/CasesPage';
import EvidenceTrackerPage from './researcher/EvidenceTrackerPage';
import ExportsPage from './researcher/ExportsPage';
import { Person, Case } from './researcher/screening';
import {
  LayoutDashboard,
  Users,
  FolderSearch,
  ClipboardList,
  FileDown,
  ShieldAlert,
} from 'lucide-react';

const seed: Person[] = [
  {
    id: 'LOC-001',
    artist: 'Coded profile 01',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: No · Self-censorship: Sometimes · Cartoon contribution: Maybe',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-002',
    artist: 'Coded profile 02',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: Not sure · Self-censorship: Never · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-003',
    artist: 'Coded profile 03',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Often · Moderation experience: Not sure · Self-censorship: Rarely · Cartoon contribution: Maybe',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-004',
    artist: 'Coded profile 04',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Often · Moderation experience: No · Self-censorship: Never · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-005',
    artist: 'Coded profile 05',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Often · Moderation experience: No · Self-censorship: Sometimes · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-006',
    artist: 'Coded profile 06',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: No · Self-censorship: Sometimes · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-007',
    artist: 'Coded profile 07',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Never · Moderation experience: No · Self-censorship: Never · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-008',
    artist: 'Coded profile 08',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Sometimes · Moderation experience: No · Self-censorship: Rarely · Cartoon contribution: No',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-009',
    artist: 'Coded profile 09',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Sometimes · Moderation experience: Yes · Self-censorship: Rarely · Cartoon contribution: Maybe',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-010',
    artist: 'Coded profile 10',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: Not sure · Self-censorship: Never · Cartoon contribution: Maybe',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-011',
    artist: 'Coded profile 11',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: No · Self-censorship: Never · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-012',
    artist: 'Coded profile 12',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Sometimes · Moderation experience: Yes · Self-censorship: Sometimes · Cartoon contribution: Yes',
    status: 'Unreviewed',
    notes: ''
  },
  {
    id: 'LOC-013',
    artist: 'Coded profile 13',
    country: 'Withheld',
    platform: 'Withheld',
    experience: 'Reported reach reduction: Rarely · Moderation experience: No · Self-censorship: Often · Cartoon contribution: Maybe',
    status: 'Unreviewed',
    notes: ''
  }
];
const initialCases: Case[] = [];
const menu = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'stage1', label: 'Participant · Stage 1', icon: ClipboardList },
  { id: 'stage2', label: 'Participant · Stage 2', icon: ClipboardList },
  { id: 'participants', label: 'Survey screening', icon: Users },
  { id: 'stage3', label: 'Stage 3 · In-depth research', icon: FolderSearch },
  { id: 'cases', label: 'Investigation cases', icon: FolderSearch },
  { id: 'tasks', label: 'Evidence & follow-ups', icon: ClipboardList },
  { id: 'exports', label: 'Reports & exports', icon: FileDown },
];
function App() {
  const [tab, setTab] = useState('dashboard');
  const [participantAnswers,setParticipantAnswers]=useState<Record<string,string[]>>({});
  const [referenceCode,setReferenceCode]=useState('');
  const [people, setPeople] = useState<Person[]>(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('loc-survey-calibrated-v2-people') || 'null') || seed
      );
    } catch {
      return seed;
    }
  });
  const [cases, setCases] = useState<Case[]>(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('loc-survey-calibrated-v2-cases') || 'null') ||
        initialCases
      );
    } catch {
      return initialCases;    }
  });
  const [selected, setSelected] = useState('LOC-001');
  const [query, setQuery] = useState('');
  const [newCase, setNewCase] = useState(false);
  const [profileView, setProfileView] = useState<'survey' | 'screening' | 'cases'>('survey');
  const [caseTitle, setCaseTitle] = useState('');
  const [caseEvidence, setCaseEvidence] = useState('');
  useEffect(
    () => localStorage.setItem('loc-survey-calibrated-v2-people', JSON.stringify(people)),
    [people]
  );
  useEffect(
    () => localStorage.setItem('loc-survey-calibrated-v2-cases', JSON.stringify(cases)),
    [cases]
  );
  const active = people.find(p => p.id === selected) || people[0];
  const changePerson = (patch: Partial<Person>) =>
    setPeople(prev =>
      prev.map(p => (p.id === selected ? { ...p, ...patch } : p))
    );
  const makeCase = () => {
    if (!caseTitle.trim()) return;
    setCases(prev => [
      ...prev,
      {
        id: 'CASE-' + String(prev.length + 1).padStart(3, '0'),
        participant: selected,
        title: caseTitle.trim(),
        status: 'New',
        evidence: caseEvidence.trim(),
        owner: 'Unassigned',
      },
    ]);
    setNewCase(false);
    setCaseTitle('');
    setCaseEvidence('');
    setTab('cases');
  };
  const exportCSV = () => {
    const rows = [
      [
        'case_id',
        'participant_code',
        'title',
        'status',
        'evidence_requested',
        'owner',
      ],
      ...cases.map(c => [
        c.id,
        c.participant,
        c.title,
        c.status,
        c.evidence,
        c.owner,
      ]),
    ];
    const csv = rows
      .map(r =>
        r.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(',')
      )
      .join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'lines-of-control-synthetic-cases.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brandmark">LC</span>
          <div>
            <strong>Lines of Control</strong>
            <small>Research workspace</small>
          </div>
        </div>
        <div className="navlabel">WORKSPACE</div>
        <nav>
          {menu.map(m => (
            <button
              key={m.id}
              className={'nav ' + (tab === m.id ? 'active' : '')}
              onClick={() => setTab(m.id)}
            >
              <m.icon size={18} />
              {m.label}
            </button>
          ))}
        </nav>
        <div className="sidefoot">
          <ShieldAlert size={18} />
          <span>
            Local build
            <br />
            <small>Survey-calibrated synthetic data · Not a secure research repository</small>
          </span>
        </div>
      </aside>
      <main>
        <header>
          <div>
            <div className="eyebrow">RESEARCH OPERATIONS</div>
            <h1>{menu.find(m => m.id === tab)?.label}</h1>
          </div>
          
        </header>
        <div className="notice">
          <ShieldAlert size={18} />
          <div>
            <strong>No real participant data.</strong>{' '}
            The 13 coded profiles preserve survey-wide answer frequencies, but responses have been reshuffled across profiles to prevent identifying individual respondents. Stored only in this browser. This is
            not an authenticated or production-secure portal. Do not enter
            names, emails, evidence, or confidential research information.
          </div>
        </div>
        {tab === 'stage1' && <StageOne onNext={a=>{setParticipantAnswers(a);setTab('stage2')}}/>}
        {tab === 'stage2' && <StageTwo answers={participantAnswers} onBack={()=>setTab('stage1')} onComplete={record=>{setReferenceCode(record.id);setSelected(record.id);setPeople(prev=>[...prev,{id:record.id,artist:'New fictional submission',country:'Not supplied',platform:'Not supplied',experience:record.experience,status:'Unreviewed',notes:'',screening:record.screening,stage2:record.stage2}]);setTab('completion')}}/>}
        {tab === 'completion' && <CompletionPage code={referenceCode} onResearcher={()=>{setProfileView('screening');setTab('participants')}}/>}
        {tab === 'dashboard' && (
          <OverviewPage
            people={people}
            cases={cases}
            onStartScreening={() => setTab('participants')}
            onOpenQueue={() => { setTab('participants'); setProfileView('survey'); }}
          />
        )}
        {tab === 'participants' && (
          <SurveyScreeningPage
            people={people}
            cases={cases}
            query={query}
            setQuery={setQuery}
            selected={selected}
            setSelected={setSelected}
            active={active}
            profileView={profileView}
            setProfileView={setProfileView}
            newCase={newCase}
            setNewCase={setNewCase}
            caseTitle={caseTitle}
            setCaseTitle={setCaseTitle}
            caseEvidence={caseEvidence}
            setCaseEvidence={setCaseEvidence}
            changePerson={changePerson}
            makeCase={makeCase}
            setTab={setTab}
          />
        )}
        {tab === 'stage3' && <Stage3Page people={people} setTab={setTab} setSelected={setSelected} setProfileView={setProfileView} />}
        {tab === 'cases' && <CasesPage cases={cases} setCases={setCases} setTab={setTab} />}
        {tab === 'tasks' && <EvidenceTrackerPage cases={cases} setCases={setCases} />}
        {tab === 'exports' && <ExportsPage onExport={exportCSV} />}
        <footer>
          Lines of Control · Synthetic workflow · PRD v0.7 · Stage 1 → adaptive Stage 2 → optional contact → researcher-led Stage 3
        </footer>
      </main>
    </div>
  );
}
export default App;

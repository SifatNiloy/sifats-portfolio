import React, { CSSProperties, useEffect, useState } from 'react';
import './StageCanvas.css';

/**
 * "From a rough sketch to an intelligent system": one drawing per build stage.
 * 01 is a hand sketch, 02-04 are small working simulations of the same exam platform.
 * Every scene is an SVG on a 640 x 420 board, so it scales cleanly at any width.
 */

const INK = '#1e293b';
const MUTED = '#64748b';
const LINE = '#cbd5e1';
const BLUE = '#2563eb';
const GREEN = '#059669';
const RED = '#dc2626';
const AMBER = '#d97706';

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Alternates between two modes on a timer until the visitor picks one. */
function useAlternating(interval: number) {
  const [mode, setMode] = useState<0 | 1>(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual || reducedMotion()) return;
    const id = window.setTimeout(() => setMode((m) => (m === 0 ? 1 : 0)), interval);
    return () => window.clearTimeout(id);
  }, [mode, manual, interval]);

  const pick = (m: 0 | 1) => {
    setManual(true);
    setMode(m);
  };
  return [mode, pick] as const;
}

const Toggle: React.FC<{ options: [string, string]; value: 0 | 1; onChange: (v: 0 | 1) => void }> = ({
  options,
  value,
  onChange,
}) => (
  <div className="inline-flex rounded-lg bg-paper-cream p-0.5">
    {options.map((label, i) => (
      <button
        key={label}
        type="button"
        aria-pressed={value === i}
        onClick={() => onChange(i as 0 | 1)}
        className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
          value === i ? 'bg-white text-ink shadow-soft' : 'text-ink-light hover:text-ink'
        }`}
      >
        {label}
      </button>
    ))}
  </div>
);

const Board: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <svg viewBox="0 0 640 420" className="stage-board block h-auto w-full" role="img" aria-label={label}>
    {children}
  </svg>
);

const Note: React.FC<{ x: number; y: number; at: number; color?: string; children: React.ReactNode }> = ({
  x,
  y,
  at,
  color = BLUE,
  children,
}) => (
  <text x={x} y={y} fill={color} fontSize="21" textAnchor="middle" className="sc-fade font-handwriting" style={delay(at)}>
    {children}
  </text>
);

/* ------------------------------------------------------------------ 01 Sketch */

/** A rectangle drawn twice with a slight wobble, like a pen on paper. */
const sketchBox = (x: number, y: number, w: number, h: number) =>
  `M${x + 3} ${y + 1} Q${x + w / 2} ${y - 3} ${x + w - 1} ${y + 2} Q${x + w + 3} ${y + h / 2} ${x + w} ${y + h - 2} ` +
  `Q${x + w / 2} ${y + h + 3} ${x + 1} ${y + h} Q${x - 3} ${y + h / 2} ${x + 2} ${y - 2} ` +
  `M${x - 1} ${y + 4} Q${x + w / 2} ${y + 2} ${x + w + 3} ${y - 1}`;

const ENTITIES = [
  { name: 'Student', x: 34, y: 48, fields: ['id', 'name', 'email'], fill: '#fef3c7' },
  { name: 'Attempt', x: 250, y: 150, fields: ['studentId', 'examId', 'score'], fill: '#dbeafe' },
  { name: 'Exam', x: 466, y: 48, fields: ['id', 'title', 'durationMin'], fill: '#d1fae5' },
  { name: 'Question', x: 466, y: 262, fields: ['examId', 'prompt', 'answer'], fill: '#ffe4e6' },
];

const RELATIONS = [
  { d: 'M176 110 C225 105 215 190 248 198', label: '1 : many', lx: 213, ly: 96 },
  { d: 'M464 110 C415 105 425 190 392 198', label: '1 : many', lx: 428, ly: 96 },
  { d: 'M540 174 C552 205 528 230 538 260', label: '1 : many', lx: 578, ly: 222 },
];

const SketchScene: React.FC = () => (
  <Board label="Hand-drawn data model: students make attempts on exams, and each exam has many questions.">
    {RELATIONS.map((r, i) => (
      <g key={r.d}>
        <path d={r.d} pathLength={1} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" className="sc-draw" style={delay(900 + i * 220)} />
        <text x={r.lx} y={r.ly} fontSize="17" fill={MUTED} textAnchor="middle" className="sc-fade font-handwriting" style={delay(1300 + i * 220)}>
          {r.label}
        </text>
      </g>
    ))}
    {ENTITIES.map((e, i) => (
      <g key={e.name}>
        <rect x={e.x + 6} y={e.y + 6} width="130" height="30" fill={e.fill} className="sc-fade" style={delay(500 + i * 160)} />
        <path d={sketchBox(e.x, e.y, 142, 126)} pathLength={1} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" className="sc-draw" style={delay(i * 160)} />
        <path d={`M${e.x + 4} ${e.y + 39} q68 4 135 -1`} pathLength={1} fill="none" stroke={INK} strokeWidth="1.3" className="sc-draw" style={delay(300 + i * 160)} />
        <text x={e.x + 71} y={e.y + 29} fontSize="25" fontWeight="700" fill={INK} textAnchor="middle" className="sc-fade font-handwriting" style={delay(500 + i * 160)}>
          {e.name}
        </text>
        {e.fields.map((f, j) => (
          <text key={f} x={e.x + 20} y={e.y + 63 + j * 24} fontSize="20" fill={INK} className="sc-fade font-handwriting" style={delay(650 + i * 160 + j * 90)}>
            - {f}
          </text>
        ))}
      </g>
    ))}
    <path d="M205 352 C245 338 285 322 304 290" pathLength={1} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" className="sc-draw" style={delay(1900)} />
    <path d="M292 296 L305 288 L307 304" pathLength={1} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" className="sc-draw" style={delay(2300)} />
    <Note x={176} y={380} at={2100}>
      agree on the data before any code
    </Note>
  </Board>
);

/* --------------------------------------------------------------- 02 API gate */

const NODES = [
  { x: 24, label: 'Client', sub: 'web · mobile' },
  { x: 188, label: 'Validate', sub: 'Zod schema' },
  { x: 352, label: 'Handler', sub: 'Express' },
  { x: 516, label: 'Database', sub: 'insert' },
];

const ApiScene: React.FC<{ invalid: boolean }> = ({ invalid }) => {
  const result = invalid ? RED : GREEN;
  const body = invalid
    ? ['{', '  "title": "JS",', '  "durationMin": -5', '}']
    : ['{', '  "title": "JavaScript",', '  "durationMin": 45', '}'];
  const reply = invalid
    ? ['{', '  "error": "ValidationError",', '  "fields": ["title",', '             "durationMin"]', '}']
    : ['{', '  "id": "ex_81f2",', '  "title": "JavaScript",', '  "durationMin": 45', '}'];
  const answeredAt = invalid ? 1100 : 2300;

  return (
    <Board
      label={
        invalid
          ? 'An invalid request is stopped at validation and answered with status 400.'
          : 'A valid request passes validation, reaches the database and is answered with status 201.'
      }
    >
      <text x="24" y="40" fontSize="15" fontWeight="700" fill={INK} className="font-mono">
        <tspan fill={BLUE}>POST</tspan> /api/v1/exams
      </text>

      <line x1="124" y1="106" x2="516" y2="106" stroke={LINE} strokeWidth="2" strokeDasharray="5 6" />

      {NODES.map((n, i) => {
        const reached = !invalid || i < 2;
        const stroke = !reached ? LINE : invalid && i === 1 ? RED : INK;
        return (
          <g key={n.label} opacity={reached ? 1 : 0.45}>
            <rect x={n.x} y="72" width="100" height="68" rx="12" fill="white" stroke={stroke} strokeWidth="1.5" />
            {reached && i > 0 && (
              <rect x={n.x} y="72" width="100" height="68" rx="12" fill="none" stroke={invalid && i === 1 ? RED : GREEN} strokeWidth="3" className="sc-pulse" style={delay(i * 600 - 100)} />
            )}
            <text x={n.x + 50} y="102" fontSize="15" fontWeight="700" fill={INK} textAnchor="middle" className="font-sketch">
              {n.label}
            </text>
            <text x={n.x + 50} y="122" fontSize="11" fill={MUTED} textAnchor="middle" className="font-mono">
              {n.sub}
            </text>
          </g>
        );
      })}

      <circle cx="124" cy="106" r="8" fill={BLUE} className={invalid ? 'sc-packet-rejected' : 'sc-packet'} />

      <g>
        <text x="24" y="182" fontSize="11" letterSpacing="1.5" fill={MUTED} className="font-mono">
          REQUEST BODY
        </text>
        <rect x="24" y="194" width="286" height="164" rx="12" fill="#f8fafc" stroke="#e2e8f0" />
        {body.map((line, i) => (
          <text key={line} x="42" y={224 + i * 24} fontSize="14" fill={invalid && (i === 1 || i === 2) ? RED : INK} xmlSpace="preserve" className="sc-fade font-mono" style={delay(i * 70)}>
            {line}
          </text>
        ))}
      </g>

      <g className="sc-rise" style={delay(answeredAt)}>
        <text x="330" y="182" fontSize="11" letterSpacing="1.5" fill={MUTED} className="font-mono">
          RESPONSE
        </text>
        <rect x="330" y="194" width="286" height="164" rx="12" fill={invalid ? '#fef2f2' : '#ecfdf5'} stroke={result} strokeOpacity="0.35" />
        <rect x="506" y="204" width="98" height="24" rx="12" fill={result} />
        <text x="555" y="220" fontSize="12" fontWeight="700" fill="white" textAnchor="middle" className="font-mono">
          {invalid ? '400' : '201 Created'}
        </text>
        {reply.map((line, i) => (
          <text key={line} x="348" y={236 + i * 24} fontSize="13.5" fill={INK} xmlSpace="preserve" className="font-mono">
            {line}
          </text>
        ))}
      </g>

      <Note x={320} y={398} at={answeredAt + 300} color={result}>
        {invalid ? 'bad input never reaches the database' : 'typed from the request all the way to the row'}
      </Note>
    </Board>
  );
};

/* ------------------------------------------------------------------ 03 Index */

const COLS = 16;
const ROWS = 6;
const MATCHES = [21, 54, 78];

const DataScene: React.FC<{ indexed: boolean }> = ({ indexed }) => (
  <Board
    label={
      indexed
        ? 'With an index, the database follows the tree straight to the three matching rows.'
        : 'Without an index, the database reads every row to find three matches.'
    }
  >
    <text x="320" y="36" fontSize="14" fill={INK} textAnchor="middle" className="font-mono">
      <tspan fill={BLUE} fontWeight="700">SELECT</tspan> * <tspan fill={BLUE} fontWeight="700">FROM</tspan> attempts{' '}
      <tspan fill={BLUE} fontWeight="700">WHERE</tspan> exam_id = $1;
    </text>

    {/* B-tree */}
    <g opacity={indexed ? 1 : 0.25}>
      {[
        'M320 82 L180 118',
        'M320 82 L320 118',
        'M320 82 L460 118',
        'M460 142 L400 168',
        'M460 142 L520 168',
      ].map((d) => (
        <path key={d} d={d} stroke={LINE} strokeWidth="1.5" fill="none" />
      ))}
      {indexed &&
        ['M320 82 L460 118', 'M460 142 L400 168'].map((d, i) => (
          <path key={d} d={d} pathLength={1} stroke={BLUE} strokeWidth="2.5" fill="none" className="sc-draw" style={delay(250 + i * 350)} />
        ))}
      {[
        { x: 290, y: 58, hit: true },
        { x: 150, y: 118, hit: false },
        { x: 290, y: 118, hit: false },
        { x: 430, y: 118, hit: true },
        { x: 370, y: 168, hit: true },
        { x: 490, y: 168, hit: false },
      ].map((n) => (
        <g key={`${n.x}-${n.y}`}>
          <rect x={n.x} y={n.y} width="60" height="24" rx="6" fill="white" stroke={indexed && n.hit ? BLUE : LINE} strokeWidth="1.5" />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={n.x + 9 + k * 16} y={n.y + 8} width="10" height="8" rx="2" fill={indexed && n.hit ? '#bfdbfe' : '#e2e8f0'} />
          ))}
        </g>
      ))}
      <text x="140" y="75" fontSize="18" fill={MUTED} textAnchor="middle" className="font-handwriting">
        index on exam_id
      </text>
    </g>

    {/* Table rows */}
    {Array.from({ length: COLS * ROWS }, (_, i) => {
      const x = 48 + (i % COLS) * 34.2;
      const y = 214 + Math.floor(i / COLS) * 23;
      const match = MATCHES.includes(i);
      const order = MATCHES.indexOf(i);
      return (
        <g key={i}>
          <rect x={x} y={y} width="28" height="16" rx="4" fill="#e2e8f0" />
          {!indexed && !match && <rect x={x} y={y} width="28" height="16" rx="4" fill="#fcd34d" className="sc-fade" style={delay(150 + i * 22)} />}
          {match && (
            <rect x={x} y={y} width="28" height="16" rx="4" fill={GREEN} className="sc-pop" style={delay(indexed ? 950 + order * 150 : 150 + i * 22)} />
          )}
        </g>
      );
    })}

    <g className="sc-rise" style={delay(indexed ? 1450 : 2350)}>
      <rect x="190" y="360" width="260" height="30" rx="15" fill={indexed ? '#ecfdf5' : '#fffbeb'} stroke={indexed ? GREEN : AMBER} strokeOpacity="0.4" />
      <text x="320" y="380" fontSize="13" fontWeight="700" fill={indexed ? GREEN : AMBER} textAnchor="middle" className="font-mono">
        {indexed ? 'Index Scan · 3 rows read' : 'Seq Scan · 96 rows read'}
      </text>
    </g>
    <text x="320" y="412" fontSize="11" fill={MUTED} textAnchor="middle" className="font-mono">
      illustrative 96-row table
    </text>
  </Board>
);

/* -------------------------------------------------------------------- 04 RAG */

const CHUNKS: [number, number][] = [
  [52, 112], [96, 168], [70, 250], [120, 300], [58, 332], [150, 96], [168, 226], [205, 322], [232, 90],
  [278, 292], [290, 128], [112, 214], [250, 342], [46, 190], [196, 140], [300, 220], [140, 346], [82, 80],
];
const QUERY: [number, number] = [214, 214];
const NEAREST: [number, number][] = [
  [188, 188],
  [258, 196],
  [226, 262],
];

const ANSWERS = [
  {
    question: 'How is the exam timed?',
    lines: ['Each exam has a fixed duration', 'in minutes [1]. The timer starts', 'with the attempt [2] and submits', 'automatically at zero [3].'],
  },
  {
    question: 'Can I retake it?',
    lines: ['Yes. A retake creates a new', 'attempt [1], earlier scores are', 'kept [2] and the exam owner', 'sets the retake limit [3].'],
  },
];

const RagScene: React.FC<{ index: 0 | 1 }> = ({ index }) => {
  const { question, lines } = ANSWERS[index];
  return (
    <Board label={`Retrieval augmented generation: the question "${question}" retrieves the three closest document chunks, which ground the answer.`}>
      <text x="24" y="36" fontSize="11" letterSpacing="1.5" fill={MUTED} className="font-mono">
        VECTOR SPACE · YOUR DOCUMENTS
      </text>
      <rect x="24" y="54" width="306" height="320" rx="16" fill="#f8fafc" stroke="#e2e8f0" />

      {CHUNKS.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#cbd5e1" className="sc-pop" style={delay(i * 35)} />
      ))}

      <circle cx={QUERY[0]} cy={QUERY[1]} r="62" fill={BLUE} fillOpacity="0.06" stroke={BLUE} strokeDasharray="4 5" className="sc-ring" style={delay(900)} />
      {NEAREST.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <line x1={QUERY[0]} y1={QUERY[1]} x2={x} y2={y} pathLength={1} stroke={BLUE} strokeWidth="1.5" className="sc-draw" style={delay(1200 + i * 150)} />
          <circle cx={x} cy={y} r="11" fill={GREEN} className="sc-pop" style={delay(1500 + i * 150)} />
          <text x={x} y={y + 4} fontSize="11" fontWeight="700" fill="white" textAnchor="middle" className="sc-fade font-mono" style={delay(1600 + i * 150)}>
            {i + 1}
          </text>
        </g>
      ))}
      <circle cx={QUERY[0]} cy={QUERY[1]} r="9" fill={BLUE} stroke="white" strokeWidth="3" className="sc-pop" style={delay(700)} />
      <text x={QUERY[0]} y={QUERY[1] - 72} fontSize="18" fill={BLUE} textAnchor="middle" className="sc-fade font-handwriting" style={delay(800)}>
        question
      </text>

      <g className="sc-rise" style={delay(200)}>
        <rect x="388" y="54" width="228" height="50" rx="14" fill={INK} />
        <text x="502" y="84" fontSize="13.5" fill="white" textAnchor="middle" className="font-sans">
          {question}
        </text>
      </g>

      <path d="M336 214 L378 214 M370 207 L379 214 L370 221" pathLength={1} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" className="sc-draw" style={delay(2000)} />

      <g className="sc-rise" style={delay(2150)}>
        <rect x="388" y="130" width="228" height="190" rx="14" fill="white" stroke="#e2e8f0" />
        <circle cx="408" cy="154" r="5" fill={GREEN} />
        <text x="420" y="158" fontSize="11" letterSpacing="1.5" fill={MUTED} className="font-mono">
          LLM ANSWER
        </text>
        {lines.map((line, i) => (
          <text key={line} x="404" y={190 + i * 25} fontSize="13" fill={INK} className="sc-type font-sans" style={delay(2400 + i * 450)}>
            {line}
          </text>
        ))}
        <text x="404" y="303" fontSize="11" fill={GREEN} fontWeight="700" className="sc-fade font-mono" style={delay(4300)}>
          ✓ grounded in 3 sources
        </text>
      </g>

      <Note x={502} y={356} at={4500}>
        retrieve first, then generate
      </Note>
    </Board>
  );
};

/* ------------------------------------------------------------------- Canvas */

const ApiStage: React.FC = () => {
  const [mode, setMode] = useAlternating(5500);
  return (
    <>
      <ApiScene key={mode} invalid={mode === 1} />
      <Controls hint="Try both requests">
        <Toggle options={['Valid request', 'Invalid request']} value={mode} onChange={setMode} />
      </Controls>
    </>
  );
};

const DataStage: React.FC = () => {
  const [mode, setMode] = useAlternating(5500);
  return (
    <>
      <DataScene key={mode} indexed={mode === 1} />
      <Controls hint="Compare the query plans">
        <Toggle options={['No index', 'With index']} value={mode} onChange={setMode} />
      </Controls>
    </>
  );
};

const RagStage: React.FC = () => {
  const [mode, setMode] = useAlternating(8500);
  return (
    <>
      <RagScene key={mode} index={mode} />
      <Controls hint="Ask a question">
        <Toggle options={['Timing', 'Retakes']} value={mode} onChange={setMode} />
      </Controls>
    </>
  );
};

const Controls: React.FC<{ hint: string; children?: React.ReactNode }> = ({ hint, children }) => (
  <div className="flex min-h-[3.5rem] items-center justify-between gap-4 border-t border-ink/5 px-5 py-3">
    <span className="font-handwriting text-xl text-ink-light">{hint}</span>
    {children}
  </div>
);

const TABS = ['Sketch', 'API', 'Data', 'AI'];

interface StageCanvasProps {
  stage: number;
  onStageChange: (stage: number) => void;
}

export const StageCanvas: React.FC<StageCanvasProps> = ({ stage, onStageChange }) => (
  <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-float">
    <div className="grid grid-cols-4 gap-2 px-5 pt-2.5">
      {TABS.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={stage === i}
          onClick={() => onStageChange(i)}
          className="group py-1.5 text-left"
        >
          <span className="block h-1 overflow-hidden rounded-full bg-ink/10">
            <span
              className={`block h-full origin-left rounded-full bg-blueprint transition-transform duration-500 ${
                i <= stage ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </span>
          <span
            className={`mt-2 block text-xs font-semibold transition-colors ${
              stage === i ? 'text-ink' : 'text-ink-light group-hover:text-ink'
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </div>

    <div key={stage} className="animate-fade-in">
      {stage === 0 && (
        <>
          <SketchScene />
          <Controls hint="Where every system starts" />
        </>
      )}
      {stage === 1 && <ApiStage />}
      {stage === 2 && <DataStage />}
      {stage === 3 && <RagStage />}
    </div>
  </div>
);

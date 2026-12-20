'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Atom, Binary, Code2, Cpu, Github, Globe2, Leaf, Linkedin,
  Mail, Network, Orbit, Scale, Sparkles, Terminal, Workflow, X,
} from 'lucide-react';

type SceneKind = 'code' | 'chip' | 'workshop' | 'linux' | 'ethics' | 'math' | 'quantum' | 'earth';
type Subject = {
  number: string;
  name: string;
  code: string;
  credits: string;
  eyebrow: string;
  headline: string;
  description: string;
  topics: string[];
  scene: SceneKind;
  tone: string;
  options?: string[];
  note?: string;
};

const QuantumScene = dynamic(() => import('../components/QuantumScene'), {
  ssr: false,
  loading: () => <div className="scene-loading">INITIALISING QUANTUM FIELD…</div>,
});

const subjects: Subject[] = [
  {
    number: '01', name: 'Fundamentals of Programming (FOP)', code: '26CS01TP0101', credits: '05',
    eyebrow: 'THE LANGUAGE OF INSTRUCTIONS', headline: 'Think in logic.\nBuild with code.',
    description: 'The first layer of computer science: taking a problem, breaking it into steps and expressing those steps as a program.',
    topics: ['C programming foundations', 'C++ fundamentals', 'Variables & data types', 'Conditions & loops', 'Functions & recursion', 'Arrays, strings & structures', 'Algorithms & flowcharts'],
    scene: 'code', tone: 'violet',
  },
  {
    number: '02', name: 'Computer Architecture and Organization (CAO)', code: '26EE01TH0107', credits: '03',
    eyebrow: 'UNDER THE SURFACE', headline: 'Beyond software.\nUnderstand the machine.',
    description: 'A view inside the computer: how information is represented, instructions are processed and memory is organised.',
    topics: ['Number systems', 'Data representation', 'IEEE 754 floating point', 'MIPS fundamentals', 'Memory hierarchy', 'Paging & page faults', 'Segmentation'],
    scene: 'chip', tone: 'cyan',
  },
  {
    number: '03', name: 'Computer Workshop-I / Cloud ERP-I Lab (elective)', code: '26CS01PR0102', credits: '01',
    eyebrow: 'FROM MARKUP TO INTERFACE', headline: 'From command line\nto digital experience.',
    description: 'A practical workshop space connecting the building blocks of web pages with a digital workstation and cloud-oriented workflows.',
    topics: ['HTML document structure', 'Elements, tags & attributes', 'CSS foundations', 'Typography, colour & layout', 'Browser-based pages', 'Cloud ERP-I lab pathway'],
    scene: 'workshop', tone: 'gold',
    note: 'The course title includes an elective pathway. The visual presents the listed workshop / Cloud ERP-I lab combination without assuming which elective track was selected.',
  },
  {
    number: '04', name: 'Fundamentals of Linux OS Lab', code: '26CS01PR0103', credits: '01',
    eyebrow: 'CLOSER TO THE SYSTEM', headline: 'Control the system.\nUnderstand the environment.',
    description: 'Learning to work through a terminal, navigate a filesystem and understand the basic operations that make a Linux environment usable.',
    topics: ['Terminal & shell basics', 'Directory navigation', 'File and folder operations', 'Working with commands', 'Permissions fundamentals', 'Linux environment concepts'],
    scene: 'linux', tone: 'green',
  },
  {
    number: '05', name: 'Cyber Laws & Ethics in AI / Integrated Business Process in Cloud ERP-I', code: '26CS01TH0104', credits: '02',
    eyebrow: 'THE HUMAN SIDE OF TECHNOLOGY', headline: 'Technology needs\nresponsibility.',
    description: 'A course pathway at the intersection of digital responsibility and the processes that govern technology-enabled organisations.',
    topics: ['Digital responsibility', 'Cyber law foundations', 'Intellectual property', 'Copyright & plagiarism', 'AI ethics', 'Integrated business process concepts'],
    scene: 'ethics', tone: 'gold',
    options: ['Cyber Laws & Ethics in AI', 'Integrated Business Process in Cloud ERP-I'],
    note: 'The curriculum lists two alternatives for this course code. Both are displayed as pathway options; the selected option has not been assumed.',
  },
  {
    number: '06', name: 'Discrete Mathematics / Calculus & Linear Algebra', code: '26HS03TH0102', credits: '03',
    eyebrow: 'THE STRUCTURE OF REASONING', headline: 'Mathematics is the\nlanguage of computation.',
    description: 'Mathematical foundations for describing patterns, relationships, change, space and the structures used in computing.',
    topics: ['Logic & mathematical reasoning', 'Sets, relations & functions', 'Combinatorics', 'Modular arithmetic', 'Graphs & trees', 'Calculus foundations', 'Linear algebra foundations'],
    scene: 'math', tone: 'violet',
    options: ['Discrete Mathematics', 'Calculus & Linear Algebra'],
    note: 'The curriculum lists alternative mathematics pathways. The selected option has not been assumed.',
  },
  {
    number: '07', name: 'Introduction to Quantum Computing', code: '26HS05TP0101', credits: '04',
    eyebrow: 'THE QUANTUM FRONTIER', headline: 'Beyond classical\ncomputation.',
    description: 'An introduction to a different computational paradigm—where states, measurement, gates and algorithms are described through quantum mechanics.',
    topics: ['Qubits & superposition', 'Measurement', 'Dirac notation', 'Bloch sphere', 'Quantum gates & circuits', 'Deutsch algorithm'],
    scene: 'quantum', tone: 'violet',
    note: 'A learning journey and academic foundation—not a claim of quantum research or professional expertise.',
  },
  {
    number: '08', name: 'Environmental Science', code: '26HS01TP0102', credits: '02',
    eyebrow: 'THE LARGER SYSTEM', headline: 'Understand the world\nwe compute within.',
    description: 'Stepping back from machines and models to consider the natural environment and the systems that support life.',
    topics: ['Environmental systems', 'Ecology & interdependence', 'Natural resources', 'Human impact', 'Sustainability foundations'],
    scene: 'earth', tone: 'green',
    note: 'An introductory course entry. Replace the starter topic map with the exact lecture topics from your Environmental Science materials as you cover them.',
  },
];

const skillDetails = [
  { name: 'C Programming', group: 'PROGRAMMING', course: 'Fundamentals of Programming', detail: 'Procedural programming foundations: expressing logic through statements, conditions, loops and reusable functions.', tags: ['Syntax', 'Control flow', 'Functions', 'Arrays', 'Structures'] },
  { name: 'C++ Fundamentals', group: 'PROGRAMMING', course: 'Fundamentals of Programming', detail: 'C++ as a programming foundation, including core syntax and introductory object-oriented ideas.', tags: ['C++ syntax', 'Functions', 'Classes & objects', 'OOP foundations'] },
  { name: 'HTML', group: 'WEB FOUNDATIONS', course: 'Computer Workshop-I / Cloud ERP-I Lab', detail: 'Structuring web content with semantic document elements and common page components.', tags: ['Document structure', 'Elements', 'Links', 'Images', 'Tables', 'Forms'] },
  { name: 'CSS', group: 'WEB FOUNDATIONS', course: 'Computer Workshop-I / Cloud ERP-I Lab', detail: 'Styling page structure with selectors, properties, typography, colour and layout foundations.', tags: ['Selectors', 'Typography', 'Colour', 'Spacing', 'Layout'] },
  { name: 'Linux', group: 'SYSTEMS', course: 'Fundamentals of Linux OS Lab', detail: 'Command-line and operating-system lab foundations for navigating and working with a Linux environment.', tags: ['Terminal', 'Filesystem', 'Commands', 'File operations', 'Permissions'] },
  { name: 'Computer Architecture', group: 'SYSTEMS', course: 'Computer Architecture and Organization', detail: 'Understanding how data is represented and how processors, memory and instructions fit together.', tags: ['Number systems', 'IEEE 754', 'MIPS', 'Memory', 'Paging'] },
  { name: 'Discrete Mathematics', group: 'MATHEMATICS', course: 'Discrete Mathematics / Calculus & Linear Algebra', detail: 'Mathematical reasoning and discrete structures used to describe computational problems.', tags: ['Logic', 'Sets', 'Relations', 'Combinatorics', 'Graphs'] },
  { name: 'Calculus & Linear Algebra', group: 'MATHEMATICS', course: 'Discrete Mathematics / Calculus & Linear Algebra', detail: 'A listed mathematics pathway in the Semester 1 curriculum. Topic depth is shown as foundational.', tags: ['Functions', 'Change', 'Vectors', 'Matrices', 'Linear systems'] },
  { name: 'Quantum Computing', group: 'QUANTUM', course: 'Introduction to Quantum Computing', detail: 'Academic introduction to quantum information and computation concepts.', tags: ['Qubits', 'Superposition', 'Measurement', 'Quantum gates', 'Bloch sphere'] },
  { name: 'Cyber Laws & AI Ethics', group: 'RESPONSIBLE TECHNOLOGY', course: 'Cyber Laws & Ethics in AI / Integrated Business Process in Cloud ERP-I', detail: 'A listed course pathway covering digital law and responsible technology; the selected alternative is not assumed.', tags: ['Cyber law', 'IP', 'Copyright', 'Plagiarism', 'AI ethics'] },
  { name: 'Environmental Science', group: 'ENVIRONMENT', course: 'Environmental Science', detail: 'An introduction to environmental systems, interdependence and sustainability.', tags: ['Ecology', 'Resources', 'Human impact', 'Sustainability'] },
  { name: 'Cloud ERP-I', group: 'CURRICULUM OPTION', course: 'Computer Workshop-I / Cloud ERP-I Lab (elective)', detail: 'A pathway explicitly listed in the Semester 1 curriculum. This portfolio identifies it as an option and does not assume that this alternative was selected.', tags: ['Cloud ERP-I', 'Business workflows', 'Enterprise systems'] },
];

function IntroOverlay() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className={`intro-screen ${visible ? 'intro-active' : 'intro-done'}`} aria-hidden={!visible}>
      <div className="intro-grid" />
      <div className="intro-atom" aria-hidden="true"><i /><i /><i /><b /></div>
      <div className="intro-brand">Q<span>/</span>01</div>
      <div className="intro-name">ARNAV DHANDE</div>
      <div className="intro-track"><i /></div>
      <small>INITIALISING THE INTELLIGENCE UNIVERSE</small>
    </div>
  );
}

function InterfaceEffects() {
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: -160, y: -160 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => setPointer({ x: event.clientX, y: event.clientY });
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); };
  }, []);
  return <>
    <IntroOverlay />
    <div className="reading-progress" style={{ transform: `scaleX(${progress})` }} />
    <div className="cursor-aura" style={{ left: pointer.x, top: pointer.y }} />
  </>;
}

function CodeVisual() {
  return <div className="visual-stage visual-code">
    <div className="visual-coordinate">LOGIC / EXECUTION / 001</div>
    <div className="code-window">
      <div className="window-bar"><span /><span /><span /><b>main.c — algorithm.c</b></div>
      <div className="code-lines">
        <div><i>01</i><b className="syntax-purple">#include</b> <em>&lt;stdio.h&gt;</em></div>
        <div><i>02</i><span /></div>
        <div><i>03</i><b className="syntax-blue">int</b> main<span className="syntax-gold">(</span><span className="syntax-gold">)</span> {'{'}</div>
        <div><i>04</i><span className="indent"/><b className="syntax-blue">int</b> state = <strong>1</strong>;</div>
        <div><i>05</i><span className="indent"/><b className="syntax-purple">while</b> (state {'<'} <strong>8</strong>) {'{'}</div>
        <div><i>06</i><span className="indent double"/>learn<span className="syntax-gold">(</span>state<span className="syntax-gold">)</span>;</div>
        <div><i>07</i><span className="indent double"/>state<span className="syntax-gold">++</span>;</div>
        <div><i>08</i><span className="indent"/>{'}'}</div>
        <div><i>09</i><b className="syntax-blue">return</b> <strong>0</strong>;</div>
        <div><i>10</i>{'}'}<span className="code-caret" /></div>
      </div>
      <div className="code-status"><span><i /> COMPILED VISUALLY</span><span>LOGIC → OUTPUT</span></div>
    </div>
    <div className="flow-node node-a">INPUT</div><div className="flow-node node-b">PROCESS</div><div className="flow-node node-c">OUTPUT</div>
    <svg className="flow-lines" viewBox="0 0 520 120" aria-hidden="true"><path d="M55 58 H180 M180 58 H340 M340 58 H465"/><path d="M171 51 L180 58 L171 65 M331 51 L340 58 L331 65 M456 51 L465 58 L456 65"/></svg>
    <div className="visual-caption">01 / THINK IN SEQUENCES</div>
  </div>;
}

function ChipVisual() {
  return <div className="visual-stage visual-chip">
    <div className="chip-orbit orbit-one"/><div className="chip-orbit orbit-two"/>
    <div className="chip-board">
      {Array.from({ length: 12 }, (_, i) => <i key={i} className={`circuit circuit-${i + 1}`} />)}
      <div className="cpu-core"><span>CPU</span><b>CORE</b><small>CONTROL / DATA / ALU</small></div>
      <div className="chip-label label-memory">MEMORY BUS <b>0101 1100</b></div>
      <div className="chip-label label-register">REGISTERS <b>R0 — R7</b></div>
      <div className="chip-label label-clock">CLOCK <b>01.000 GHz</b></div>
    </div>
    <div className="binary-rain">01010110<br/>11001001<br/>00110101<br/>10101010</div>
    <div className="visual-caption">02 / DATA IN MOTION</div>
  </div>;
}

function WorkshopVisual() {
  return <div className="visual-stage visual-workshop">
    <div className="visual-coordinate">WORKSHOP / BROWSER / CLOUD</div>
    <div className="workbench">
      <div className="mini-editor"><div className="mini-bar"><i/><i/><i/><span>index.html</span></div><p><b>&lt;main&gt;</b></p><p>　&lt;h1&gt;<em>hello world</em>&lt;/h1&gt;</p><p>　&lt;p&gt;build ideas.&lt;/p&gt;</p><p><b>&lt;/main&gt;</b></p><div className="editor-cursor"/></div>
      <div className="browser-preview"><div className="browser-bar"><i/><i/><i/><span>localhost / preview</span></div><div className="preview-content"><div className="preview-glow"/><small>YOUR FIRST INTERFACE</small><strong>Ideas<br/><em>take shape.</em></strong><div className="preview-button">EXPLORE <ArrowUpRight size={10}/></div></div></div>
    </div>
    <div className="cloud-nodes"><span>HTML</span><i/><span>CSS</span><i/><span>CLOUD</span></div>
    <div className="visual-caption">03 / STRUCTURE → PRESENTATION</div>
  </div>;
}

function LinuxVisual() {
  return <div className="visual-stage visual-linux">
    <div className="terminal-window"><div className="terminal-head"><div><i/><i/><i/></div><span>arnav@quantum: ~/workspace</span><b>— □ ×</b></div>
      <div className="terminal-body"><p><b>arnav@rbu</b>:<em>~</em>$ whoami</p><p className="terminal-output">arnav</p><p><b>arnav@rbu</b>:<em>~</em>$ <span>pwd</span></p><p className="terminal-output">/home/arnav</p><p><b>arnav@rbu</b>:<em>~</em>$ ls <span>-la</span></p><p className="terminal-output file-list">.config　 Documents　 Projects　 .bashrc</p><p><b>arnav@rbu</b>:<em>~</em>$ <span className="typing-command">chmod +x explore.sh</span><i className="terminal-caret"/></p></div>
      <div className="terminal-foot"><span>USER SPACE / ACTIVE</span><span><i/> SHELL READY</span></div>
    </div>
    <div className="linux-symbol">$_</div>
    <div className="visual-caption">04 / COMMAND THE ENVIRONMENT</div>
  </div>;
}

function EthicsVisual() {
  return <div className="visual-stage visual-ethics">
    <div className="ethics-network">
      {Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${50 + Math.cos(i * Math.PI / 9) * 42}%`, top: `${50 + Math.sin(i * Math.PI / 9) * 42}%`, animationDelay: `${i * -0.15}s` }}/>)}
      <div className="ethics-shield"><Scale size={62} strokeWidth={1}/><span>TRUST<br/>BY DESIGN</span></div>
      <svg viewBox="0 0 520 400" preserveAspectRatio="none"><path d="M50 70 L170 125 L270 55 L430 105 M80 290 L180 225 L270 330 L420 260 M170 125 L180 225 M270 55 L270 330 M430 105 L420 260 M50 70 L80 290"/></svg>
    </div>
    <div className="ethics-tags"><span>PRIVACY</span><span>INTELLECTUAL PROPERTY</span><span>RESPONSIBLE AI</span></div>
    <div className="visual-caption">05 / THE HUMAN CONTEXT</div>
  </div>;
}

function MathVisual() {
  return <div className="visual-stage visual-math">
    <div className="equation equation-a">f(x) = ax² + bx + c</div><div className="equation equation-b">Σ<span>n</span> / n → ∞</div><div className="equation equation-c">A · x = b</div>
    <div className="math-grid"><svg viewBox="0 0 560 420" aria-label="Mathematical function curves"><defs><linearGradient id="curveGrad" x1="0" x2="1"><stop stopColor="#9d82ff"/><stop offset="1" stopColor="#edc47e"/></linearGradient></defs><path className="axis" d="M40 210 H520 M280 25 V390"/><path className="curve curve-one" d="M40 350 Q150 350 280 210 T520 70"/><path className="curve curve-two" d="M40 90 C160 420 390 0 520 330"/><path className="curve curve-three" d="M40 265 Q150 120 280 210 T520 145"/></svg><div className="matrix matrix-a">[ 1　 0　 2 ]<br/>[ 0　 1　 4 ]<br/>[ 3　 2　 1 ]</div><div className="matrix matrix-b">∴<br/>∃ x<br/>∀ n</div></div>
    <div className="visual-caption">06 / PATTERNS BECOME STRUCTURE</div>
  </div>;
}

function EarthVisual() {
  return <div className="visual-stage visual-earth">
    <div className="earth-stars">{Array.from({ length: 42 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 11) % 96 + 2}%`, top: `${(i * 61 + 7) % 96 + 2}%`, animationDelay: `${i * -0.14}s` }}/>)}</div>
    <div className="earth-ring ring-a"/><div className="earth-ring ring-b"/>
    <div className="earth"><div className="earth-map"/><div className="earth-shine"/></div>
    <div className="earth-data data-one"><span>BIOSPHERE</span><b>CONNECTED SYSTEMS</b></div><div className="earth-data data-two"><span>PLANET / 01</span><b>ONE SHARED HOME</b></div>
    <div className="visual-caption">08 / THINK BEYOND THE MACHINE</div>
  </div>;
}

function SubjectVisual({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case 'code': return <CodeVisual/>;
    case 'chip': return <ChipVisual/>;
    case 'workshop': return <WorkshopVisual/>;
    case 'linux': return <LinuxVisual/>;
    case 'ethics': return <EthicsVisual/>;
    case 'math': return <MathVisual/>;
    case 'quantum': return <div className="visual-stage visual-quantum"><div className="quantum-backdrop"/><div className="quantum-scene-canvas"><QuantumScene/></div><div className="quantum-formula formula-one">|ψ⟩ = α|0⟩ + β|1⟩</div><div className="quantum-formula formula-two">H · X · Z</div><div className="visual-caption">07 / A NEW COMPUTATIONAL PARADIGM</div></div>;
    case 'earth': return <EarthVisual/>;
  }
}

function SubjectCard({ subject }: { subject: Subject }) {
  const Icon = [Code2, Cpu, Globe2, Terminal, Scale, Network, Atom, Leaf][Number(subject.number) - 1];
  return <article className={`subject-card tone-${subject.tone}`} id={`subject-${subject.number}`} data-subject={subject.number}>
    <div className="subject-index-watermark">{subject.number}</div>
    <div className="subject-copy">
      <div className="subject-topline"><span>SEMESTER 01 / CHAPTER {subject.number}</span><span>{subject.code}</span></div>
      <div className="subject-heading-icon"><Icon size={20} strokeWidth={1.35}/><span>{subject.eyebrow}</span></div>
      <h3>{subject.name}</h3>
      <h4>{subject.headline.split('\n').map((line, i) => <span className={i === 1 ? 'headline-accent' : ''} key={line}>{line}</span>)}</h4>
      <p className="subject-description">{subject.description}</p>
      {subject.options && <div className="pathway-block"><span>CURRICULUM PATHWAY OPTIONS</span><div>{subject.options.map(option => <b key={option}>{option}</b>)}</div></div>}
      <div className="subject-topics"><span className="micro-label">FOUNDATIONS / TOPICS</span><div>{subject.topics.map((topic, i) => <span key={topic}><i>{String(i + 1).padStart(2, '0')}</i>{topic}</span>)}</div></div>
      {subject.note && <p className="subject-note"><span>NOTE</span>{subject.note}</p>}
      <div className="subject-bottom"><span><b>{subject.credits}</b> CREDITS</span><span>RAMDEOBABA UNIVERSITY / CSE</span><a href="#knowledge">EXPLORE KNOWLEDGE MATRIX <ArrowUpRight size={12}/></a></div>
    </div>
    <div className="subject-art"><SubjectVisual kind={subject.scene}/></div>
  </article>;
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const [activeSubject, setActiveSubject] = useState('01');
  const [selectedSkill, setSelectedSkill] = useState(0);
  const [showSkillDetail, setShowSkillDetail] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }, LenisModule] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
      ]);
      if (cancelled || !mainRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const Lenis = LenisModule.default;
      const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, smoothTouch: false });
      const onAnchor = (event: MouseEvent) => {
        const target = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!target) return;
        const selector = target.getAttribute('href');
        if (!selector || selector === '#') return;
        const node = document.querySelector(selector);
        if (node) { event.preventDefault(); lenis.scrollTo(node as HTMLElement, { offset: -24, duration: 1.15 }); }
      };
      document.addEventListener('click', onAnchor);
      let raf = 0;
      const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      ctx = gsap.context(() => {
        gsap.from('.hero-kicker, .hero-title, .hero-description, .hero-meta, .hero-actions', { y: 48, opacity: 0, duration: 1.15, stagger: .13, ease: 'power4.out', delay: .35 });
        gsap.to('.hero-orbit-mark', { rotate: 360, duration: 48, repeat: -1, ease: 'none' });
        gsap.to('.hero-aura', { scale: 1.15, opacity: .8, duration: 4.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => gsap.from(el, { y: 46, opacity: 0, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }));
        gsap.utils.toArray<HTMLElement>('.subject-card').forEach(card => {
          const id = card.dataset.subject || '01';
          ScrollTrigger.create({ trigger: card, start: 'top 52%', end: 'bottom 48%', onEnter: () => setActiveSubject(id), onEnterBack: () => setActiveSubject(id) });
          gsap.from(card.querySelectorAll('.subject-copy > *, .subject-art'), { y: 42, opacity: 0, duration: 1, stagger: .075, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 72%', once: true } });
        });
      }, mainRef);
      cleanup = () => { document.removeEventListener('click', onAnchor); cancelAnimationFrame(raf); lenis.destroy(); ctx?.revert(); };
    })();
    return () => { cancelled = true; cleanup(); };
  }, []);

  const skill = skillDetails[selectedSkill];
  return <main ref={mainRef}>
    <InterfaceEffects/>
    <div className="noise" aria-hidden="true"/>
    <nav className="nav">
      <a className="brand" href="#top"><span>AD</span><small>ARNAV DHANDE</small></a>
      <div className="nav-links"><a href="#introduction">INTRO</a><a href="#semester">SEMESTER 01</a><a href="#knowledge">SKILLS</a><a href="#experiments">LAB</a></div>
      <a className="nav-cta" href="#contact">CONNECT <ArrowUpRight size={14}/></a>
    </nav>

    <section className="hero identity-hero" id="top">
      <div className="hero-grid"/><div className="hero-scanline"/>
      <div className="floating-glyph glyph-one">⟨ψ|</div><div className="floating-glyph glyph-two">∑ x²</div><div className="floating-glyph glyph-three">ΔS ≥ 0</div>
      <div className="hero-content identity-content">
        <div className="hero-kicker"><span className="pulse"/> COMPUTER SCIENCE &amp; ENGINEERING / RBU</div>
        <div className="identity-pretitle">A MIND IN MOTION / 001</div>
        <h1 className="hero-title identity-title">Arnav<br/><em>Dhande.</em><span className="title-dot">_</span></h1>
        <p className="hero-description">Computer Science &amp; Engineering student at <b>Ramdeobaba University</b>. Exploring the foundations of programming, mathematics, computer systems and quantum computing.</p>
        <div className="hero-meta"><span>RAMDEOBABA UNIVERSITY</span><i/><span>FIRST SEMESTER / 01</span></div>
        <div className="hero-actions"><a className="button button-primary" href="#introduction">ENTER THE UNIVERSE <ArrowDown size={16}/></a><a className="text-link" href="#semester">EXPLORE THE CURRICULUM <ArrowRight size={14}/></a></div>
      </div>
      <div className="scene-wrap"><div className="hero-aura"/><div className="scene-radar"/><QuantumScene/>
        <div className="scene-label label-top"><span>QUANTUM STATE</span><b>|ψ⟩ = α|0⟩ + β|1⟩</b></div>
        <div className="scene-label label-bottom"><span>LEARNING STATUS</span><b><i/> ALWAYS EXPLORING</b></div><div className="hero-orbit-mark">✳</div>
      </div>
      <div className="hero-foot"><span>01 / THE INTRODUCTION</span><span>SCROLL TO BEGIN <ArrowDown size={13}/></span><span>NAGPUR · INDIA</span></div>
    </section>

    <section className="identity-strip" id="introduction">
      <div><span>NAME</span><b>ARNAV DHANDE</b></div><div><span>UNIVERSITY</span><b>RAMDEOBABA UNIVERSITY</b></div><div><span>PROGRAMME</span><b>COMPUTER SCIENCE &amp; ENGINEERING</b></div><div><span>ACADEMIC CHAPTER</span><b>FIRST SEMESTER / 01</b></div>
    </section>

    <section className="section about intro-about">
      <div className="section-index reveal">[ 02 — ABOUT THE MIND ]</div>
      <div className="about-layout"><h2 className="reveal">Learning how<br/>the world <em>computes.</em></h2><div className="about-text reveal"><p>I&apos;m at the beginning of a much bigger journey. Semester 01 is where I&apos;m building foundations across programming, computer architecture, web technologies, Linux, mathematics, quantum computing and environmental science.</p><p>This experience follows the curriculum one chapter at a time—showing the ideas I&apos;m studying, the concepts I&apos;m exploring and the directions I hope to investigate next.</p><div className="coordinates"><span>THE LOOP</span><b>LEARN → QUESTION → EXPERIMENT → BUILD</b></div></div></div>
    </section>

    <section className="semester-section" id="semester">
      <div className="semester-heading section"><div className="section-index reveal">[ 03 — RAMDEOBABA UNIVERSITY / CSE ]</div><div className="semester-heading-layout"><h2 className="reveal">The foundation.<br/><em>One world at a time.</em></h2><div className="semester-intro reveal"><p>Eight curriculum chapters. Eight different visual environments. Follow the sequence to explore the ideas shaping my first semester.</p><div className="semester-stats"><span><b>08</b> SUBJECTS</span><i/><span><b>21</b> CREDITS LISTED</span></div></div></div></div>
      <div className="semester-layout">
        <aside className="semester-rail"><div className="rail-sticky"><span className="rail-label">CURRICULUM SEQUENCE</span><div className="rail-items">{subjects.map(s => <a key={s.number} className={activeSubject === s.number ? 'rail-item is-active' : 'rail-item'} href={`#subject-${s.number}`}><i/>{s.number}<span>{s.name.replace(/\s\(.+\)/, '').slice(0, 24)}</span></a>)}</div><div className="rail-foot">08 CHAPTERS<br/>ONE FOUNDATION</div></div></aside>
        <div className="subject-sequence">{subjects.map(subject => <SubjectCard key={subject.number} subject={subject}/>)}</div>
      </div>
    </section>

    <section className="knowledge-section section" id="knowledge">
      <div className="section-index reveal">[ 04 — THE KNOWLEDGE MATRIX ]</div><div className="knowledge-heading"><h2 className="reveal">A map of what<br/><em>I&apos;m learning.</em></h2><p className="reveal">Select a node to open its learning profile. These represent academic foundations and areas of study—not professional certifications.</p></div>
      <div className="knowledge-layout">
        <div className="skill-constellation">{skillDetails.map((item, index) => <button key={item.name} className={`skill-node node-${index + 1} ${selectedSkill === index ? 'selected' : ''}`} onClick={() => { setSelectedSkill(index); setShowSkillDetail(true); }}><span>{String(index + 1).padStart(2, '0')}</span><b>{item.name}</b><i/></button>)}</div>
        <div className={`skill-detail ${showSkillDetail ? 'detail-open' : ''}`} aria-live="polite"><div className="detail-top"><span>LEARNING NODE / {String(selectedSkill + 1).padStart(2, '0')}</span><button aria-label="Close skill detail" onClick={() => setShowSkillDetail(false)}><X size={15}/></button></div><div className="detail-group">{skill.group}</div><h3>{skill.name}</h3><p className="detail-course">{skill.course}</p><p className="detail-description">{skill.detail}</p><div className="detail-tags">{skill.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="detail-status"><span><i/> ACADEMIC FOUNDATION</span><span>SEMESTER 01</span></div></div>
      </div>
    </section>

    <section className="section work" id="experiments"><div className="section-head reveal"><div className="section-index">[ 05 — EXPERIMENT LAB ]</div><h2>Ideas in <em>motion.</em></h2><p>A space for projects and experiments as they take shape. Concepts are clearly marked until there is a working build to show.</p></div>
      <div className="project-list"><article className="project reveal"><div className="project-num">01</div><div className="project-main"><span>QUANTUM / LEARNING EXPERIMENT</span><h3>Quantum Playground</h3><p>A proposed interactive environment for exploring qubits, gates and measurement.</p></div><div className="project-meta"><span>CONCEPT</span><Atom size={18}/></div></article><article className="project reveal"><div className="project-num">02</div><div className="project-main"><span>QUANT / MATHEMATICAL EXPLORATION</span><h3>Market Microstructure Lab</h3><p>A learning sandbox for order books, execution and market dynamics.</p></div><div className="project-meta"><span>CONCEPT</span><Orbit size={18}/></div></article><article className="project reveal"><div className="project-num">03</div><div className="project-main"><span>COMPUTER SCIENCE / BUILD</span><h3>Systems from First Principles</h3><p>Small engineering experiments that make foundational ideas tangible.</p></div><div className="project-meta"><span>PLANNED</span><Cpu size={18}/></div></article></div>
    </section>

    <section className="section lab" id="directions"><div className="section-index reveal">[ 06 — RESEARCH INTERESTS ]</div><h2 className="reveal">Questions that<br/><em>pull me forward.</em></h2><div className="discipline-grid"><article className="discipline reveal"><Orbit/><span>01 / QUANTUM</span><h3>Quantum<br/>Computing</h3><p>Quantum information, circuits, algorithms and the logic of measurement.</p></article><article className="discipline reveal"><Sparkles/><span>02 / QUANT</span><h3>Quantitative<br/>Finance</h3><p>Probability, statistics and mathematical models of uncertainty.</p></article><article className="discipline reveal"><Workflow/><span>03 / HFT</span><h3>Market<br/>Systems</h3><p>Market microstructure, low-latency systems and algorithmic execution.</p></article><article className="discipline reveal"><Binary/><span>04 / COMPUTER SCIENCE</span><h3>Computing<br/>Foundations</h3><p>Algorithms, systems and engineering from first principles.</p></article></div></section>

    <section className="contact" id="contact"><div className="contact-orb"><div/></div><div className="section-index">[ 07 — THE NEXT SIGNAL ]</div><h2>Keep exploring.<br/><em>Keep building.</em></h2><p>The universe of computation is still expanding. This is only the beginning.</p><a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">SEND A SIGNAL <Mail size={16}/></a><div className="socials"><a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a></div><footer><span>© 2026 ARNAV DHANDE</span><span>RAMDEOBABA UNIVERSITY · COMPUTER SCIENCE &amp; ENGINEERING</span><a href="#top">BACK TO INTRO ↑</a></footer></section>
  </main>;
}


import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { openOnchainAction, useOnchain } from '../lib/onchain';
import { contractState, project } from '../lib/project-data';
import { ProductVisual } from './ProductVisual';

const human = (value: string) => value.replaceAll('_', ' ').toLowerCase();
const short = (value: string) => value ? value.slice(0, 7) + '...' + value.slice(-5) : 'not available';
const routeHref = (route: string) => route === project.routes[0] ? '/' : '/' + route;
const icons = ["fa-code","fa-bookmark","fa-code-compare","fa-users","fa-rocket"];
type WorkspaceFile = 'baseline.openapi' | 'proposed.diff' | 'consumers.json' | 'migration.md' | 'contract.tests';

const fileForView = (view: string): WorkspaceFile => {
  if (view === 'baseline') return 'baseline.openapi';
  if (view === 'consumers') return 'consumers.json';
  if (view === 'release') return 'migration.md';
  return 'proposed.diff';
};

const fileMeta: Array<{ name: WorkspaceFile; icon: string }> = [
  { name: 'baseline.openapi', icon: 'fa-file-code' },
  { name: 'proposed.diff', icon: 'fa-code-compare' },
  { name: 'consumers.json', icon: 'fa-users' },
  { name: 'migration.md', icon: 'fa-route' },
  { name: 'contract.tests', icon: 'fa-vial' },
];

export function AppFrame({ view = "apis" }: { view?: string }) {
  const { snapshot, refreshing, refresh } = useOnchain();
  const [activeFile, setActiveFile] = useState<WorkspaceFile>(() => fileForView(view));
  const [terminalOpen, setTerminalOpen] = useState(true);
  const active = snapshot.cases[0];
  const details = active ? snapshot.details[active.id] : undefined;
  const evidence = details?.evidence.length || 0;
  const reviews = details?.reviews.length || 0;
  const challenges = details?.challenges.length || 0;
  const appeals = details?.appeals.length || 0;
  const disputes = challenges + appeals;
  const confidence = Math.round((active?.confidenceBps || 0) / 100);
  const pending = (details?.challenges.filter(item => item.ruling === 'pending').length || 0)
    + (details?.appeals.filter(item => item.ruling === 'pending').length || 0);
  const records = snapshot.cases;
  const viewLabel = human(view);

  useEffect(() => setActiveFile(fileForView(view)), [view]);

  const renderFile = () => {
    if (activeFile === 'proposed.diff') {
      return <ProductVisual evidence={evidence} reviews={reviews} disputes={disputes} confidence={confidence} />;
    }
    if (activeFile === 'baseline.openapi') {
      return <div className="compat-document baseline-document">
        <header><span>OPENAPI 3.1</span><b>{active?.title || 'Unregistered API'}</b><em>{human(active?.status || 'baselined')}</em></header>
        <section><code>info:</code><p><b>title:</b> {active?.title || 'No API registered'}</p><p><b>description:</b> {active?.claim || project.intro}</p></section>
        <section><code>source:</code><p><a href={active?.sourceUrl || contractState.explorerUrl} target="_blank" rel="noreferrer">{active?.sourceUrl || 'Open contract record'}</a></p></section>
        <section><code>contract:</code><p>{contractState.address}</p></section>
      </div>;
    }
    if (activeFile === 'consumers.json') {
      return <div className="compat-document consumers-document">
        <header><span>ATTACHED SOURCES</span><b>{evidence}</b><em>onchain</em></header>
        {details?.evidence.length ? details.evidence.map(item => <article key={item.id}>
          <span>#{item.id}</span><div><b>{item.title || 'Evidence source'}</b><p>{item.note || item.url}</p></div><a href={item.url} target="_blank" rel="noreferrer" title="Open source"><i className="fa-solid fa-arrow-up-right-from-square" /></a>
        </article>) : <div className="document-empty"><i className="fa-solid fa-users-slash" /><b>No consumer evidence registered</b><p>Add a public compatibility source through the contract.</p><button type="button" onClick={() => openOnchainAction('evidence', active?.id)}>Attach evidence</button></div>}
      </div>;
    }
    if (activeFile === 'migration.md') {
      const filings = [...(details?.challenges || []), ...(details?.appeals || [])];
      return <div className="compat-document migration-document">
        <header><span>RELEASE PLAN</span><b>{pending ? 'blocked' : 'ready'}</b><em>{filings.length} filings</em></header>
        <section><h2>Migration decision</h2><p>{active?.rationale || 'No validator migration rationale has been recorded.'}</p></section>
        <ol>
          <li className={evidence ? 'done' : ''}><span>1</span><div><b>Pin public compatibility evidence</b><p>{evidence} source{evidence === 1 ? '' : 's'} registered</p></div></li>
          <li className={reviews ? 'done' : ''}><span>2</span><div><b>Run validator analysis</b><p>{reviews} review{reviews === 1 ? '' : 's'} finalized</p></div></li>
          <li className={!pending && reviews ? 'done' : ''}><span>3</span><div><b>Resolve migration filings</b><p>{pending ? pending + ' pending challenge or appeal' : 'No open filing blocks release'}</p></div></li>
        </ol>
        <button type="button" onClick={() => openOnchainAction('lifecycle', active?.id)}>Open release controls</button>
      </div>;
    }
    return <div className="compat-document tests-document">
      <header><span>CONTRACT TESTS</span><b>{reviews + evidence + 2} checks</b><em>{pending ? 'hold' : 'passing'}</em></header>
      <ul>
        <li><i className={evidence ? 'pass' : 'hold'} />Evidence schema <span>{evidence ? 'PASS' : 'WAIT'}</span></li>
        <li><i className={reviews ? 'pass' : 'hold'} />Validator analysis <span>{reviews ? 'PASS' : 'WAIT'}</span></li>
        <li><i className={!pending ? 'pass' : 'fail'} />Open filing guard <span>{pending ? 'BLOCKED' : 'PASS'}</span></li>
        <li><i className={confidence >= 70 ? 'pass' : 'hold'} />Confidence threshold <span>{confidence}%</span></li>
      </ul>
      <button type="button" onClick={() => openOnchainAction('review', active?.id)}>Run validator analysis</button>
    </div>;
  };

  return <div className="compat-app">
    <Head><title>{project.name} | API compatibility console</title><meta name="description" content={project.intro} /><link rel="icon" href="data:," /></Head>
    <aside className="activity-bar">
      <Link href="/" className="compat-mark">CL</Link>
      <nav>{project.routes.map((route, index) => <Link title={human(route)} className={route === view ? 'active' : ''} href={routeHref(route)} key={route}><i className={'fa-solid ' + icons[index]} /></Link>)}</nav>
      <a href={contractState.explorerUrl} target="_blank" rel="noreferrer" title="Open contract"><i className="fa-solid fa-link" /></a>
    </aside>
    <header className="editor-top">
      <Link href="/" className="compat-brand">{project.name}</Link>
      <div className="version-path"><span>API</span><i className="fa-solid fa-chevron-right" /><b>{active?.title || 'unregistered'}</b><i className="fa-solid fa-chevron-right" /><em>{viewLabel}</em></div>
      <button type="button" title="Refresh compatibility state" onClick={() => void refresh()}><i className={'fa-solid fa-rotate' + (refreshing ? ' fa-spin' : '')} /></button>
      <ConnectButton chainStatus="icon" showBalance={false} accountStatus="address" />
    </header>
    <main className={'compat-workspace' + (terminalOpen ? '' : ' terminal-hidden')}>
      <h1 className="sr-only">CompatLine API compatibility workspace</h1>
      <aside className="file-tree">
        <header>EXPLORER <span>{records.length}</span></header>
        <div className="folder"><i className="fa-solid fa-chevron-down" /><i className="fa-solid fa-folder-open" /> {active?.title || 'api'}</div>
        <ul>{fileMeta.map(file => <li className={activeFile === file.name ? 'selected' : ''} key={file.name}>
          <button type="button" aria-pressed={activeFile === file.name} onClick={() => setActiveFile(file.name)}>
            <i className={'fa-solid ' + file.icon} /> {file.name}
            {file.name === 'consumers.json' && <span>{evidence}</span>}
            {file.name === 'contract.tests' && <span>{reviews}</span>}
          </button>
        </li>)}</ul>
        <button type="button" onClick={() => openOnchainAction('create')}><i className="fa-solid fa-plus" /> Register API</button>
      </aside>
      <section className="diff-editor">
        <header>
          <div>
            <button type="button" className={activeFile === 'proposed.diff' ? 'active' : ''} onClick={() => setActiveFile('proposed.diff')}>proposed.diff</button>
            <button type="button" className={activeFile === 'baseline.openapi' ? 'active' : ''} onClick={() => setActiveFile('baseline.openapi')}>baseline.openapi</button>
          </div>
          <span className="editor-header-state">{human(active?.status || 'baselined')}</span>
          {!terminalOpen && <button type="button" className="terminal-toggle" onClick={() => setTerminalOpen(true)} title="Open terminal"><i className="fa-solid fa-terminal" /></button>}
        </header>
        {renderFile()}
      </section>
      <aside className="impact-rail">
        <header><small>Consumer impact</small><strong>{confidence}%</strong></header>
        <div className="impact-state"><span>Release decision</span><b>{human(active?.outcome || 'pending')}</b></div>
        <dl><div><dt>Rules checked</dt><dd>{evidence}</dd></div><div><dt>Review runs</dt><dd>{reviews}</dd></div><div><dt>Migration filings</dt><dd>{pending}</dd></div></dl>
        <blockquote>{active?.rationale || 'No validator compatibility rationale is available yet.'}</blockquote>
        <button type="button" onClick={() => openOnchainAction('lifecycle', active?.id)}>Open release controls</button>
        <button type="button" className="impact-challenge" onClick={() => openOnchainAction('challenge', active?.id)}>Challenge analysis</button>
      </aside>
      {terminalOpen && <section className="release-terminal">
        <header><span>TERMINAL</span><span>OUTPUT</span><button type="button" aria-label="Close terminal" onClick={() => setTerminalOpen(false)}><i className="fa-solid fa-xmark" /></button></header>
        <div><p><i>$</i> compatline analyze --contract {short(contractState.address)}</p><p><span>[ok]</span> {evidence} compatibility rules loaded from Bradbury</p><p><span>[ok]</span> {reviews} validator review{reviews === 1 ? '' : 's'} finalized</p><p className={pending ? 'warning' : 'success'}><span>[{pending ? 'hold' : 'release'}]</span> {pending ? pending + ' filing(s) block release' : human(active?.outcome || 'pending') + ' decision ready'}</p></div>
      </section>}
    </main>
  </div>;
}

export function ProductVisual({ evidence, reviews, disputes, confidence }: { evidence: number; reviews: number; disputes: number; confidence: number }) {
  const lines = [
    { n: 18, old: 'GET /records/:id', next: 'GET /records/:recordId', state: disputes ? 'break' : 'change' },
    { n: 24, old: 'cursor?: string', next: 'cursor: string | null', state: 'change' },
    { n: 31, old: 'legacyCount', next: 'evidenceCount', state: evidence > 1 ? 'safe' : 'break' },
    { n: 42, old: '200 Response', next: '200 | 206 Response', state: reviews ? 'safe' : 'change' },
  ];
  return <div className="code-diff">
    <div className="version-head"><span>BASELINE <b>v1.8.4</b></span><i className="fa-solid fa-arrow-right" /><span>PROPOSED <b>v2.0.0</b></span><em>{confidence}% confidence</em></div>
    <header><span>Ln</span><span>Baseline</span><span>Proposed change</span><span>Impact</span></header>
    {lines.map(line => <article key={line.n}><span>{line.n}</span><code>- {line.old}</code><code>+ {line.next}</code><em className={line.state}>{line.state.toUpperCase()}</em></article>)}
    <footer><span>{evidence} rules</span><span>{reviews} analyses</span><span>{disputes} migration flags</span><b>{disputes ? 'MIGRATION REQUIRED' : 'RELEASE CANDIDATE'}</b></footer>
  </div>;
}

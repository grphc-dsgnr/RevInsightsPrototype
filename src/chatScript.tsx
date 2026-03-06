export type ScriptTurn = {
  userPrompt: string
  renderResponse: () => React.ReactNode
}

export const CHAT_SCRIPT: ScriptTurn[] = [
  {
    userPrompt: 'Breeze, summarize what actually drove ARR growth last quarter.',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 8px' }}>{"Here's your Q1 2027 recurring revenue movement:"}</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>New Business: $650K ARR</li>
          <li>Expansion: $155K ARR</li>
          <li>Contraction: -$45K ARR</li>
          <li>Churn: -$50K ARR</li>
          <li>Net New ARR: +$710K</li>
        </ul>
        <p style={{ margin: '0 0 4px' }}>Key drivers:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>65% of growth from new business</li>
          <li>Expansion trending upward (+18% QoQ)</li>
          <li>Churn stable at 3.4% of renewing base</li>
          <li>Enterprise segment driving 72% of new ARR</li>
        </ul>
        <p style={{ margin: '0 0 4px' }}>This is calculated from:</p>
        <ul style={{ margin: 0, paddingLeft: 21 }}>
          <li>Contract creations (new business)</li>
          <li>Contract amendments (expansion/contraction)</li>
          <li>Contract terminations (churn)</li>
        </ul>
        <p style={{ margin: '8px 0 0' }}>Validated against invoicing and payment data.</p>
      </div>
    ),
  },
  {
    userPrompt: 'What does that mean for next quarter?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 8px' }}>Projecting Q2 2027 based on current contracts:</p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Upcoming Renewals:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>$1.9M ARR renewing</li>
          <li>$420K flagged Elevated Renewal Risk</li>
          <li>$110K expected churn (based on current risk signals)</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Expected Expansion from Existing Base:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>$220K ARR (historical expansion rate 11%)</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Projected Net ARR Change (no new sales):</p>
        <p style={{ margin: 0 }}>+$110K</p>
      </div>
    ),
  },
  {
    userPrompt: 'Only +$110K if we close nothing new?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 8px' }}>Correct.</p>
        <p style={{ margin: '0 0 4px' }}>If no new contracts close:</p>
        <ul style={{ margin: 0, paddingLeft: 21 }}>
          <li>Growth depends almost entirely on expansion.</li>
          <li>Renewal risk reduces net upside.</li>
          <li>Enterprise renewals account for 58% of at-risk ARR.</li>
        </ul>
      </div>
    ),
  },
  {
    userPrompt: 'Okay. I need to present a +$600K net ARR target next quarter. What does that require?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 8px' }}>To achieve +$600K net ARR growth, you will need:</p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>New Business Target:</p>
        <p style={{ margin: '0 0 8px' }}>$750K ARR</p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Expansion Target:</p>
        <p style={{ margin: '0 0 8px' }}>$300K ARR</p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Churn Ceiling:</p>
        <p style={{ margin: '0 0 8px' }}>Keep churn under $120K</p>
        <p style={{ margin: '0 0 4px' }}>This assumes:</p>
        <ul style={{ margin: 0, paddingLeft: 21 }}>
          <li>Current win rate: 27%</li>
          <li>Average new ARR per deal: $95K</li>
          <li>Enterprise billing realization within 30 days</li>
        </ul>
      </div>
    ),
  },
  {
    userPrompt: 'Is our current pipeline sufficient?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Current Q2 pipeline:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>$2.4M ARR in late-stage deals</li>
          <li>Weighted ARR (based on stage probability): $680K</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>To hit $750K new ARR:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>You need: 1.8x pipeline coverage</li>
          <li>Gap: ~$650K additional qualified ARR pipeline required.</li>
        </ul>
      </div>
    ),
  },
  {
    userPrompt: 'Which segment should we prioritize?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 4px' }}>Enterprise segment shows:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>34% win rate (vs 21% SMB)</li>
          <li>Faster billing realization (12-day avg vs 24-day SMB)</li>
          <li>Lower renewal churn (2.1% vs 4.8%)</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Recommendation:</p>
        <p style={{ margin: 0 }}>Increase enterprise quota weighting by 15%.</p>
      </div>
    ),
  },
  {
    userPrompt: 'Should we lean harder into expansion?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 8px' }}>Yes.</p>
        <p style={{ margin: '0 0 8px' }}>
          Expansion ARR increased 18% QoQ. Accounts with AI Analytics module expanded 2.3x more than base-only customers.
        </p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>To reach $300K expansion target:</p>
        <p style={{ margin: '0 0 4px' }}>Focus on 14 accounts with:</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>High usage growth</li>
          <li>Low renewal risk</li>
          <li>No AI module attached</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Suggested action:</p>
        <p style={{ margin: 0 }}>Launch joint AE + CSM expansion sprint for top 20% revenue accounts.</p>
      </div>
    ),
  },
  {
    userPrompt: 'Where is the $110K churn risk coming from?',
    renderResponse: () => (
      <div>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Top contributors:</p>
        <p style={{ margin: '8px 0 4px', fontWeight: 600 }}>Atlas Warehousing – $187K ARR</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>Renewal in 112 days</li>
          <li>Elevated risk (ticket spike + sentiment decline)</li>
        </ul>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Delta Logistics – $92K ARR</p>
        <ul style={{ margin: '0 0 8px', paddingLeft: 21 }}>
          <li>Invoice 24 days past due</li>
          <li>Usage decline</li>
        </ul>
        <p style={{ margin: '0 0 8px' }}>
          If Atlas churns alone: Net ARR drops by 31% of quarterly growth target.
        </p>
        <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Recommendation:</p>
        <p style={{ margin: 0 }}>Executive-level renewal intervention for top 5 ARR accounts within 30 days.</p>
      </div>
    ),
  },
]

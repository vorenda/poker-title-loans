interface StateComplianceProps {
  stateName: string;
  headline: string;
  intro: string;
  keyPoints: string[];
  regulatoryBody: string;
  regulatoryUrl: string;
  disclaimer: string;
}

export function StateCompliance({
  stateName,
  headline,
  intro,
  keyPoints,
  regulatoryBody,
  regulatoryUrl,
  disclaimer
}: StateComplianceProps) {
  return (
    <div className="compliance-section">
      <h3>
        <span className="compliance-icon">&#9878;</span>
        {headline}
      </h3>
      <p>{intro}</p>

      <ul>
        {keyPoints.slice(0, 5).map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>

      <p style={{ marginTop: '1rem' }}>
        <strong>Regulatory Body:</strong>{' '}
        <a
          href={regulatoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--color-primary)' }}
        >
          {regulatoryBody}
        </a>
      </p>

      <div className="disclaimer-box">
        <p><strong>Important Notice:</strong> {disclaimer}</p>
      </div>
    </div>
  );
}

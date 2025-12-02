interface LocalProofProps {
  cityName: string;
  stateCode: string;
  directions: string;
  landmarks: string[];
  highways: string[];
  exits: string[];
  neighboringTowns: string[];
  county: string;
}

export function LocalProof({
  cityName,
  stateCode,
  directions,
  landmarks,
  highways,
  exits,
  neighboringTowns,
  county
}: LocalProofProps) {
  return (
    <div className="local-proof">
      <h3>
        <span className="landmark-icon">&#128205;</span>
        Proudly Serving {cityName}, {stateCode}
      </h3>
      <p>{directions}</p>
      <p>
        <strong>Serving {county} County</strong> including:{' '}
        {neighboringTowns.slice(0, 4).join(', ')}, and surrounding areas.
      </p>
      <p>
        <strong>Local Landmarks Near Us:</strong> {landmarks.slice(0, 3).join(', ')}
      </p>
      <p>
        <strong>Easy Access From:</strong> {highways.slice(0, 2).join(', ')}
        {exits.length > 0 && ` (${exits[0]})`}
      </p>
    </div>
  );
}

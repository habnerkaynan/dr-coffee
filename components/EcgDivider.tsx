const BEAT =
  "M0,20 L15,20 L20,6 L25,34 L30,20 L45,20 L115,20 L120,6 L125,34 L130,20 L145,20 L215,20 L220,6 L225,34 L230,20 L245,20 L315,20 L320,6 L325,34 L330,20 L345,20 L400,20";

export default function EcgDivider() {
  return (
    <div className="ecg" aria-hidden="true">
      <svg viewBox="0 0 400 40" preserveAspectRatio="none">
        <g>
          <path d={BEAT} />
        </g>
        <g transform="translate(400,0)">
          <path d={BEAT} />
        </g>
      </svg>
    </div>
  );
}

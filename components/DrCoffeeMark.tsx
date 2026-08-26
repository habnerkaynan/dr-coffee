export default function DrCoffeeMark({ strokeWidth = 4.5 }: { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 84 C22 62 6 42 6 26 C6 12 18 3 31 3 C42 3 48 11 50 20 C52 11 58 3 69 3 C82 3 94 12 94 26 C94 42 78 62 50 84 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="12,44 34,44 41,24 50,66 58,32 65,44 88,44"
        fill="none"
        stroke="var(--pulse)"
        strokeWidth={strokeWidth * 1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

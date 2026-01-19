export function IslamicPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      opacity="0.03"
    >
      <defs>
        <pattern id="islamic-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="25" cy="25" r="2" fill="currentColor" />
          <circle cx="75" cy="25" r="2" fill="currentColor" />
          <circle cx="25" cy="75" r="2" fill="currentColor" />
          <circle cx="75" cy="75" r="2" fill="currentColor" />
          <path
            d="M 50 0 L 50 100 M 0 50 L 100 50"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M 25 25 L 75 25 L 75 75 L 25 75 Z"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
          />
          <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#islamic-pattern)" />
    </svg>
  );
}

export function MiskLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M8 10L8 30M8 10L18 22M8 10L2 16M8 30L18 22M18 22L18 30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="20" r="8" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M50 12C50 12 54 10 58 12C62 14 62 18 58 20C54 22 50 20 50 20M50 20C50 20 54 18 58 20C62 22 62 26 58 28C54 30 50 28 50 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M70 10L70 22L76 14L82 22L82 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M92 10L92 28M92 10L104 24M104 10L104 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

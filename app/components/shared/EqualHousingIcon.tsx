/** Equal Housing Opportunity mark (house outline with equals sign). */
export default function EqualHousingIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Equal Housing Opportunity"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      <path d="M6 30 32 8l26 22" />
      <path d="M13 26v30h38V26" />
      <path d="M22 34h20M22 44h20" strokeLinecap="round" />
    </svg>
  );
}

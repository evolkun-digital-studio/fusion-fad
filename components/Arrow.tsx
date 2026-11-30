export default function Arrow({ className = "arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M1 13L13 1M13 1H3.5M13 1V10.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function OrnamentDivider() {
  return (
    <div
      className="flex items-center justify-center gap-4 py-2 select-none"
      aria-hidden="true"
    >
      <div className="gold-rule w-20 sm:w-36 md:w-48" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="shrink-0 text-[#D4AF37]"
      >
        <path
          d="M8 1L10.2 5.8L15 8L10.2 10.2L8 15L5.8 10.2L1 8L5.8 5.8L8 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="rgba(212, 175, 55, 0.22)"
        />
      </svg>
      <div className="gold-rule w-20 sm:w-36 md:w-48" />
    </div>
  );
}

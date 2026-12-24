export default function StatBlock({ label, value, hint, accent = false }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#DCE3DA] bg-white p-4">
      <p className="text-xs font-medium text-[#55635A]">{label}</p>
      <p
        className={`mt-1.5 font-display text-2xl font-bold tabular-nums sm:text-3xl ${
          accent ? 'text-[#16A36A]' : 'text-[#123D2A]'
        }`}
      >
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-[#55635A]">{hint}</p>}
    </div>
  );
}

interface DateInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  focusClasses?: string;
}

export default function DateInput({
  value,
  onChange,
  label,
  focusClasses = "focus:ring-1 focus:ring-neon focus:border-neon",
}: DateInputProps) {
  

  return (
    <>
      <label className="block text-xs text-secondary font-semibold mb-2 tracking-wide">
        {label}
      </label>
      <div className="relative">
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full pr-10 px-4 py-3 bg-[#16161c] border border-white/10 text-white outline-none transition-all font-mono text-sm ${focusClasses}`}
          required
        />
      </div>
    </>
  );
}

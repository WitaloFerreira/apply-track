interface InputProps {
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  required?: boolean;
  focusClasses?: string;
}

export default function Input({
  type,
  placeholder,
  value,
  onChange,
  label,
  required = true,
  focusClasses = "focus:ring-1 focus:ring-neon focus:border-neon"
}: InputProps) {
  return (
    <div>
      <label className="block text-xs text-secondary font-semibold mb-2 tracking-wide">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 bg-[#16161c] border border-white/10 text-white outline-none transition-all placeholder-secondary font-mono text-sm ${focusClasses}`}
        required={required}
      />
    </div>
  );
}

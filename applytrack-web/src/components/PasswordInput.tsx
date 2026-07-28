import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
  focusClasses?: string;
}

export default function PasswordInput({
  value,
  onChange,
  placeholder,
  label,
  focusClasses = "focus:ring-1 focus:ring-neon focus:border-neon"
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <label className="block text-xs text-secondary font-semibold mb-2 tracking-wide">
        {label}
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full pr-10 px-4 py-3 bg-[#16161c] border border-white/10 text-white outline-none transition-all placeholder-secondary font-mono text-sm ${focusClasses}`}
          required
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-white transition-colors"
        >
          {showPassword ? (
            <EyeOff className="size-5" color="#5a5a72" />
          ) : (
            <Eye className="size-5" color="#5a5a72" />
          )}
        </button>
      </div>
    </>
  );
}

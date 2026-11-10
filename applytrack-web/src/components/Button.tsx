import type { ReactNode } from "react";

interface ButtonProps {
  children: string;
  icon?: ReactNode;
  onClick: () => void;
}

export default function AuthButton({ children, icon, onClick}: ButtonProps) {
  return (
    <>
      <button
        type="submit"
        onClick={onClick}
        className={` w-12 md:w-42 mt-2 bg-neon hover:bg-[#b53f04] hover:cursor-pointer text-black font-semibold py-3 px-4 transition-colors duration-200 text-sm flex items-center justify-center gap-2`}
      >
        {icon}
        <span className="hidden md:inline">{children}</span>
      </button>
    </>
  );
}

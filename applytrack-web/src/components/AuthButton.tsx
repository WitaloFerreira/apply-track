interface AuthButtonProps {
  children: string;
  bgColor?: string;
  bgHover?: string;
  hasIcon?: boolean;
}

export default function AuthButton({
  children,
  bgColor = "bg-neon",
  bgHover = "hover:bg-[#b3e600]",
  hasIcon = false,
}: AuthButtonProps) {
  return (
    <>
      <button
        type="submit"
        className={`w-full mt-2 ${bgColor} ${bgHover} text-black font-semibold py-3 px-4 transition-colors duration-200 text-sm flex items-center justify-center gap-2`}
      >
        {children}
        {hasIcon && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        )}
      </button>
    </>
  );
}

interface DialpadKeyProps {
  digit: string
  sub?: string
  onPress: (digit: string) => void
}

export default function DialpadKey({ digit, sub, onPress }: DialpadKeyProps) {
  return (
    <button
      type="button"
      onClick={() => onPress(digit)}
      className="flex flex-col items-center justify-center w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all active:scale-95 select-none"
      aria-label={digit}
    >
      <span className="text-2xl font-light">{digit}</span>
      {sub && <span className="text-[10px] text-gray-400 tracking-widest mt-0.5">{sub}</span>}
    </button>
  )
}

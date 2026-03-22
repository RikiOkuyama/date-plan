"use client"

type GachaButtonProps = {
  disabled: boolean
  loading: boolean
  onClick: () => void
}

export function GachaButton({ disabled, loading, onClick }: GachaButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        relative w-48 h-16 rounded-full font-bold text-lg shadow-lg
        transition-all duration-200
        ${
          disabled
            ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
            : loading
            ? "bg-[#E07B54] text-white cursor-wait opacity-80"
            : "bg-[#E07B54] text-white hover:bg-[#C05A38] hover:shadow-xl active:scale-95 cursor-pointer"
        }
      `}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M 4 12 a 8 8 0 0 1 8-8 V 0 C 5.373 0 0 5.373 0 12 h 4z"
            />
          </svg>
          生成中...
        </span>
      ) : (
        <span className="flex items-center justify-center gap-2">
          🎰 ガチャを回す！
        </span>
      )}

      {/* ボタン光沢 */}
      {!disabled && !loading && (
        <div className="absolute inset-x-4 top-2 h-2 bg-white/30 rounded-full" />
      )}
    </button>
  )
}

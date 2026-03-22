"use client"

type CapsuleProps = {
  /** アニメーション状態 */
  state: "idle" | "dropping" | "waiting" | "opening" | "opened"
  onClick?: () => void
}

export function Capsule({ state, onClick }: CapsuleProps) {
  const isClickable = state === "waiting"
  const isOpening = state === "opening"
  const isOpened = state === "opened"

  return (
    <div
      className={`relative flex flex-col items-center cursor-${isClickable ? "pointer" : "default"} select-none`}
      onClick={isClickable ? onClick : undefined}
    >
      {/* カプセル本体 */}
      <div
        className={`relative w-32 h-48 ${
          state === "dropping" ? "animate-capsule-drop" : ""
        }`}
      >
        {/* 上半分（テラコッタ色） */}
        <div
          className={`absolute inset-x-0 top-0 h-1/2 ${
            isOpening ? "animate-capsule-open-top" : ""
          } ${isOpened ? "opacity-0" : ""}`}
          style={{ zIndex: 2 }}
        >
          <svg
            viewBox="0 0 128 96"
            className="w-full h-full"
            style={{ filter: "drop-shadow(0 -2px 4px rgba(0,0,0,0.15))" }}
          >
            {/* 上半球 */}
            <path
              d="M 8 96 Q 8 0 64 0 Q 120 0 120 96 Z"
              fill="#E07B54"
            />
            {/* 光沢ハイライト */}
            <path
              d="M 20 80 Q 22 10 50 6 Q 38 20 35 75 Z"
              fill="#F0A882"
              opacity="0.5"
            />
          </svg>
        </div>

        {/* 下半分（オフホワイト） */}
        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ zIndex: 1 }}>
          <svg
            viewBox="0 0 128 96"
            className="w-full h-full"
            style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.1))" }}
          >
            {/* 下半球 */}
            <path
              d="M 8 0 Q 8 96 64 96 Q 120 96 120 0 Z"
              fill="#FAF8F5"
            />
            {/* 光沢ライン（中央白ライン） */}
            <line
              x1="8"
              y1="0"
              x2="120"
              y2="0"
              stroke="white"
              strokeWidth="3"
              opacity="0.8"
            />
            {/* 光沢ハイライト */}
            <path
              d="M 20 5 Q 22 75 50 90 Q 38 70 35 10 Z"
              fill="white"
              opacity="0.2"
            />
          </svg>
        </div>
      </div>

      {/* 「タップして開けよう！」テキスト */}
      {isClickable && (
        <div className="mt-4 text-center animate-bounce">
          <p className="text-[#E07B54] font-bold text-sm">タップして開けよう！</p>
          <p className="text-gray-400 text-xs mt-1">👆</p>
        </div>
      )}
    </div>
  )
}

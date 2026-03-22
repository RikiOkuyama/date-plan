"use client"

type Props = {
  isReady: boolean
  isSpinning: boolean
  onClick: () => void
}

// ドーム内のカプセルデータ
const CAPSULES = [
  { x: 88, y: 68, h: 44, color: "#E07B54", angle: -20 },
  { x: 130, y: 82, h: 40, color: "#4A7B6F", angle: 12 },
  { x: 108, y: 122, h: 42, color: "#F0A882", angle: -5 },
  { x: 76, y: 114, h: 38, color: "#6B9E8F", angle: 22 },
  { x: 142, y: 108, h: 40, color: "#C05A38", angle: -18 },
  { x: 114, y: 56, h: 36, color: "#6B9E8F", angle: 8 },
]

export function GachaMachine({ isReady, isSpinning, onClick }: Props) {
  const r = 13
  const knobColor = isReady ? "#4A7B6F" : "#9CA3AF"
  const knobInner = isReady ? "#6B9E8F" : "#D1D5DB"
  const label = isSpinning
    ? "✨ 生成中..."
    : isReady
    ? "👆 タップして回す！"
    : "条件を選んでね"

  return (
    <div
      onClick={isReady && !isSpinning ? onClick : undefined}
      className={`select-none transition-transform duration-150 ${
        isReady && !isSpinning
          ? "cursor-pointer active:scale-95"
          : "cursor-default"
      }`}
      style={{
        animation: isSpinning ? "machine-shake 0.25s linear infinite" : "none",
        filter: "drop-shadow(0 8px 24px rgba(224,123,84,0.25))",
      }}
    >
      <svg viewBox="0 0 240 400" width="240" height="400">
        <defs>
          {/* ドーム内クリップ */}
          <clipPath id="dome-clip">
            <circle cx="110" cy="92" r="84" />
          </clipPath>
          {/* ボディグラデーション */}
          <linearGradient id="body-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0A882" />
            <stop offset="100%" stopColor="#C05A38" />
          </linearGradient>
          {/* ドームグラデーション */}
          <radialGradient id="dome-grad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="100%" stopColor="rgba(200,230,255,0.15)" />
          </radialGradient>
          {/* ノブグラデーション */}
          <radialGradient id="knob-grad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor={isReady ? "#7BC5A8" : "#E5E7EB"} />
            <stop offset="100%" stopColor={isReady ? "#3A6B5F" : "#9CA3AF"} />
          </radialGradient>
        </defs>

        {/* ━━━ スタンド ━━━ */}
        <rect x="80" y="368" width="80" height="20" rx="10" fill="#7B3F20" />
        <rect x="88" y="346" width="64" height="28" rx="8" fill="#A0522D" />
        {/* スタンドハイライト */}
        <rect x="94" y="349" width="52" height="6" rx="3" fill="rgba(255,255,255,0.2)" />

        {/* ━━━ ボディ ━━━ */}
        <rect x="12" y="196" width="196" height="158" rx="24" fill="url(#body-grad)" />
        {/* ボディ内パネル */}
        <rect x="22" y="206" width="176" height="140" rx="18" fill="rgba(0,0,0,0.12)" />

        {/* コインスロット */}
        <rect x="50" y="214" width="112" height="44" rx="13" fill="rgba(0,0,0,0.25)" />
        <rect x="62" y="227" width="88" height="10" rx="5" fill="rgba(0,0,0,0.5)" />
        <text
          x="108"
          y="245"
          textAnchor="middle"
          fontSize="9"
          fill="#FAF8F5"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          ¥ 100
        </text>

        {/* ステータスラベル */}
        <rect x="42" y="266" width="136" height="30" rx="10" fill="rgba(0,0,0,0.2)" />
        <text
          x="110"
          y="286"
          textAnchor="middle"
          fontSize="10"
          fill="#FAF8F5"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          {label}
        </text>

        {/* ディスペンサースロット */}
        <rect x="42" y="306" width="130" height="38" rx="14" fill="rgba(0,0,0,0.3)" />
        <rect x="48" y="312" width="118" height="28" rx="10" fill="rgba(0,0,0,0.4)" />
        {/* スロットの光沢 */}
        <rect x="52" y="314" width="30" height="4" rx="2" fill="rgba(255,255,255,0.15)" />

        {/* ━━━ ノブ ━━━ */}
        {/* ノブの影 */}
        <circle cx="215" cy="272" r="30" fill="rgba(0,0,0,0.15)" />
        {/* ノブのping（ready時） */}
        {isReady && !isSpinning && (
          <circle
            cx="212"
            cy="268"
            r="30"
            fill={knobColor}
            opacity="0.3"
            className="animate-ping"
          />
        )}
        {/* ノブ本体 */}
        <circle cx="212" cy="268" r="30" fill="url(#knob-grad)" />
        <circle cx="212" cy="268" r="22" fill={knobInner} />
        <circle cx="212" cy="268" r="10" fill="white" opacity="0.9" />
        {/* ノブの光沢 */}
        <ellipse cx="205" cy="261" rx="6" ry="5" fill="white" opacity="0.5" />
        {/* ノブの矢印（ready時） */}
        {isReady && (
          <text
            x="212"
            y="251"
            textAnchor="middle"
            fontSize="13"
            fill="white"
            opacity="0.85"
            fontFamily="sans-serif"
          >
            ↻
          </text>
        )}

        {/* ━━━ カラー (ドームとボディの接続部) ━━━ */}
        <rect x="62" y="177" width="96" height="26" rx="10" fill="#B05030" />
        <rect x="58" y="188" width="104" height="10" rx="5" fill="rgba(255,255,255,0.15)" />

        {/* ━━━ ドーム ━━━ */}
        {/* ドーム背景 */}
        <circle cx="110" cy="92" r="88" fill="url(#dome-grad)" />
        {/* ドーム内カプセル（クリップ済み・生成中は回転） */}
        <g
          clipPath="url(#dome-clip)"
          style={{
            transformOrigin: "110px 92px",
            animation: isSpinning ? "dome-spin 2s linear infinite" : "none",
          }}
        >
          {CAPSULES.map((c, i) => (
            <g key={i} transform={`rotate(${c.angle}, ${c.x}, ${c.y + c.h / 2})`}>
              {/* カプセル本体 */}
              <rect
                x={c.x - r}
                y={c.y}
                width={r * 2}
                height={c.h}
                rx={r}
                fill={c.color}
              />
              {/* 中央の白いライン */}
              <rect
                x={c.x - r}
                y={c.y + c.h / 2 - 2}
                width={r * 2}
                height={4}
                fill="white"
                opacity="0.45"
              />
              {/* 光沢 */}
              <rect
                x={c.x - r + 3}
                y={c.y + 4}
                width={6}
                height={10}
                rx={3}
                fill="white"
                opacity="0.35"
              />
            </g>
          ))}
        </g>
        {/* ドームの枠線 */}
        <circle
          cx="110"
          cy="92"
          r="88"
          fill="none"
          stroke="white"
          strokeWidth="5"
          opacity="0.7"
        />
        {/* ドームの光沢（大） */}
        <ellipse cx="72" cy="55" rx="28" ry="44" fill="white" opacity="0.12" />
        {/* ドームの光沢（小） */}
        <ellipse cx="62" cy="46" rx="11" ry="18" fill="white" opacity="0.22" />
      </svg>
    </div>
  )
}

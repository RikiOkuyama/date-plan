"use client"

export type Conditions = {
  budget: string
  transport: string
  location: string
}

type ConditionSelectorProps = {
  conditions: Partial<Conditions>
  onChange: (conditions: Partial<Conditions>) => void
}

const CARDS = [
  {
    key: "budget" as const,
    emoji: "💰",
    label: "予算",
    color: "#E07B54",
    border: "#FDDBC8",
    options: ["〜3千円", "〜5千円", "〜1万円", "制限なし"],
  },
  {
    key: "transport" as const,
    emoji: "🚶",
    label: "移動",
    color: "#4A7B6F",
    border: "#C2DED9",
    options: ["徒歩", "自転車", "電車", "車"],
  },
  {
    key: "location" as const,
    emoji: "🏠",
    label: "場所",
    color: "#C05A38",
    border: "#FDDBC8",
    options: ["おうち", "外出"],
  },
]

export function ConditionSelector({ conditions, onChange }: ConditionSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-2 w-full max-w-md">
      {CARDS.map((card) => {
        const selected = conditions[card.key]
        return (
          <div
            key={card.key}
            className="bg-white rounded-2xl p-3 shadow-sm transition-all duration-200"
            style={{
              border: `2px solid ${selected ? card.color : card.border}`,
              boxShadow: selected
                ? `0 4px 16px ${card.color}30`
                : "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            {/* カードヘッダー */}
            <div className="text-center mb-2.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-1"
                style={{ backgroundColor: `${card.color}18` }}
              >
                <span className="text-xl">{card.emoji}</span>
              </div>
              <p
                className="text-xs font-bold"
                style={{ color: card.color }}
              >
                {card.label}
              </p>
            </div>

            {/* 選択肢 */}
            <div className="space-y-1.5">
              {card.options.map((opt) => {
                const isSelected = selected === opt
                return (
                  <button
                    key={opt}
                    onClick={() => onChange({ ...conditions, [card.key]: opt })}
                    className="w-full text-center px-1 py-2 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-95"
                    style={{
                      backgroundColor: isSelected ? card.color : `${card.color}10`,
                      color: isSelected ? "white" : card.color,
                    }}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

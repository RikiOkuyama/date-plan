"use client"

import { useState } from "react"
import { MemoryCard } from "@/components/MemoryCard"
import { MemoryForm } from "@/components/MemoryForm"
import { Navbar } from "@/components/Navbar"
import { useMemories } from "@/hooks/useMemories"
import { usePlans } from "@/hooks/usePlans"

export default function MemoriesPage() {
  const { memories, saveMemory, clearedCount } = useMemories()
  const { plans } = usePlans()
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-bold text-[#2D2B2B] text-lg">
                📸 思い出アルバム
              </h1>
              {clearedCount > 0 && (
                <p className="text-xs text-[#4A7B6F] mt-0.5">
                  ✅ ミッション達成: {clearedCount}回
                </p>
              )}
            </div>

            {/* 記録追加ボタン（プランがある場合のみ表示） */}
            {plans.length > 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-[#E07B54] text-white font-bold text-sm px-4 py-2 rounded-full shadow-sm hover:bg-[#C05A38] transition-colors"
              >
                + 記録
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {memories.length === 0 ? (
          /* 思い出なし */
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="text-5xl">📷</div>
            <p className="text-gray-400 text-sm text-center leading-relaxed">
              まだ思い出がありません。
              <br />
              ガチャを回してデートに出かけよう！
            </p>
          </div>
        ) : (
          /* 思い出カード一覧 */
          <div className="space-y-4">
            {memories.map((memory) => {
              const plan = plans.find((p) => p.id === memory.planId)
              return (
                <MemoryCard key={memory.id} memory={memory} plan={plan} />
              )
            })}
          </div>
        )}
      </main>

      {/* 思い出記録モーダル */}
      {showForm && plans.length > 0 && (
        <MemoryForm
          plans={plans}
          onSave={saveMemory}
          onClose={() => setShowForm(false)}
        />
      )}

      <Navbar />
    </div>
  )
}

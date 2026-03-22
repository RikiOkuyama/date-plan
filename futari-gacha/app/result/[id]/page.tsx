"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ScheduleTimeline } from "@/components/ScheduleTimeline"
import { Navbar } from "@/components/Navbar"
import { usePlans } from "@/hooks/usePlans"
import { Plan } from "@/types"

type Props = {
  params: Promise<{ id: string }>
}

export default function ResultPage({ params }: Props) {
  const { id } = use(params)
  const router = useRouter()
  const { plans } = usePlans()
  const [plan, setPlan] = useState<Plan | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (plans.length === 0) return
    const found = plans.find((p) => p.id === id)
    if (found) {
      setPlan(found)
    }
    setLoading(false)
  }, [plans, id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <p className="text-gray-400 text-sm animate-pulse">読み込み中...</p>
      </div>
    )
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500">プランが見つかりませんでした</p>
        <Link href="/" className="text-[#E07B54] font-bold text-sm">
          ← ガチャ画面に戻る
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-[#E07B54] transition-colors"
          >
            ← 戻る
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-[#2D2B2B] truncate text-sm">
              {plan.theme}
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* プラン概要 */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex flex-wrap gap-3 mb-4">
            <span className="text-xs bg-[#E07B54]/10 text-[#E07B54] px-3 py-1 rounded-full font-medium">
              📍 {plan.area}
            </span>
            <span className="text-xs bg-[#4A7B6F]/10 text-[#4A7B6F] px-3 py-1 rounded-full font-medium">
              ⏱ {plan.duration}
            </span>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
              💰 {plan.estimatedCost}
            </span>
          </div>

          {/* ミッション */}
          <div className="bg-[#FAF8F5] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#4A7B6F] mb-2">
              🎯 今日のミッション
            </p>
            <p className="text-sm text-[#2D2B2B] leading-relaxed">
              {plan.mission}
            </p>
          </div>
        </div>

        {/* タイムライン */}
        <h2 className="font-bold text-[#2D2B2B] mb-4 text-base px-1">
          📅 スケジュール
        </h2>
        <ScheduleTimeline schedule={plan.schedule} />

        {/* 思い出に記録ボタン */}
        <div className="mt-8">
          <Link
            href="/memories"
            className="block w-full text-center bg-[#4A7B6F] text-white font-bold py-4 rounded-2xl shadow-md hover:bg-[#3a6a5f] transition-colors"
          >
            このプランで行く！→ 思い出に記録 📸
          </Link>
        </div>
      </main>

      <Navbar />
    </div>
  )
}

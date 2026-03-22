"use client"

import Link from "next/link"
import { Plan } from "@/types"

type PlanCardProps = {
  plan: Plan
}

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <div className="animate-card-reveal bg-white rounded-3xl p-6 shadow-xl border border-gray-100 w-full max-w-sm mx-auto">
      {/* テーマ */}
      <div className="mb-4">
        <p className="text-xs font-bold text-[#E07B54] uppercase tracking-widest mb-1">
          🎯 今日のデートテーマ
        </p>
        <h2 className="text-xl font-bold text-[#2D2B2B] leading-tight">
          「{plan.theme}」
        </h2>
      </div>

      {/* メタ情報 */}
      <div className="space-y-1.5 mb-4 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>📍</span>
          <span>エリア: {plan.area}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>⏱</span>
          <span>所要時間: {plan.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>💰</span>
          <span>目安費用: {plan.estimatedCost}</span>
        </div>
      </div>

      {/* ミッション */}
      <div className="bg-[#FAF8F5] rounded-2xl p-4 mb-5">
        <p className="text-xs font-bold text-[#4A7B6F] mb-2 tracking-wide">
          ━━━━ 今日のミッション ━━━━
        </p>
        <p className="text-sm font-medium text-[#2D2B2B] leading-relaxed">
          ★ {plan.mission}
        </p>
      </div>

      {/* スケジュールへのリンク */}
      <Link
        href={`/result/${plan.id}`}
        className="block w-full text-center bg-[#E07B54] text-white font-bold py-3 rounded-2xl hover:bg-[#C05A38] transition-colors shadow-md"
      >
        スケジュールを見る →
      </Link>
    </div>
  )
}

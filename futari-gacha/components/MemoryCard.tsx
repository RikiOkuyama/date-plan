"use client"

import { Memory, Plan } from "@/types"

type MemoryCardProps = {
  memory: Memory
  plan?: Plan
}

export function MemoryCard({ memory, plan }: MemoryCardProps) {
  const date = new Date(memory.createdAt)
  const formattedDate = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
      {/* 写真（あれば） */}
      {memory.photoDataUrl && (
        <div className="w-full aspect-video bg-gray-100 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={memory.photoDataUrl}
            alt="思い出の写真"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4">
        {/* プラン名 */}
        {plan && (
          <p className="text-xs text-[#4A7B6F] font-medium mb-1">
            📍 {plan.theme}
          </p>
        )}

        {/* 日付 */}
        <p className="text-xs text-gray-400 mb-3">{formattedDate}</p>

        {/* ミッション達成バッジ */}
        <div className="mb-3">
          {memory.missionCleared ? (
            <span className="inline-flex items-center gap-1 bg-[#4A7B6F]/10 text-[#4A7B6F] text-xs font-bold px-3 py-1 rounded-full">
              ✅ ミッション達成！
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-400 text-xs font-bold px-3 py-1 rounded-full">
              🔥 次回リベンジ
            </span>
          )}
        </div>

        {/* ひとことメモ */}
        {memory.memo && (
          <p className="text-sm text-gray-600 leading-relaxed">
            {memory.memo}
          </p>
        )}
      </div>
    </div>
  )
}

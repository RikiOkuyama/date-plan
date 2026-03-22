"use client"

import { useState, useRef, useCallback } from "react"
import { Plan, Memory } from "@/types"

type MemoryFormProps = {
  plans: Plan[]
  defaultPlanId?: string
  onSave: (memory: Memory) => void
  onClose: () => void
}

// Canvasで画像を長辺800px以内にリサイズしてbase64に変換
function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const MAX = 800
        let { width, height } = img
        if (width > MAX || height > MAX) {
          if (width > height) {
            height = Math.round((height * MAX) / width)
            width = MAX
          } else {
            width = Math.round((width * MAX) / height)
            height = MAX
          }
        }
        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")!
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL("image/jpeg", 0.8))
      }
      img.onerror = reject
      img.src = e.target!.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function MemoryForm({ plans, defaultPlanId, onSave, onClose }: MemoryFormProps) {
  const [planId, setPlanId] = useState(defaultPlanId ?? plans[0]?.id ?? "")
  const [missionCleared, setMissionCleared] = useState<boolean | null>(null)
  const [memo, setMemo] = useState("")
  const [photoDataUrl, setPhotoDataUrl] = useState("")
  const [photoLoading, setPhotoLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedPlan = plans.find((p) => p.id === planId)

  const handlePhotoChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoLoading(true)
    try {
      const dataUrl = await resizeImage(file)
      setPhotoDataUrl(dataUrl)
    } catch {
      // 写真の読み込み失敗はサイレントに無視
    } finally {
      setPhotoLoading(false)
    }
  }, [])

  const handleSave = useCallback(() => {
    if (!planId || missionCleared === null) return
    const memory: Memory = {
      id: crypto.randomUUID(),
      planId,
      createdAt: new Date().toISOString(),
      photoDataUrl,
      missionCleared,
      memo,
    }
    onSave(memory)
    onClose()
  }, [planId, missionCleared, memo, photoDataUrl, onSave, onClose])

  const canSave = planId && missionCleared !== null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-t-3xl p-6 pb-10 shadow-2xl">
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#2D2B2B]">思い出を記録</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* 写真 */}
        <div className="mb-4">
          {photoDataUrl ? (
            <div className="relative w-full aspect-video bg-gray-100 rounded-xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoDataUrl}
                alt="選択した写真"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setPhotoDataUrl("")}
                className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm"
              >
                ×
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={photoLoading}
              className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-[#E07B54] hover:text-[#E07B54] transition-colors"
            >
              {photoLoading ? "読み込み中..." : "📷 写真を追加（任意）"}
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>

        {/* プラン選択 */}
        <div className="mb-4">
          <label className="text-xs font-bold text-gray-500 mb-1 block">
            どのプランの思い出？
          </label>
          <select
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#2D2B2B] bg-white focus:outline-none focus:border-[#E07B54]"
          >
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.theme}
              </option>
            ))}
          </select>
        </div>

        {/* ミッション達成チェック */}
        {selectedPlan && (
          <div className="mb-4 bg-[#FAF8F5] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#4A7B6F] mb-2">
              ━━ ミッション達成？ ━━
            </p>
            <p className="text-sm text-[#2D2B2B] mb-3 leading-relaxed">
              「{selectedPlan.mission}」
            </p>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="mission"
                  checked={missionCleared === true}
                  onChange={() => setMissionCleared(true)}
                  className="accent-[#4A7B6F]"
                />
                <span className={`text-sm font-medium ${missionCleared === true ? "text-[#4A7B6F]" : "text-gray-500"}`}>
                  達成！
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="mission"
                  checked={missionCleared === false}
                  onChange={() => setMissionCleared(false)}
                  className="accent-[#E07B54]"
                />
                <span className={`text-sm font-medium ${missionCleared === false ? "text-[#E07B54]" : "text-gray-500"}`}>
                  次回リベンジ
                </span>
              </label>
            </div>
          </div>
        )}

        {/* メモ */}
        <div className="mb-5">
          <label className="text-xs font-bold text-gray-500 mb-1 block">
            ひとことメモ（任意）
          </label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="今日はどうだった？"
            rows={2}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#2D2B2B] bg-white focus:outline-none focus:border-[#E07B54] resize-none"
          />
        </div>

        {/* 保存ボタン */}
        <button
          onClick={handleSave}
          disabled={!canSave}
          className={`w-full py-3 rounded-2xl font-bold text-sm transition-all ${
            canSave
              ? "bg-[#E07B54] text-white hover:bg-[#C05A38] shadow-md"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          保存する
        </button>
      </div>
    </div>
  )
}

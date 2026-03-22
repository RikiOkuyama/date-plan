"use client"

import { useState, useCallback } from "react"
import { ConditionSelector, Conditions } from "@/components/ConditionSelector"
import { GachaMachine } from "@/components/GachaMachine"
import { Capsule } from "@/components/Capsule"
import { PlanCard } from "@/components/PlanCard"
import { Navbar } from "@/components/Navbar"
import { usePlans } from "@/hooks/usePlans"
import { Plan } from "@/types"

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

type GameState = "idle" | "spinning" | "waiting" | "opening" | "opened"

export default function GachaPage() {
  const [conditions, setConditions] = useState<Partial<Conditions>>({})
  const [gameState, setGameState] = useState<GameState>("idle")
  const [generatedPlan, setGeneratedPlan] = useState<Plan | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { savePlan } = usePlans()

  const isReady =
    !!conditions.budget && !!conditions.transport && !!conditions.location

  // マシンをタップしてガチャを回す
  const handleGacha = useCallback(async () => {
    if (!isReady || gameState !== "idle") return
    setError(null)
    setGameState("spinning")

    try {
      // マシンシェイクアニメーションとAPI呼び出しを並列実行
      const [, planData] = await Promise.all([
        sleep(4000),
        fetch("/api/generate-plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(conditions),
        }).then(async (res) => {
          if (!res.ok) throw new Error("APIエラー")
          return res.json()
        }),
      ])

      const plan: Plan = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        conditions: conditions as Conditions,
        ...planData,
      }
      savePlan(plan)
      setGeneratedPlan(plan)
      setGameState("waiting")
    } catch {
      setError("プランの生成に失敗しました。もう一度お試しください。")
      setGameState("idle")
    }
  }, [isReady, gameState, conditions, savePlan])

  // カプセルをタップして開封
  const handleOpenCapsule = useCallback(async () => {
    if (gameState !== "waiting") return
    setGameState("opening")
    await sleep(600)
    setGameState("opened")
  }, [gameState])

  const handleReset = useCallback(() => {
    setGameState("idle")
    setGeneratedPlan(null)
    setError(null)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF5F0] to-[#FAF8F5] pb-24">
      {/* ヘッダー */}
      <header className="text-center pt-8 pb-2 px-4">
        <h1 className="text-3xl font-black text-[#E07B54] tracking-tight">
          🎰 Futari Gacha
        </h1>
        <p className="text-sm text-[#4A7B6F] font-medium mt-1">
          ふたりの休日プランガチャ ✨
        </p>
      </header>

      <main className="flex flex-col items-center px-4 gap-4">
        {/* 条件選択 (idle のみ表示) */}
        {gameState === "idle" && (
          <div className="w-full max-w-md">
            <ConditionSelector conditions={conditions} onChange={setConditions} />
            {!isReady && (
              <p className="text-center text-xs text-gray-400 mt-2">
                3つ選んでガチャマシンをタップ！
              </p>
            )}
          </div>
        )}

        {/* ガチャマシン (idle / spinning / waiting) */}
        {(gameState === "idle" || gameState === "spinning" || gameState === "waiting") && (
          <GachaMachine
            isReady={isReady}
            isSpinning={gameState === "spinning"}
            onClick={handleGacha}
          />
        )}

        {/* カプセル (waiting / opening) */}
        {(gameState === "waiting" || gameState === "opening") && (
          <div
            className="animate-card-reveal -mt-6"
            style={{ animation: "float-up 2s ease-in-out infinite" }}
          >
            <Capsule
              state={gameState === "waiting" ? "waiting" : "opening"}
              onClick={gameState === "waiting" ? handleOpenCapsule : undefined}
            />
          </div>
        )}

        {/* プランカード (opened) */}
        {gameState === "opened" && generatedPlan && (
          <div className="w-full max-w-sm animate-card-reveal">
            <PlanCard plan={generatedPlan} />
            <button
              onClick={handleReset}
              className="mt-4 w-full text-center text-sm text-gray-400 hover:text-[#E07B54] transition-colors py-3"
            >
              もう一度ガチャを回す 🔄
            </button>
          </div>
        )}

        {/* エラー表示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 max-w-sm w-full">
            <p className="text-sm text-red-500 text-center">{error}</p>
          </div>
        )}
      </main>

      <Navbar />
    </div>
  )
}

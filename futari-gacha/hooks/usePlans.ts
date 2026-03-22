"use client"

import { useState, useEffect, useCallback } from "react"
import { Plan, STORAGE_KEYS } from "@/types"
import { storageGet, storageSet } from "@/lib/storage"

export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([])

  // 初回マウント時にlocalStorageから読み込む
  useEffect(() => {
    setPlans(storageGet<Plan[]>(STORAGE_KEYS.PLANS, []))
  }, [])

  // プランを保存
  const savePlan = useCallback((plan: Plan) => {
    setPlans((prev) => {
      const next = [plan, ...prev]
      storageSet(STORAGE_KEYS.PLANS, next)
      return next
    })
  }, [])

  // IDでプランを取得
  const getPlanById = useCallback(
    (id: string): Plan | undefined => {
      return plans.find((p) => p.id === id)
    },
    [plans]
  )

  // プランを削除
  const deletePlan = useCallback((id: string) => {
    setPlans((prev) => {
      const next = prev.filter((p) => p.id !== id)
      storageSet(STORAGE_KEYS.PLANS, next)
      return next
    })
  }, [])

  return { plans, savePlan, getPlanById, deletePlan }
}

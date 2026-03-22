"use client"

import { useState, useEffect, useCallback } from "react"
import { Memory, STORAGE_KEYS } from "@/types"
import { storageGet, storageSet } from "@/lib/storage"

export function useMemories() {
  const [memories, setMemories] = useState<Memory[]>([])

  // 初回マウント時にlocalStorageから読み込む
  useEffect(() => {
    setMemories(storageGet<Memory[]>(STORAGE_KEYS.MEMORIES, []))
  }, [])

  // 思い出を保存
  const saveMemory = useCallback((memory: Memory) => {
    setMemories((prev) => {
      const next = [memory, ...prev]
      storageSet(STORAGE_KEYS.MEMORIES, next)
      return next
    })
  }, [])

  // 思い出を削除
  const deleteMemory = useCallback((id: string) => {
    setMemories((prev) => {
      const next = prev.filter((m) => m.id !== id)
      storageSet(STORAGE_KEYS.MEMORIES, next)
      return next
    })
  }, [])

  // 達成済みミッション数
  const clearedCount = memories.filter((m) => m.missionCleared).length

  return { memories, saveMemory, deleteMemory, clearedCount }
}

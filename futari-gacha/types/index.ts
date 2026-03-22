export type Plan = {
  id: string            // crypto.randomUUID()
  createdAt: string     // ISO 8601
  conditions: {
    budget: string
    transport: string
    location: string
  }
  theme: string
  area: string
  duration: string
  estimatedCost: string
  mission: string
  schedule: ScheduleItem[]
}

export type ScheduleItem = {
  time: string
  spotName: string
  duration: string
  transportToNext: string
  comment: string
}

export type Memory = {
  id: string
  planId: string
  createdAt: string
  photoDataUrl: string   // base64（任意）
  missionCleared: boolean
  memo: string
}

// localStorageキー
export const STORAGE_KEYS = {
  PLANS: "futari-gacha:plans",
  MEMORIES: "futari-gacha:memories",
} as const

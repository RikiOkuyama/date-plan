// localStorageのラッパー（try-catch済み）

export function storageGet<T>(key: string, fallback: T): T {
  try {
    if (typeof window === "undefined") return fallback
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function storageSet<T>(key: string, value: T): void {
  try {
    if (typeof window === "undefined") return
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage が満杯の場合などはサイレントに失敗
  }
}

export function storageRemove(key: string): void {
  try {
    if (typeof window === "undefined") return
    localStorage.removeItem(key)
  } catch {
    // サイレントに失敗
  }
}

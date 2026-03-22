"use client"

import { ScheduleItem } from "@/types"

type ScheduleTimelineProps = {
  schedule: ScheduleItem[]
}

export function ScheduleTimeline({ schedule }: ScheduleTimelineProps) {
  return (
    <div className="space-y-0">
      {schedule.map((item, index) => (
        <div key={index}>
          {/* スポットカード */}
          <div className="flex gap-3">
            {/* 時刻・縦線 */}
            <div className="flex flex-col items-center">
              <div className="w-12 text-right">
                <span className="text-sm font-bold text-[#E07B54] whitespace-nowrap">
                  {item.time}
                </span>
              </div>
            </div>

            {/* 縦線とドット */}
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[#E07B54] mt-1 shrink-0 shadow-sm" />
              {index < schedule.length - 1 && (
                <div className="w-0.5 bg-gradient-to-b from-[#E07B54] to-gray-200 flex-1 min-h-[60px]" />
              )}
            </div>

            {/* スポット詳細 */}
            <div className="pb-6 flex-1">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-bold text-[#2D2B2B] text-base mb-2">
                  {item.spotName}
                </h3>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
                    ⏱ {item.duration}
                  </span>
                </div>
                {item.comment && (
                  <p className="text-sm text-gray-600 leading-relaxed border-l-2 border-[#E07B54]/30 pl-3">
                    「{item.comment}」
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 移動手段 */}
          {item.transportToNext && index < schedule.length - 1 && (
            <div className="flex gap-3 -mt-4 mb-0">
              <div className="w-12" />
              <div className="flex flex-col items-center">
                <div className="w-0.5 bg-gray-200 h-4" />
              </div>
              <div className="pb-2">
                <div className="flex items-center gap-1.5 text-xs text-[#4A7B6F] bg-[#4A7B6F]/10 px-3 py-1 rounded-full">
                  <span>↓</span>
                  <span>{item.transportToNext}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

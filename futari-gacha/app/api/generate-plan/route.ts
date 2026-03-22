import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextRequest, NextResponse } from "next/server"

// APIキーはサーバーサイドのみで使用（クライアントには渡さない）
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function POST(req: NextRequest) {
  const { budget, transport, location } = await req.json()

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash", // 無料枠対象モデル
    generationConfig: {
      responseMimeType: "application/json", // JSON直接返却
    },
  })

  const prompt = `
あなたは京都在住カップルのデートプランナーです。
伏見桃山を拠点に、二人の思い出になるユニークな休日プランを提案してください。

条件：
- 予算: ${budget}
- 移動手段: ${transport}
- 場所: ${location}（「おうち」の場合は自宅でできるアクティビティを含める）

以下のJSON形式のみで返答してください（説明文不要）：
{
  "theme": "プランのテーマ名（例：ふたりのレトロ喫茶めぐり）",
  "area": "主なエリア（例：京都市内・伏見区周辺）",
  "duration": "所要時間（例：約5時間）",
  "estimatedCost": "目安費用（例：3,000円〜）",
  "mission": "今日のミッション（一文。例：行ったことのない喫茶店に入って看板メニューを頼む）",
  "schedule": [
    {
      "time": "10:00",
      "spotName": "スポット名",
      "duration": "約60分",
      "transportToNext": "次の場所への移動手段と時間（例：電車15分）。最後のスポットは空文字",
      "comment": "ワンポイントコメント（1〜2文）"
    }
  ]
}
`

  try {
    const result = await model.generateContent(prompt)
    const text = result.response.text()
    const plan = JSON.parse(text)
    return NextResponse.json(plan)
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e)
    console.error("Gemini APIエラー:", message)
    return NextResponse.json(
      { error: "プランの生成に失敗しました。もう一度お試しください。", detail: message },
      { status: 500 }
    )
  }
}

// Groq の呼び出しはここだけ。モデルの廃止に気づかず止まらないよう、名前と上限を1か所に置く。
// 推論モデルは考える分も max_tokens に数えるので、小さい上限だと JSON が途中で切れる（800 で確認済み）。
export const GROQ_MODEL = "openai/gpt-oss-20b";
const MAX_TOKENS = 800;

export async function groqJson<T>(
  apiKey: string,
  system: string,
  user: string,
  temperature: number,
): Promise<T | null> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      max_tokens: MAX_TOKENS,
      temperature,
      reasoning_effort: "low",
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    // 本文は書かない（利用者の文が混ざりうる）。状態番号だけ残す
    console.error(`[groq] ${GROQ_MODEL} ${res.status}`);
    return null;
  }

  const data = await res.json() as { choices?: { message?: { content?: string } }[] };
  return JSON.parse(data.choices?.[0]?.message?.content ?? "") as T;
}

import { useState } from 'react'
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
})

export function useAIInsights() {
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateInsights = async (salesData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: `You are a senior sales analyst AI for a company called Kaelix Analytics. 
            Given this sales data: ${JSON.stringify(salesData)}, generate exactly 6 short, 
            specific micro-insights. Each must be one punchy sentence, reference real numbers 
            from the data, and feel like a live alert. 
            Return ONLY a valid JSON object like: { "insights": ["insight1", "insight2", ...] }`,
          },
        ],
      })

      const raw = response.choices[0].message.content
      const cleaned = raw.replace(/```json|```/g, '').trim()
      const parsed = JSON.parse(cleaned)
      setInsights(parsed.insights || [])
    } catch (err) {
      setError('Failed to generate insights. Check your API key.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return { insights, loading, error, generateInsights }
}
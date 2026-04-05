import { NextRequest, NextResponse } from 'next/server'
import { callGroq, extractJSON } from '@/lib/groq'

function buildPrompt(input: string): string {
  return `Eres asistente de finanzas personales. El usuario describe un gasto. Devuelve SOLO JSON válido sin markdown.
Categorías: Comida, Transporte, Entretenimiento, Salud, Hogar, Ropa, Educación, Servicios, Otros
JSON requerido:
{
  "amount": N,
  "currency": "USD" (por defecto) o la que mencione,
  "category": una de las categorías,
  "description": "descripción corta en español",
  "merchant": "nombre del negocio" o null,
  "confidence": 0.0 a 1.0
}
El usuario dice: ${input}
Responde SOLO con el JSON.`
}

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json()
    if (!input) return NextResponse.json({ error: 'Campo input requerido' }, { status: 400 })
    const raw = await callGroq(buildPrompt(input.trim()))
    return NextResponse.json(extractJSON(raw))
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

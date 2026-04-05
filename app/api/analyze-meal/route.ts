import { NextRequest, NextResponse } from 'next/server'
import { callGroq, extractJSON } from '@/lib/groq'

interface Product {
  name: string; qty: number; unit: string; totalPrice: number; pricePerUnit: number;
}

function buildPrompt(input: string, products: Product[]): string {
  const ctx = products.length > 0
    ? `\nProductos en inventario:\n${products.map(p =>
        `- ${p.name}: $${p.pricePerUnit.toFixed(4)} por ${p.unit}`).join('\n')}`
    : '\nSin inventario, no incluyas costo.'

  return `Eres nutricionista experto. Analiza lo que comió el usuario y devuelve SOLO JSON válido sin markdown.
${ctx}
JSON requerido:
{
  "mealName": "nombre",
  "foods": ["alimento con cantidad"],
  "totals": { "calories": N, "protein": N, "carbs": N, "fat": N, "fiber": N },
  "micros": { "Vitamina C": "Xmg", "Hierro": "Xmg", "Calcio": "Xmg", "Vitamina B12": "Xμg", "Sodio": "Xmg", "Potasio": "Xmg", "Vitamina D": "Xμg", "Zinc": "Xmg" },
  "estimatedCost": N o null,
  "costBreakdown": "texto" o null,
  "notes": "observación breve"
}
El usuario comió: ${input}
Responde SOLO con el JSON.`
}

export async function POST(req: NextRequest) {
  try {
    const { input, products = [] } = await req.json()
    if (!input) return NextResponse.json({ error: 'Campo input requerido' }, { status: 400 })
    const raw = await callGroq(buildPrompt(input.trim(), products))
    return NextResponse.json(extractJSON(raw))
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

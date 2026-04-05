'use client'

import { useState, useEffect } from 'react'
import { loadProducts, saveProducts, Product } from '@/lib/storage'

const UNITS = ['kg','g','L','ml','unidad','docena','cubeta','paquete']

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState('')
  const [qty, setQty] = useState('')
  const [unit, setUnit] = useState('kg')
  const [price, setPrice] = useState('')

  useEffect(() => { setProducts(loadProducts()) }, [])

  const handleAdd = () => {
    if (!name.trim() || !qty || !price) return
    const q = parseFloat(qty), p = parseFloat(price)
    const prod: Product = { id: Date.now(), name: name.trim(), qty: q, unit, totalPrice: p, pricePerUnit: p / q }
    const updated = [...products, prod]
    saveProducts(updated); setProducts(updated)
    setName(''); setQty(''); setPrice('')
  }

  const handleDelete = (id: number) => {
    const updated = products.filter(p => p.id !== id)
    saveProducts(updated); setProducts(updated)
  }

  const totalInvested = products.reduce((s, p) => s + p.totalPrice, 0)

  return (
    <div>
      <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight mb-5">Inventario</h2>

      {/* Add form */}
      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5 mb-5">
        <p className="font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-3">Agregar producto</p>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre del producto"
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] placeholder-[#7a7060] mb-3 focus:outline-none focus:border-[#2d5a27]" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          <input value={qty} onChange={e => setQty(e.target.value)} placeholder="Cantidad" type="number"
            className="bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] focus:outline-none focus:border-[#2d5a27]" />
          <select value={unit} onChange={e => setUnit(e.target.value)}
            className="bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] focus:outline-none">
            {UNITS.map(u => <option key={u}>{u}</option>)}
          </select>
          <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Precio USD" type="number"
            className="bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] focus:outline-none focus:border-[#2d5a27]" />
        </div>
        <button onClick={handleAdd} className="w-full bg-[#1a1510] text-[#f5f0e8] font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 transition-opacity">
          + Agregar al inventario
        </button>
      </div>

      {/* Summary */}
      {products.length > 0 && (
        <div className="bg-[#f5ede6] border border-[#8b4513] rounded p-4 mb-5 flex justify-between items-center">
          <div>
            <p className="font-mono text-[9px] text-[#c4692a] uppercase tracking-widest">Total invertido</p>
            <p className="font-serif font-semibold text-xl text-[#8b4513] tracking-tight">${totalInvested.toFixed(2)}</p>
          </div>
          <p className="font-mono text-xs text-[#c4692a]">{products.length} producto{products.length !== 1 ? 's' : ''}</p>
        </div>
      )}

      {/* List */}
      {products.length === 0
        ? <p className="font-mono text-sm text-[#7a7060] italic">Sin productos en inventario.</p>
        : (
          <div className="space-y-2">
            {products.map(p => (
              <div key={p.id} className="bg-[#ede8de] border border-[#c8c0b0] rounded p-4 flex justify-between items-center">
                <div>
                  <p className="font-mono text-sm font-medium text-[#1a1510]">{p.name}</p>
                  <p className="font-mono text-[10px] text-[#7a7060]">{p.qty} {p.unit} · ${p.pricePerUnit.toFixed(3)}/{p.unit}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-serif font-semibold text-sm text-[#8b4513]">${p.totalPrice.toFixed(2)}</span>
                  <button onClick={() => handleDelete(p.id)} className="w-7 h-7 rounded-full border border-[#c0392b] text-[#c0392b] font-mono text-xs flex items-center justify-center hover:bg-[#c0392b] hover:text-white transition-colors">×</button>
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  )
}

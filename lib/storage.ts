'use client'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MacroTotals {
  calories: number; protein: number; carbs: number; fat: number; fiber: number;
}

export interface Meal {
  id: number; mealName: string; foods: string[]; totals: MacroTotals;
  micros?: Record<string, string>; estimatedCost: number | null;
  costBreakdown?: string | null; notes?: string; _raw: string; _time: string;
}

export interface Product {
  id: number; name: string; qty: number; unit: string;
  totalPrice: number; pricePerUnit: number;
}

export interface Settings { kcalGoal: number; name: string; }

export type AllMeals = Record<string, Meal[]>

export type ExpenseCategory =
  | 'Comida' | 'Transporte' | 'Entretenimiento' | 'Salud'
  | 'Hogar' | 'Ropa' | 'Educación' | 'Servicios' | 'Otros'

export interface Expense {
  id: number; amount: number; currency: string; category: ExpenseCategory;
  description: string; merchant?: string | null; rawInput: string; _time: string;
}

export type AllExpenses = Record<string, Expense[]>

export interface ExpenseSettings { monthlyBudget: number; currency: string; }

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function todayKey(): string {
  return new Date().toISOString().split('T')[0]
}

function load<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch { return null }
}

function save(key: string, data: unknown): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

// ─── Keys ─────────────────────────────────────────────────────────────────────

const K = {
  meals: 'nt_meals', products: 'nt_products',
  settings: 'nt_settings', expenses: 'et_expenses', expSettings: 'et_settings',
}

// ─── Meals ────────────────────────────────────────────────────────────────────

export function loadAllMeals(): AllMeals { return load<AllMeals>(K.meals) ?? {} }

export function saveMealEntry(meal: Meal): void {
  const all = loadAllMeals()
  const key = todayKey()
  if (!all[key]) all[key] = []
  all[key].push(meal)
  save(K.meals, all)
}

export function deleteMealEntry(id: number): void {
  const all = loadAllMeals()
  const key = todayKey()
  if (all[key]) { all[key] = all[key].filter(m => m.id !== id); save(K.meals, all) }
}

export function clearTodayMeals(): void {
  const all = loadAllMeals(); delete all[todayKey()]; save(K.meals, all)
}

export function clearAllMeals(): void { save(K.meals, {}) }

// ─── Products ─────────────────────────────────────────────────────────────────

export function loadProducts(): Product[] { return load<Product[]>(K.products) ?? [] }
export function saveProducts(p: Product[]): void { save(K.products, p) }

// ─── NutriTrack Settings ──────────────────────────────────────────────────────

export const DEFAULT_SETTINGS: Settings = { kcalGoal: 2000, name: '' }
export function loadSettings(): Settings { return load<Settings>(K.settings) ?? DEFAULT_SETTINGS }
export function saveSettings(s: Settings): void { save(K.settings, s) }

// ─── Expenses ─────────────────────────────────────────────────────────────────

export function loadAllExpenses(): AllExpenses { return load<AllExpenses>(K.expenses) ?? {} }

export function saveExpenseEntry(expense: Expense): void {
  const all = loadAllExpenses()
  const key = todayKey()
  if (!all[key]) all[key] = []
  all[key].push(expense)
  save(K.expenses, all)
}

export function deleteExpenseEntry(id: number): void {
  const all = loadAllExpenses()
  const key = todayKey()
  if (all[key]) { all[key] = all[key].filter(e => e.id !== id); save(K.expenses, all) }
}

export function clearTodayExpenses(): void {
  const all = loadAllExpenses(); delete all[todayKey()]; save(K.expenses, all)
}

export function clearAllExpenses(): void { save(K.expenses, {}) }

export const DEFAULT_EXPENSE_SETTINGS: ExpenseSettings = { monthlyBudget: 2000, currency: 'USD' }
export function loadExpenseSettings(): ExpenseSettings {
  return load<ExpenseSettings>(K.expSettings) ?? DEFAULT_EXPENSE_SETTINGS
}
export function saveExpenseSettings(s: ExpenseSettings): void { save(K.expSettings, s) }

export function clearAllData(): void {
  Object.values(K).forEach(k => localStorage.removeItem(k))
}
